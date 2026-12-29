// Expressions of several words for "Neues Wort": "dispuesto a llegar" = "dispuesto a" + "llegar" -> "bereit anzukommen".
// The list is lang/es-phrases.txt (format explained there). No DOM here, so it can be tested in Node.
(function (root) {
  const split = (s) => (s || "").split("|").map((x) => x.trim()).filter(Boolean);
  function parse(txt) {
    const out = [];
    for (const line of txt.split("\n")) {
      if (!line || line[0] === "#") continue;
      const only = line[0] === "~", p = line.replace(/^~\s*/, "").split(" = ");
      out.push(only ? { es: p[0].trim(), de: [], pat: split(p[1]), only } : { es: p[0].trim(), de: split(p[1]), pat: split(p[2]) });
    }
    return out;
  }
  // The part of a dictionary headword you would type: "acabar de + Inf." -> "acabar de", "estar harto de (algo)" -> "estar harto de".
  const plainKey = (w) => w.replace(/\s*\+.*$/, "").replace(/\((a|de|en|con|por)\)/g, "$1").replace(/\s*\(.*?\)/g, "")
    .replace(/\s*\.\.\.$/, "").replace(/\s+(algo|alguien)$/, "").trim();

  // ---------- German: infinitive with "zu" ----------
  const PREFIX = ["auseinander", "zufrieden", "beiseite", "zusammen", "dazwischen", "davon", "herbei", "herab", "vorher", "umher", "gegenüber", "entgegen", "herunter", "hinunter", "spazieren", "entlang", "zurück", "heraus", "herein", "hinaus", "hinein", "hervor", "voraus",
    "vorbei", "weiter", "wieder", "kennen", "fertig", "empor", "heran", "herum", "hinzu", "statt", "nach", "fehl", "fern", "fest", "fort", "frei", "heim", "hoch", "teil", "auf",
    "aus", "bei", "dar", "ein", "her", "hin", "los", "mit", "tot", "vor", "weg", "ab", "an", "da", "um", "zu"];
  const FIXED = new Set(("wiederholen umarmen umgeben umfassen umrunden umspannen umwickeln umkreisen umgarnen ummanteln " +
    "antworten ankern angeln einigen einen zucken zurren zuzeln").split(" "));
  // These are practically always split off, also when the rest is no verb of its own: anstrengen, einschränken.
  const ALWAYS = /^(auf|aus|ein|ab|an|vor|nach|weg|los|um|zu|zurück|zusammen)$/;
  // verbs: Set of German infinitives; "an" is only split off if the rest is a verb of its own (ankommen, not antworten).
  function zuInf(de, verbs) {
    const p = de.split(" "), v = p.pop();
    const pre = FIXED.has(v) ? "" : PREFIX.find((x) => v.startsWith(x) && (verbs.has(v.slice(x.length)) || (ALWAYS.test(x) && v.length - x.length > 4 && !/ieren$/.test(v)))) || "";
    return [...p, pre ? pre + "zu" + v.slice(pre.length) : "zu " + v].join(" ");
  }
  const isInf = (de) => /^(\S+ ){0,3}[a-zäöüß]{2,}n$/.test(de);
  function fill(pat, de, verbs) {
    if (pat.includes("{Inf}")) return /\s/.test(de) ? "" : pat.replace("{Inf}", de[0].toUpperCase() + de.slice(1));
    return pat.replace("{zu}", () => zuInf(de, verbs)).replace("{inf}", de);
  }

  // Feminine and plural forms: "dispuestas a" -> "dispuesto a".
  const masc = (w) => w.replace(/(os|as|a)$/, "o");
  // list: from parse(); mean(word) -> array of German meanings (best first) or null; verbs: see zuInf.
  function make(list, { mean, verbs, bare }) {
    const byKey = new Map();
    for (const e of list) if (!byKey.has(bare(e.es))) byKey.set(bare(e.es), e);
    // Finds the entry; also with an adjective in another form, alone or after "estar"/"ser".
    function find(words) {
      const k = bare(words.join(" ")), hit = byKey.get(k);
      if (hit) return hit;
      const at = /^(estar|ser)$/.test(words[0]) ? 1 : 0;
      if (words.length < at + 2) return null;
      const m = [...words]; m[at] = masc(m[at]);
      return m[at] !== words[at] && /[dt]o$|[^aeiou]o$/.test(m[at]) ? byKey.get(bare(m.join(" "))) || null : null;
    }
    const isVerb = (w) => /([aei]r|ír)(se|me|te|nos|lo|la|los|las|le|les)?$/.test(w);
    // "dispuesto a llegar" -> { base: entry, head: "dispuesto a", tail: "llegar", tr: ["bereit anzukommen", ...] }
    function compose(text) {
      const w = text.toLowerCase().split(" ");
      for (let i = w.length - 1; i > 0; i--) {
        const e = find(w.slice(0, i));
        if (!e || !e.pat.length || !isVerb(w[i])) continue;
        const tail = w.slice(i).join(" ");
        const inner = i < w.length - 1 ? compose(tail) : null;
        // "tener que dejar de fumar": the outer pattern belongs to "aufhören", not to "rauchen": "aufhören müssen zu rauchen".
        if (inner && inner.nest) {
          const [head, rest] = inner.nest;
          return { base: e, head: w.slice(0, i).join(" "), tail, tr: e.pat.map((p) => fill(p, head, verbs)).filter(Boolean).map((x) => x + " " + rest) };
        }
        const de = [...((inner ? inner.tr : mean(tail)) || [])].map((x) => x.replace(/\s*\(.*?\)/g, "").trim()).filter(isInf);
        const tr = [];
        // First every pattern with the main meaning, then the first pattern with the other meanings.
        for (const p of e.pat) if (de[0]) tr.push(fill(p, de[0], verbs));
        for (const d of de.slice(1, 6)) tr.push(fill(e.pat[0], d, verbs));
        const uniq = [...new Set(tr.filter(Boolean))];
        const first = / \{zu\}$/.test(e.pat[0]) && e.pat[0].replace(" {zu}", "");
        const nest = first && isInf(first) && de[0] ? [first, zuInf(de[0], verbs)] : null;
        if (uniq.length) return { base: e, head: w.slice(0, i).join(" "), tail, tr: uniq, nest };
      }
      return null;
    }
    // Splits an unknown expression into the longest pieces that are known: [["harto de", "etwas satt haben"], ["ruido", "der Lärm"]]
    const SMALL = new Set("a al de del en con por para que y o el la los las lo un una unos unas se me te le les nos mi tu su no".split(" "));
    function parts(text) {
      const w = text.toLowerCase().replace(/\bdel\b/g, "de el").replace(/\bal\b/g, "a el").split(" "), out = [];
      for (let i = 0; i < w.length;) {
        let n = Math.min(w.length - i, 6), got = null;
        for (; n > 0; n--) {
          const s = w.slice(i, i + n), t = s.join(" ");
          if (n === 1 && SMALL.has(t)) { got = null; break; }
          const e = n > 1 && find(s), m = e && !e.only ? e.de : mean(t);
          if (m && m.length) { got = [t, m.slice(0, 2).join(", ")]; break; }
        }
        if (got) out.push(got);
        i += Math.max(n, 1);
      }
      return out;
    }
    return { find: (t) => { const e = find(t.toLowerCase().split(" ")); return e && !e.only ? e : null; }, compose, parts };
  }
  const api = { parse, plainKey, zuInf, make };
  if (typeof module !== "undefined") module.exports = api;
  else root.PHRASES = api;
})(typeof window !== "undefined" ? window : globalThis);
