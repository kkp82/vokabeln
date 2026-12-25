// Gap sentences: a sentence with the word missing. No DOM here, so it can be tested in Node.
// The sentence comes from lang/*-gaps.js (word -> ["Voy a [intentar]lo.", translation]) or,
// if there is none, from the card's own example sentence. lang/*-gaps-more.js adds further ones.
(function (root) {
  const V = typeof module !== "undefined" ? require("./verbs.js") : root.VERBS;
  // Shown as a gap sentence after this many mistakes, until known this many times in a row.
  const MIN_WRONG = 2, STREAK = 3;
  const L = "[\\p{L}\\p{N}]";

  const bare = (s, articles) => {
    const p = s.split(" ");
    return p.length > 1 && articles.includes(p[0].toLowerCase()) ? p.slice(1).join(" ") : s;
  };
  // Forms of the card's word that may stand in a sentence: both genders, plural, conjugated verb.
  function forms(c, lang) {
    const base = c.t.replace(/\(.*?\)/g, "").split(/\s*[\/;]\s*|,\s+/).map((s) => bare(s.replace(/[¿?¡!.…]/g, "").trim(), lang.articleWords)).filter(Boolean);
    const out = [...base];
    if (lang.code === "es") for (const b of base) {
      if (b.includes(" ")) continue;
      const inf = b.replace(/([aeií]r)se$/, "$1");
      if (c.pos === "v" && V && /([aei]r|ír)$/.test(inf)) {
        const opt = (V.VERBS.find((v) => v[0] === inf) || [0, 0, {}])[2];
        out.push(inf, V.participle(inf, opt), ...Object.keys(V.TENSES).flatMap((t) => V.conjugate(inf, opt, t)));
      } else if (/[aeiouáéó]$/.test(b)) out.push(b + "s");
      else if (/z$/.test(b)) out.push(b.slice(0, -1) + "ces");
      else out.push(b + "es", b.normalize("NFD").replace(/\u0301(?=[a-z]$)/, "").normalize("NFC") + "es");
    }
    return [...new Set(out)].sort((a, b) => b.length - a.length);
  }

  const parse = (s) => s.match(/^(.*)\[(.+)\](.*)$/).slice(1);
  const build = (before, form, after, native, lang) => ({ before, form, after, native, full: before + form + after,
    article: bare(form, lang.articleWords) !== form,
    attached: /^\p{L}/u.test(after) }); // "[Cuénta]me": the accent only comes from the ending

  // -> { before, form, after, full, native, article, attached } or null if no sentence fits.
  function make(c, lang, list = {}) {
    let before, form, after, native;
    if (!c.exMine && Object.hasOwn(list, c.t)) { [before, form, after] = parse(list[c.t][0]); native = list[c.t][1]; }
    else {
      if (!c.ex) return null;
      for (const f of forms(c, lang)) {
        const re = new RegExp(`(?<!${L})${f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!${L})`, "giu");
        const hit = [...c.ex.matchAll(re)];
        if (!hit.length) continue;
        if (hit.length > 1) return null; // the second one would give the answer away
        const at = hit[0].index;
        [before, form, after] = [c.ex.slice(0, at), hit[0][0], c.ex.slice(at + hit[0][0].length)];
        break;
      }
      // Nothing but the word itself is not a sentence.
      if (!form || !new RegExp(L, "u").test(before + after)) return null;
      native = c.exN || "";
      // Ask for the article too when it stands right before the noun.
      const art = c.pos === "n" && before.match(/(?:^|[^\p{L}])(\p{L}+) $/u);
      if (art && lang.articleWords.includes(art[1].toLowerCase())) {
        before = before.slice(0, -art[1].length - 1);
        form = art[1] + " " + form;
      }
    }
    return build(before, form, after, native, lang);
  }

  // Every sentence for a card: the one from make() first, then the further ones.
  function all(c, lang, list, more = {}) {
    const first = make(c, lang, list);
    const rest = Object.hasOwn(more, c.t) ? more[c.t].map(([s, native]) => build(...parse(s), native, lang)) : [];
    return first ? [first, ...rest] : rest;
  }

  const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,]/g, "").replace(/\s+/g, " ").trim();
  // The right word in another form ("hacer" or "hago" instead of "haces", "visto" instead of "me visto").
  function otherForm(typed, gap, c, lang) {
    const noPron = (s) => s.replace(/^(me|te|se|nos|os) /, "");
    const t = noPron(plain(bare(typed.trim(), lang.articleWords)));
    if (t === plain(bare(gap.form, lang.articleWords))) return false; // only the article is off
    return [gap.form, ...forms(c, lang)].some((f) => noPron(plain(f)) === t);
  }

  // Often wrong, and not yet known several times in a row since.
  function needs(c) {
    const h = c.history || [];
    const wrong = Math.max(h.filter((x) => x[1] === "again").length, c.lapses || 0);
    const tail = h.slice(-STREAK);
    return wrong >= MIN_WRONG && !(tail.length === STREAK && tail.every((x) => x[1] !== "again"));
  }

  const api = { make, all, forms, otherForm, needs, MIN_WRONG, STREAK };
  if (typeof module !== "undefined") module.exports = api;
  else root.GAPS = api;
})(typeof window !== "undefined" ? window : globalThis);
