// Spanish conjugation for the verb trainer. Regular rules plus the common irregular verbs.
(function (root) {
  const PERSONS = ["yo", "tú", "él/ella/usted", "nosotros", "vosotros", "ellos/ellas/ustedes"];
  const TENSES = {
    presente: { name: "Presente", de: "Gegenwart" },
    indefinido: { name: "Indefinido", de: "Vergangenheit (abgeschlossen)" },
    imperfecto: { name: "Imperfecto", de: "Vergangenheit (Gewohnheit, Hintergrund)" },
    perfecto: { name: "Perfecto", de: "Perfekt (he + Partizip)" },
    futuro: { name: "Futuro", de: "Zukunft" },
    condicional: { name: "Condicional", de: "Konditional (würde)" },
    subjuntivo: { name: "Subjuntivo presente", de: "Subjunktiv (dass …)" },
  };

  // [infinitive, German, options]
  //   stem: present stem change "ie" | "ue" | "i" | "uе(jugar)"
  //   yo: irregular present yo-form; pret: strong preterite stem; fut: future stem; part: participle
  //   full: tense -> six forms that override everything
  const VERBS = [
    ["ser", "sein (Wesen)", { full: {
      presente: ["soy", "eres", "es", "somos", "sois", "son"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
      subjuntivo: ["sea", "seas", "sea", "seamos", "seáis", "sean"] } }],
    ["estar", "sein (Zustand, Ort)", { pret: "estuv", full: {
      presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
      subjuntivo: ["esté", "estés", "esté", "estemos", "estéis", "estén"] } }],
    ["ir", "gehen; fahren", { full: {
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      subjuntivo: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"] } }],
    ["haber", "haben (Hilfsverb)", { pret: "hub", fut: "habr", full: {
      presente: ["he", "has", "ha", "hemos", "habéis", "han"],
      subjuntivo: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"] } }],
    ["tener", "haben (besitzen)", { stem: "ie", yo: "tengo", pret: "tuv", fut: "tendr" }],
    ["hacer", "machen; tun", { yo: "hago", pret: "hic", fut: "har", part: "hecho" }],
    ["poder", "können", { stem: "ue", pret: "pud", fut: "podr" }],
    ["decir", "sagen", { stem: "i", yo: "digo", pret: "dij", fut: "dir", part: "dicho" }],
    ["querer", "wollen; lieben", { stem: "ie", pret: "quis", fut: "querr" }],
    ["saber", "wissen", { yo: "sé", pret: "sup", fut: "sabr", subj: "sep" }],
    ["poner", "setzen; stellen; legen", { yo: "pongo", pret: "pus", fut: "pondr", part: "puesto" }],
    ["venir", "kommen", { stem: "ie", yo: "vengo", pret: "vin", fut: "vendr" }],
    ["dar", "geben", { full: {
      presente: ["doy", "das", "da", "damos", "dais", "dan"],
      indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
      subjuntivo: ["dé", "des", "dé", "demos", "deis", "den"] } }],
    ["ver", "sehen", { yo: "veo", part: "visto", full: {
      presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
      indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"] } }],
    ["salir", "ausgehen; hinausgehen", { yo: "salgo", fut: "saldr" }],
    ["traer", "bringen (her)", { yo: "traigo", pret: "traj" }],
    ["conocer", "kennen", { yo: "conozco" }],
    ["oír", "hören", { yo: "oigo", full: {
      presente: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
      indefinido: ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"] } }],
    ["pedir", "bitten; bestellen", { stem: "i" }],
    ["dormir", "schlafen", { stem: "ue" }],
    ["sentir", "fühlen", { stem: "ie" }],
    ["seguir", "folgen; weitermachen", { stem: "i", yo: "sigo" }],
    ["jugar", "spielen", { stem: "ue" }],
    ["volver", "zurückkommen", { stem: "ue", part: "vuelto" }],
    ["pensar", "denken", { stem: "ie" }],
    ["empezar", "anfangen", { stem: "ie" }],
    ["encontrar", "finden", { stem: "ue" }],
    ["entender", "verstehen", { stem: "ie" }],
    ["perder", "verlieren", { stem: "ie" }],
    ["recordar", "sich erinnern", { stem: "ue" }],
    ["leer", "lesen", {}], ["creer", "glauben", {}],
    ["escribir", "schreiben", { part: "escrito" }],
    ["abrir", "öffnen", { part: "abierto" }],
    ["llegar", "ankommen", {}], ["buscar", "suchen", {}],
    ["hablar", "sprechen", {}], ["trabajar", "arbeiten", {}], ["vivir", "leben; wohnen", {}],
    ["comer", "essen", {}], ["beber", "trinken", {}], ["tomar", "nehmen; trinken", {}],
    ["llevar", "tragen; bringen", {}], ["mirar", "anschauen", {}], ["esperar", "warten; hoffen", {}],
    ["necesitar", "brauchen", {}], ["entrar", "hineingehen", {}], ["terminar", "beenden", {}],
    ["aprender", "lernen", {}], ["comprar", "kaufen", {}], ["escuchar", "zuhören", {}],
  ];

  const END = {
    ar: { presente: ["o", "as", "a", "amos", "áis", "an"], imperfecto: ["aba", "abas", "aba", "ábamos", "abais", "aban"],
      indefinido: ["é", "aste", "ó", "amos", "asteis", "aron"], subjuntivo: ["e", "es", "e", "emos", "éis", "en"] },
    er: { presente: ["o", "es", "e", "emos", "éis", "en"], imperfecto: ["ía", "ías", "ía", "íamos", "íais", "ían"],
      indefinido: ["í", "iste", "ió", "imos", "isteis", "ieron"], subjuntivo: ["a", "as", "a", "amos", "áis", "an"] },
    ir: { presente: ["o", "es", "e", "imos", "ís", "en"], imperfecto: ["ía", "ías", "ía", "íamos", "íais", "ían"],
      indefinido: ["í", "iste", "ió", "imos", "isteis", "ieron"], subjuntivo: ["a", "as", "a", "amos", "áis", "an"] },
  };
  const FUT = ["é", "ás", "á", "emos", "éis", "án"];
  const COND = ["ía", "ías", "ía", "íamos", "íais", "ían"];
  const HABER = ["he", "has", "ha", "hemos", "habéis", "han"];
  const STRONG = ["e", "iste", "o", "imos", "isteis", "ieron"];

  // Change the last stem vowel: pensar -> piens-, poder -> pued-, pedir -> pid-, jugar -> jueg-
  function changeStem(stem, kind) {
    const from = kind === "ie" ? "e" : kind === "i" ? "e" : stem.endsWith("ug") || stem === "jug" ? "u" : "o";
    const to = kind === "ie" ? "ie" : kind === "i" ? "i" : "ue";
    const i = stem.lastIndexOf(from);
    return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + 1);
  }
  // -ir stem-changers change e>i and o>u in some preterite/subjunctive forms.
  function weakChange(stem) {
    const ie = stem.lastIndexOf("e"), io = stem.lastIndexOf("o");
    const i = Math.max(ie, io);
    return i < 0 ? stem : stem.slice(0, i) + (stem[i] === "e" ? "i" : "u") + stem.slice(i + 1);
  }
  const vowel = (s) => /[aeiouáéíóú]$/.test(s);

  function conjugate(inf, opt, tense) {
    if (opt.full && opt.full[tense]) return opt.full[tense].slice();
    const cls = inf.slice(-2).replace("í", "i");
    const stem = inf.slice(0, -2);
    const boot = [0, 1, 2, 5]; // forms that take the present stem change
    let out;
    switch (tense) {
      case "presente":
        out = END[cls].presente.map((e, i) => (opt.stem && boot.includes(i) ? changeStem(stem, opt.stem) : stem) + e);
        if (opt.yo) out[0] = opt.yo;
        return out;
      case "imperfecto":
        return END[cls].imperfecto.map((e) => stem + e);
      case "indefinido": {
        if (opt.pret) {
          const p = opt.pret;
          return STRONG.map((e, i) => {
            if (i === 2 && p === "hic") return "hizo";
            if (i === 5 && p.endsWith("j")) return p + "eron";
            return p + e;
          });
        }
        out = END[cls].indefinido.map((e) => stem + e);
        // leer/creer/caer: leyó, leyeron
        if (cls !== "ar" && vowel(stem)) { out[2] = stem + "yó"; out[5] = stem + "yeron"; out[1] = stem + "íste"; out[3] = stem + "ímos"; out[4] = stem + "ísteis"; }
        if (cls === "ir" && opt.stem) { out[2] = weakChange(stem) + "ió"; out[5] = weakChange(stem) + "ieron"; }
        if (cls === "ar") {
          if (stem.endsWith("c")) out[0] = stem.slice(0, -1) + "qué";
          if (stem.endsWith("g")) out[0] = stem + "ué";
          if (stem.endsWith("z")) out[0] = stem.slice(0, -1) + "cé";
        }
        return out;
      }
      case "futuro":
        return FUT.map((e) => (opt.fut || inf.replace("í", "i")) + e);
      case "condicional":
        return COND.map((e) => (opt.fut || inf.replace("í", "i")) + e);
      case "perfecto":
        return HABER.map((h) => h + " " + participle(inf, opt));
      case "subjuntivo": {
        // From the yo-form of the present: tengo -> teng-, pienso -> piens-
        const yo = opt.subj ? null : conjugate(inf, { ...opt, full: null }, "presente")[0];
        let base = opt.subj || yo.slice(0, -1);
        const ends = END[cls].subjuntivo;
        out = ends.map((e, i) => {
          let b = base;
          // nosotros/vosotros go back to the normal stem (with the -ir weak change)
          if ((i === 3 || i === 4) && opt.stem && !opt.yo) b = cls === "ir" ? weakChange(stem) : stem;
          if (cls === "ar") {
            if (b.endsWith("c")) b = b.slice(0, -1) + "qu";
            else if (b.endsWith("g")) b = b + "u";
            else if (b.endsWith("z")) b = b.slice(0, -1) + "c";
          }
          return b + e;
        });
        return out;
      }
    }
  }
  function participle(inf, opt) {
    if (opt.part) return opt.part;
    const cls = inf.slice(-2).replace("í", "i"), stem = inf.slice(0, -2);
    if (cls === "ar") return stem + "ado";
    return stem + (vowel(stem) ? "ído" : "ido");
  }

  const api = { PERSONS, TENSES, VERBS, conjugate, participle };
  if (typeof module !== "undefined") module.exports = api;
  else root.VERBS = api;
})(typeof window !== "undefined" ? window : globalThis);
