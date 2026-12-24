// Prints every text the app reads aloud (words, then verb forms) as a JSON list, in learning order.
global.window = global;
require("../lang/de-en.js");
const V = require("../verbs-de.js");
const texts = new Set();
(function walk(o) {
  if (Array.isArray(o)) o.forEach(walk);
  else if (o && typeof o === "object") {
    // Same rule as speakWord() in app.js.
    if (o.t && o.n) texts.add(o.t.replace(/\s*\/\s*/g, ", ").replace(/\s*\.\.\.\s*/g, ", "));
    Object.values(o).forEach(walk);
  }
})(global.LANGS["de-en"]);
for (const [inf, , opt] of V.VERBS) for (const t of Object.keys(V.TENSES)) for (const f of V.conjugate(inf, opt, t)) texts.add(f);
console.log(JSON.stringify([...texts]));
