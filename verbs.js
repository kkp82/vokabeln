// Spanish conjugation for the verb trainer. Regular rules plus the common irregular verbs.
(function (root) {
  const PERSONS = ["yo", "tú", "él/ella/usted", "nosotros", "vosotros", "ellos/ellas/ustedes"];
  const TENSES = {
    presente: { name: "Presente", de: "Gegenwart", why: "Was jetzt, normalerweise oder immer so ist." },
    indefinido: { name: "Indefinido", de: "Vergangenheit (abgeschlossen)", why: "Einmal passiert und abgeschlossen, oft mit genauer Zeitangabe." },
    imperfecto: { name: "Imperfecto", de: "Vergangenheit (Gewohnheit, Hintergrund)", why: "Gewohnheit, Zustand oder Hintergrund in der Vergangenheit." },
    perfecto: { name: "Perfecto", de: "Perfekt (he + Partizip)", why: "Vergangen, aber noch mit Bezug zu jetzt (heute, schon, noch nie)." },
    futuro: { name: "Futuro", de: "Zukunft", why: "Vorhersage, Plan oder Versprechen für später." },
    condicional: { name: "Condicional", de: "Konditional (würde)", why: "Was wäre oder was man tun würde, auch für höfliche Bitten." },
    subjuntivo: { name: "Subjuntivo presente", de: "Subjunktiv (dass …)", why: "Nach Wunsch, Zweifel, Gefühl oder Zweck, meist hinter „que“." },
    gerundio: { name: "Estar + gerundio", de: "Verlaufsform (gerade dabei sein)", why: "Passiert genau in diesem Moment oder gerade in dieser Zeit." },
    imperativo: { name: "Imperativo", de: "Befehlsform (Komm!)", why: "Aufforderung an jemanden. Pronomen hängen hinten dran." },
    imperativoNeg: { name: "Imperativo negativo", de: "Verneinte Befehlsform (Komm nicht!)", why: "Verbot oder Abraten: no + Subjuntivo. Pronomen stehen davor." },
    pluscuam: { name: "Pluscuamperfecto", de: "Vorvergangenheit (hatte getan)", why: "Was schon vor etwas anderem in der Vergangenheit passiert war: había + Partizip." },
    condPerf: { name: "Condicional perfecto", de: "Konditional der Vergangenheit (hätte getan)", why: "Was hätte sein können, aber nicht so war: habría + Partizip." },
    subjPerf: { name: "Subjuntivo perfecto", de: "Subjunktiv Perfekt (getan habe)", why: "Subjuntivo für etwas, das dann schon abgeschlossen ist: haya + Partizip." },
    subjImp: { name: "Subjuntivo imperfecto", de: "Subjunktiv Vergangenheit (wenn ich täte)", why: "Unwahrscheinliche Bedingung nach „si“ oder Wunsch in der Vergangenheit. Aus der ellos-Form des Indefinido: tuvieron, tuviera." },
    subjPluscuam: { name: "Subjuntivo pluscuamperfecto", de: "Subjunktiv Vorvergangenheit (wenn ich getan hätte)", why: "Unerfüllte Bedingung in der Vergangenheit, meist nach „si“: hubiera + Partizip." },
  };
  // The imperative has no yo-form and addresses usted/ustedes directly.
  const IMP_PERSONS = ["", "tú", "usted", "nosotros", "vosotros", "ustedes"];
  const isImp = (tense) => tense === "imperativo" || tense === "imperativoNeg";

  // [infinitive, German, options]
  //   stem: present stem change "ie" | "ue" | "i" | "uе(jugar)"
  //   yo: irregular present yo-form; pret: strong preterite stem; fut: future stem; part: participle
  //   full: tense -> six forms that override everything
  //   refl: reflexive verb (the infinitive ends in -se); imp: irregular tú-imperative; impNos: nosotros-imperative
  //   not: tenses that are not practised because hardly anyone says them
  const NO_CMD = ["imperativo", "imperativoNeg"], NO_CMD_GER = [...NO_CMD, "gerundio"];
  const VERBS = [
    ["ser", "sein (Wesen)", { imp: "sé", not: ["gerundio"], full: {
      presente: ["soy", "eres", "es", "somos", "sois", "son"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
      subjuntivo: ["sea", "seas", "sea", "seamos", "seáis", "sean"] } }],
    ["estar", "sein (Zustand, Ort)", { not: ["imperativo", "gerundio"], pret: "estuv", full: {
      presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
      subjuntivo: ["esté", "estés", "esté", "estemos", "estéis", "estén"] } }],
    ["ir", "gehen; fahren", { imp: "ve", impNos: "vamos", not: ["gerundio"], full: {
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      subjuntivo: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"] } }],
    ["haber", "haben (Hilfsverb)", { not: NO_CMD_GER, pret: "hub", fut: "habr", full: {
      presente: ["he", "has", "ha", "hemos", "habéis", "han"],
      subjuntivo: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"] } }],
    ["tener", "haben (besitzen)", { imp: "ten", not: ["gerundio"], stem: "ie", yo: "tengo", pret: "tuv", fut: "tendr" }],
    ["hacer", "machen; tun", { imp: "haz", yo: "hago", pret: "hic", fut: "har", part: "hecho" }],
    ["poder", "können", { not: NO_CMD_GER, stem: "ue", pret: "pud", fut: "podr" }],
    ["decir", "sagen", { imp: "di", stem: "i", yo: "digo", pret: "dij", fut: "dir", part: "dicho" }],
    ["querer", "wollen; lieben", { not: NO_CMD_GER, stem: "ie", pret: "quis", fut: "querr" }],
    ["saber", "wissen", { not: NO_CMD_GER, yo: "sé", pret: "sup", fut: "sabr", subj: "sep" }],
    ["poner", "setzen; stellen; legen", { imp: "pon", yo: "pongo", pret: "pus", fut: "pondr", part: "puesto" }],
    ["venir", "kommen", { imp: "ven", not: ["gerundio"], stem: "ie", yo: "vengo", pret: "vin", fut: "vendr" }],
    ["dar", "geben", { full: {
      presente: ["doy", "das", "da", "damos", "dais", "dan"],
      indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
      subjuntivo: ["dé", "des", "dé", "demos", "deis", "den"] } }],
    ["ver", "sehen", { yo: "veo", part: "visto", full: {
      presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
      indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"] } }],
    ["salir", "ausgehen; hinausgehen", { imp: "sal", yo: "salgo", fut: "saldr" }],
    ["traer", "bringen (her)", { yo: "traigo", pret: "traj" }],
    ["conocer", "kennen", { not: NO_CMD_GER, yo: "conozco" }],
    ["oír", "hören", { yo: "oigo", full: {
      presente: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
      indefinido: ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"] } }],
    ["pedir", "bitten; bestellen", { stem: "i" }],
    ["dormir", "schlafen", { stem: "ue" }],
    ["sentir", "fühlen", { not: NO_CMD, stem: "ie" }],
    ["seguir", "folgen; weitermachen", { stem: "i", yo: "sigo" }],
    ["jugar", "spielen", { stem: "ue" }],
    ["volver", "zurückkommen", { stem: "ue", part: "vuelto" }],
    ["pensar", "denken", { stem: "ie" }],
    ["empezar", "anfangen", { stem: "ie" }],
    ["encontrar", "finden", { not: NO_CMD, stem: "ue" }],
    ["entender", "verstehen", { not: NO_CMD_GER, stem: "ie" }],
    ["perder", "verlieren", { not: ["imperativo"], stem: "ie" }],
    ["recordar", "sich erinnern", { stem: "ue" }],
    ["leer", "lesen", {}], ["creer", "glauben", { not: ["gerundio"] }],
    ["escribir", "schreiben", { part: "escrito" }],
    ["abrir", "öffnen", { part: "abierto" }],
    ["llegar", "ankommen", {}], ["buscar", "suchen", {}],
    ["hablar", "sprechen", {}], ["trabajar", "arbeiten", {}], ["vivir", "leben; wohnen", {}],
    ["comer", "essen", {}], ["beber", "trinken", {}], ["tomar", "nehmen; trinken", {}],
    ["llevar", "tragen; bringen", {}], ["mirar", "anschauen", {}], ["esperar", "warten; hoffen", {}],
    ["necesitar", "brauchen", { not: NO_CMD_GER }], ["entrar", "hineingehen", {}], ["terminar", "beenden", {}],
    ["aprender", "lernen", {}], ["comprar", "kaufen", {}], ["escuchar", "zuhören", {}],
    ["levantarse", "aufstehen", { refl: true }],
    ["despertarse", "aufwachen", { refl: true, stem: "ie" }],
    ["ducharse", "(sich) duschen", { refl: true }],
    ["lavarse", "sich waschen", { refl: true }],
    ["vestirse", "sich anziehen", { refl: true, stem: "i" }],
    ["ponerse", "anziehen (Kleidung); werden", { refl: true, yo: "pongo", pret: "pus", fut: "pondr", part: "puesto", imp: "pon" }],
    ["sentarse", "sich setzen", { refl: true, stem: "ie" }],
    ["acostarse", "ins Bett gehen", { refl: true, stem: "ue" }],
    ["quedarse", "bleiben", { refl: true }],
    ["irse", "weggehen", { refl: true, imp: "ve", impNos: "vamos", not: ["gerundio"], full: {
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      subjuntivo: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"] } }],
    ["llamarse", "heißen", { refl: true, not: NO_CMD_GER }],
    ["sentirse", "sich fühlen", { refl: true, stem: "ie", not: ["imperativo"] }],
    ["acordarse", "sich erinnern (de: an)", { refl: true, stem: "ue" }],
    ["divertirse", "Spaß haben", { refl: true, stem: "ie" }],
    ["preocuparse", "sich Sorgen machen", { refl: true }],
    ["ayudar", "helfen", {}], ["deber", "müssen; sollen; schulden", { not: NO_CMD_GER }], ["acabar", "beenden; (de) gerade getan haben", {}],
    ["conducir", "fahren (Auto)", { yo: "conduzco", pret: "conduj" }],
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
  const ESTAR = ["estoy", "estás", "está", "estamos", "estáis", "están"];
  const REFL = ["me", "te", "se", "nos", "os", "se"];
  const HABER = ["he", "has", "ha", "hemos", "habéis", "han"];
  // haber + participle: the forms of haber for each compound tense
  const COMPOUND = {
    perfecto: HABER,
    pluscuam: ["había", "habías", "había", "habíamos", "habíais", "habían"],
    condPerf: ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"],
    subjPerf: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
    subjPluscuam: ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"],
  };
  const toSe = (s) => s.replace(/r(a|as|ais|an)$/, (m, e) => "s" + e.replace("a", "e")).replace(/ramos$/, "semos"); // tuviera -> tuviese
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
  const vowel = (s) => /[aeiouáéíóú]$/.test(s) && !/[gq]u$/.test(s); // the u in segu- is silent

  // Put the accent on the stressed (second to last) syllable, needed once a pronoun is attached: levanta -> levánta(te)
  function stress(word) {
    if (/[áéíóú]/.test(word)) return word;
    // The u in que/qui/gue/gui is silent, so hide it before looking for vowel groups.
    const w = word.replace(/([qg])u(?=[ei])/g, "$1_"), groups = [...w.matchAll(/[aeiou]+/g)];
    if (groups.length < 2) return word;
    const g = groups[groups.length - 2], strong = g[0].search(/[aeo]/), i = g.index + (strong < 0 ? g[0].length - 1 : strong);
    return word.slice(0, i) + { a: "á", e: "é", i: "í", o: "ó", u: "ú" }[word[i]] + word.slice(i + 1);
  }
  // Is this tense practised for this verb?
  const has = (v, tense) => !(v[2].not || []).includes(tense);

  function reflexive(inf, opt, tense) {
    const base = inf.slice(0, -2), o = { ...opt, refl: false };
    const f = conjugate(base, o, tense);
    if (tense === "imperativoNeg") return f.map((x, i) => (x ? "no " + REFL[i] + x.slice(2) : ""));
    if (tense !== "imperativo") return f.map((x, i) => REFL[i] + " " + x);
    return f.map((x, i) => {
      if (!x) return "";
      if (i === 3) return stress(x).slice(0, -1) + "nos"; // levantemos + nos -> levantémonos
      if (i === 4) return base === "ir" ? "idos" : x.slice(0, -1).replace(/i$/, "í") + "os"; // levantad + os -> levantaos
      return stress(x) + REFL[i];
    });
  }
  // Other correct ways to say the same form.
  function alternatives(inf, opt, tense, person) {
    if (tense === "gerundio" && opt.refl) {
      const g = gerund(inf.slice(0, -2), { ...opt, refl: false });
      return [ESTAR[person] + " " + g.replace(/ando$/, "ándo").replace(/endo$/, "éndo") + REFL[person]];
    }
    const form = () => conjugate(inf, opt, tense)[person];
    if (tense === "subjImp") return [toSe(form())];
    if (tense === "subjPluscuam") return [form().replace(/hub\S+/, toSe)];
    if (tense === "condPerf") return [form().replace(/habr\S+/, COMPOUND.subjPluscuam[person])]; // "hubiera ido" is just as good
    if (inf === "irse" && tense === "imperativo" && person === 3) return ["vayámonos"];
    if (inf === "irse" && tense === "imperativo" && person === 4) return ["iros"];
    if (inf === "ir" && tense === "imperativo" && person === 3) return ["vayamos"];
    return [];
  }

  function conjugate(inf, opt, tense) {
    if (opt.refl) return reflexive(inf, opt, tense);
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
      case "perfecto": case "pluscuam": case "condPerf": case "subjPerf": case "subjPluscuam":
        return COMPOUND[tense].map((h) => h + " " + participle(inf, opt));
      case "subjImp": {
        // From the ellos-form of the indefinido: tuvieron -> tuviera, tuviéramos
        const b = conjugate(inf, opt, "indefinido")[5].slice(0, -3);
        return ["ra", "ras", "ra", "ramos", "rais", "ran"].map((e, i) => (i === 3 ? b.slice(0, -1) + { a: "á", e: "é" }[b.slice(-1)] : b) + e);
      }
      case "gerundio":
        return ESTAR.map((e) => e + " " + gerund(inf, opt));
      case "imperativo": {
        const sub = conjugate(inf, opt, "subjuntivo");
        return ["", opt.imp || conjugate(inf, opt, "presente")[2], sub[2], opt.impNos || sub[3], inf.slice(0, -1) + "d", sub[5]];
      }
      case "imperativoNeg":
        return conjugate(inf, opt, "subjuntivo").map((f, i) => (i ? "no " + f : ""));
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

  function gerund(inf, opt) {
    const cls = inf.slice(-2).replace("í", "i"), stem = inf.slice(0, -2);
    if (cls === "ar") return stem + "ando";
    if (!stem || vowel(stem)) return stem + "yendo"; // yendo, leyendo
    return (cls === "ir" && opt.stem ? weakChange(stem) : stem) + "iendo"; // durmiendo, pidiendo
  }

  // Which forms of this verb look exactly like the typed word? Same person first, then same tense.
  function identify(v, typed, tense, person) {
    const t = typed.toLowerCase().trim(), hits = [];
    for (const k of Object.keys(TENSES)) {
      if (!has(v, k)) continue;
      conjugate(v[0], v[2], k).forEach((f, p) => { if (f && f.replace(/^no /, "") === t) hits.push({ tense: k, person: p }); });
    }
    const score = (h) => (h.person === person ? 2 : 0) + (h.tense === tense ? 1 : 0);
    return hits.sort((a, b) => score(b) - score(a))[0] || null;
  }

  const personName = (tense, p) => (isImp(tense) ? IMP_PERSONS : PERSONS)[p];
  const api = { PERSONS, TENSES, VERBS, conjugate, participle, gerund, has, alternatives, identify, isImp, personName };
  if (typeof module !== "undefined") module.exports = api;
  else root.VERBS = api;
})(typeof window !== "undefined" ? window : globalThis);
