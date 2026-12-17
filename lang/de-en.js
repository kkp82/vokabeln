// German for English speakers (starter deck; extend the same way as es-de)
(window.LANGS = window.LANGS || {})["de-en"] = {
  id: "de-en",
  title: "Learn German",
  ui: "en",
  target: { code: "de", name: "German", tts: "de-DE",
    articles: { m: "der", f: "die", n: "das" },
    articleWords: ["der", "die", "das", "ein", "eine"],
    chars: ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"] },
  native: { code: "en", name: "English", articleWords: ["the", "a", "an"] },
  deckName: "Starter 40",
  guessGender(word) {
    const w = word.toLowerCase();
    const rules = [
      [/(ung|heit|keit|schaft|ion|tät|ik|ie|ei)$/, "f"],
      [/(chen|lein|ment|um|tum)$/, "n"],
      [/(er|ling|ig|or|ismus)$/, "m"],
      [/e$/, "f"]
    ];
    for (const [re, g] of rules) { const m = w.match(re); if (m) return [g, "-" + m[0], re.source.startsWith("(ung") || re.source.startsWith("(chen")]; }
    return ["m", "", false];
  },
  deck: [
    {"t":"und","n":"and","pos":"conj"},{"t":"sein","n":"to be","pos":"v"},{"t":"haben","n":"to have","pos":"v"},
    {"t":"werden","n":"to become","pos":"v"},{"t":"können","n":"can; to be able to","pos":"v"},{"t":"müssen","n":"must; to have to","pos":"v"},
    {"t":"sagen","n":"to say","pos":"v"},{"t":"machen","n":"to do; to make","pos":"v"},{"t":"gehen","n":"to go","pos":"v"},
    {"t":"kommen","n":"to come","pos":"v"},{"t":"sehen","n":"to see","pos":"v"},{"t":"geben","n":"to give","pos":"v","note":"es gibt = there is"},
    {"t":"nicht","n":"not","pos":"adv"},{"t":"auch","n":"also; too","pos":"adv"},{"t":"noch","n":"still; yet","pos":"adv"},
    {"t":"heute","n":"today","pos":"adv"},{"t":"immer","n":"always","pos":"adv"},{"t":"gut","n":"good; well","pos":"adj"},
    {"t":"groß","n":"big; tall","pos":"adj"},{"t":"klein","n":"small","pos":"adj"},{"t":"neu","n":"new","pos":"adj"},
    {"t":"alt","n":"old","pos":"adj"},{"t":"mit","n":"with","pos":"prep"},{"t":"ohne","n":"without","pos":"prep"},
    {"t":"das Jahr","n":"the year","pos":"n","g":"n"},{"t":"die Zeit","n":"the time","pos":"n","g":"f"},
    {"t":"der Tag","n":"the day","pos":"n","g":"m"},{"t":"das Haus","n":"the house","pos":"n","g":"n"},
    {"t":"die Frau","n":"the woman; the wife","pos":"n","g":"f"},{"t":"der Mann","n":"the man; the husband","pos":"n","g":"m"},
    {"t":"das Kind","n":"the child","pos":"n","g":"n"},{"t":"die Stadt","n":"the city","pos":"n","g":"f"},
    {"t":"das Wasser","n":"the water","pos":"n","g":"n"},{"t":"die Arbeit","n":"the work","pos":"n","g":"f"},
    {"t":"der Freund","n":"the friend","pos":"n","g":"m"},{"t":"das Mädchen","n":"the girl","pos":"n","g":"n","note":"-chen words are always neuter."},
    {"t":"die Woche","n":"the week","pos":"n","g":"f"},{"t":"das Auto","n":"the car","pos":"n","g":"n"},
    {"t":"danke","n":"thank you","pos":"phr"},{"t":"bitte","n":"please","pos":"phr"}
  ]
};
