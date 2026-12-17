// Spanish for German speakers
(window.LANGS = window.LANGS || {})["es-de"] = {
  id: "es-de",
  title: "Spanisch lernen",
  ui: "de",
  target: { code: "es", name: "Spanisch", tts: "es-ES",
    articles: { m: "el", f: "la" },
    articleWords: ["el", "la", "los", "las", "un", "una"],
    chars: ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"] },
  native: { code: "de", name: "Deutsch", articleWords: ["der", "die", "das"] },
  deckName: "Top 200",
  wordsUrl: "lang/es-words.txt", // offline spelling list (from the LibreOffice Spanish dictionary, MPL 1.1)
  // Guess the gender of a Spanish noun from its ending. Returns [gender, reason, reliable].
  guessGender(word) {
    const w = word.toLowerCase();
    const rules = [
      // [ending, gender, reliable?, only these words]
      [/(ción|sión|dad|tad|tud|umbre)$/, "f", true],
      [/(ma|pa|ta)$/, "m", true, ["problema", "tema", "sistema", "programa", "idioma", "clima", "mapa", "planeta", "poema", "drama"]],
      [/(aje|or|ón)$/, "m", false],
      [/a$/, "f", true], [/o$/, "m", true],
      [/(ez|sis|itis)$/, "f", false], [/(e|l|r|s|n|z|i|u|é|í)$/, "m", false]
    ];
    for (const [re, g, sure, only] of rules) {
      const m = w.match(re);
      if (m && (!only || only.includes(w))) return [g, "-" + m[0], sure];
    }
    return ["m", "", false];
  },
  // Words added for Kai. They appear as new words in the next session, then follow the normal timing.
  extra: [
{
"t": "el alcalde",
"n": "der Bürgermeister",
"pos": "n",
"g": "m"
},
{
"t": "el guion",
"n": "das Drehbuch; das Skript",
"pos": "n",
"g": "m",
"note": "Seit 2010 offiziell ohne Akzent (früher: guión)."
},
{
"t": "ensayar",
"n": "proben; üben",
"pos": "v"
},
{
"t": "el papel",
"n": "die Rolle (eines Schauspielers)",
"pos": "n",
"g": "m",
"note": "el papel de un actor. el papel heißt auch: das Papier."
},
{
"t": "bloquear",
"n": "blockieren; sperren",
"pos": "v"
},
{
"t": "prepotente",
"n": "überheblich; arrogant",
"pos": "adj"
},
{
"t": "despectivo",
"n": "abwertend; verächtlich",
"pos": "adj"
},
{
"t": "peyorativo",
"n": "abwertend; pejorativ",
"pos": "adj"
},
{
"t": "irrespetuoso",
"n": "respektlos",
"pos": "adj"
},
{
"t": "el abastecimiento de agua",
"n": "die Wasserversorgung",
"pos": "n",
"g": "m"
},
{
"t": "el pozo",
"n": "der Brunnen",
"pos": "n",
"g": "m"
},
{
"t": "grabar",
"n": "aufnehmen; aufzeichnen",
"pos": "v",
"note": "grabar en vídeo = auf Video aufnehmen (in Lateinamerika: video, ohne Akzent)."
},
{
"t": "escasos recursos",
"n": "geringe Mittel",
"pos": "phr",
"note": "una familia de escasos recursos = eine einkommensschwache Familie."
},
{
"t": "vigente",
"n": "gültig; in Kraft",
"pos": "adj"
},
{
"t": "el anuncio",
"n": "die Anzeige; die Ankündigung; die Werbung",
"pos": "n",
"g": "m"
},
{
"t": "boicotear",
"n": "boykottieren",
"pos": "v"
},
{
"t": "el baño de sangre",
"n": "das Blutbad",
"pos": "n",
"g": "m"
}
],
  deck: [
{
"t": "de",
"n": "von; aus",
"pos": "prep"
},
{
"t": "que",
"n": "dass; der/die/das (Relativ)",
"pos": "conj",
"note": "Fragewort „was“ = qué."
},
{
"t": "y",
"n": "und",
"pos": "conj"
},
{
"t": "a",
"n": "zu; nach; an",
"pos": "prep"
},
{
"t": "en",
"n": "in; auf",
"pos": "prep"
},
{
"t": "un / una",
"n": "ein / eine",
"pos": "art"
},
{
"t": "ser",
"n": "sein (Wesen, dauerhaft)",
"pos": "v",
"note": "Wer/was jemand ist: Soy alemán. Soy alto."
},
{
"t": "no",
"n": "nicht; nein",
"pos": "adv"
},
{
"t": "haber",
"n": "haben / es gibt",
"pos": "v",
"note": "Hilfsverb: he comido = ich habe gegessen. hay = es gibt. Besitzen = tener."
},
{
"t": "por",
"n": "durch; wegen; für (Grund)",
"pos": "prep",
"note": "Grund, Weg, Austausch: gracias por todo. Zweck/Empfänger = para."
},
{
"t": "con",
"n": "mit",
"pos": "prep"
},
{
"t": "para",
"n": "für (Zweck, Empfänger); um zu",
"pos": "prep",
"note": "Es para ti. Grund = por."
},
{
"t": "como",
"n": "wie (Vergleich)",
"pos": "conj",
"note": "Ohne Akzent. Fragewort = cómo."
},
{
"t": "estar",
"n": "sein (Zustand, Ort)",
"pos": "v",
"note": "Wie/wo jemand ist: Estoy cansado. Estoy en casa."
},
{
"t": "tener",
"n": "haben (besitzen)",
"pos": "v",
"note": "Tengo un perro = Ich habe einen Hund. Hilfsverb ist haber."
},
{
"t": "todo",
"n": "alles; ganz",
"pos": "pron"
},
{
"t": "pero",
"n": "aber",
"pos": "conj",
"note": "Mit einem r. perro = Hund."
},
{
"t": "más",
"n": "mehr",
"pos": "adv"
},
{
"t": "hacer",
"n": "machen; tun",
"pos": "v"
},
{
"t": "o",
"n": "oder",
"pos": "conj"
},
{
"t": "poder",
"n": "können (fähig sein, dürfen)",
"pos": "v",
"note": "¿Puedo entrar? Gelernt können (z. B. schwimmen) = saber."
},
{
"t": "decir",
"n": "sagen",
"pos": "v"
},
{
"t": "este / esta",
"n": "dieser / diese",
"pos": "pron"
},
{
"t": "ir",
"n": "gehen; fahren (hin)",
"pos": "v"
},
{
"t": "otro",
"n": "anderer",
"pos": "adj",
"note": "Nie \"un otro\": otro libro = ein anderes Buch."
},
{
"t": "si",
"n": "wenn (Bedingung); ob",
"pos": "conj",
"note": "Ohne Akzent. sí = ja. Zeitlich „wenn“ = cuando."
},
{
"t": "ya",
"n": "schon",
"pos": "adv"
},
{
"t": "ver",
"n": "sehen",
"pos": "v"
},
{
"t": "porque",
"n": "weil",
"pos": "conj",
"note": "Zusammen, ohne Akzent. por qué = warum."
},
{
"t": "dar",
"n": "geben",
"pos": "v"
},
{
"t": "cuando",
"n": "wenn (zeitlich); als",
"pos": "conj",
"note": "Bedingung „wenn“ = si."
},
{
"t": "él",
"n": "er",
"pos": "pron",
"note": "Mit Akzent. el = der."
},
{
"t": "muy",
"n": "sehr",
"pos": "adv"
},
{
"t": "sin",
"n": "ohne",
"pos": "prep"
},
{
"t": "la vez",
"n": "das Mal",
"pos": "n",
"g": "f",
"note": "Plural: las veces."
},
{
"t": "mucho",
"n": "viel",
"pos": "adj"
},
{
"t": "saber",
"n": "wissen; können (gelernt)",
"pos": "v",
"note": "Fakten wissen oder etwas gelernt haben: Sé nadar. Personen/Orte kennen = conocer."
},
{
"t": "qué",
"n": "was (Frage)",
"pos": "pron",
"note": "Mit Akzent. que = dass."
},
{
"t": "sobre",
"n": "über",
"pos": "prep"
},
{
"t": "mi",
"n": "mein",
"pos": "pron",
"note": "Ohne Akzent. mí = mich (nach Präposition)."
},
{
"t": "yo",
"n": "ich",
"pos": "pron"
},
{
"t": "también",
"n": "auch",
"pos": "adv"
},
{
"t": "hasta",
"n": "bis",
"pos": "prep"
},
{
"t": "el año",
"n": "das Jahr",
"pos": "n",
"g": "m",
"note": "Mit ñ! ano heißt etwas ganz anderes."
},
{
"t": "dos",
"n": "zwei",
"pos": "num"
},
{
"t": "querer",
"n": "wollen; lieben",
"pos": "v"
},
{
"t": "entre",
"n": "zwischen",
"pos": "prep"
},
{
"t": "así",
"n": "so (auf diese Weise)",
"pos": "adv",
"note": "Así es. Vor Adjektiv = tan."
},
{
"t": "primero",
"n": "erster",
"pos": "adj"
},
{
"t": "desde",
"n": "seit; von",
"pos": "prep"
},
{
"t": "grande",
"n": "groß (Größe)",
"pos": "adj",
"note": "Körpergröße = alto."
},
{
"t": "llegar",
"n": "ankommen",
"pos": "v"
},
{
"t": "pasar",
"n": "passieren; verbringen",
"pos": "v"
},
{
"t": "el tiempo",
"n": "die Zeit; das Wetter",
"pos": "n",
"g": "m"
},
{
"t": "ella",
"n": "sie (Einzahl)",
"pos": "pron",
"note": "Einzahl: sie (eine Frau)."
},
{
"t": "sí",
"n": "ja",
"pos": "adv",
"note": "Mit Akzent. si = wenn."
},
{
"t": "el día",
"n": "der Tag",
"pos": "n",
"g": "m",
"note": "Endet auf -a, ist aber maskulin."
},
{
"t": "bien",
"n": "gut (Adverb)",
"pos": "adv",
"note": "Estoy bien. Adjektiv = bueno."
},
{
"t": "poco",
"n": "wenig",
"pos": "adj"
},
{
"t": "deber",
"n": "müssen; sollen",
"pos": "v"
},
{
"t": "entonces",
"n": "dann (in dem Fall); also",
"pos": "adv"
},
{
"t": "poner",
"n": "setzen; stellen; legen",
"pos": "v"
},
{
"t": "la cosa",
"n": "die Sache; das Ding",
"pos": "n",
"g": "f"
},
{
"t": "el hombre",
"n": "der Mann; der Mensch",
"pos": "n",
"g": "m"
},
{
"t": "nuestro",
"n": "unser",
"pos": "pron"
},
{
"t": "tan",
"n": "so (+ Adjektiv)",
"pos": "adv",
"note": "tan grande = so groß. „auf diese Weise“ = así."
},
{
"t": "donde",
"n": "wo (im Relativsatz)",
"pos": "adv",
"note": "la casa donde vivo. Fragewort = dónde."
},
{
"t": "ahora",
"n": "jetzt",
"pos": "adv"
},
{
"t": "después",
"n": "danach; nachher",
"pos": "adv"
},
{
"t": "la vida",
"n": "das Leben",
"pos": "n",
"g": "f"
},
{
"t": "siempre",
"n": "immer",
"pos": "adv"
},
{
"t": "creer",
"n": "glauben",
"pos": "v"
},
{
"t": "hablar",
"n": "sprechen",
"pos": "v"
},
{
"t": "llevar",
"n": "tragen; (mit)bringen",
"pos": "v"
},
{
"t": "nada",
"n": "nichts",
"pos": "pron"
},
{
"t": "cada",
"n": "jeder; jede; jedes",
"pos": "adj"
},
{
"t": "menos",
"n": "weniger",
"pos": "adv"
},
{
"t": "nuevo",
"n": "neu",
"pos": "adj"
},
{
"t": "encontrar",
"n": "finden",
"pos": "v"
},
{
"t": "algo",
"n": "etwas",
"pos": "pron"
},
{
"t": "solo",
"n": "nur; allein",
"pos": "adv"
},
{
"t": "pensar",
"n": "denken",
"pos": "v"
},
{
"t": "la casa",
"n": "das Haus",
"pos": "n",
"g": "f"
},
{
"t": "el mundo",
"n": "die Welt",
"pos": "n",
"g": "m"
},
{
"t": "el país",
"n": "das Land (Staat)",
"pos": "n",
"g": "m",
"note": "Mit Akzent auf dem í. Boden/Erde = la tierra."
},
{
"t": "tres",
"n": "drei",
"pos": "num"
},
{
"t": "salir",
"n": "ausgehen; hinausgehen",
"pos": "v"
},
{
"t": "volver",
"n": "zurückkommen",
"pos": "v"
},
{
"t": "tomar",
"n": "nehmen; (etwas) trinken",
"pos": "v",
"note": "¿Qué quieres tomar? = Was möchtest du trinken?"
},
{
"t": "conocer",
"n": "kennen (Person, Ort); kennenlernen",
"pos": "v",
"note": "Conozco Madrid. Wissen (Fakten) = saber."
},
{
"t": "vivir",
"n": "leben; wohnen",
"pos": "v"
},
{
"t": "sentir",
"n": "fühlen",
"pos": "v"
},
{
"t": "mirar",
"n": "anschauen",
"pos": "v"
},
{
"t": "empezar",
"n": "anfangen",
"pos": "v"
},
{
"t": "esperar",
"n": "warten; hoffen",
"pos": "v"
},
{
"t": "buscar",
"n": "suchen",
"pos": "v"
},
{
"t": "entrar",
"n": "hineingehen; eintreten",
"pos": "v"
},
{
"t": "trabajar",
"n": "arbeiten",
"pos": "v"
},
{
"t": "escribir",
"n": "schreiben",
"pos": "v"
},
{
"t": "perder",
"n": "verlieren",
"pos": "v"
},
{
"t": "entender",
"n": "verstehen",
"pos": "v"
},
{
"t": "pedir",
"n": "bitten; bestellen",
"pos": "v"
},
{
"t": "recordar",
"n": "sich erinnern",
"pos": "v"
},
{
"t": "terminar",
"n": "beenden",
"pos": "v"
},
{
"t": "necesitar",
"n": "brauchen",
"pos": "v"
},
{
"t": "leer",
"n": "lesen",
"pos": "v"
},
{
"t": "cambiar",
"n": "ändern; wechseln",
"pos": "v"
},
{
"t": "abrir",
"n": "öffnen",
"pos": "v"
},
{
"t": "oír",
"n": "hören",
"pos": "v"
},
{
"t": "comer",
"n": "essen",
"pos": "v"
},
{
"t": "beber",
"n": "trinken",
"pos": "v"
},
{
"t": "dormir",
"n": "schlafen",
"pos": "v"
},
{
"t": "venir",
"n": "kommen (hierher)",
"pos": "v",
"note": "Weggehen/hingehen = ir."
},
{
"t": "gustar",
"n": "gefallen",
"pos": "v",
"note": "Me gusta = Es gefällt mir / Ich mag."
},
{
"t": "jugar",
"n": "spielen",
"pos": "v"
},
{
"t": "la mujer",
"n": "die Frau",
"pos": "n",
"g": "f"
},
{
"t": "el momento",
"n": "der Moment; der Augenblick",
"pos": "n",
"g": "m"
},
{
"t": "el lugar",
"n": "der Ort",
"pos": "n",
"g": "m"
},
{
"t": "la persona",
"n": "die Person",
"pos": "n",
"g": "f"
},
{
"t": "el trabajo",
"n": "die Arbeit",
"pos": "n",
"g": "m"
},
{
"t": "la hora",
"n": "die Stunde; die Uhrzeit",
"pos": "n",
"g": "f"
},
{
"t": "la mano",
"n": "die Hand",
"pos": "n",
"g": "f",
"note": "Endet auf -o, ist aber feminin."
},
{
"t": "la ciudad",
"n": "die Stadt",
"pos": "n",
"g": "f",
"note": "Wörter auf -dad sind feminin."
},
{
"t": "la noche",
"n": "die Nacht; der (späte) Abend",
"pos": "n",
"g": "f"
},
{
"t": "el problema",
"n": "das Problem",
"pos": "n",
"g": "m",
"note": "Endet auf -a, ist aber maskulin (wie viele Wörter auf -ma)."
},
{
"t": "el agua",
"n": "das Wasser",
"pos": "n",
"g": "f",
"note": "Feminin, aber \"el agua\" wegen des betonten a am Anfang."
},
{
"t": "la gente",
"n": "die Leute",
"pos": "n",
"g": "f",
"note": "Einzahl im Spanischen: la gente es simpática."
},
{
"t": "la familia",
"n": "die Familie",
"pos": "n",
"g": "f"
},
{
"t": "el nombre",
"n": "der Name",
"pos": "n",
"g": "m"
},
{
"t": "la palabra",
"n": "das Wort",
"pos": "n",
"g": "f"
},
{
"t": "el padre",
"n": "der Vater",
"pos": "n",
"g": "m"
},
{
"t": "la madre",
"n": "die Mutter",
"pos": "n",
"g": "f"
},
{
"t": "el hijo",
"n": "der Sohn",
"pos": "n",
"g": "m",
"note": "la hija = die Tochter."
},
{
"t": "el amigo",
"n": "der Freund",
"pos": "n",
"g": "m",
"note": "la amiga = die Freundin."
},
{
"t": "la semana",
"n": "die Woche",
"pos": "n",
"g": "f"
},
{
"t": "el mes",
"n": "der Monat",
"pos": "n",
"g": "m"
},
{
"t": "la historia",
"n": "die Geschichte",
"pos": "n",
"g": "f"
},
{
"t": "el camino",
"n": "der Weg",
"pos": "n",
"g": "m"
},
{
"t": "la cabeza",
"n": "der Kopf",
"pos": "n",
"g": "f"
},
{
"t": "el ojo",
"n": "das Auge",
"pos": "n",
"g": "m"
},
{
"t": "la calle",
"n": "die Straße",
"pos": "n",
"g": "f"
},
{
"t": "el libro",
"n": "das Buch",
"pos": "n",
"g": "m"
},
{
"t": "el dinero",
"n": "das Geld",
"pos": "n",
"g": "m"
},
{
"t": "la puerta",
"n": "die Tür",
"pos": "n",
"g": "f"
},
{
"t": "la verdad",
"n": "die Wahrheit",
"pos": "n",
"g": "f"
},
{
"t": "la idea",
"n": "die Idee",
"pos": "n",
"g": "f"
},
{
"t": "la tierra",
"n": "die Erde; das Land (Boden)",
"pos": "n",
"g": "f"
},
{
"t": "el fin",
"n": "das Ende",
"pos": "n",
"g": "m"
},
{
"t": "la razón",
"n": "der Grund; die Vernunft",
"pos": "n",
"g": "f",
"note": "tener razón = recht haben."
},
{
"t": "la mañana",
"n": "der Morgen (Tageszeit)",
"pos": "n",
"g": "f"
},
{
"t": "la tarde",
"n": "der Nachmittag; der frühe Abend",
"pos": "n",
"g": "f",
"note": "Als Adverb: tarde = spät."
},
{
"t": "el coche",
"n": "das Auto",
"pos": "n",
"g": "m"
},
{
"t": "la comida",
"n": "das Essen",
"pos": "n",
"g": "f"
},
{
"t": "la escuela",
"n": "die Schule",
"pos": "n",
"g": "f"
},
{
"t": "el niño",
"n": "das Kind (Junge)",
"pos": "n",
"g": "m",
"note": "la niña = das Mädchen."
},
{
"t": "bueno",
"n": "gut (Adjektiv)",
"pos": "adj",
"note": "Vor männl. Substantiv: buen. Adverb = bien."
},
{
"t": "mejor",
"n": "besser",
"pos": "adj"
},
{
"t": "pequeño",
"n": "klein",
"pos": "adj"
},
{
"t": "largo",
"n": "lang",
"pos": "adj",
"note": "Falscher Freund: largo heißt nicht \"groß\"."
},
{
"t": "importante",
"n": "wichtig",
"pos": "adj"
},
{
"t": "posible",
"n": "möglich",
"pos": "adj"
},
{
"t": "difícil",
"n": "schwierig",
"pos": "adj"
},
{
"t": "fácil",
"n": "leicht; einfach",
"pos": "adj"
},
{
"t": "alto",
"n": "hoch; groß (Körpergröße)",
"pos": "adj"
},
{
"t": "joven",
"n": "jung",
"pos": "adj"
},
{
"t": "malo",
"n": "schlecht",
"pos": "adj"
},
{
"t": "claro",
"n": "klar; hell",
"pos": "adj",
"note": "¡Claro! = Natürlich!"
},
{
"t": "viejo",
"n": "alt",
"pos": "adj"
},
{
"t": "blanco",
"n": "weiß",
"pos": "adj"
},
{
"t": "nunca",
"n": "nie",
"pos": "adv"
},
{
"t": "aquí",
"n": "hier",
"pos": "adv"
},
{
"t": "allí",
"n": "dort",
"pos": "adv"
},
{
"t": "hoy",
"n": "heute",
"pos": "adv"
},
{
"t": "ayer",
"n": "gestern",
"pos": "adv"
},
{
"t": "mañana",
"n": "morgen (Zeitangabe)",
"pos": "adv",
"note": "Ohne Artikel = morgen. la mañana = der Morgen."
},
{
"t": "casi",
"n": "fast",
"pos": "adv"
},
{
"t": "mientras",
"n": "während (+ Satz)",
"pos": "conj",
"note": "mientras como = während ich esse. Vor Nomen = durante."
},
{
"t": "aunque",
"n": "obwohl",
"pos": "conj"
},
{
"t": "contra",
"n": "gegen",
"pos": "prep"
},
{
"t": "durante",
"n": "während (+ Nomen)",
"pos": "prep",
"note": "durante la cena. Vor Satz = mientras."
},
{
"t": "antes",
"n": "vorher; früher",
"pos": "adv"
},
{
"t": "luego",
"n": "dann (danach); später",
"pos": "adv"
},
{
"t": "además",
"n": "außerdem",
"pos": "adv"
},
{
"t": "tal vez",
"n": "vielleicht",
"pos": "adv"
},
{
"t": "quién",
"n": "wer",
"pos": "pron"
},
{
"t": "cómo",
"n": "wie (Frage)",
"pos": "adv",
"note": "Fragewort: ¿Cómo estás?"
},
{
"t": "dónde",
"n": "wo (Frage)",
"pos": "adv",
"note": "Fragewort: ¿Dónde está?"
},
{
"t": "cuándo",
"n": "wann",
"pos": "adv"
},
{
"t": "por qué",
"n": "warum",
"pos": "adv",
"note": "Getrennt, mit Akzent. porque = weil."
},
{
"t": "nosotros",
"n": "wir",
"pos": "pron"
},
{
"t": "tú",
"n": "du",
"pos": "pron",
"note": "Mit Akzent. tu = dein."
},
{
"t": "usted",
"n": "Sie (höflich)",
"pos": "pron",
"note": "Höfliche Anrede."
},
{
"t": "ellos",
"n": "sie (Mehrzahl)",
"pos": "pron",
"note": "Mehrzahl."
},
{
"t": "cuatro",
"n": "vier",
"pos": "num"
},
{
"t": "cinco",
"n": "fünf",
"pos": "num"
},
{
"t": "diez",
"n": "zehn",
"pos": "num"
},
{
"t": "cien",
"n": "hundert",
"pos": "num"
},
{
"t": "gracias",
"n": "danke",
"pos": "phr"
},
{
"t": "por favor",
"n": "bitte",
"pos": "phr"
},
{
"t": "hola",
"n": "hallo",
"pos": "phr",
"note": "Das h ist stumm."
}
]
};
