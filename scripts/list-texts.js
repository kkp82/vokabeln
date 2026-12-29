// Prints every Spanish text the app reads aloud as a JSON list: words and example sentences in learning
// order, then the gap sentences, the grammar and the verb trainer. The rules are those of the speak() calls in app.js.
global.window = global;
require("../lang/es-de.js");
require("../lang/es-gaps.js");
require("../lang/es-gaps-more.js");
require("../lang/es-lessons.js");
require("../lang/es-podcast.js");
require("../lang/es-grammar.js");
const GAPS = require("../gaps.js"), V = require("../verbs.js"), SENTENCES = require("../verb-sentences.js");
const L = global.LANGS["es-de"];
const cards = [], texts = new Set();
(function walk(o) {
  if (Array.isArray(o)) o.forEach(walk);
  else if (o && typeof o === "object") { if (o.t && o.n) cards.push(o); Object.values(o).forEach(walk); }
})(L);
for (const c of cards) texts.add(c.ex || c.t);
for (const c of cards) { const g = GAPS.make(c, L.target, L.gaps); if (g) texts.add(g.full); }
for (const list of Object.values(L.moreGaps)) for (const [es] of list) texts.add(es.replace(/[[\]]/g, ""));
for (const t of L.grammar) for (const [es] of [...t.ex, ...t.tasks.map((x) => [x.es])]) texts.add(es.replace(/[[\]]/g, ""));
for (const s of SENTENCES) {
  const v = V.VERBS.find((x) => x[0] === s.inf);
  const form = s.own || V.conjugate(v[0], v[2], s.tense)[s.person].replace(/^no /, "");
  texts.add(s.es.replace(/[[\]]/g, "").replace("{}", form));
}
for (const v of V.VERBS) for (const t of Object.keys(V.TENSES)) if (V.has(v, t)) for (const f of V.conjugate(v[0], v[2], t)) if (f) texts.add(f);
console.log(JSON.stringify([...new Set([...texts].map((t) => t.replace(/\s*\/\s*/g, ", ")))]));
