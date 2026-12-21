// German conjugation for the verb trainer. Regular (weak) rules plus the common strong, mixed,
// modal and separable verbs.
(function (root) {
  const PERSONS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
  const TENSES = {
    praesens: { name: "Präsens", help: "Present tense (I do / I am doing)" },
    praeteritum: { name: "Präteritum", help: "Simple past (mostly written German; sein, haben and modals are common in speech)" },
    perfekt: { name: "Perfekt", help: "Spoken past (haben/sein + participle)" },
    futur: { name: "Futur I", help: "Future (werden + infinitive)" },
    konjunktiv2: { name: "Konjunktiv II", help: "Would … (würde + infinitive; sein, haben, werden, modals and wissen have their own forms: wäre, hätte, könnte …)" },
  };

  // [infinitive, English, options]
  //   pres: changed stem for du / er (e.g. "gib" → gibst, gibt)
  //   pret: 1st person simple past ("gab" strong, "brachte" mixed)
  //   part: past participle; aux: "sein" (default haben)
  //   sep: separable prefix ("an" → fange an, angefangen)
  //   k2: Konjunktiv II stem form ("gäbe"); without it the würde-form is used
  //   full: tense -> six forms that override everything
  const VERBS = [
    ["sein", "to be", { aux: "sein", part: "gewesen", full: {
      konjunktiv2: ["wäre", "wärst", "wäre", "wären", "wärt", "wären"],
      praesens: ["bin", "bist", "ist", "sind", "seid", "sind"],
      praeteritum: ["war", "warst", "war", "waren", "wart", "waren"] } }],
    ["haben", "to have", { part: "gehabt", pret: "hatte", k2: "hätte", full: {
      praesens: ["habe", "hast", "hat", "haben", "habt", "haben"] } }],
    ["werden", "to become", { aux: "sein", part: "geworden", k2: "würde", full: {
      praesens: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
      praeteritum: ["wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"] } }],
    ["können", "can; to be able to", { pret: "konnte", part: "gekonnt", k2: "könnte", full: {
      praesens: ["kann", "kannst", "kann", "können", "könnt", "können"] } }],
    ["müssen", "must; to have to", { pret: "musste", part: "gemusst", k2: "müsste", full: {
      praesens: ["muss", "musst", "muss", "müssen", "müsst", "müssen"] } }],
    ["wollen", "to want", { pret: "wollte", part: "gewollt", k2: "wollte", full: {
      praesens: ["will", "willst", "will", "wollen", "wollt", "wollen"] } }],
    ["sollen", "should; to be supposed to", { pret: "sollte", part: "gesollt", k2: "sollte", full: {
      praesens: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"] } }],
    ["dürfen", "may; to be allowed to", { pret: "durfte", part: "gedurft", k2: "dürfte", full: {
      praesens: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"] } }],
    ["mögen", "to like", { pret: "mochte", part: "gemocht", k2: "möchte", full: {
      praesens: ["mag", "magst", "mag", "mögen", "mögt", "mögen"] } }],
    ["wissen", "to know (facts)", { pret: "wusste", part: "gewusst", k2: "wüsste", full: {
      praesens: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"] } }],
    ["machen", "to do; to make", {}],
    ["sagen", "to say", {}],
    ["gehen", "to go; to walk", { pret: "ging", part: "gegangen", aux: "sein" }],
    ["kommen", "to come", { pret: "kam", part: "gekommen", aux: "sein" }],
    ["sehen", "to see", { pres: "sieh", pret: "sah", part: "gesehen" }],
    ["geben", "to give", { pres: "gib", pret: "gab", part: "gegeben" }],
    ["nehmen", "to take", { pret: "nahm", part: "genommen", full: {
      praesens: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"] } }],
    ["finden", "to find", { pret: "fand", part: "gefunden" }],
    ["denken", "to think", { pret: "dachte", part: "gedacht" }],
    ["bringen", "to bring", { pret: "brachte", part: "gebracht" }],
    ["kennen", "to know (people, places)", { pret: "kannte", part: "gekannt" }],
    ["fahren", "to drive; to go (by vehicle)", { pres: "fähr", pret: "fuhr", part: "gefahren", aux: "sein" }],
    ["essen", "to eat", { pres: "iss", pret: "aß", part: "gegessen" }],
    ["trinken", "to drink", { pret: "trank", part: "getrunken" }],
    ["sprechen", "to speak", { pres: "sprich", pret: "sprach", part: "gesprochen" }],
    ["lesen", "to read", { pres: "lies", pret: "las", part: "gelesen" }],
    ["schreiben", "to write", { pret: "schrieb", part: "geschrieben" }],
    ["schlafen", "to sleep", { pres: "schläf", pret: "schlief", part: "geschlafen" }],
    ["laufen", "to run; to walk", { pres: "läuf", pret: "lief", part: "gelaufen", aux: "sein" }],
    ["bleiben", "to stay", { pret: "blieb", part: "geblieben", aux: "sein" }],
    ["helfen", "to help", { pres: "hilf", pret: "half", part: "geholfen" }],
    ["arbeiten", "to work", {}],
    ["spielen", "to play", {}],
    ["lernen", "to learn; to study", {}],
    ["wohnen", "to live (reside)", {}],
    ["kaufen", "to buy", {}],
    ["fragen", "to ask", {}],
    ["antworten", "to answer", {}],
    ["warten", "to wait", {}],
    ["reisen", "to travel", { aux: "sein" }],
    ["tanzen", "to dance", {}],
    ["heißen", "to be called", { pret: "hieß", part: "geheißen" }],
    ["halten", "to hold; to stop", { pres: "hält", pret: "hielt", part: "gehalten" }],
    ["stehen", "to stand", { pret: "stand", part: "gestanden" }],
    ["liegen", "to lie (be lying)", { pret: "lag", part: "gelegen" }],
    ["sitzen", "to sit", { pret: "saß", part: "gesessen" }],
    ["tragen", "to carry; to wear", { pres: "träg", pret: "trug", part: "getragen" }],
    ["treffen", "to meet", { pres: "triff", pret: "traf", part: "getroffen" }],
    ["vergessen", "to forget", { pres: "vergiss", pret: "vergaß", part: "vergessen" }],
    ["verstehen", "to understand", { pret: "verstand", part: "verstanden" }],
    ["beginnen", "to begin", { pret: "begann", part: "begonnen" }],
    ["besuchen", "to visit", {}],
    ["erklären", "to explain", {}],
    ["studieren", "to study (at college)", {}],
    ["öffnen", "to open", {}],
    ["ändern", "to change", {}],
    ["anfangen", "to start; to begin", { sep: "an", pres: "fäng", pret: "fing", part: "gefangen" }],
    ["aufstehen", "to get up", { sep: "auf", pret: "stand", part: "gestanden", aux: "sein" }],
    ["einkaufen", "to go shopping", { sep: "ein" }],
    ["anrufen", "to call (phone)", { sep: "an", pret: "rief", part: "gerufen" }],
    ["mitkommen", "to come along", { sep: "mit", pret: "kam", part: "gekommen", aux: "sein" }],
    ["fernsehen", "to watch TV", { sep: "fern", pres: "sieh", pret: "sah", part: "gesehen" }],
  ];

  const INSEP = /^(be|emp|ent|er|ge|miss|ver|zer)/;
  const add = (stem, end) => stem + end;
  // Stems like arbeit-, red-, öffn-, rechn- take an extra e before -st / -t.
  const needsE = (stem) => /[td]$/.test(stem) || /[^aeiouäöülrhmn][mn]$/.test(stem);
  const sibilant = (stem) => /(s|ß|z|x)$/.test(stem);

  function base(inf, opt) { return opt.sep ? inf.slice(opt.sep.length) : inf; }
  function stemOf(v) { return v.endsWith("en") ? v.slice(0, -2) : v.slice(0, -1); }

  function present(v, opt) {
    const st = stemOf(v);
    if (/(el|er)n$/.test(v) && !v.endsWith("en")) {
      // sammeln, ändern: ich samm(e)le / ändere
      const ich = /eln$/.test(v) ? v.slice(0, -3) + "le" : v.slice(0, -1) + "e";
      return [ich, st + "st", st + "t", v, st + "t", v];
    }
    const e = needsE(st) ? "e" : "";
    const ch = opt.pres || st;
    let du, er;
    if (opt.pres) {
      du = sibilant(ch) ? ch + "t" : /t$/.test(ch) ? ch + "st" : ch + "st";
      er = /t$/.test(ch) ? ch : ch + "t";
    } else {
      du = sibilant(st) ? st + e + "t" : st + e + "st";
      er = st + e + "t";
    }
    return [st + "e", du, er, v, st + e + "t", v];
  }
  function preterite(v, opt) {
    let p = opt.pret;
    if (!p) { const st = stemOf(v); p = st + (needsE(st) ? "ete" : "te"); }
    if (p.endsWith("e")) return [p, p + "st", p, p + "n", p + "t", p + "n"];
    const du = /[dt]$/.test(p) || sibilant(p) ? p + "est" : p + "st";
    const ihr = /[dt]$/.test(p) ? p + "et" : p + "t";
    return [p, du, p, p + "en", ihr, p + "en"];
  }
  function participle(inf, opt) {
    const v = base(inf, opt);
    let p = opt.part;
    if (!p) {
      const st = stemOf(v);
      const ge = INSEP.test(v) || /ieren$/.test(v) ? "" : "ge";
      p = ge + st + (needsE(st) ? "et" : "t");
    }
    return (opt.sep || "") + p;
  }
  const AUX = {
    haben: ["habe", "hast", "hat", "haben", "habt", "haben"],
    sein: ["bin", "bist", "ist", "sind", "seid", "sind"],
    werden: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
    wuerde: ["würde", "würdest", "würde", "würden", "würdet", "würden"],
  };
  function conjugate(inf, opt, tense) {
    opt = opt || {};
    const sep = opt.sep ? " " + opt.sep : "";
    if (opt.full && opt.full[tense]) return opt.full[tense].map((f) => f + sep);
    const v = base(inf, opt);
    switch (tense) {
      case "praesens": return present(v, opt).map((f) => f + sep);
      case "praeteritum": return preterite(v, opt).map((f) => f + sep);
      case "perfekt": { const p = participle(inf, opt); return AUX[opt.aux === "sein" ? "sein" : "haben"].map((a) => a + " " + p); }
      case "futur": return AUX.werden.map((a) => a + " " + inf);
      case "konjunktiv2": {
        if (opt.k2) { const k = opt.k2; return [k, k + "st", k, k + "n", k + "t", k + "n"].map((f) => f + sep); }
        return AUX.wuerde.map((a) => a + " " + inf);
      }
    }
    return [];
  }

  const lang = "de", DEFAULT = ["praesens", "praeteritum", "perfekt"];
  const PRONOUN_RE = /^(ich|du|er|sie|es|man|wir|ihr)\s+/i;
  const api = { lang, DEFAULT, PERSONS, TENSES, VERBS, conjugate, participle, PRONOUN_RE };
  if (typeof module !== "undefined") module.exports = api;
  else root.VERBS = api;
})(typeof window !== "undefined" ? window : globalThis);
