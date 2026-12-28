// Review timing and answer checking. No DOM here, so it can be tested in Node.
(function (root) {
  // Days until the next review for each step. A new card starts before step 0.
  const STEPS = [1, 3, 7, 14, 30, 60, 120];
  // After this many successful reviews at the last step, a card is retired (no longer asked).
  const RETIRE_AFTER = 3;
  const DAY = 86400000;

  function today(now = Date.now()) {
    const d = new Date(now);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }
  function addDays(dayStart, n) {
    const d = new Date(dayStart);
    d.setDate(d.getDate() + n);
    return d.getTime();
  }

  // When a card was first met. Cards from before this was stored: their oldest known review.
  const firstSeen = (card) => card.first || ((card.history || [])[0] || [0])[0];

  // For the goals of the day. A new word you missed today comes back today and then counts as a review too.
  // Extra practice does not touch "last", so only answers that move the schedule count.
  const isToday = (t, now) => !!t && today(t) === today(now);
  const metToday = (card, now = Date.now()) => card.step >= 0 && isToday(firstSeen(card), now);
  const reviewedToday = (card, now = Date.now()) => card.step >= 0 && isToday(card.last, now) && (!metToday(card, now) || card.reps > 1);

  // How hard a word is for you right now: the mistakes in its last 5 reviews. The very first meeting
  // is left out, because nobody can know a new word.
  const RECENT = 5, LEVELS = 3;
  const recent = (card) => (card.history || []).filter((h) => h[0] !== firstSeen(card)).slice(-RECENT);
  const missed = (card) => recent(card).filter((h) => h[1] === "again").length;
  // 0 = no recent mistake, then 1, 2, and 3 for three or more.
  const level = (card) => Math.min(missed(card), LEVELS);
  // For sorting: the number of mistakes; if equal, the word whose mistakes are more recent is harder.
  const difficulty = (card) => recent(card).reverse().reduce((sum, h, ago) => sum + (h[1] === "again" ? 1 + (RECENT - ago) / 100 : 0), 0);
  // Adds an answer that does not change the schedule (a right one in extra practice).
  const record = (card, grade, now = Date.now()) => ({ ...card, history: [...(card.history || []), [now, grade]].slice(-30) });

  // Goal for one year: words met for the first time that year and brought to the 30-day step.
  const YEAR_GOAL = { year: 2027, words: 3000, step: STEPS.indexOf(30), newPerDay: 10 };
  // Days a word needs from the first meeting to that step when it is always known (1 + 3 + 7 + 14).
  YEAR_GOAL.lag = STEPS.slice(0, YEAR_GOAL.step).reduce((a, b) => a + b, 0);
  const inGoalYear = (t = Date.now()) => new Date(t).getFullYear() === YEAR_GOAL.year;
  // Where you should be today: 0 until the first words can have arrived, then the same number
  // every day up to the full goal on 31 December.
  function yearTarget(now = Date.now()) {
    const day0 = new Date(YEAR_GOAL.year, 0, 1).getTime(), end = new Date(YEAR_GOAL.year + 1, 0, 1).getTime();
    const day = Math.round((today(now) - day0) / DAY) + 1, days = Math.round((end - day0) / DAY);
    return Math.round(YEAR_GOAL.words * Math.max(0, Math.min(1, (day - YEAR_GOAL.lag) / (days - YEAR_GOAL.lag))));
  }
  // done: at the 30-day step or above now; onWay: met this year, still below it.
  function yearProgress(cards) {
    const met = cards.filter((c) => !c.hidden && c.step >= 0 && inGoalYear(firstSeen(c)));
    const done = met.filter((c) => c.step >= YEAR_GOAL.step).length;
    return { done, onWay: met.length - done };
  }

  // grade: "again" | "hard" | "good" | "easy"
  function schedule(card, grade, now = Date.now()) {
    const c = { ...card };
    const last = STEPS.length - 1;
    const isNew = c.step == null || c.step < 0;
    c.first = firstSeen(c) || now;
    const atTop = !isNew && c.step === last;
    if (grade === "again") {
      c.step = 0;
      if (!isNew) c.lapses = (c.lapses || 0) + 1;
    } else if (grade === "hard") {
      c.step = isNew ? 0 : c.step;
    } else if (grade === "good") {
      c.step = isNew ? 0 : Math.min(c.step + 1, last);
    } else if (grade === "easy") {
      c.step = isNew ? 1 : Math.min(c.step + 2, last);
    }
    // "Again" stays due today, so the card comes back even if the session is broken off.
    c.due = grade === "again" ? today(now) : addDays(today(now), STEPS[c.step]);
    // Count reviews passed at the last step; a mistake starts the count again.
    if (grade === "again") { c.top = 0; c.retired = 0; }
    else if (atTop && (grade === "good" || grade === "easy")) {
      c.top = (c.top || 0) + 1;
      if (c.top >= RETIRE_AFTER && !c.retired) c.retired = now;
    }
    c.reps = (c.reps || 0) + 1;
    c.last = now;
    c.history = [...(c.history || []), [now, grade]].slice(-30);
    return c;
  }

  // What the next interval would be for each grade (for button labels).
  function preview(card) {
    const out = {};
    for (const g of ["again", "hard", "good", "easy"]) {
      out[g] = g === "again" ? 0 : STEPS[schedule(card, g, 0).step];
    }
    return out;
  }

  // Calendar days from today to a due date. Due dates are stored as local midnight, so after a flight
  // they lie a few hours before or after midnight here; rounding brings them back to their day.
  function daysUntil(due, now = Date.now()) {
    return Math.round((due - today(now)) / DAY);
  }
  function isDue(card, now = Date.now()) {
    return card.step >= 0 && card.due != null && daysUntil(card.due, now) <= 0;
  }

  // ---- answer checking ----
  function stripAccents(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function norm(s) {
    return s.toLowerCase().replace(/[¿?¡!.,;:"„“”']/g, " ").replace(/\s+/g, " ").trim();
  }
  // Edit distance where swapping two neighbouring letters counts as one mistake.
  function lev(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    return d[m][n];
  }
  // Every accepted answer: "este / esta" -> both; "von; aus" -> both; "(...)" removed.
  function variants(answer) {
    return answer.replace(/\(.*?\)/g, "").split(/\s*[\/;]\s*|\s*,\s+/).map((s) => norm(s)).filter(Boolean);
  }
  function splitArticle(s, articles) {
    const parts = s.split(" ");
    if (parts.length > 1 && articles.includes(parts[0])) return [parts[0], parts.slice(1).join(" ")];
    return ["", s];
  }

  // Returns { result: "right"|"accent"|"article"|"typo"|"wrong", expected }
  function check(typed, answer, articles = []) {
    const t = norm(typed);
    const opts = variants(answer);
    if (!t) return { result: "wrong", expected: answer };
    // Both forms typed together ("un / una", "un, una", "un una"): each one must match.
    if (opts.length > 1) {
      let parts = t.split(/\s*[\/,;]\s*|\s+(?:y|und|o|oder)\s+/).filter(Boolean);
      if (parts.length < 2 && opts.every((o) => !o.includes(" "))) parts = t.split(/\s+/);
      if (parts.length > 1) {
        const rank = { right: 0, accent: 1, article: 2, typo: 3, wrong: 4 };
        let worst = "right";
        for (const p of parts) { const r = check(p, answer, articles).result; if (rank[r] > rank[worst]) worst = r; }
        return { result: worst, expected: answer, matched: answer };
      }
    }
    // When the card is "die Stadt", "Stadt" alone is fine in the native direction,
    // but in the target direction the article is required.
    let best = { result: "wrong", expected: answer, score: 9 };
    const rank = { right: 0, accent: 1, article: 2, typo: 3, wrong: 4 };
    for (const o of opts) {
      let r = "wrong";
      const [ta, tw] = splitArticle(t, articles);
      const [oa, ow] = splitArticle(o, articles);
      if (t === o) r = "right";
      else if (stripAccents(t) === stripAccents(o)) r = "accent";
      else if (oa && stripAccents(tw) === stripAccents(ow)) r = "article";
      else {
        const d = lev(stripAccents(t), stripAccents(o));
        if (d === 1 || (d === 2 && o.length >= 7)) r = "typo";
      }
      if (rank[r] < best.score) best = { result: r, expected: opts.length > 1 ? answer : o, score: rank[r], matched: o };
    }
    return best;
  }

  // Only the article typed so far ("el" for "el libro", also a wrong one)? On the phone the return key sits next
  // to the space bar, so this is a slip and not an answer. Cards that ask for an article itself are not affected.
  function onlyArticle(typed, answer, articles = []) {
    return articles.includes(norm(typed)) && variants(answer).some((o) => splitArticle(o, articles)[0])
      && !["right", "accent"].includes(check(typed, answer, articles).result);
  }

  // Letter-by-letter diff for showing what went wrong.
  function diff(typed, expected) {
    const a = typed, b = expected;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--)
      for (let j = n - 1; j >= 0; j--)
        dp[i][j] = a[i].toLowerCase() === b[j].toLowerCase() ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const outA = [], outB = [];
    let i = 0, j = 0;
    while (i < m && j < n) {
      if (a[i].toLowerCase() === b[j].toLowerCase()) { outA.push([a[i], 0]); outB.push([b[j], 0]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { outA.push([a[i], 1]); i++; }
      else { outB.push([b[j], 1]); j++; }
    }
    while (i < m) outA.push([a[i++], 1]);
    while (j < n) outB.push([b[j++], 1]);
    return { typed: outA, expected: outB };
  }

  const api = { RECENT, recent, missed, level, difficulty, record, YEAR_GOAL, firstSeen, metToday, reviewedToday, inGoalYear, yearTarget, yearProgress, STEPS, RETIRE_AFTER, DAY, today, addDays, schedule, preview, daysUntil, isDue, check, onlyArticle, diff, norm, stripAccents };
  if (typeof module !== "undefined") module.exports = api;
  else root.SRS = api;
})(typeof window !== "undefined" ? window : globalThis);
