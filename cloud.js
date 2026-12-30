// Keeps the progress of several devices in step through a private GitHub repository, which is also the backup.
// No DOM here. app.js passes in its state and takes over the merged one; this file talks to GitHub and merges.
// One file per language ("es-de.json"). Every upload is a commit, so older states stay available online.
//
// Merging compares both sides with the state they last had in common (the "base"), like git does. That tells
// "deleted here" from "not known here yet", and lets answers from both devices on one day add up.
// Without a base (new device, lost storage) nothing counts as deleted: both sides are united.
(function (root) {
  const API = "https://api.github.com", TIMEOUT = 30000, VERSION = 1;
  // This many learned words fewer than at the last sync, with no reset, is a loss and not something the person did.
  const LOST = 20;

  const answersIn = (log) => Object.values(log || {}).reduce((sum, d) => sum + (d.n || 0), 0);
  const summary = (d) => ({
    at: d.at || 0, epoch: d.epoch || 0, answers: answersIn(d.log),
    learned: d.cards.filter((c) => (c.step ?? -1) >= 0 && !c.hidden).length,
  });
  // The number of answers never goes down by studying, so a smaller one means a lost or older local state.
  const lost = (now, then) => !!then && now.epoch === then.epoch && (now.answers < then.answers || now.learned < then.learned - LOST);

  // ---------- merging ----------
  const empty = (v) => v == null || v === 0 || v === "" || v === false || (Array.isArray(v) && !v.length);
  // Equal in meaning: key order and the different ways to say "nothing" do not matter.
  function same(a, b) {
    if (empty(a) || empty(b)) return empty(a) && empty(b);
    if (typeof a !== "object" || typeof b !== "object") return a === b;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) return a.length === b.length && a.every((v, i) => same(v, b[i]));
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => same(a[k], b[k]));
  }
  // The order of the cards differs between devices and means nothing.
  const sameState = (a, b) => { const flat = (d) => ({ ...d, at: 0, up: 0, cards: Object.fromEntries(d.cards.map((c) => [c.id, c])) }); return same(flat(a), flat(b)); };
  // What one review sets together; never mixed from two devices.
  const PLAN = ["step", "due", "last", "top", "retired"], COUNTS = ["reps", "lapses"];
  const PROGRESS = [...PLAN, ...COUNTS, "history", "first", "arch", "boost"];
  const pick = (c, keys) => Object.fromEntries(keys.map((k) => [k, c[k]]));
  // Counters only grow: add what each side has added since the base; without a base the larger one counts.
  const count = (b, l, r, based) => Math.max(l || 0, r || 0, based ? (l || 0) + (r || 0) - (b || 0) : 0);

  // b, l, r: the card in the base, here and online; undefined if it is not there. A supplied word that is not
  // listed is untouched, one of your own words is deleted. If only one side changed something, that side counts.
  function mergeCard(b, l, r, based) {
    if (same(l, r)) return l;
    if (based && same(l, b)) return r;
    if (based && same(r, b)) return l;
    if (!l || !r) return l || r; // deleted on one side, changed on the other: keep it
    const B = b || {}, later = (r.last || 0) > (l.last || 0) || ((r.last || 0) === (l.last || 0) && (r.reps || 0) > (l.reps || 0)) ? r : l;
    const plan = !based ? later : same(pick(l, PLAN), pick(B, PLAN)) ? r : same(pick(r, PLAN), pick(B, PLAN)) ? l : later;
    const texts = !based && r.exMine && !l.exMine ? r : l, out = {};
    for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
      if (PLAN.includes(k)) out[k] = plan[k];
      else if (k === "history") {
        const both = new Map([...(l.history || []), ...(r.history || [])].map((h) => [h[0], h]));
        out[k] = (l.step ?? -1) >= 0 && (r.step ?? -1) >= 0 ? [...both.values()].sort((x, y) => x[0] - y[0]).slice(-30) : plan.history;
      }
      else if (k === "created") out[k] = Math.min(l[k] || r[k], r[k] || l[k]); // supplied words: each device sets its own
      else if (k === "first") out[k] = l.first && r.first ? Math.min(l.first, r.first) : plan.first || l.first || r.first;
      else if (COUNTS.includes(k)) out[k] = (l.step ?? -1) >= 0 && (r.step ?? -1) >= 0 ? count(B[k], l[k], r[k], based) : plan[k];
      else if (same(l[k], r[k]) || (based && same(r[k], B[k]))) out[k] = l[k];
      else if (based && same(l[k], B[k])) out[k] = r[k];
      else if (k === "hidden") out[k] = true;
      else if (PROGRESS.includes(k)) out[k] = later[k];
      else if (Array.isArray(l[k]) && Array.isArray(r[k])) out[k] = [...new Set([...l[k], ...r[k]])];
      else out[k] = empty(texts[k]) ? l[k] || r[k] : texts[k];
    }
    return out;
  }
  // Tables of counters: the log ({ day: { n, ok, ... } }) and the verb statistics ({ "ser|presente": { n, ok } }).
  function mergeCounts(b, l, r, based) {
    const out = {};
    for (const key of new Set([...Object.keys(l || {}), ...Object.keys(r || {})])) {
      const B = (b || {})[key] || {}, x = (l || {})[key] || {}, y = (r || {})[key] || {}, row = {};
      for (const f of new Set([...Object.keys(x), ...Object.keys(y)])) row[f] = typeof (x[f] ?? y[f]) === "number" ? count(B[f], x[f], y[f], based) : x[f] ?? y[f];
      out[key] = row;
    }
    return out;
  }
  // A list changed on both sides, such as the learning plan: what either side added is in, what either side took
  // out is gone. The order comes from here, or from the other side if only that one moved something.
  function mergeList(b, l, r) {
    const keep = (x) => (l.includes(x) && r.includes(x)) || !b.includes(x), order = (a, c) => a.filter((x) => c.includes(x));
    const [first, second] = same(order(l, b), order(b, l)) ? [r, l] : [l, r], out = first.filter(keep);
    second.forEach((x, i) => {
      if (!keep(x) || out.includes(x)) return;
      const before = second.slice(0, i).reverse().find((y) => out.includes(y)); // right after its neighbour there
      out.splice(before === undefined ? 0 : out.indexOf(before) + 1, 0, x);
    });
    return out;
  }
  const dayOf = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  function merge(base, local, remote) {
    const based = !!base && !lost(summary(local), summary(base));
    const map = (d) => new Map((d ? d.cards : []).map((c) => [c.id, c])), B = map(based && base), l = map(local), r = map(remote);
    const settings = {}, bs = (base || {}).settings || {}, ls = local.settings || {}, rs = remote.settings || {};
    // First contact: the settings of the side with more progress, normally the ones online.
    const fuller = summary(remote).learned >= summary(local).learned ? { ...ls, ...rs } : { ...rs, ...ls };
    for (const k of new Set([...Object.keys(ls), ...Object.keys(rs)])) {
      settings[k] = !based ? fuller[k] : rs[k] === undefined || same(rs[k], bs[k]) ? ls[k] : ls[k] === undefined || same(ls[k], bs[k]) ? rs[k]
        : Array.isArray(ls[k]) && Array.isArray(rs[k]) ? mergeList(bs[k] || [], ls[k], rs[k]) : ls[k];
    }
    const out = { ...local, settings }; delete out.at; delete out.up;
    const le = local.epoch || 0, re = remote.epoch || 0;
    if (!based || le === re) {
      out.epoch = re;
      out.cards = [...new Set([...r.keys(), ...l.keys()])].map((id) => mergeCard(B.get(id), l.get(id), r.get(id), based)).filter(Boolean);
      out.log = mergeCounts(based && base.log, local.log, remote.log, based);
      out.verbs = mergeCounts(based && base.verbs, local.verbs, remote.verbs, based);
      return out;
    }
    // One side was reset or restored on purpose ("epoch" says when). That state counts everywhere; from the other
    // side comes only what was learned after that moment, and own words that were never synced.
    const [win, lose, old] = le > re ? [local, remote, r] : [remote, local, l], since = Math.max(le, re), cards = map(win);
    for (const c of old.values()) {
      if ((c.step ?? -1) >= 0 && (c.last || 0) > since) cards.set(c.id, mergeCard(undefined, cards.get(c.id), c, false));
      else if (c.src === "user" && !cards.has(c.id) && !B.has(c.id)) {
        const plain = { ...c }; for (const k of PROGRESS) delete plain[k];
        cards.set(c.id, { ...plain, step: -1, due: null });
      }
    }
    out.epoch = since; out.cards = [...cards.values()]; out.verbs = win.verbs || {};
    const later = Object.fromEntries(Object.entries(lose.log || {}).filter(([d]) => d > dayOf(since)));
    out.log = { ...win.log, ...mergeCounts(base.log, Object.fromEntries(Object.keys(later).map((d) => [d, (win.log || {})[d] || {}])), later, true) };
    return out;
  }

  // ---------- GitHub ----------
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  // The id git gives a file with this content. Known before the upload, and compared with the answer after it.
  async function blobSha(bytes) {
    const head = new TextEncoder().encode(`blob ${bytes.length}\0`), all = new Uint8Array(head.length + bytes.length);
    all.set(head); all.set(bytes, head.length);
    return hex(await crypto.subtle.digest("SHA-1", all));
  }
  function base64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  class CloudError extends Error { constructor(code) { super(code); this.code = code; } }

  // hooks:
  //   read() / write(config)  { repo, token } on this device
  //   lang()                  the current language
  //   payload()               the state to share, without "at"
  //   base() / setBase(patch) what this device last had in common with the online copy: { repo, sha, pending, hash,
  //                           sum, epoch }. Stored together with the cards, so it is lost when they are lost.
  //   align(state)            gives cards that were reworded since the ids they have here
  //   apply(state, patch)     takes over a state and stores it together with the base; false if that failed
  //   changed()               there is something new to show
  function create(hooks) {
    let state = { code: "" }, running = null, runLang = "";
    const set = (s) => { state = { ...s, lang: runLang }; hooks.changed(); return state; };
    const fileOf = (lang) => lang + ".json";

    async function call(cfg, path, { method = "GET", body, raw, missing } = {}) {
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), TIMEOUT);
      try {
        let r;
        try {
          r = await fetch(`${API}/repos/${cfg.repo}${path}`, {
            method, signal: stop.signal, cache: "no-store", body: body && JSON.stringify(body),
            headers: { Authorization: "Bearer " + cfg.token, Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", ...(body ? { "Content-Type": "application/json" } : {}) },
          });
          if (r.ok) return await (raw ? r.text() : r.json());
        } catch { throw new CloudError("offline"); }
        if (missing && (r.status === 404 || r.status === 409)) return null;
        if (r.status === 401) throw new CloudError("key");
        if (r.status === 429 || (r.status === 403 && (r.headers.get("x-ratelimit-remaining") === "0" || r.headers.get("retry-after")))) throw new CloudError("later");
        if (r.status === 403) throw new CloudError("rights");
        if (r.status === 404) throw new CloudError("repo");
        if (r.status === 409 || r.status === 422) throw new CloudError("conflict");
        throw new CloudError("later");
      } finally { clearTimeout(timer); }
    }
    function parse(text, lang) {
      let d; try { d = JSON.parse(text); } catch { /* below */ }
      if (!d || d.app !== "vocab" || d.lang !== lang || !Array.isArray(d.cards)) throw new CloudError("broken");
      if (d.version > VERSION) throw new CloudError("update"); // written by a newer app: load that first
      return hooks.align(d);
    }
    async function remoteSha(cfg, lang) {
      const repo = await call(cfg, "");
      if (repo.private !== true) throw new CloudError("public"); // never put progress where everybody can read it
      const files = await call(cfg, "/contents", { missing: true }); // null: the repository is still empty
      const f = (files || []).find((x) => x.name === fileOf(lang));
      return f ? f.sha : null;
    }
    const download = (cfg, sha, missing) => call(cfg, "/git/blobs/" + sha, { raw: true, missing });
    const hashOf = (data) => blobSha(new TextEncoder().encode(JSON.stringify(data)));
    const known = (cfg) => { const b = hooks.base(); return b.repo === cfg.repo ? b : {}; };
    async function store(cfg, patch) { if (!(await hooks.setBase({ repo: cfg.repo, ...patch }))) throw new CloudError("store"); }

    async function run(cfg, tries = 3) {
      const lang = runLang, sha = await remoteSha(cfg, lang), b = known(cfg);
      let remote = null;
      if (sha && (sha !== b.sha || lost(summary(hooks.payload()), b.sum))) {
        // The last upload may have arrived although its answer did not (app closed, connection lost). Then that
        // one is the base, even if another device has written since.
        let baseText = b.pending && b.pending !== b.sha ? await download(cfg, b.pending, true) : null;
        if (!baseText && b.sha) baseText = await download(cfg, b.sha, true);
        remote = parse(await download(cfg, sha), lang);
        const base = baseText ? parse(baseText, lang) : null;
        if (hooks.lang() !== lang) throw new CloudError("later");
        // No waiting between reading the local state and changing it: an answer given meanwhile is included.
        const local = hooks.payload();
        if (!(await hooks.apply(merge(base, local, remote), { repo: cfg.repo, sha, pending: null, hash: null, sum: summary(remote) }))) throw new CloudError("store");
      }
      const data = hooks.payload(), sum = summary(data);
      if (!sha && !sum.learned && !sum.answers) return set({ code: "empty" });
      const hash = await hashOf(data), now = Date.now();
      if (sha && (remote ? sameState(data, remote) : hash === b.hash)) {
        if (remote) await store(cfg, { hash });
        return set({ code: "ok", at: now, learned: sum.learned });
      }
      // "up" makes every upload unique, so "pending" can never be mistaken for the same state from another device.
      const bytes = new TextEncoder().encode(JSON.stringify({ ...data, at: now, up: Math.random() }).replace(/\},\{"id"/g, '},\n{"id"')), next = await blobSha(bytes);
      await store(cfg, { pending: next });
      let done;
      try {
        done = await call(cfg, "/contents/" + fileOf(lang), { method: "PUT", body: { message: `${lang}: ${sum.learned} learned, ${sum.answers} answers`, content: base64(bytes), ...(sha ? { sha } : {}) } });
      } catch (e) {
        if (e.code === "conflict" && tries > 1) return run(cfg, tries - 1); // the other device was faster: merge again
        throw e;
      }
      if (!done.content || done.content.sha !== next) throw new CloudError("later");
      if (hooks.lang() !== lang) return state; // "pending" sorts it out next time
      await store(cfg, { sha: next, pending: null, hash, sum: { ...sum, at: now } });
      return set({ code: "ok", at: now, learned: sum.learned });
    }
    async function sync() {
      while (running) { const r = await running; if (r.lang === hooks.lang()) return r; }
      const cfg = hooks.read(); runLang = hooks.lang();
      if (!cfg) return set({ code: "" });
      running = run(cfg).catch((e) => {
        if (!e.code) console.error(e);
        return set({ code: "error", why: e.code || "later", last: (known(cfg).sum || {}).at || 0 });
      });
      try { return await running; } finally { running = null; }
    }
    // Goes back to an older online state, on all devices.
    async function restore(commit) {
      const cfg = hooks.read(), lang = hooks.lang();
      const d = parse(await call(cfg, `/contents/${fileOf(lang)}?ref=${commit}`, { raw: true }), lang);
      if (hooks.lang() !== lang) throw new CloudError("later");
      const { settings, at, up, ...rest } = d;
      if (!(await hooks.apply({ ...rest, epoch: Date.now() }, {}))) throw new CloudError("store");
      return sync();
    }
    // The last state of each day, newest first.
    async function versions() {
      const cfg = hooks.read(), list = (await call(cfg, `/commits?path=${fileOf(hooks.lang())}&per_page=100`, { missing: true })) || [], days = new Map();
      for (const c of list) {
        const at = Date.parse(c.commit.committer.date), day = new Date(at).toDateString(), m = /(\d+) learned/.exec(c.commit.message);
        if (!days.has(day)) days.set(day, { commit: c.sha, at, learned: m ? +m[1] : 0 });
      }
      return [...days.values()].slice(0, 14);
    }
    return {
      sync, restore, versions,
      get state() { return state.lang === hooks.lang() ? state : { code: "" }; }, get on() { return !!hooks.read(); },
      connect(repo, token) { hooks.write({ repo, token }); return sync(); },
      disconnect() { hooks.write(null); set({ code: "" }); },
    };
  }

  const api = { create, merge, same, lost, summary, blobSha };
  if (typeof module !== "undefined") module.exports = api;
  else root.CLOUD = api;
})(typeof window !== "undefined" ? window : globalThis);
