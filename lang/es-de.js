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
  // Common Spain / Latin America pairs, so the dictionary can rank by the chosen variety (settings).
  regional: { nevera: "Esp.", frigorífico: "Esp.", refrigerador: "Am.", heladera: "Arg.", refri: "Méx.", coche: "Esp.", carro: "Am.", ordenador: "Esp.", computadora: "Am.",
    "móvil": "Esp.", celular: "Am.", zumo: "Esp.", jugo: "Am.", patata: "Esp.", papa: "Am.", conducir: "Esp.", manejar: "Am.", "billete": "Esp.", boleto: "Am.",
    gafas: "Esp.", lentes: "Am.", piso: "Esp.", departamento: "Am.", coger: "Esp.", agarrar: "Am.", vale: "Esp.", "ómnibus": "Am.", "camión": "Méx.", guagua: "Cuba",
    chaqueta: "Esp.", chamarra: "Méx.", bolígrafo: "Esp.", pluma: "Méx.", "plátano": "Esp.", banana: "Am.", melocotón: "Esp.", durazno: "Am.", aguacate: "Esp.", palta: "Chile",
    frijol: "Am.", judía: "Esp.", chamba: "Méx.", lana: "Méx.", chamaco: "Méx.", platicar: "Méx.", tío: "Esp.", güey: "Méx.", madero: "Esp.", poli: "Esp." },
  biUrl: "lang/es-de-dict.tsv", // Spanish -> German word list (FreeDict: Ding es-de + Wiktionary, see es-de-dict.LICENSE.txt)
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
"g": "m",
"ex": "El alcalde inauguró el nuevo parque.",
"exN": "Der Bürgermeister hat den neuen Park eröffnet.",
"tags": [
"politik"
]
},
{
"t": "el guion",
"n": "das Drehbuch; das Skript",
"pos": "n",
"g": "m",
"note": "Seit 2010 offiziell ohne Akzent (früher: guión).",
"ex": "El guion de la película es muy bueno.",
"exN": "Das Drehbuch des Films ist sehr gut.",
"tags": [
"medien"
]
},
{
"t": "ensayar",
"n": "proben; üben",
"pos": "v",
"ex": "La banda ensaya los martes.",
"exN": "Die Band probt dienstags.",
"tags": [
"medien"
]
},
{
"t": "el papel",
"n": "die Rolle (eines Schauspielers)",
"pos": "n",
"g": "m",
"note": "el papel de un actor. el papel heißt auch: das Papier.",
"ex": "Hace el papel de un médico.",
"exN": "Er spielt die Rolle eines Arztes.",
"tags": [
"medien"
]
},
{
"t": "bloquear",
"n": "blockieren; sperren",
"pos": "v",
"ex": "La nieve bloquea la carretera.",
"exN": "Der Schnee blockiert die Straße.",
"tags": [
"politik"
]
},
{
"t": "prepotente",
"n": "überheblich; arrogant",
"pos": "adj",
"ex": "Es un jefe muy prepotente.",
"exN": "Er ist ein sehr überheblicher Chef.",
"tags": [
"politik"
]
},
{
"t": "despectivo / despectiva",
"n": "abwertend; verächtlich (m / f)",
"pos": "adj",
"ex": "Habló en tono despectivo.",
"exN": "Er sprach in abwertendem Ton.",
"tags": [
"medien"
]
},
{
"t": "peyorativo / peyorativa",
"n": "abwertend; pejorativ (m / f)",
"pos": "adj",
"ex": "Esa palabra tiene un sentido peyorativo.",
"exN": "Dieses Wort hat eine abwertende Bedeutung.",
"tags": [
"medien"
]
},
{
"t": "irrespetuoso / irrespetuosa",
"n": "respektlos (m / f)",
"pos": "adj",
"ex": "Fue un comentario irrespetuoso.",
"exN": "Das war ein respektloser Kommentar.",
"tags": [
"politik"
]
},
{
"t": "el abastecimiento de agua",
"n": "die Wasserversorgung",
"pos": "n",
"g": "m",
"ex": "El abastecimiento de agua está garantizado.",
"exN": "Die Wasserversorgung ist gesichert.",
"tags": [
"politik"
]
},
{
"t": "el pozo",
"n": "der Brunnen",
"pos": "n",
"g": "m",
"ex": "Sacan agua del pozo.",
"exN": "Sie holen Wasser aus dem Brunnen.",
"tags": [
"politik"
]
},
{
"t": "grabar",
"n": "aufnehmen; aufzeichnen",
"pos": "v",
"note": "grabar en vídeo = auf Video aufnehmen (in Lateinamerika: video, ohne Akzent).",
"ex": "Vamos a grabar un vídeo.",
"exN": "Wir nehmen ein Video auf.",
"tags": [
"medien"
]
},
{
"t": "escasos recursos",
"n": "geringe Mittel",
"pos": "phr",
"note": "una familia de escasos recursos = eine einkommensschwache Familie.",
"ex": "Ayudan a familias de escasos recursos.",
"exN": "Sie helfen einkommensschwachen Familien.",
"tags": [
"politik"
]
},
{
"t": "vigente",
"n": "gültig; in Kraft",
"pos": "adj",
"ex": "La ley sigue vigente.",
"exN": "Das Gesetz ist weiterhin in Kraft.",
"tags": [
"politik"
]
},
{
"t": "el anuncio",
"n": "die Anzeige; die Ankündigung; die Werbung",
"pos": "n",
"g": "m",
"ex": "Vi el anuncio en el periódico.",
"exN": "Ich habe die Anzeige in der Zeitung gesehen.",
"tags": [
"medien"
]
},
{
"t": "boicotear",
"n": "boykottieren",
"pos": "v",
"ex": "Decidieron boicotear la marca.",
"exN": "Sie beschlossen, die Marke zu boykottieren.",
"tags": [
"politik"
]
},
{
"t": "el baño de sangre",
"n": "das Blutbad",
"pos": "n",
"g": "m",
"ex": "La guerra terminó en un baño de sangre.",
"exN": "Der Krieg endete in einem Blutbad.",
"tags": [
"politik"
]
}
],
  // Theme decks: switched on under "Themen". Their words come in like the Top 200.
  // Words with exactly the same meaning: on a card for one of them, the others count as right too.
  synonyms: [["empezar", "comenzar"], ["entender", "comprender"], ["recordar", "acordarse"], ["terminar", "acabar"], ["fin", "final"], ["lugar", "sitio"], ["solo", "solamente"], ["usar", "utilizar"], ["aún", "todavía"], ["cara", "rostro"], ["enviar", "mandar"], ["doctor", "médico"], ["hermoso", "precioso"], ["estúpido", "tonto"], ["horrible", "terrible"], ["responder", "contestar"], ["revisar", "comprobar"], ["enseguida", "inmediatamente"], ["prisión", "cárcel"], ["objetivo", "meta"], ["disparo", "tiro"], ["pedazo", "trozo"], ["marido", "esposo"], ["tarta", "pastel"], ["cabello", "pelo"], ["diferente", "distinto"], ["quedarse", "permanecer"], ["tal vez", "quizá"], ["vuelta", "regreso"], ["marcharse", "irse"], ["evidencia", "prueba"], ["bonito", "lindo"], ["andar", "caminar"], ["pasar", "ocurrir"], ["razón", "motivo"], ["escuela", "colegio"], ["despectivo", "peyorativo"], ["cierto", "verdadero"], ["dentro", "adentro"], ["echar", "tirar", "lanzar"], ["muchacho", "chico"], ["atrás", "detrás"], ["raro", "extraño"], ["cuarto", "habitación"], ["lograr", "alcanzar"], ["maestro", "profesor"], ["pelear", "discutir"], ["tejado", "techo"], ["inglés", "el inglés"], ["coche", "auto", "carro"], ["aquí", "acá"], ["enojarse", "enfadarse"], ["conducir", "manejar"], ["trabajo", "chamba"], ["charlar", "platicar"], ["plátano", "banana"], ["fresa", "frutilla"], ["melocotón", "durazno"], ["albaricoque", "chabacano"], ["tomate", "jitomate"], ["aguacate", "palta"], ["guisantes", "chícharos"], ["carne picada", "carne molida"], ["gamba", "camarón"], ["nata", "crema"], ["cacahuete", "cacahuate"], ["zumo", "jugo"], ["frijoles", "judías"], ["nevera", "refrigerador"], ["patata", "papa"], ["tomar", "coger"], ["estupendo", "padre"]],
  // Former theme decks that were merged into another one (old id -> new id).
  mergedTopics: { "essen-obst": "essen", "essen-gemuese": "essen", "essen-gewuerze": "essen", "essen-fleisch": "essen", "essen-fisch": "essen", "essen-milch": "essen", "essen-brot": "essen", "essen-getraenke": "essen", "essen-suess": "essen", "essen-kochen": "essen" },
  topics: [
{
"id": "freq2",
"name": "Häufigste 201–400",
"words": [
{
"t": "dejar",
"n": "lassen; verlassen; aufhören (mit etw.)",
"note": "dejar de + Infinitiv = aufhören zu …",
"ex": "Deja de mirar el móvil.",
"exN": "Hör auf, aufs Handy zu schauen.",
"pos": "v"
},
{
"t": "alguno / alguna",
"n": "irgendein; einige (m / f)",
"ex": "¿Tienes alguna pregunta?",
"exN": "Hast du irgendeine Frage?",
"pos": "adj"
},
{
"t": "el favor",
"n": "der Gefallen",
"ex": "¿Me haces un favor?",
"exN": "Tust du mir einen Gefallen?",
"pos": "n",
"g": "m"
},
{
"t": "parecer",
"n": "scheinen; aussehen wie",
"ex": "Parece cansado.",
"exN": "Er sieht müde aus.",
"pos": "v"
},
{
"t": "mismo / misma",
"n": "derselbe; selbst (m / f)",
"ex": "Llevamos el mismo vestido.",
"exN": "Wir tragen dasselbe Kleid.",
"pos": "adj"
},
{
"t": "Dios",
"n": "Gott",
"ex": "¡Dios mío, qué susto!",
"exN": "Mein Gott, was für ein Schreck!",
"pos": "other"
},
{
"t": "alguien",
"n": "jemand",
"ex": "¿Hay alguien en casa?",
"exN": "Ist jemand zu Hause?",
"pos": "other"
},
{
"t": "ahí",
"n": "da; dort (nahe beim Gegenüber)",
"ex": "Déjalo ahí, en la mesa.",
"exN": "Leg es da auf den Tisch.",
"pos": "other"
},
{
"t": "llamar",
"n": "rufen; anrufen; nennen",
"ex": "Te llamo esta noche.",
"exN": "Ich rufe dich heute Abend an.",
"pos": "v"
},
{
"t": "ni",
"n": "nicht einmal; weder … noch",
"ex": "No tengo ni idea.",
"exN": "Ich habe keine Ahnung.",
"pos": "other"
},
{
"t": "el acuerdo",
"n": "die Vereinbarung; das Einverständnis",
"note": "de acuerdo = einverstanden",
"ex": "Estoy de acuerdo contigo.",
"exN": "Ich bin mit dir einverstanden.",
"pos": "n",
"g": "m"
},
{
"t": "nadie",
"n": "niemand",
"ex": "Nadie lo sabe.",
"exN": "Niemand weiß es.",
"pos": "other"
},
{
"t": "tal",
"n": "solch; so",
"note": "¿qué tal? = wie geht's?",
"ex": "¿Qué tal estás?",
"exN": "Wie geht's dir?",
"pos": "other"
},
{
"t": "ayudar",
"n": "helfen",
"ex": "¿Te ayudo con las bolsas?",
"exN": "Soll ich dir mit den Taschen helfen?",
"pos": "v"
},
{
"t": "mal",
"n": "schlecht (Adverb)",
"ex": "Hoy he dormido mal.",
"exN": "Heute habe ich schlecht geschlafen.",
"pos": "other"
},
{
"t": "el tipo",
"n": "der Typ; die Art",
"ex": "Es un tipo muy simpático.",
"exN": "Er ist ein sehr netter Typ.",
"pos": "n",
"g": "m"
},
{
"t": "valer",
"n": "wert sein; kosten; gelten",
"ex": "¿Cuánto vale esta camiseta?",
"exN": "Was kostet dieses T-Shirt?",
"pos": "v"
},
{
"t": "seguro / segura",
"n": "sicher (m / f)",
"ex": "¿Estás segura?",
"exN": "Bist du sicher?",
"pos": "adj"
},
{
"t": "quedar",
"n": "übrig bleiben; sich verabreden; bleiben",
"ex": "¿Quedamos a las ocho?",
"exN": "Treffen wir uns um acht?",
"pos": "v"
},
{
"t": "acabar",
"n": "beenden; gerade etw. getan haben",
"note": "acabar de + Infinitiv = gerade etw. getan haben",
"ex": "Acabo de llegar.",
"exN": "Ich bin gerade angekommen.",
"pos": "v"
},
{
"t": "morir",
"n": "sterben",
"ex": "Su abuelo murió el año pasado.",
"exN": "Sein Großvater ist letztes Jahr gestorben.",
"pos": "v"
},
{
"t": "vestirse",
"n": "sich anziehen",
"ex": "Me visto y salimos.",
"exN": "Ich ziehe mich an und wir gehen.",
"pos": "v"
},
{
"t": "la parte",
"n": "der Teil",
"ex": "La mejor parte de la película es el final.",
"exN": "Der beste Teil des Films ist das Ende.",
"pos": "n",
"g": "f"
},
{
"t": "tratar",
"n": "behandeln; versuchen",
"note": "tratar de + Infinitiv = versuchen zu …",
"ex": "Trata de llegar a tiempo.",
"exN": "Versuch, pünktlich zu kommen.",
"pos": "v"
},
{
"t": "ninguno / ninguna",
"n": "kein; keiner (m / f)",
"ex": "No tengo ninguna idea.",
"exN": "Ich habe keine Idee.",
"pos": "adj"
},
{
"t": "importar",
"n": "wichtig sein; ausmachen",
"ex": "No me importa.",
"exN": "Das ist mir egal.",
"pos": "v"
},
{
"t": "la mamá",
"n": "die Mama",
"ex": "Mi mamá cocina muy bien.",
"exN": "Meine Mama kocht sehr gut.",
"pos": "n",
"g": "f"
},
{
"t": "el papá",
"n": "der Papa",
"ex": "Mi papá trabaja en un banco.",
"exN": "Mein Papa arbeitet in einer Bank.",
"pos": "n",
"g": "m"
},
{
"t": "intentar",
"n": "versuchen",
"ex": "Voy a intentarlo otra vez.",
"exN": "Ich versuche es noch einmal.",
"pos": "v"
},
{
"t": "traer",
"n": "bringen; mitbringen",
"ex": "¿Traes el vino?",
"exN": "Bringst du den Wein mit?",
"pos": "v"
},
{
"t": "conseguir",
"n": "schaffen; bekommen (erreichen)",
"ex": "Por fin conseguí entradas.",
"exN": "Endlich habe ich Karten bekommen.",
"pos": "v"
},
{
"t": "último / última",
"n": "letzter (m / f)",
"ex": "Es la última vez.",
"exN": "Es ist das letzte Mal.",
"pos": "adj"
},
{
"t": "suponer",
"n": "annehmen (vermuten)",
"ex": "Supongo que sí.",
"exN": "Ich nehme es an.",
"pos": "v"
},
{
"t": "preocupar",
"n": "Sorgen machen",
"note": "me preocupa = es macht mir Sorgen",
"ex": "Me preocupa tu salud.",
"exN": "Deine Gesundheit macht mir Sorgen.",
"pos": "v"
},
{
"t": "realmente",
"n": "wirklich",
"ex": "¿Realmente quieres ir?",
"exN": "Willst du wirklich gehen?",
"pos": "other"
},
{
"t": "cierto / cierta",
"n": "wahr; gewiss (m / f)",
"ex": "Eso no es cierto.",
"exN": "Das ist nicht wahr.",
"pos": "adj"
},
{
"t": "usar",
"n": "benutzen",
"ex": "¿Puedo usar tu ordenador?",
"exN": "Darf ich deinen Computer benutzen?",
"pos": "v"
},
{
"t": "aún",
"n": "noch (= todavía)",
"ex": "Aún no he comido.",
"exN": "Ich habe noch nicht gegessen.",
"pos": "other"
},
{
"t": "demasiado",
"n": "zu (sehr); zu viel",
"ex": "Hace demasiado calor.",
"exN": "Es ist zu heiß.",
"pos": "other"
},
{
"t": "el pasado",
"n": "die Vergangenheit",
"ex": "Olvida el pasado.",
"exN": "Vergiss die Vergangenheit.",
"pos": "n",
"g": "m"
},
{
"t": "preguntar",
"n": "fragen",
"ex": "¿Le preguntamos al camarero?",
"exN": "Fragen wir den Kellner?",
"pos": "v"
},
{
"t": "serio / seria",
"n": "ernst (m / f)",
"ex": "¿Lo dices en serio?",
"exN": "Meinst du das ernst?",
"pos": "adj"
},
{
"t": "único / única",
"n": "einzig (m / f)",
"ex": "Eres mi única amiga aquí.",
"exN": "Du bist meine einzige Freundin hier.",
"pos": "adj"
},
{
"t": "el minuto",
"n": "die Minute",
"ex": "Espera un minuto.",
"exN": "Warte eine Minute.",
"pos": "n",
"g": "m"
},
{
"t": "cualquiera",
"n": "jeder beliebige; irgendein",
"ex": "Cualquiera puede aprenderlo.",
"exN": "Jeder kann es lernen.",
"pos": "other"
},
{
"t": "la forma",
"n": "die Form; die Art und Weise",
"ex": "De todas formas, gracias.",
"exN": "Trotzdem danke.",
"pos": "n",
"g": "f"
},
{
"t": "junto / junta",
"n": "zusammen (m / f)",
"ex": "Vamos juntos al cine.",
"exN": "Wir gehen zusammen ins Kino.",
"pos": "adj"
},
{
"t": "muerto / muerta",
"n": "tot (m / f)",
"ex": "Las plantas están muertas.",
"exN": "Die Pflanzen sind tot.",
"pos": "adj"
},
{
"t": "vengar",
"n": "rächen",
"ex": "Quería vengar a su hermano.",
"exN": "Er wollte seinen Bruder rächen.",
"pos": "v"
},
{
"t": "loco / loca",
"n": "verrückt (m / f)",
"ex": "¡Estás loco!",
"exN": "Du bist verrückt!",
"pos": "adj"
},
{
"t": "la ayuda",
"n": "die Hilfe",
"ex": "Gracias por tu ayuda.",
"exN": "Danke für deine Hilfe.",
"pos": "n",
"g": "f"
},
{
"t": "todavía",
"n": "noch",
"ex": "Todavía estoy en el trabajo.",
"exN": "Ich bin noch auf der Arbeit.",
"pos": "other"
},
{
"t": "el lado",
"n": "die Seite",
"ex": "Siéntate a mi lado.",
"exN": "Setz dich neben mich.",
"pos": "n",
"g": "m"
},
{
"t": "maldito / maldita",
"n": "verflucht; verdammt (m / f)",
"ex": "¡Maldito tráfico!",
"exN": "Verdammter Verkehr!",
"pos": "adj"
},
{
"t": "mantener",
"n": "halten; aufrechterhalten",
"ex": "Mantén la calma.",
"exN": "Bleib ruhig.",
"pos": "v"
},
{
"t": "la pregunta",
"n": "die Frage",
"ex": "Tengo una pregunta.",
"exN": "Ich habe eine Frage.",
"pos": "n",
"g": "f"
},
{
"t": "segundo / segunda",
"n": "zweiter (m / f)",
"ex": "Vivo en el segundo piso.",
"exN": "Ich wohne im zweiten Stock.",
"pos": "adj"
},
{
"t": "rápido / rápida",
"n": "schnell (m / f)",
"ex": "Es un tren muy rápido.",
"exN": "Das ist ein sehr schneller Zug.",
"pos": "adj"
},
{
"t": "el cariño",
"n": "die Zuneigung; Schatz (Anrede)",
"ex": "Gracias, cariño.",
"exN": "Danke, Schatz.",
"pos": "n",
"g": "m"
},
{
"t": "genial",
"n": "genial; super",
"ex": "¡Qué idea tan genial!",
"exN": "Was für eine geniale Idee!",
"pos": "other"
},
{
"t": "la manera",
"n": "die Art und Weise",
"ex": "No hay otra manera.",
"exN": "Es gibt keinen anderen Weg.",
"pos": "n",
"g": "f"
},
{
"t": "cuál",
"n": "welcher (Frage)",
"ex": "¿Cuál prefieres?",
"exN": "Welchen möchtest du lieber?",
"pos": "other"
},
{
"t": "feliz",
"n": "glücklich",
"ex": "¡Feliz cumpleaños!",
"exN": "Alles Gute zum Geburtstag!",
"pos": "other"
},
{
"t": "por supuesto",
"n": "selbstverständlich",
"ex": "—¿Me ayudas? —Por supuesto.",
"exN": "„Hilfst du mir?“ – „Selbstverständlich.“",
"pos": "other"
},
{
"t": "pues",
"n": "also; nun ja",
"ex": "Pues no sé qué decir.",
"exN": "Also, ich weiß nicht, was ich sagen soll.",
"pos": "other"
},
{
"t": "adiós",
"n": "tschüss; auf Wiedersehen",
"ex": "Adiós, hasta mañana.",
"exN": "Tschüss, bis morgen.",
"pos": "other"
},
{
"t": "sacar",
"n": "herausnehmen; holen",
"ex": "Saca la basura, por favor.",
"exN": "Bring bitte den Müll raus.",
"pos": "v"
},
{
"t": "el tío",
"n": "der Onkel; (Spanien ugs.) Typ",
"ex": "Mi tío vive en Sevilla.",
"exN": "Mein Onkel wohnt in Sevilla.",
"pos": "n",
"g": "m"
},
{
"t": "quizá / quizás",
"n": "vielleicht",
"note": "quizá und quizás sind gleich, beides ist richtig. Gleiche Bedeutung: tal vez",
"ex": "Quizá llueva mañana.",
"exN": "Vielleicht regnet es morgen.",
"pos": "other"
},
{
"t": "ocurrir",
"n": "passieren; einfallen",
"ex": "¿Qué ha ocurrido?",
"exN": "Was ist passiert?",
"pos": "v"
},
{
"t": "encantar",
"n": "sehr gefallen",
"note": "me encanta = ich liebe es",
"ex": "Me encanta esta canción.",
"exN": "Ich liebe dieses Lied.",
"pos": "v"
},
{
"t": "pagar",
"n": "bezahlen",
"ex": "¿Puedo pagar con tarjeta?",
"exN": "Kann ich mit Karte zahlen?",
"pos": "v"
},
{
"t": "contar",
"n": "zählen; erzählen",
"ex": "Cuéntame qué pasó.",
"exN": "Erzähl mir, was passiert ist.",
"pos": "v"
},
{
"t": "suceder",
"n": "geschehen",
"ex": "Nadie sabe qué sucedió.",
"exN": "Niemand weiß, was geschehen ist.",
"pos": "v"
},
{
"t": "comprar",
"n": "kaufen",
"ex": "Tengo que comprar pan.",
"exN": "Ich muss Brot kaufen.",
"pos": "v"
},
{
"t": "dentro",
"n": "drinnen; innerhalb",
"note": "dentro de = innerhalb von",
"ex": "Te espero dentro.",
"exN": "Ich warte drinnen auf dich.",
"pos": "other"
},
{
"t": "la hija",
"n": "die Tochter",
"ex": "Su hija estudia medicina.",
"exN": "Ihre Tochter studiert Medizin.",
"pos": "n",
"g": "f"
},
{
"t": "querido / querida",
"n": "lieb; geliebt (m / f)",
"ex": "Querida Ana: ¿cómo estás?",
"exN": "Liebe Ana, wie geht es dir?",
"pos": "adj"
},
{
"t": "hacia",
"n": "in Richtung; gegen (zeitlich)",
"ex": "Caminamos hacia el río.",
"exN": "Wir gingen in Richtung Fluss.",
"pos": "other"
},
{
"t": "listo / lista",
"n": "fertig (estar); klug (ser) (m / f)",
"ex": "¿Estás lista?",
"exN": "Bist du fertig?",
"pos": "adj"
},
{
"t": "pronto",
"n": "bald; früh",
"ex": "¡Hasta pronto!",
"exN": "Bis bald!",
"pos": "other"
},
{
"t": "el punto",
"n": "der Punkt",
"ex": "Estoy a punto de salir.",
"exN": "Ich bin kurz davor zu gehen.",
"pos": "n",
"g": "m"
},
{
"t": "funcionar",
"n": "funktionieren",
"ex": "El ascensor no funciona.",
"exN": "Der Aufzug funktioniert nicht.",
"pos": "v"
},
{
"t": "justo / justa",
"n": "gerecht; genau (m / f)",
"ex": "No es justo.",
"exN": "Das ist nicht fair.",
"pos": "adj"
},
{
"t": "la cara",
"n": "das Gesicht",
"ex": "Tienes la cara roja.",
"exN": "Du hast ein rotes Gesicht.",
"pos": "n",
"g": "f"
},
{
"t": "la realidad",
"n": "die Wirklichkeit",
"ex": "En realidad, no tengo hambre.",
"exN": "Eigentlich habe ich keinen Hunger.",
"pos": "n",
"g": "f"
},
{
"t": "suficiente",
"n": "genug",
"ex": "No tenemos suficiente tiempo.",
"exN": "Wir haben nicht genug Zeit.",
"pos": "other"
},
{
"t": "enviar",
"n": "schicken",
"ex": "Te envío las fotos por correo.",
"exN": "Ich schicke dir die Fotos per Mail.",
"pos": "v"
},
{
"t": "el juego",
"n": "das Spiel",
"ex": "Es solo un juego.",
"exN": "Es ist nur ein Spiel.",
"pos": "n",
"g": "m"
},
{
"t": "bajo / baja",
"n": "niedrig; klein (m / f)",
"ex": "Mi hermano es bajo.",
"exN": "Mein Bruder ist klein.",
"pos": "adj"
},
{
"t": "el cuidado",
"n": "die Vorsicht; die Pflege",
"ex": "¡Ten cuidado!",
"exN": "Pass auf!",
"pos": "n",
"g": "m"
},
{
"t": "el cuerpo",
"n": "der Körper",
"ex": "Me duele todo el cuerpo.",
"exN": "Mir tut der ganze Körper weh.",
"pos": "n",
"g": "m"
},
{
"t": "bastante",
"n": "ziemlich; genug",
"ex": "Es bastante caro.",
"exN": "Es ist ziemlich teuer.",
"pos": "other"
},
{
"t": "adelante",
"n": "vorwärts; herein!",
"ex": "¡Adelante, pasa!",
"exN": "Herein, komm rein!",
"pos": "other"
},
{
"t": "igual",
"n": "gleich (identisch); egal",
"ex": "Me da igual.",
"exN": "Das ist mir egal.",
"pos": "other"
},
{
"t": "la vuelta",
"n": "die Rückkehr; der Spaziergang; das Wechselgeld",
"ex": "Vamos a dar una vuelta.",
"exN": "Lass uns eine Runde drehen.",
"pos": "n",
"g": "f"
},
{
"t": "correr",
"n": "rennen; laufen",
"ex": "Corro cada mañana en el parque.",
"exN": "Ich laufe jeden Morgen im Park.",
"pos": "v"
},
{
"t": "echar",
"n": "werfen; vermissen (mit „de menos“)",
"note": "echar de menos = vermissen",
"ex": "Te echo de menos.",
"exN": "Ich vermisse dich.",
"pos": "v"
},
{
"t": "recibir",
"n": "bekommen (erhalten); empfangen",
"ex": "¿Recibiste mi mensaje?",
"exN": "Hast du meine Nachricht bekommen?",
"pos": "v"
},
{
"t": "acercarse",
"n": "sich nähern",
"ex": "Acércate, no muerdo.",
"exN": "Komm näher, ich beiße nicht.",
"pos": "v"
},
{
"t": "el número",
"n": "die Nummer; die Zahl",
"ex": "¿Me das tu número?",
"exN": "Gibst du mir deine Nummer?",
"pos": "n",
"g": "m"
},
{
"t": "caer",
"n": "fallen",
"ex": "Se me cayó el vaso.",
"exN": "Mir ist das Glas runtergefallen.",
"pos": "v"
},
{
"t": "el auto",
"n": "das Auto (Lateinamerika)",
"ex": "Vamos en auto.",
"exN": "Wir fahren mit dem Auto.",
"pos": "n",
"g": "m"
},
{
"t": "fuerte",
"n": "stark",
"ex": "El café está muy fuerte.",
"exN": "Der Kaffee ist sehr stark.",
"pos": "other"
},
{
"t": "incluso",
"n": "sogar",
"ex": "Incluso mi abuela usa el móvil.",
"exN": "Sogar meine Oma benutzt das Handy.",
"pos": "other"
},
{
"t": "el doctor",
"n": "der Arzt; der Doktor",
"ex": "Tengo cita con el doctor.",
"exN": "Ich habe einen Termin beim Arzt.",
"pos": "n",
"g": "m"
},
{
"t": "comenzar",
"n": "anfangen",
"ex": "La clase comienza a las nueve.",
"exN": "Der Unterricht beginnt um neun.",
"pos": "v"
},
{
"t": "allá",
"n": "dort (weiter weg)",
"ex": "Allá en el norte hace frío.",
"exN": "Dort oben im Norden ist es kalt.",
"pos": "other"
},
{
"t": "la oportunidad",
"n": "die Gelegenheit",
"ex": "Es una gran oportunidad.",
"exN": "Es ist eine große Chance.",
"pos": "n",
"g": "f"
},
{
"t": "el teléfono",
"n": "das Telefon",
"ex": "Suena el teléfono.",
"exN": "Das Telefon klingelt.",
"pos": "n",
"g": "m"
},
{
"t": "arriba",
"n": "oben; nach oben",
"ex": "Mi habitación está arriba.",
"exN": "Mein Zimmer ist oben.",
"pos": "other"
},
{
"t": "disculpar",
"n": "entschuldigen",
"ex": "Disculpe, ¿dónde está el baño?",
"exN": "Entschuldigen Sie, wo ist die Toilette?",
"pos": "v"
},
{
"t": "el final",
"n": "das Ende",
"ex": "Al final todo salió bien.",
"exN": "Am Ende ging alles gut.",
"pos": "n",
"g": "m"
},
{
"t": "perdonar",
"n": "verzeihen",
"ex": "Perdona, no te vi.",
"exN": "Entschuldige, ich habe dich nicht gesehen.",
"pos": "v"
},
{
"t": "subir",
"n": "hinaufgehen; steigen",
"ex": "Sube al coche.",
"exN": "Steig ins Auto.",
"pos": "v"
},
{
"t": "mayor",
"n": "älter; größer",
"ex": "Mi hermana mayor vive en Madrid.",
"exN": "Meine ältere Schwester wohnt in Madrid.",
"pos": "other"
},
{
"t": "permitir",
"n": "erlauben",
"ex": "No se permite fumar.",
"exN": "Rauchen ist nicht erlaubt.",
"pos": "v"
},
{
"t": "meter",
"n": "hineinstecken; hineinlegen",
"ex": "Mete la leche en la nevera.",
"exN": "Stell die Milch in den Kühlschrank.",
"pos": "v"
},
{
"t": "el bebé",
"n": "das Baby",
"ex": "El bebé está dormido.",
"exN": "Das Baby schläft.",
"pos": "n",
"g": "m"
},
{
"t": "decidir",
"n": "entscheiden",
"ex": "Todavía no he decidido.",
"exN": "Ich habe mich noch nicht entschieden.",
"pos": "v"
},
{
"t": "la luz",
"n": "das Licht",
"ex": "Apaga la luz, por favor.",
"exN": "Mach bitte das Licht aus.",
"pos": "n",
"g": "f"
},
{
"t": "sentarse",
"n": "sich setzen",
"ex": "Siéntate aquí.",
"exN": "Setz dich hierher.",
"pos": "v"
},
{
"t": "mover",
"n": "bewegen",
"ex": "No puedo mover el brazo.",
"exN": "Ich kann den Arm nicht bewegen.",
"pos": "v"
},
{
"t": "el plan",
"n": "der Plan",
"ex": "¿Qué planes tienes para el finde?",
"exN": "Was hast du am Wochenende vor?",
"pos": "n",
"g": "m"
},
{
"t": "el diablo",
"n": "der Teufel",
"ex": "¿Qué diablos pasa aquí?",
"exN": "Was zum Teufel ist hier los?",
"pos": "n",
"g": "m"
},
{
"t": "sonar",
"n": "klingen; klingeln",
"ex": "Me suena tu cara.",
"exN": "Dein Gesicht kommt mir bekannt vor.",
"pos": "v"
},
{
"t": "cerrar",
"n": "schließen",
"ex": "Cierra la puerta, por favor.",
"exN": "Mach bitte die Tür zu.",
"pos": "v"
},
{
"t": "ocupado / ocupada",
"n": "beschäftigt; besetzt (m / f)",
"ex": "Lo siento, estoy ocupado.",
"exN": "Tut mir leid, ich bin beschäftigt.",
"pos": "adj"
},
{
"t": "medio / media",
"n": "halb (m / f)",
"ex": "Son las dos y media.",
"exN": "Es ist halb drei.",
"pos": "adj"
},
{
"t": "el demonio",
"n": "der Dämon; der Teufel",
"ex": "¿Dónde demonios están mis llaves?",
"exN": "Wo zum Teufel sind meine Schlüssel?",
"pos": "n",
"g": "m"
},
{
"t": "santo / santa",
"n": "heilig (m / f)",
"ex": "La Semana Santa es en abril.",
"exN": "Die Karwoche ist im April.",
"pos": "adj"
},
{
"t": "exactamente",
"n": "genau (Adverb)",
"ex": "Eso es exactamente lo que quiero.",
"exN": "Das ist genau, was ich will.",
"pos": "other"
},
{
"t": "correcto / correcta",
"n": "richtig (m / f)",
"ex": "La respuesta es correcta.",
"exN": "Die Antwort ist richtig.",
"pos": "adj"
},
{
"t": "abajo",
"n": "unten; nach unten",
"ex": "Te espero abajo.",
"exN": "Ich warte unten auf dich.",
"pos": "other"
},
{
"t": "bonito / bonita",
"n": "hübsch; schön (m / f)",
"ex": "¡Qué casa tan bonita!",
"exN": "Was für ein schönes Haus!",
"pos": "adj"
},
{
"t": "el modo",
"n": "die Art (und Weise); der Modus",
"ex": "De todos modos, voy a ir.",
"exN": "Ich gehe jedenfalls hin.",
"pos": "n",
"g": "m"
},
{
"t": "la foto",
"n": "das Foto",
"ex": "¿Nos haces una foto?",
"exN": "Machst du ein Foto von uns?",
"pos": "n",
"g": "f"
},
{
"t": "convertirse",
"n": "werden (zu); sich verwandeln",
"ex": "Se convirtió en un gran actor.",
"exN": "Er wurde ein großer Schauspieler.",
"pos": "v"
},
{
"t": "el capitán",
"n": "der Kapitän",
"ex": "El capitán habla por el altavoz.",
"exN": "Der Kapitän spricht durch den Lautsprecher.",
"pos": "n",
"g": "m"
},
{
"t": "negro / negra",
"n": "schwarz (m / f)",
"ex": "Me gusta el café negro.",
"exN": "Ich mag schwarzen Kaffee.",
"pos": "adj"
},
{
"t": "la chica",
"n": "das Mädchen; die junge Frau",
"ex": "La chica de la tienda es muy amable.",
"exN": "Die junge Frau im Laden ist sehr nett.",
"pos": "n",
"g": "f"
},
{
"t": "el negocio",
"n": "das Geschäft",
"ex": "Tiene un negocio de ropa.",
"exN": "Sie hat ein Bekleidungsgeschäft.",
"pos": "n",
"g": "m"
},
{
"t": "el muchacho",
"n": "der Junge; der Bursche",
"ex": "El muchacho corre hacia la playa.",
"exN": "Der Junge rennt zum Strand.",
"pos": "n",
"g": "m"
},
{
"t": "atrás",
"n": "hinten; zurück",
"ex": "Da un paso atrás.",
"exN": "Geh einen Schritt zurück.",
"pos": "other"
},
{
"t": "perdido / perdida",
"n": "verloren; verirrt (m / f)",
"ex": "Creo que estamos perdidos.",
"exN": "Ich glaube, wir haben uns verirrt.",
"pos": "adj"
},
{
"t": "próximo / próxima",
"n": "nächster (m / f)",
"ex": "Bajo en la próxima parada.",
"exN": "Ich steige an der nächsten Haltestelle aus.",
"pos": "adj"
},
{
"t": "el pie",
"n": "der Fuß",
"ex": "Vamos a pie.",
"exN": "Wir gehen zu Fuß.",
"pos": "n",
"g": "m"
},
{
"t": "el par",
"n": "das Paar (zwei Stück)",
"ex": "Un par de zapatos.",
"exN": "Ein Paar Schuhe.",
"pos": "n",
"g": "m"
},
{
"t": "hermoso / hermosa",
"n": "wunderschön (m / f)",
"ex": "Es un día hermoso.",
"exN": "Es ist ein wunderschöner Tag.",
"pos": "adj"
},
{
"t": "el idiota / la idiota",
"n": "der Idiot / die Idiotin",
"ex": "No seas idiota.",
"exN": "Sei kein Idiot.",
"pos": "n"
},
{
"t": "prometer",
"n": "versprechen",
"ex": "Te lo prometo.",
"exN": "Ich verspreche es dir.",
"pos": "v"
},
{
"t": "vivo / viva",
"n": "lebendig; am Leben (m / f)",
"ex": "El pez todavía está vivo.",
"exN": "Der Fisch lebt noch.",
"pos": "adj"
},
{
"t": "quedarse",
"n": "bleiben",
"ex": "Me quedo en casa esta noche.",
"exN": "Ich bleibe heute Abend zu Hause.",
"pos": "v"
},
{
"t": "coger",
"n": "nehmen; (Spanien) greifen; (Lateinamerika: vulgär!)",
"ex": "Cojo el autobús a las ocho.",
"exN": "Ich nehme den Bus um acht.",
"pos": "v"
},
{
"t": "equivocarse",
"n": "sich irren",
"ex": "Perdón, me equivoqué de número.",
"exN": "Entschuldigung, ich habe mich verwählt.",
"pos": "v"
},
{
"t": "salvar",
"n": "retten",
"ex": "El perro le salvó la vida.",
"exN": "Der Hund rettete ihm das Leben.",
"pos": "v"
},
{
"t": "perfecto / perfecta",
"n": "perfekt (m / f)",
"ex": "¡Perfecto, nos vemos allí!",
"exN": "Perfekt, wir sehen uns dort!",
"pos": "adj"
},
{
"t": "raro / rara",
"n": "seltsam; selten (m / f)",
"ex": "Qué raro, no contesta.",
"exN": "Komisch, er antwortet nicht.",
"pos": "adj"
},
{
"t": "probablemente",
"n": "wahrscheinlich",
"ex": "Probablemente llegue tarde.",
"exN": "Ich komme wahrscheinlich spät.",
"pos": "other"
},
{
"t": "diferente",
"n": "anders; verschieden",
"ex": "Somos muy diferentes.",
"exN": "Wir sind sehr verschieden.",
"pos": "other"
},
{
"t": "crear",
"n": "erschaffen; gründen",
"ex": "Creó su propia empresa.",
"exN": "Sie gründete ihre eigene Firma.",
"pos": "v"
},
{
"t": "el millón",
"n": "die Million",
"ex": "Madrid tiene más de tres millones de habitantes.",
"exN": "Madrid hat über drei Millionen Einwohner.",
"pos": "n",
"g": "m"
},
{
"t": "el dólar",
"n": "der Dollar",
"ex": "Cuesta diez dólares.",
"exN": "Es kostet zehn Dollar.",
"pos": "n",
"g": "m"
},
{
"t": "el sentido",
"n": "der Sinn",
"ex": "No tiene sentido.",
"exN": "Das ergibt keinen Sinn.",
"pos": "n",
"g": "m"
},
{
"t": "quitar",
"n": "wegnehmen; ausziehen",
"ex": "Quítate los zapatos.",
"exN": "Zieh die Schuhe aus.",
"pos": "v"
},
{
"t": "tampoco",
"n": "auch nicht",
"ex": "Yo tampoco lo sé.",
"exN": "Ich weiß es auch nicht.",
"pos": "other"
},
{
"t": "el oído",
"n": "das Gehör; das (innere) Ohr",
"ex": "Me duele el oído.",
"exN": "Mir tut das Ohr weh.",
"pos": "n",
"g": "m"
},
{
"t": "molestar",
"n": "stören",
"ex": "¿Te molesta la música?",
"exN": "Stört dich die Musik?",
"pos": "v"
},
{
"t": "tocar",
"n": "berühren; spielen (Instrument); dran sein",
"ex": "Toco la guitarra.",
"exN": "Ich spiele Gitarre.",
"pos": "v"
},
{
"t": "mil",
"n": "tausend",
"ex": "Mil gracias.",
"exN": "Tausend Dank.",
"pos": "other"
},
{
"t": "el paso",
"n": "der Schritt",
"ex": "Paso a paso.",
"exN": "Schritt für Schritt.",
"pos": "n",
"g": "m"
},
{
"t": "el sitio",
"n": "der Ort; der Platz",
"ex": "No hay sitio para aparcar.",
"exN": "Es gibt keinen Parkplatz.",
"pos": "n",
"g": "m"
},
{
"t": "imaginar",
"n": "sich vorstellen",
"ex": "Imagina que estás en la playa.",
"exN": "Stell dir vor, du bist am Strand.",
"pos": "v"
},
{
"t": "la llamada",
"n": "der Anruf",
"ex": "Tienes tres llamadas perdidas.",
"exN": "Du hast drei verpasste Anrufe.",
"pos": "n",
"g": "f"
},
{
"t": "andar",
"n": "gehen; laufen (auch: funktionieren)",
"ex": "Me gusta andar por la ciudad.",
"exN": "Ich gehe gern durch die Stadt.",
"pos": "v"
},
{
"t": "servir",
"n": "dienen; servieren; taugen",
"ex": "¿Para qué sirve esto?",
"exN": "Wofür ist das gut?",
"pos": "v"
},
{
"t": "simplemente",
"n": "einfach (Adverb); bloß",
"ex": "Simplemente no tengo tiempo.",
"exN": "Ich habe einfach keine Zeit.",
"pos": "other"
},
{
"t": "el asunto",
"n": "die Angelegenheit",
"ex": "No es asunto tuyo.",
"exN": "Das geht dich nichts an.",
"pos": "n",
"g": "m"
},
{
"t": "la oficina",
"n": "das Büro",
"ex": "Trabajo en una oficina.",
"exN": "Ich arbeite in einem Büro.",
"pos": "n",
"g": "f"
},
{
"t": "humano / humana",
"n": "menschlich (m / f)",
"ex": "Es un error humano.",
"exN": "Das ist menschliches Versagen.",
"pos": "adj"
},
{
"t": "peor",
"n": "schlechter; schlimmer",
"ex": "Hoy estoy peor que ayer.",
"exN": "Heute geht es mir schlechter als gestern.",
"pos": "other"
},
{
"t": "tranquilo / tranquila",
"n": "ruhig (m / f)",
"ex": "Tranquilo, no pasa nada.",
"exN": "Ruhig, alles gut.",
"pos": "adj"
},
{
"t": "la cama",
"n": "das Bett",
"ex": "Me voy a la cama.",
"exN": "Ich gehe ins Bett.",
"pos": "n",
"g": "f"
},
{
"t": "estúpido / estúpida",
"n": "dumm (m / f)",
"ex": "Fue una pregunta estúpida.",
"exN": "Das war eine dumme Frage.",
"pos": "adj"
},
{
"t": "arreglar",
"n": "reparieren; in Ordnung bringen",
"ex": "¿Puedes arreglar la bici?",
"exN": "Kannst du das Fahrrad reparieren?",
"pos": "v"
},
{
"t": "desear",
"n": "wünschen",
"ex": "Te deseo mucha suerte.",
"exN": "Ich wünsche dir viel Glück.",
"pos": "v"
},
{
"t": "aceptar",
"n": "annehmen (akzeptieren)",
"ex": "Aceptamos tarjetas.",
"exN": "Wir akzeptieren Karten.",
"pos": "v"
},
{
"t": "seis",
"n": "sechs",
"ex": "Somos seis personas.",
"exN": "Wir sind sechs Personen.",
"pos": "other"
},
{
"t": "unir",
"n": "verbinden; vereinen",
"ex": "El puente une las dos orillas.",
"exN": "Die Brücke verbindet die beiden Ufer.",
"pos": "v"
},
{
"t": "la seguridad",
"n": "die Sicherheit",
"ex": "La seguridad es lo primero.",
"exN": "Sicherheit geht vor.",
"pos": "n",
"g": "f"
},
{
"t": "especial",
"n": "besonders (Adjektiv); speziell",
"ex": "Hoy es un día especial.",
"exN": "Heute ist ein besonderer Tag.",
"pos": "other"
},
{
"t": "enseñar",
"n": "lehren; zeigen",
"ex": "Te enseño la casa.",
"exN": "Ich zeige dir das Haus.",
"pos": "v"
},
{
"t": "parar",
"n": "anhalten; aufhören",
"ex": "Para aquí, por favor.",
"exN": "Halt bitte hier.",
"pos": "v"
},
{
"t": "real",
"n": "echt; königlich",
"ex": "Es una historia real.",
"exN": "Das ist eine wahre Geschichte.",
"pos": "other"
},
{
"t": "romper",
"n": "zerbrechen; kaputt machen",
"ex": "Rompí mi móvil.",
"exN": "Ich habe mein Handy kaputt gemacht.",
"pos": "v"
},
{
"t": "tonto / tonta",
"n": "dumm; albern (m / f)",
"ex": "No seas tonto.",
"exN": "Sei nicht albern.",
"pos": "adj"
},
{
"t": "mostrar",
"n": "zeigen",
"ex": "Muéstrame tu pasaporte.",
"exN": "Zeig mir deinen Pass.",
"pos": "v"
},
{
"t": "libre",
"n": "frei",
"ex": "¿Está libre este asiento?",
"exN": "Ist dieser Platz frei?",
"pos": "other"
},
{
"t": "el pueblo",
"n": "das Dorf; das Volk",
"ex": "Mis abuelos viven en un pueblo pequeño.",
"exN": "Meine Großeltern wohnen in einem kleinen Dorf.",
"pos": "n",
"g": "m"
}
]
},
{
"id": "freq3",
"name": "Häufigste 401–600",
"words": [
{
"t": "asegurar",
"n": "versichern; sicherstellen",
"ex": "Te aseguro que es verdad.",
"exN": "Ich versichere dir, dass es wahr ist.",
"pos": "v"
},
{
"t": "la fuerza",
"n": "die Kraft",
"ex": "No tengo fuerza para levantarlo.",
"exN": "Ich habe nicht die Kraft, es hochzuheben.",
"pos": "n",
"g": "f"
},
{
"t": "bastar",
"n": "genügen",
"ex": "¡Basta ya!",
"exN": "Jetzt reicht's!",
"pos": "v"
},
{
"t": "el cambio",
"n": "die Änderung; das Wechselgeld",
"ex": "¿Tienes cambio de veinte?",
"exN": "Kannst du zwanzig wechseln?",
"pos": "n",
"g": "m"
},
{
"t": "el cuarto",
"n": "das Zimmer; das Viertel",
"ex": "Son las tres y cuarto.",
"exN": "Es ist Viertel nach drei.",
"pos": "n",
"g": "m"
},
{
"t": "presentar",
"n": "vorstellen",
"ex": "Te presento a mi novia.",
"exN": "Ich stelle dir meine Freundin vor.",
"pos": "v"
},
{
"t": "el puesto",
"n": "die Stelle; der Stand",
"ex": "Busco un puesto de trabajo.",
"exN": "Ich suche eine Arbeitsstelle.",
"pos": "n",
"g": "m"
},
{
"t": "explicar",
"n": "erklären",
"ex": "¿Me lo explicas otra vez?",
"exN": "Erklärst du es mir noch einmal?",
"pos": "v"
},
{
"t": "despertarse",
"n": "aufwachen",
"ex": "Me despierto a las siete.",
"exN": "Ich wache um sieben auf.",
"pos": "v"
},
{
"t": "el resto",
"n": "der Rest",
"ex": "El resto lo hago mañana.",
"exN": "Den Rest mache ich morgen.",
"pos": "n",
"g": "m"
},
{
"t": "el mensaje",
"n": "die Nachricht (SMS, Botschaft)",
"ex": "Te mandé un mensaje.",
"exN": "Ich habe dir eine Nachricht geschickt.",
"pos": "n",
"g": "m"
},
{
"t": "increíble",
"n": "unglaublich",
"ex": "¡Es increíble!",
"exN": "Das ist unglaublich!",
"pos": "other"
},
{
"t": "el fuego",
"n": "das Feuer",
"ex": "¿Tienes fuego?",
"exN": "Hast du Feuer?",
"pos": "n",
"g": "m"
},
{
"t": "duro / dura",
"n": "hart (m / f)",
"ex": "Fue un día muy duro.",
"exN": "Es war ein sehr harter Tag.",
"pos": "adj"
},
{
"t": "referirse",
"n": "sich beziehen",
"ex": "¿A qué te refieres?",
"exN": "Was meinst du damit?",
"pos": "v"
},
{
"t": "la música",
"n": "die Musik",
"ex": "Escucho música en el tren.",
"exN": "Ich höre im Zug Musik.",
"pos": "n",
"g": "f"
},
{
"t": "anoche",
"n": "gestern Abend; letzte Nacht",
"ex": "Anoche salimos a cenar.",
"exN": "Gestern Abend sind wir essen gegangen.",
"pos": "other"
},
{
"t": "el error",
"n": "der Fehler",
"ex": "Fue un error.",
"exN": "Das war ein Fehler.",
"pos": "n",
"g": "m"
},
{
"t": "el caballero",
"n": "der Herr; der Ritter",
"ex": "Damas y caballeros, bienvenidos.",
"exN": "Meine Damen und Herren, willkommen.",
"pos": "n",
"g": "m"
},
{
"t": "la falta",
"n": "der Mangel; das Fehlen",
"ex": "No hace falta.",
"exN": "Das ist nicht nötig.",
"pos": "n",
"g": "f"
},
{
"t": "el perdón",
"n": "die Verzeihung",
"ex": "Te pido perdón.",
"exN": "Ich bitte dich um Verzeihung.",
"pos": "n",
"g": "m"
},
{
"t": "preparar",
"n": "vorbereiten; zubereiten",
"ex": "Preparo la cena.",
"exN": "Ich mache das Abendessen.",
"pos": "v"
},
{
"t": "bajar",
"n": "hinuntergehen; aussteigen; leiser machen",
"ex": "Baja el volumen, por favor.",
"exN": "Mach bitte leiser.",
"pos": "v"
},
{
"t": "la niña",
"n": "das Mädchen (Kind)",
"ex": "La niña juega en el parque.",
"exN": "Das Mädchen spielt im Park.",
"pos": "n",
"g": "f"
},
{
"t": "ambos / ambas",
"n": "beide (m / f)",
"ex": "Ambos hablan español.",
"exN": "Beide sprechen Spanisch.",
"pos": "adj"
},
{
"t": "la relación",
"n": "die Beziehung",
"ex": "Tenemos una buena relación.",
"exN": "Wir haben eine gute Beziehung.",
"pos": "n",
"g": "f"
},
{
"t": "verdadero / verdadera",
"n": "wahr; echt (m / f)",
"ex": "Es un verdadero amigo.",
"exN": "Er ist ein echter Freund.",
"pos": "adj"
},
{
"t": "divertido / divertida",
"n": "lustig; unterhaltsam (m / f)",
"ex": "La fiesta fue muy divertida.",
"exN": "Die Party war sehr lustig.",
"pos": "adj"
},
{
"t": "temer",
"n": "fürchten",
"ex": "Me temo que no.",
"exN": "Ich fürchte, nein.",
"pos": "v"
},
{
"t": "el grupo",
"n": "die Gruppe",
"ex": "Viajamos en grupo.",
"exN": "Wir reisen in einer Gruppe.",
"pos": "n",
"g": "m"
},
{
"t": "el daño",
"n": "der Schaden",
"ex": "¿Te has hecho daño?",
"exN": "Hast du dir wehgetan?",
"pos": "n",
"g": "m"
},
{
"t": "la disculpa",
"n": "die Entschuldigung",
"ex": "Te debo una disculpa.",
"exN": "Ich schulde dir eine Entschuldigung.",
"pos": "n",
"g": "f"
},
{
"t": "general",
"n": "allgemein",
"ex": "En general, estoy contento.",
"exN": "Im Allgemeinen bin ich zufrieden.",
"pos": "other"
},
{
"t": "detrás",
"n": "hinten; hinter",
"note": "detrás de = hinter",
"ex": "El parque está detrás del hotel.",
"exN": "Der Park ist hinter dem Hotel.",
"pos": "other"
},
{
"t": "golpear",
"n": "schlagen",
"ex": "No golpees la puerta.",
"exN": "Schlag nicht gegen die Tür.",
"pos": "v"
},
{
"t": "el trato",
"n": "der Umgang; der Deal",
"ex": "¡Trato hecho!",
"exN": "Abgemacht!",
"pos": "n",
"g": "m"
},
{
"t": "amar",
"n": "lieben",
"ex": "Te amo.",
"exN": "Ich liebe dich.",
"pos": "v"
},
{
"t": "existir",
"n": "existieren",
"ex": "Los fantasmas no existen.",
"exN": "Gespenster gibt es nicht.",
"pos": "v"
},
{
"t": "el abogado",
"n": "der Anwalt",
"ex": "Necesito hablar con mi abogado.",
"exN": "Ich muss mit meinem Anwalt sprechen.",
"pos": "n",
"g": "m"
},
{
"t": "la información",
"n": "die Information",
"ex": "Más información en la web.",
"exN": "Mehr Informationen auf der Website.",
"pos": "n",
"g": "f"
},
{
"t": "la voz",
"n": "die Stimme",
"ex": "Tiene una voz muy bonita.",
"exN": "Sie hat eine sehr schöne Stimme.",
"pos": "n",
"g": "f"
},
{
"t": "el control",
"n": "die Kontrolle",
"ex": "Todo está bajo control.",
"exN": "Alles ist unter Kontrolle.",
"pos": "n",
"g": "m"
},
{
"t": "siguiente",
"n": "folgend; nächster",
"ex": "Al día siguiente llovió.",
"exN": "Am nächsten Tag regnete es.",
"pos": "other"
},
{
"t": "preferir",
"n": "vorziehen; lieber mögen",
"ex": "Prefiero el té al café.",
"exN": "Ich mag Tee lieber als Kaffee.",
"pos": "v"
},
{
"t": "continuar",
"n": "weitermachen",
"ex": "Continúa recto.",
"exN": "Geh geradeaus weiter.",
"pos": "v"
},
{
"t": "levantarse",
"n": "aufstehen",
"ex": "Me levanto temprano.",
"exN": "Ich stehe früh auf.",
"pos": "v"
},
{
"t": "la cita",
"n": "der Termin; das Date",
"ex": "Tengo una cita a las cinco.",
"exN": "Ich habe um fünf einen Termin.",
"pos": "n",
"g": "f"
},
{
"t": "maravilloso / maravillosa",
"n": "wunderbar (m / f)",
"ex": "Fue un viaje maravilloso.",
"exN": "Es war eine wunderbare Reise.",
"pos": "adj"
},
{
"t": "la respuesta",
"n": "die Antwort",
"ex": "No sé la respuesta.",
"exN": "Ich weiß die Antwort nicht.",
"pos": "n",
"g": "f"
},
{
"t": "lograr",
"n": "schaffen; erreichen",
"ex": "¡Lo logramos!",
"exN": "Wir haben es geschafft!",
"pos": "v"
},
{
"t": "soler",
"n": "pflegen zu; normalerweise tun",
"ex": "Suelo desayunar en casa.",
"exN": "Ich frühstücke normalerweise zu Hause.",
"pos": "v"
},
{
"t": "el sistema",
"n": "das System",
"ex": "El sistema no funciona.",
"exN": "Das System funktioniert nicht.",
"pos": "n",
"g": "m"
},
{
"t": "el frente",
"n": "die Front; gegenüber",
"note": "frente a = gegenüber",
"ex": "El hotel está frente al mar.",
"exN": "Das Hotel liegt gegenüber dem Meer.",
"pos": "n",
"g": "m"
},
{
"t": "el baño",
"n": "das Bad; die Toilette",
"ex": "¿Dónde está el baño?",
"exN": "Wo ist die Toilette?",
"pos": "n",
"g": "m"
},
{
"t": "agradecer",
"n": "danken",
"ex": "Te agradezco mucho.",
"exN": "Ich danke dir sehr.",
"pos": "v"
},
{
"t": "personal",
"n": "persönlich",
"ex": "Es un asunto personal.",
"exN": "Das ist eine persönliche Angelegenheit.",
"pos": "other"
},
{
"t": "caminar",
"n": "(zu Fuß) gehen; spazieren",
"ex": "Caminamos por la playa.",
"exN": "Wir gingen am Strand spazieren.",
"pos": "v"
},
{
"t": "el odio",
"n": "der Hass",
"ex": "El odio no ayuda a nadie.",
"exN": "Hass hilft niemandem.",
"pos": "n",
"g": "m"
},
{
"t": "la línea",
"n": "die Linie",
"ex": "Toma la línea tres del metro.",
"exN": "Nimm die U-Bahn-Linie drei.",
"pos": "n",
"g": "f"
},
{
"t": "la caja",
"n": "die Kiste; die Kasse",
"ex": "Pague en la caja, por favor.",
"exN": "Bitte zahlen Sie an der Kasse.",
"pos": "n",
"g": "f"
},
{
"t": "tirar",
"n": "werfen; wegwerfen; ziehen",
"ex": "No tires papeles al suelo.",
"exN": "Wirf kein Papier auf den Boden.",
"pos": "v"
},
{
"t": "la pena",
"n": "die Strafe; der Kummer",
"note": "¡qué pena! = wie schade!",
"ex": "¡Qué pena que no vengas!",
"exN": "Schade, dass du nicht kommst!",
"pos": "n",
"g": "f"
},
{
"t": "el dolor",
"n": "der Schmerz",
"ex": "Tengo dolor de cabeza.",
"exN": "Ich habe Kopfschmerzen.",
"pos": "n",
"g": "m"
},
{
"t": "aparecer",
"n": "erscheinen; auftauchen",
"ex": "Mis llaves aparecieron en el coche.",
"exN": "Meine Schlüssel sind im Auto aufgetaucht.",
"pos": "v"
},
{
"t": "responder",
"n": "antworten",
"ex": "No responde al teléfono.",
"exN": "Er geht nicht ans Telefon.",
"pos": "v"
},
{
"t": "la boca",
"n": "der Mund",
"ex": "Abre la boca.",
"exN": "Mach den Mund auf.",
"pos": "n",
"g": "f"
},
{
"t": "encima",
"n": "oben drauf; auf",
"note": "encima de = auf",
"ex": "El libro está encima de la mesa.",
"exN": "Das Buch liegt auf dem Tisch.",
"pos": "other"
},
{
"t": "la atención",
"n": "die Aufmerksamkeit",
"ex": "Presta atención, por favor.",
"exN": "Pass bitte auf.",
"pos": "n",
"g": "f"
},
{
"t": "la calma",
"n": "die Ruhe",
"ex": "Con calma, no hay prisa.",
"exN": "Ganz ruhig, keine Eile.",
"pos": "n",
"g": "f"
},
{
"t": "el servicio",
"n": "der Service; die Toilette (Spanien)",
"ex": "El servicio es excelente.",
"exN": "Der Service ist ausgezeichnet.",
"pos": "n",
"g": "m"
},
{
"t": "la mente",
"n": "der Verstand; der Geist",
"ex": "Tengo la mente en blanco.",
"exN": "Ich habe einen Blackout.",
"pos": "n",
"g": "f"
},
{
"t": "sino",
"n": "sondern",
"ex": "No es rojo, sino naranja.",
"exN": "Es ist nicht rot, sondern orange.",
"pos": "other"
},
{
"t": "destruir",
"n": "zerstören",
"ex": "La tormenta destruyó el puente.",
"exN": "Der Sturm zerstörte die Brücke.",
"pos": "v"
},
{
"t": "el aire",
"n": "die Luft",
"ex": "Necesito aire fresco.",
"exN": "Ich brauche frische Luft.",
"pos": "n",
"g": "m"
},
{
"t": "la decisión",
"n": "die Entscheidung",
"ex": "Es una decisión difícil.",
"exN": "Das ist eine schwierige Entscheidung.",
"pos": "n",
"g": "f"
},
{
"t": "rojo / roja",
"n": "rot (m / f)",
"ex": "Me gusta el vestido rojo.",
"exN": "Mir gefällt das rote Kleid.",
"pos": "adj"
},
{
"t": "jamás",
"n": "niemals",
"ex": "Jamás lo olvidaré.",
"exN": "Ich werde es niemals vergessen.",
"pos": "other"
},
{
"t": "cantar",
"n": "singen",
"ex": "Canta muy bien.",
"exN": "Sie singt sehr gut.",
"pos": "v"
},
{
"t": "la situación",
"n": "die Situation",
"ex": "Es una situación difícil.",
"exN": "Das ist eine schwierige Lage.",
"pos": "n",
"g": "f"
},
{
"t": "conducir",
"n": "fahren (Auto, Spanien)",
"ex": "No sé conducir.",
"exN": "Ich kann nicht Auto fahren.",
"pos": "v"
},
{
"t": "frío / fría",
"n": "kalt (m / f)",
"ex": "El agua está fría.",
"exN": "Das Wasser ist kalt.",
"pos": "adj"
},
{
"t": "la novia",
"n": "die (feste) Freundin; die Braut",
"ex": "Te presento a mi novia.",
"exN": "Ich stelle dir meine Freundin vor.",
"pos": "n",
"g": "f"
},
{
"t": "enterarse",
"n": "erfahren; mitbekommen",
"ex": "¿Te has enterado de la noticia?",
"exN": "Hast du die Nachricht mitbekommen?",
"pos": "v"
},
{
"t": "el gusto",
"n": "der Geschmack; das Vergnügen",
"ex": "Mucho gusto.",
"exN": "Freut mich.",
"pos": "n",
"g": "m"
},
{
"t": "la compañía",
"n": "die Gesellschaft (Begleitung); die Firma",
"ex": "Gracias por tu compañía.",
"exN": "Danke für deine Gesellschaft.",
"pos": "n",
"g": "f"
},
{
"t": "la edad",
"n": "das Alter",
"ex": "¿Qué edad tienes?",
"exN": "Wie alt bist du?",
"pos": "n",
"g": "f"
},
{
"t": "el maestro",
"n": "der Lehrer (Grundschule); der Meister",
"ex": "La maestra es muy paciente.",
"exN": "Die Lehrerin ist sehr geduldig.",
"pos": "n",
"g": "m"
},
{
"t": "el regalo",
"n": "das Geschenk",
"ex": "Es un regalo para ti.",
"exN": "Das ist ein Geschenk für dich.",
"pos": "n",
"g": "m"
},
{
"t": "ofrecer",
"n": "anbieten",
"ex": "¿Te puedo ofrecer algo?",
"exN": "Kann ich dir etwas anbieten?",
"pos": "v"
},
{
"t": "alrededor",
"n": "herum; ungefähr",
"ex": "Llegamos alrededor de las diez.",
"exN": "Wir kommen gegen zehn an.",
"pos": "other"
},
{
"t": "normal",
"n": "normal",
"ex": "Es normal estar nervioso.",
"exN": "Es ist normal, nervös zu sein.",
"pos": "other"
},
{
"t": "lamentar",
"n": "bedauern",
"note": "lo lamento = es tut mir leid",
"ex": "Lo lamento mucho.",
"exN": "Es tut mir sehr leid.",
"pos": "v"
},
{
"t": "el montón",
"n": "der Haufen; eine Menge",
"ex": "Tengo un montón de trabajo.",
"exN": "Ich habe einen Haufen Arbeit.",
"pos": "n",
"g": "m"
},
{
"t": "el accidente",
"n": "der Unfall",
"ex": "Hubo un accidente en la autopista.",
"exN": "Auf der Autobahn gab es einen Unfall.",
"pos": "n",
"g": "m"
},
{
"t": "luchar",
"n": "kämpfen",
"ex": "Hay que luchar por tus sueños.",
"exN": "Man muss für seine Träume kämpfen.",
"pos": "v"
},
{
"t": "capaz",
"n": "fähig",
"ex": "Eres capaz de todo.",
"exN": "Du schaffst alles.",
"pos": "other"
},
{
"t": "la carrera",
"n": "das Studium (Studiengang); das Rennen; die Karriere",
"ex": "Estudio la carrera de Derecho.",
"exN": "Ich studiere Jura.",
"pos": "n",
"g": "f"
},
{
"t": "cansado / cansada",
"n": "müde (m / f)",
"ex": "Estoy muy cansada.",
"exN": "Ich bin sehr müde.",
"pos": "adj"
},
{
"t": "adónde",
"n": "wohin",
"ex": "¿Adónde vas?",
"exN": "Wohin gehst du?",
"pos": "other"
},
{
"t": "actuar",
"n": "handeln; schauspielern",
"ex": "Actúa en una serie de televisión.",
"exN": "Sie spielt in einer Fernsehserie.",
"pos": "v"
},
{
"t": "la reunión",
"n": "die Besprechung; das Treffen",
"ex": "Tengo una reunión a las diez.",
"exN": "Ich habe um zehn eine Besprechung.",
"pos": "n",
"g": "f"
},
{
"t": "el traje",
"n": "der Anzug; das Kostüm",
"ex": "Lleva un traje azul.",
"exN": "Er trägt einen blauen Anzug.",
"pos": "n",
"g": "m"
},
{
"t": "el novio",
"n": "der (feste) Freund; der Bräutigam",
"ex": "Su novio es mexicano.",
"exN": "Ihr Freund ist Mexikaner.",
"pos": "n",
"g": "m"
},
{
"t": "merecer",
"n": "verdienen (Lob, Strafe)",
"ex": "Te mereces unas vacaciones.",
"exN": "Du hast dir Urlaub verdient.",
"pos": "v"
},
{
"t": "el cargo",
"n": "das Amt; die Verantwortung",
"ex": "Está a cargo del proyecto.",
"exN": "Sie ist für das Projekt verantwortlich.",
"pos": "n",
"g": "m"
},
{
"t": "la droga",
"n": "die Droge",
"ex": "Las drogas son peligrosas.",
"exN": "Drogen sind gefährlich.",
"pos": "n",
"g": "f"
},
{
"t": "necesario / necesaria",
"n": "nötig (m / f)",
"ex": "No es necesario.",
"exN": "Das ist nicht nötig.",
"pos": "adj"
},
{
"t": "abandonar",
"n": "verlassen; aufgeben",
"ex": "Nunca abandones tus sueños.",
"exN": "Gib deine Träume nie auf.",
"pos": "v"
},
{
"t": "las ganas",
"n": "die Lust",
"note": "tener ganas de = Lust haben auf",
"ex": "Tengo ganas de ir a la playa.",
"exN": "Ich habe Lust, an den Strand zu gehen.",
"pos": "n",
"g": "f"
},
{
"t": "la vista",
"n": "die Aussicht; der Blick",
"ex": "¡Qué vista tan bonita!",
"exN": "Was für eine schöne Aussicht!",
"pos": "n",
"g": "f"
},
{
"t": "obtener",
"n": "erhalten",
"ex": "Obtuvo el primer premio.",
"exN": "Sie erhielt den ersten Preis.",
"pos": "v"
},
{
"t": "averiguar",
"n": "herausfinden",
"ex": "Voy a averiguar el horario.",
"exN": "Ich finde den Fahrplan heraus.",
"pos": "v"
},
{
"t": "tras",
"n": "nach; hinter",
"ex": "Tras la cena, fuimos a bailar.",
"exN": "Nach dem Abendessen gingen wir tanzen.",
"pos": "other"
},
{
"t": "el placer",
"n": "das Vergnügen",
"ex": "Es un placer conocerte.",
"exN": "Es ist mir ein Vergnügen, dich kennenzulernen.",
"pos": "n",
"g": "m"
},
{
"t": "casado / casada",
"n": "verheiratet (m / f)",
"ex": "¿Estás casado?",
"exN": "Bist du verheiratet?",
"pos": "adj"
},
{
"t": "considerar",
"n": "in Betracht ziehen; halten für",
"ex": "Lo considero un amigo.",
"exN": "Ich halte ihn für einen Freund.",
"pos": "v"
},
{
"t": "el brazo",
"n": "der Arm",
"ex": "Me rompí el brazo.",
"exN": "Ich habe mir den Arm gebrochen.",
"pos": "n",
"g": "m"
},
{
"t": "la mesa",
"n": "der Tisch",
"ex": "La comida está en la mesa.",
"exN": "Das Essen steht auf dem Tisch.",
"pos": "n",
"g": "f"
},
{
"t": "la dirección",
"n": "die Adresse; die Richtung",
"ex": "¿Cuál es tu dirección?",
"exN": "Wie ist deine Adresse?",
"pos": "n",
"g": "f"
},
{
"t": "comprender",
"n": "verstehen",
"ex": "No comprendo esta palabra.",
"exN": "Ich verstehe dieses Wort nicht.",
"pos": "v"
},
{
"t": "el avión",
"n": "das Flugzeug",
"ex": "El avión sale a las seis.",
"exN": "Das Flugzeug startet um sechs.",
"pos": "n",
"g": "m"
},
{
"t": "conocido / conocida",
"n": "bekannt (m / f)",
"ex": "Es un actor muy conocido.",
"exN": "Er ist ein sehr bekannter Schauspieler.",
"pos": "adj"
},
{
"t": "la mitad",
"n": "die Hälfte",
"ex": "Dame la mitad.",
"exN": "Gib mir die Hälfte.",
"pos": "n",
"g": "f"
},
{
"t": "el centro",
"n": "das Zentrum",
"ex": "Vivimos en el centro.",
"exN": "Wir wohnen im Zentrum.",
"pos": "n",
"g": "m"
},
{
"t": "el programa",
"n": "das Programm; die Sendung",
"ex": "Es mi programa favorito.",
"exN": "Das ist meine Lieblingssendung.",
"pos": "n",
"g": "m"
},
{
"t": "la broma",
"n": "der Witz; der Scherz",
"ex": "Es una broma.",
"exN": "Das ist ein Scherz.",
"pos": "n",
"g": "f"
},
{
"t": "el ataque",
"n": "der Angriff",
"ex": "Sufrió un ataque de nervios.",
"exN": "Sie hatte einen Nervenzusammenbruch.",
"pos": "n",
"g": "m"
},
{
"t": "jurar",
"n": "schwören",
"ex": "Te lo juro.",
"exN": "Ich schwöre es dir.",
"pos": "v"
},
{
"t": "bienvenido / bienvenida",
"n": "willkommen (m / f)",
"ex": "¡Bienvenidos a Madrid!",
"exN": "Willkommen in Madrid!",
"pos": "adj"
},
{
"t": "el soldado",
"n": "der Soldat",
"ex": "El soldado volvió a casa.",
"exN": "Der Soldat kehrte nach Hause zurück.",
"pos": "n",
"g": "m"
},
{
"t": "horrible",
"n": "schrecklich",
"ex": "Hace un tiempo horrible.",
"exN": "Es ist schreckliches Wetter.",
"pos": "other"
},
{
"t": "atacar",
"n": "angreifen",
"ex": "El perro no ataca.",
"exN": "Der Hund greift nicht an.",
"pos": "v"
},
{
"t": "gracioso / graciosa",
"n": "witzig (m / f)",
"ex": "Tu hermano es muy gracioso.",
"exN": "Dein Bruder ist sehr witzig.",
"pos": "adj"
},
{
"t": "el principio",
"n": "der Anfang; das Prinzip",
"ex": "Al principio no entendía nada.",
"exN": "Am Anfang verstand ich nichts.",
"pos": "n",
"g": "m"
},
{
"t": "pelear",
"n": "kämpfen; sich prügeln; streiten",
"ex": "Mis hermanos siempre pelean.",
"exN": "Meine Geschwister streiten immer.",
"pos": "v"
},
{
"t": "el animal",
"n": "das Tier",
"ex": "¿Te gustan los animales?",
"exN": "Magst du Tiere?",
"pos": "n",
"g": "m"
},
{
"t": "la duda",
"n": "der Zweifel",
"ex": "Sin duda.",
"exN": "Ohne Zweifel.",
"pos": "n",
"g": "f"
},
{
"t": "interesante",
"n": "interessant",
"ex": "Es un libro muy interesante.",
"exN": "Das ist ein sehr interessantes Buch.",
"pos": "other"
},
{
"t": "imposible",
"n": "unmöglich",
"ex": "Es imposible.",
"exN": "Das ist unmöglich.",
"pos": "other"
},
{
"t": "recoger",
"n": "abholen; aufräumen",
"ex": "Te recojo a las ocho.",
"exN": "Ich hole dich um acht ab.",
"pos": "v"
},
{
"t": "la nave",
"n": "das Raumschiff; das (große) Schiff",
"ex": "La nave espacial llegó a Marte.",
"exN": "Das Raumschiff erreichte den Mars.",
"pos": "n",
"g": "f"
},
{
"t": "reír",
"n": "lachen",
"ex": "Nos reímos mucho.",
"exN": "Wir haben viel gelacht.",
"pos": "v"
},
{
"t": "terrible",
"n": "schrecklich",
"ex": "Fue un error terrible.",
"exN": "Es war ein schrecklicher Fehler.",
"pos": "other"
},
{
"t": "odiar",
"n": "hassen",
"ex": "Odio levantarme temprano.",
"exN": "Ich hasse es, früh aufzustehen.",
"pos": "v"
},
{
"t": "bromear",
"n": "scherzen",
"ex": "¡Estás bromeando!",
"exN": "Du machst Witze!",
"pos": "v"
},
{
"t": "la pierna",
"n": "das Bein",
"ex": "Me duele la pierna.",
"exN": "Mir tut das Bein weh.",
"pos": "n",
"g": "f"
},
{
"t": "el hambre",
"n": "der Hunger (f!)",
"ex": "Tengo mucha hambre.",
"exN": "Ich habe großen Hunger.",
"pos": "n",
"g": "f"
},
{
"t": "el paciente",
"n": "der Patient",
"ex": "El paciente está mejor.",
"exN": "Dem Patienten geht es besser.",
"pos": "n",
"g": "m"
},
{
"t": "completamente",
"n": "völlig",
"ex": "Estoy completamente de acuerdo.",
"exN": "Ich bin völlig einverstanden.",
"pos": "other"
},
{
"t": "totalmente",
"n": "total; völlig",
"ex": "Es totalmente gratis.",
"exN": "Es ist völlig kostenlos.",
"pos": "other"
},
{
"t": "amable",
"n": "freundlich",
"ex": "Es usted muy amable.",
"exN": "Sie sind sehr freundlich.",
"pos": "other"
},
{
"t": "antiguo / antigua",
"n": "alt (antik); ehemalig (m / f)",
"ex": "Vivimos en un edificio antiguo.",
"exN": "Wir wohnen in einem Altbau.",
"pos": "adj"
},
{
"t": "la universidad",
"n": "die Universität",
"ex": "Estudio en la universidad.",
"exN": "Ich studiere an der Universität.",
"pos": "n",
"g": "f"
},
{
"t": "recuperar",
"n": "zurückbekommen; sich erholen",
"ex": "Necesito recuperar fuerzas.",
"exN": "Ich muss wieder zu Kräften kommen.",
"pos": "v"
},
{
"t": "la sala",
"n": "der Saal; das Wohnzimmer",
"ex": "Te espero en la sala de espera.",
"exN": "Ich warte im Wartezimmer auf dich.",
"pos": "n",
"g": "f"
},
{
"t": "siete",
"n": "sieben",
"ex": "Abrimos a las siete.",
"exN": "Wir öffnen um sieben.",
"pos": "other"
},
{
"t": "el club",
"n": "der Verein; der Club",
"ex": "Juego en un club de tenis.",
"exN": "Ich spiele in einem Tennisverein.",
"pos": "n",
"g": "m"
},
{
"t": "el contacto",
"n": "der Kontakt",
"ex": "Seguimos en contacto.",
"exN": "Wir bleiben in Kontakt.",
"pos": "n",
"g": "m"
},
{
"t": "resultar",
"n": "sich ergeben; sich erweisen",
"ex": "Resultó ser muy fácil.",
"exN": "Es stellte sich als sehr einfach heraus.",
"pos": "v"
},
{
"t": "invitar",
"n": "einladen",
"ex": "Te invito a un café.",
"exN": "Ich lade dich auf einen Kaffee ein.",
"pos": "v"
},
{
"t": "evitar",
"n": "vermeiden",
"ex": "Intento evitar el azúcar.",
"exN": "Ich versuche, Zucker zu vermeiden.",
"pos": "v"
},
{
"t": "la muestra",
"n": "die Probe; das Zeichen",
"ex": "Una muestra gratis.",
"exN": "Eine Gratisprobe.",
"pos": "n",
"g": "f"
},
{
"t": "el consejo",
"n": "der Rat; der Tipp",
"ex": "¿Me das un consejo?",
"exN": "Gibst du mir einen Rat?",
"pos": "n",
"g": "m"
},
{
"t": "la acción",
"n": "die Handlung; die Aktion",
"ex": "Me gustan las películas de acción.",
"exN": "Ich mag Actionfilme.",
"pos": "n",
"g": "f"
},
{
"t": "dirigir",
"n": "leiten; regieren (Film: Regie führen)",
"ex": "Dirige una empresa pequeña.",
"exN": "Sie leitet ein kleines Unternehmen.",
"pos": "v"
},
{
"t": "la prisa",
"n": "die Eile",
"ex": "Tengo prisa.",
"exN": "Ich habe es eilig.",
"pos": "n",
"g": "f"
},
{
"t": "doler",
"n": "wehtun",
"ex": "Me duele la cabeza.",
"exN": "Mir tut der Kopf weh.",
"pos": "v"
},
{
"t": "el suelo",
"n": "der Boden",
"ex": "El vaso cayó al suelo.",
"exN": "Das Glas fiel auf den Boden.",
"pos": "n",
"g": "m"
},
{
"t": "reunirse",
"n": "sich treffen",
"ex": "Nos reunimos los viernes.",
"exN": "Wir treffen uns freitags.",
"pos": "v"
},
{
"t": "la Navidad",
"n": "Weihnachten",
"ex": "¡Feliz Navidad!",
"exN": "Frohe Weihnachten!",
"pos": "n",
"g": "f"
},
{
"t": "la nota",
"n": "die Notiz; die Note",
"ex": "Saqué buena nota en el examen.",
"exN": "Ich habe in der Prüfung eine gute Note bekommen.",
"pos": "n",
"g": "f"
},
{
"t": "sin embargo",
"n": "jedoch",
"ex": "Es caro; sin embargo, lo compro.",
"exN": "Es ist teuer; trotzdem kaufe ich es.",
"pos": "other"
},
{
"t": "el tema",
"n": "das Thema",
"ex": "Cambiemos de tema.",
"exN": "Lass uns das Thema wechseln.",
"pos": "n",
"g": "m"
},
{
"t": "la escena",
"n": "die Szene",
"ex": "Es la mejor escena de la película.",
"exN": "Das ist die beste Szene des Films.",
"pos": "n",
"g": "f"
},
{
"t": "mandar",
"n": "schicken; befehlen",
"ex": "Mándame la dirección.",
"exN": "Schick mir die Adresse.",
"pos": "v"
},
{
"t": "revisar",
"n": "überprüfen",
"ex": "Revisa tus mensajes.",
"exN": "Prüf deine Nachrichten.",
"pos": "v"
},
{
"t": "el ejército",
"n": "die Armee",
"ex": "Mi abuelo estuvo en el ejército.",
"exN": "Mein Großvater war in der Armee.",
"pos": "n",
"g": "m"
},
{
"t": "la sorpresa",
"n": "die Überraschung",
"ex": "¡Qué sorpresa!",
"exN": "Was für eine Überraschung!",
"pos": "n",
"g": "f"
},
{
"t": "la regla",
"n": "die Regel",
"ex": "Hay que seguir las reglas.",
"exN": "Man muss die Regeln befolgen.",
"pos": "n",
"g": "f"
},
{
"t": "acá",
"n": "hier (Lateinamerika)",
"ex": "Ven acá.",
"exN": "Komm her.",
"pos": "other"
},
{
"t": "disfrutar",
"n": "genießen",
"ex": "¡Disfruta del viaje!",
"exN": "Genieß die Reise!",
"pos": "v"
},
{
"t": "huir",
"n": "fliehen",
"ex": "El ladrón huyó en moto.",
"exN": "Der Dieb floh mit dem Motorrad.",
"pos": "v"
},
{
"t": "inteligente",
"n": "intelligent",
"ex": "Es una niña muy inteligente.",
"exN": "Sie ist ein sehr kluges Mädchen.",
"pos": "other"
},
{
"t": "sorprender",
"n": "überraschen",
"ex": "Me sorprende tu respuesta.",
"exN": "Deine Antwort überrascht mich.",
"pos": "v"
},
{
"t": "costar",
"n": "kosten",
"ex": "¿Cuánto cuesta?",
"exN": "Was kostet das?",
"pos": "v"
},
{
"t": "el edificio",
"n": "das Gebäude",
"ex": "Es el edificio más alto de la ciudad.",
"exN": "Das ist das höchste Gebäude der Stadt.",
"pos": "n",
"g": "m"
},
{
"t": "ponerse",
"n": "anziehen; werden (Gefühl)",
"ex": "Se puso muy nerviosa.",
"exN": "Sie wurde sehr nervös.",
"pos": "v"
},
{
"t": "controlar",
"n": "kontrollieren",
"ex": "No puedo controlarlo.",
"exN": "Ich kann es nicht kontrollieren.",
"pos": "v"
},
{
"t": "arruinar",
"n": "ruinieren",
"ex": "La lluvia arruinó la fiesta.",
"exN": "Der Regen ruinierte das Fest.",
"pos": "v"
},
{
"t": "el fondo",
"n": "der Grund (Boden); der Hintergrund",
"ex": "Al fondo a la derecha.",
"exN": "Hinten rechts.",
"pos": "n",
"g": "m"
},
{
"t": "durar",
"n": "dauern",
"ex": "¿Cuánto dura la película?",
"exN": "Wie lange dauert der Film?",
"pos": "v"
},
{
"t": "oler",
"n": "riechen",
"ex": "¡Qué bien huele!",
"exN": "Wie gut das riecht!",
"pos": "v"
},
{
"t": "el corte",
"n": "der Schnitt; der Ausfall",
"ex": "Hubo un corte de luz.",
"exN": "Es gab einen Stromausfall.",
"pos": "n",
"g": "m"
},
{
"t": "engañar",
"n": "betrügen; täuschen",
"ex": "Las apariencias engañan.",
"exN": "Der Schein trügt.",
"pos": "v"
},
{
"t": "lleno / llena",
"n": "voll (m / f)",
"ex": "El restaurante está lleno.",
"exN": "Das Restaurant ist voll.",
"pos": "adj"
},
{
"t": "la espalda",
"n": "der Rücken",
"ex": "Me duele la espalda.",
"exN": "Mir tut der Rücken weh.",
"pos": "n",
"g": "f"
},
{
"t": "gritar",
"n": "schreien",
"ex": "No grites, por favor.",
"exN": "Schrei bitte nicht.",
"pos": "v"
},
{
"t": "entregar",
"n": "abgeben; liefern",
"ex": "Entrego el trabajo mañana.",
"exN": "Ich gebe die Arbeit morgen ab.",
"pos": "v"
},
{
"t": "la locura",
"n": "der Wahnsinn",
"ex": "¡Esto es una locura!",
"exN": "Das ist Wahnsinn!",
"pos": "n",
"g": "f"
},
{
"t": "la pelea",
"n": "der Streit; der Kampf",
"ex": "Hubo una pelea en el bar.",
"exN": "Es gab eine Schlägerei in der Bar.",
"pos": "n",
"g": "f"
}
]
},
{
"id": "freq4",
"name": "Häufigste 601–800",
"words": [
{
"t": "reconocer",
"n": "erkennen; zugeben",
"ex": "No te reconocí con gafas.",
"exN": "Mit Brille habe ich dich nicht erkannt.",
"pos": "v"
},
{
"t": "ocho",
"n": "acht",
"ex": "Trabajo ocho horas al día.",
"exN": "Ich arbeite acht Stunden am Tag.",
"pos": "other"
},
{
"t": "construir",
"n": "bauen",
"ex": "Están construyendo un hospital.",
"exN": "Sie bauen ein Krankenhaus.",
"pos": "v"
},
{
"t": "elegir",
"n": "wählen (aussuchen)",
"ex": "Elige un número.",
"exN": "Wähl eine Zahl.",
"pos": "v"
},
{
"t": "el cerebro",
"n": "das Gehirn",
"ex": "El cerebro nunca descansa.",
"exN": "Das Gehirn ruht nie.",
"pos": "n",
"g": "m"
},
{
"t": "lindo / linda",
"n": "hübsch; süß (vor allem Lateinamerika) (m / f)",
"ex": "¡Qué perro tan lindo!",
"exN": "Was für ein süßer Hund!",
"pos": "adj"
},
{
"t": "precioso / preciosa",
"n": "wunderschön (m / f)",
"ex": "La playa es preciosa.",
"exN": "Der Strand ist wunderschön.",
"pos": "adj"
},
{
"t": "el espacio",
"n": "der Raum; der Weltraum",
"ex": "No hay espacio en la maleta.",
"exN": "Im Koffer ist kein Platz.",
"pos": "n",
"g": "m"
},
{
"t": "cenar",
"n": "zu Abend essen",
"ex": "Cenamos a las nueve.",
"exN": "Wir essen um neun zu Abend.",
"pos": "v"
},
{
"t": "caliente",
"n": "heiß; warm",
"ex": "Una sopa caliente, por favor.",
"exN": "Eine heiße Suppe, bitte.",
"pos": "other"
},
{
"t": "delante",
"n": "vorne; vor",
"note": "delante de = vor",
"ex": "Te espero delante del cine.",
"exN": "Ich warte vor dem Kino auf dich.",
"pos": "other"
},
{
"t": "simple",
"n": "einfach (Adjektiv)",
"ex": "Es muy simple.",
"exN": "Es ist ganz einfach.",
"pos": "other"
},
{
"t": "el color",
"n": "die Farbe",
"ex": "¿Cuál es tu color favorito?",
"exN": "Was ist deine Lieblingsfarbe?",
"pos": "n",
"g": "m"
},
{
"t": "el bar",
"n": "die Bar; die Kneipe",
"ex": "Nos vemos en el bar de la esquina.",
"exN": "Wir sehen uns in der Bar an der Ecke.",
"pos": "n",
"g": "m"
},
{
"t": "manejar",
"n": "fahren (Auto, Lateinamerika); handhaben",
"ex": "¿Sabes manejar?",
"exN": "Kannst du Auto fahren?",
"pos": "v"
},
{
"t": "el intento",
"n": "der Versuch",
"ex": "Lo logré al tercer intento.",
"exN": "Ich habe es beim dritten Versuch geschafft.",
"pos": "n",
"g": "m"
},
{
"t": "la basura",
"n": "der Müll",
"ex": "Saca la basura, por favor.",
"exN": "Bring bitte den Müll raus.",
"pos": "n",
"g": "f"
},
{
"t": "preparado / preparada",
"n": "bereit; vorbereitet (m / f)",
"ex": "¿Estás preparada para el examen?",
"exN": "Bist du für die Prüfung vorbereitet?",
"pos": "adj"
},
{
"t": "tercero / tercera",
"n": "dritter (m / f)",
"ex": "Es la tercera vez que llamo.",
"exN": "Ich rufe zum dritten Mal an.",
"pos": "adj"
},
{
"t": "nervioso / nerviosa",
"n": "nervös (m / f)",
"ex": "Estoy muy nervioso.",
"exN": "Ich bin sehr nervös.",
"pos": "adj"
},
{
"t": "agradable",
"n": "angenehm",
"ex": "Fue una tarde muy agradable.",
"exN": "Es war ein sehr angenehmer Nachmittag.",
"pos": "other"
},
{
"t": "la opción",
"n": "die Option; die Wahl(möglichkeit)",
"ex": "No tenemos otra opción.",
"exN": "Wir haben keine andere Wahl.",
"pos": "n",
"g": "f"
},
{
"t": "la misión",
"n": "die Mission; der Auftrag",
"ex": "Misión cumplida.",
"exN": "Auftrag erledigt.",
"pos": "n",
"g": "f"
},
{
"t": "el rato",
"n": "die Weile",
"ex": "Espera un rato.",
"exN": "Warte eine Weile.",
"pos": "n",
"g": "m"
},
{
"t": "la opinión",
"n": "die Meinung",
"ex": "En mi opinión, es caro.",
"exN": "Meiner Meinung nach ist es teuer.",
"pos": "n",
"g": "f"
},
{
"t": "el golpe",
"n": "der Schlag",
"ex": "Se dio un golpe en la cabeza.",
"exN": "Er hat sich den Kopf gestoßen.",
"pos": "n",
"g": "m"
},
{
"t": "el dedo",
"n": "der Finger",
"ex": "Me corté el dedo.",
"exN": "Ich habe mir in den Finger geschnitten.",
"pos": "n",
"g": "m"
},
{
"t": "el mar",
"n": "das Meer",
"ex": "Vivimos cerca del mar.",
"exN": "Wir wohnen in der Nähe des Meeres.",
"pos": "n",
"g": "m"
},
{
"t": "la bomba",
"n": "die Bombe; die Pumpe",
"ex": "¡La fiesta fue la bomba!",
"exN": "Die Party war der Hammer!",
"pos": "n",
"g": "f"
},
{
"t": "el baile",
"n": "der Tanz",
"ex": "El flamenco es un baile andaluz.",
"exN": "Flamenco ist ein andalusischer Tanz.",
"pos": "n",
"g": "m"
},
{
"t": "utilizar",
"n": "benutzen",
"ex": "Utiliza esta llave.",
"exN": "Benutze diesen Schlüssel.",
"pos": "v"
},
{
"t": "acordarse",
"n": "sich erinnern (an)",
"note": "acordarse de = sich erinnern an",
"ex": "¿Te acuerdas de mí?",
"exN": "Erinnerst du dich an mich?",
"pos": "v"
},
{
"t": "enfrentar",
"n": "sich stellen; konfrontieren",
"ex": "Tienes que enfrentar tus miedos.",
"exN": "Du musst dich deinen Ängsten stellen.",
"pos": "v"
},
{
"t": "saltar",
"n": "springen",
"ex": "El gato saltó a la mesa.",
"exN": "Die Katze sprang auf den Tisch.",
"pos": "v"
},
{
"t": "nacer",
"n": "geboren werden",
"ex": "Nací en Hamburgo.",
"exN": "Ich bin in Hamburg geboren.",
"pos": "v"
},
{
"t": "según",
"n": "laut; je nach",
"ex": "Según el pronóstico, va a llover.",
"exN": "Laut Vorhersage wird es regnen.",
"pos": "other"
},
{
"t": "el departamento",
"n": "die Abteilung; (Lateinamerika) die Wohnung",
"ex": "Vivo en un departamento pequeño.",
"exN": "Ich wohne in einer kleinen Wohnung.",
"pos": "n",
"g": "m"
},
{
"t": "el infierno",
"n": "die Hölle",
"ex": "El tráfico es un infierno.",
"exN": "Der Verkehr ist die Hölle.",
"pos": "n",
"g": "m"
},
{
"t": "besar",
"n": "küssen",
"ex": "La besó en la mejilla.",
"exN": "Er küsste sie auf die Wange.",
"pos": "v"
},
{
"t": "resolver",
"n": "lösen",
"ex": "Hay que resolver el problema.",
"exN": "Man muss das Problem lösen.",
"pos": "v"
},
{
"t": "contento / contenta",
"n": "zufrieden; froh (m / f)",
"ex": "Estoy muy contenta con el resultado.",
"exN": "Ich bin mit dem Ergebnis sehr zufrieden.",
"pos": "adj"
},
{
"t": "orgulloso / orgullosa",
"n": "stolz (m / f)",
"ex": "Estoy orgulloso de ti.",
"exN": "Ich bin stolz auf dich.",
"pos": "adj"
},
{
"t": "la zona",
"n": "die Gegend; die Zone",
"ex": "Vivo en una zona tranquila.",
"exN": "Ich wohne in einer ruhigen Gegend.",
"pos": "n",
"g": "f"
},
{
"t": "ante",
"n": "vor; angesichts",
"ex": "Ante todo, gracias.",
"exN": "Vor allem danke.",
"pos": "other"
},
{
"t": "la luna",
"n": "der Mond",
"ex": "Hoy hay luna llena.",
"exN": "Heute ist Vollmond.",
"pos": "n",
"g": "f"
},
{
"t": "la base",
"n": "die Grundlage; die Basis",
"ex": "La base de la dieta es el arroz.",
"exN": "Die Grundlage der Ernährung ist Reis.",
"pos": "n",
"g": "f"
},
{
"t": "el ángel",
"n": "der Engel",
"ex": "Eres un ángel.",
"exN": "Du bist ein Engel.",
"pos": "n",
"g": "m"
},
{
"t": "la causa",
"n": "die Ursache; der Grund",
"ex": "¿Cuál es la causa del problema?",
"exN": "Was ist die Ursache des Problems?",
"pos": "n",
"g": "f"
},
{
"t": "falso / falsa",
"n": "falsch; unecht (m / f)",
"ex": "La noticia es falsa.",
"exN": "Die Nachricht ist falsch.",
"pos": "adj"
},
{
"t": "guardar",
"n": "aufbewahren; speichern",
"ex": "Guarda el archivo.",
"exN": "Speichere die Datei.",
"pos": "v"
},
{
"t": "la mayoría",
"n": "die Mehrheit",
"ex": "La mayoría de la gente trabaja.",
"exN": "Die meisten Leute arbeiten.",
"pos": "n",
"g": "f"
},
{
"t": "la energía",
"n": "die Energie",
"ex": "No tengo energía hoy.",
"exN": "Ich habe heute keine Energie.",
"pos": "n",
"g": "f"
},
{
"t": "la bolsa",
"n": "die Tüte; die Tasche; die Börse",
"ex": "¿Necesita una bolsa?",
"exN": "Brauchen Sie eine Tüte?",
"pos": "n",
"g": "f"
},
{
"t": "cumplir",
"n": "erfüllen; (Jahre) werden",
"ex": "Mañana cumplo treinta años.",
"exN": "Morgen werde ich dreißig.",
"pos": "v"
},
{
"t": "descansar",
"n": "sich ausruhen",
"ex": "Necesito descansar.",
"exN": "Ich muss mich ausruhen.",
"pos": "v"
},
{
"t": "la posición",
"n": "die Position",
"ex": "Cambia de posición.",
"exN": "Wechsel die Position.",
"pos": "n",
"g": "f"
},
{
"t": "el honor",
"n": "die Ehre",
"ex": "Es un honor conocerle.",
"exN": "Es ist mir eine Ehre, Sie kennenzulernen.",
"pos": "n",
"g": "m"
},
{
"t": "la entrada",
"n": "der Eingang; die Eintrittskarte",
"ex": "Compré dos entradas para el concierto.",
"exN": "Ich habe zwei Konzertkarten gekauft.",
"pos": "n",
"g": "f"
},
{
"t": "el nivel",
"n": "das Niveau",
"ex": "Mi nivel de español es básico.",
"exN": "Mein Spanischniveau ist Anfänger.",
"pos": "n",
"g": "m"
},
{
"t": "el juez",
"n": "der Richter",
"ex": "El juez escuchó a los testigos.",
"exN": "Der Richter hörte die Zeugen an.",
"pos": "n",
"g": "m"
},
{
"t": "varios / varias",
"n": "mehrere (m / f)",
"ex": "Tengo varias preguntas.",
"exN": "Ich habe mehrere Fragen.",
"pos": "adj"
},
{
"t": "enamorado / enamorada",
"n": "verliebt (m / f)",
"ex": "Está enamorado de su vecina.",
"exN": "Er ist in seine Nachbarin verliebt.",
"pos": "adj"
},
{
"t": "la diferencia",
"n": "der Unterschied",
"ex": "¿Cuál es la diferencia?",
"exN": "Was ist der Unterschied?",
"pos": "n",
"g": "f"
},
{
"t": "el zapato",
"n": "der Schuh",
"ex": "Estos zapatos son cómodos.",
"exN": "Diese Schuhe sind bequem.",
"pos": "n",
"g": "m"
},
{
"t": "azul",
"n": "blau",
"ex": "El cielo está azul.",
"exN": "Der Himmel ist blau.",
"pos": "other"
},
{
"t": "despedirse",
"n": "sich verabschieden",
"ex": "Me despido de todos.",
"exN": "Ich verabschiede mich von allen.",
"pos": "v"
},
{
"t": "interesar",
"n": "interessieren",
"note": "me interesa = es interessiert mich",
"ex": "Me interesa mucho la historia.",
"exN": "Geschichte interessiert mich sehr.",
"pos": "v"
},
{
"t": "adentro",
"n": "drinnen (Lateinamerika)",
"ex": "Vamos adentro, hace frío.",
"exN": "Gehen wir rein, es ist kalt.",
"pos": "other"
},
{
"t": "el resultado",
"n": "das Ergebnis",
"ex": "¿Cuál fue el resultado?",
"exN": "Wie war das Ergebnis?",
"pos": "n",
"g": "m"
},
{
"t": "limpio / limpia",
"n": "sauber (m / f)",
"ex": "La casa está limpia.",
"exN": "Das Haus ist sauber.",
"pos": "adj"
},
{
"t": "enseguida",
"n": "sofort",
"ex": "Enseguida vuelvo.",
"exN": "Ich bin gleich zurück.",
"pos": "other"
},
{
"t": "el planeta",
"n": "der Planet",
"ex": "Cuidemos el planeta.",
"exN": "Lasst uns den Planeten schützen.",
"pos": "n",
"g": "m"
},
{
"t": "la especie",
"n": "die Art (Tiere)",
"ex": "Es una especie en peligro.",
"exN": "Das ist eine gefährdete Art.",
"pos": "n",
"g": "f"
},
{
"t": "la tarjeta",
"n": "die Karte (Kredit-, Visiten-)",
"ex": "¿Puedo pagar con tarjeta?",
"exN": "Kann ich mit Karte bezahlen?",
"pos": "n",
"g": "f"
},
{
"t": "planear",
"n": "planen",
"ex": "Estamos planeando un viaje.",
"exN": "Wir planen eine Reise.",
"pos": "v"
},
{
"t": "privado / privada",
"n": "privat (m / f)",
"ex": "Es una fiesta privada.",
"exN": "Das ist eine private Feier.",
"pos": "adj"
},
{
"t": "la reina",
"n": "die Königin",
"ex": "La reina visitó la ciudad.",
"exN": "Die Königin besuchte die Stadt.",
"pos": "n",
"g": "f"
},
{
"t": "el estudio",
"n": "das Studium; das Studio; die Studie",
"ex": "Vive en un estudio en el centro.",
"exN": "Er wohnt in einem Einzimmerapartment im Zentrum.",
"pos": "n",
"g": "m"
},
{
"t": "la máquina",
"n": "die Maschine",
"ex": "La máquina de café no funciona.",
"exN": "Die Kaffeemaschine funktioniert nicht.",
"pos": "n",
"g": "f"
},
{
"t": "temprano",
"n": "früh",
"ex": "Mañana me levanto temprano.",
"exN": "Morgen stehe ich früh auf.",
"pos": "other"
},
{
"t": "la prisión",
"n": "das Gefängnis",
"ex": "Pasó diez años en prisión.",
"exN": "Er war zehn Jahre im Gefängnis.",
"pos": "n",
"g": "f"
},
{
"t": "excelente",
"n": "ausgezeichnet",
"ex": "La comida es excelente.",
"exN": "Das Essen ist ausgezeichnet.",
"pos": "other"
},
{
"t": "finalmente",
"n": "schließlich (endlich)",
"ex": "Finalmente llegamos.",
"exN": "Schließlich kamen wir an.",
"pos": "other"
},
{
"t": "el encuentro",
"n": "das Treffen; die Begegnung",
"ex": "Fue un encuentro inesperado.",
"exN": "Es war eine unerwartete Begegnung.",
"pos": "n",
"g": "m"
},
{
"t": "fantástico / fantástica",
"n": "fantastisch (m / f)",
"ex": "¡Fantástico!",
"exN": "Fantastisch!",
"pos": "adj"
},
{
"t": "la imagen",
"n": "das Bild",
"ex": "La imagen no se ve bien.",
"exN": "Das Bild ist nicht gut zu sehen.",
"pos": "n",
"g": "f"
},
{
"t": "sufrir",
"n": "leiden",
"ex": "Sufre de dolor de cabeza.",
"exN": "Sie leidet unter Kopfschmerzen.",
"pos": "v"
},
{
"t": "sobrevivir",
"n": "überleben",
"ex": "Sobrevivieron al accidente.",
"exN": "Sie überlebten den Unfall.",
"pos": "v"
},
{
"t": "el hogar",
"n": "das Zuhause",
"ex": "Hogar, dulce hogar.",
"exN": "Trautes Heim, Glück allein.",
"pos": "n",
"g": "m"
},
{
"t": "la posibilidad",
"n": "die Möglichkeit",
"ex": "Hay una posibilidad.",
"exN": "Es gibt eine Möglichkeit.",
"pos": "n",
"g": "f"
},
{
"t": "la banda",
"n": "die Band; die Bande",
"ex": "Toca en una banda de rock.",
"exN": "Er spielt in einer Rockband.",
"pos": "n",
"g": "f"
},
{
"t": "estudiar",
"n": "lernen (für die Schule); studieren",
"ex": "Estudio español todos los días.",
"exN": "Ich lerne jeden Tag Spanisch.",
"pos": "v"
},
{
"t": "relajarse",
"n": "sich entspannen",
"ex": "Necesito relajarme.",
"exN": "Ich muss mich entspannen.",
"pos": "v"
},
{
"t": "mencionar",
"n": "erwähnen",
"ex": "No lo mencionó.",
"exN": "Er hat es nicht erwähnt.",
"pos": "v"
},
{
"t": "compartir",
"n": "teilen (mit jdm.)",
"ex": "¿Compartimos una pizza?",
"exN": "Teilen wir uns eine Pizza?",
"pos": "v"
},
{
"t": "el sentimiento",
"n": "das Gefühl",
"ex": "Es un sentimiento extraño.",
"exN": "Das ist ein seltsames Gefühl.",
"pos": "n",
"g": "m"
},
{
"t": "el arte",
"n": "die Kunst",
"ex": "Me interesa el arte moderno.",
"exN": "Mich interessiert moderne Kunst.",
"pos": "n",
"g": "m"
},
{
"t": "limpiar",
"n": "putzen",
"ex": "Los sábados limpio la casa.",
"exN": "Samstags putze ich das Haus.",
"pos": "v"
},
{
"t": "separar",
"n": "trennen",
"ex": "Separa la basura.",
"exN": "Trenn den Müll.",
"pos": "v"
},
{
"t": "apenas",
"n": "kaum",
"ex": "Apenas tengo tiempo.",
"exN": "Ich habe kaum Zeit.",
"pos": "other"
},
{
"t": "el invitado",
"n": "der Gast",
"ex": "Los invitados llegan a las ocho.",
"exN": "Die Gäste kommen um acht.",
"pos": "n",
"g": "m"
},
{
"t": "la visita",
"n": "der Besuch",
"ex": "Tenemos visita.",
"exN": "Wir haben Besuch.",
"pos": "n",
"g": "f"
},
{
"t": "el motivo",
"n": "der Grund",
"ex": "¿Cuál es el motivo?",
"exN": "Was ist der Grund?",
"pos": "n",
"g": "m"
},
{
"t": "la operación",
"n": "die Operation",
"ex": "La operación fue un éxito.",
"exN": "Die Operation war ein Erfolg.",
"pos": "n",
"g": "f"
},
{
"t": "marcharse",
"n": "weggehen",
"ex": "Ya me marcho.",
"exN": "Ich gehe jetzt.",
"pos": "v"
},
{
"t": "el juicio",
"n": "der Prozess; das Urteil",
"ex": "El juicio empieza mañana.",
"exN": "Der Prozess beginnt morgen.",
"pos": "n",
"g": "m"
},
{
"t": "cometer",
"n": "begehen (Fehler, Tat)",
"ex": "Cometí un error.",
"exN": "Ich habe einen Fehler gemacht.",
"pos": "v"
},
{
"t": "discutir",
"n": "streiten; diskutieren",
"ex": "No quiero discutir contigo.",
"exN": "Ich will nicht mit dir streiten.",
"pos": "v"
},
{
"t": "oscuro / oscura",
"n": "dunkel (m / f)",
"ex": "La calle está muy oscura.",
"exN": "Die Straße ist sehr dunkel.",
"pos": "adj"
},
{
"t": "el miembro",
"n": "das Mitglied",
"ex": "Es miembro del club.",
"exN": "Er ist Mitglied des Vereins.",
"pos": "n",
"g": "m"
},
{
"t": "alegrarse",
"n": "sich freuen",
"ex": "Me alegro de verte.",
"exN": "Ich freue mich, dich zu sehen.",
"pos": "v"
},
{
"t": "el metro",
"n": "die U-Bahn; der Meter",
"ex": "Voy al trabajo en metro.",
"exN": "Ich fahre mit der U-Bahn zur Arbeit.",
"pos": "n",
"g": "m"
},
{
"t": "el movimiento",
"n": "die Bewegung",
"ex": "El movimiento feminista creció mucho.",
"exN": "Die feministische Bewegung wuchs stark.",
"pos": "n",
"g": "m"
},
{
"t": "encargarse",
"n": "sich kümmern um",
"ex": "Yo me encargo de la cena.",
"exN": "Ich kümmere mich ums Abendessen.",
"pos": "v"
},
{
"t": "el éxito",
"n": "der Erfolg (nicht: Ausgang!)",
"ex": "¡Mucho éxito!",
"exN": "Viel Erfolg!",
"pos": "n",
"g": "m"
},
{
"t": "respirar",
"n": "atmen",
"ex": "Respira hondo.",
"exN": "Atme tief durch.",
"pos": "v"
},
{
"t": "pesar",
"n": "wiegen; trotz (mit „a … de“)",
"note": "a pesar de = trotz",
"ex": "A pesar de la lluvia, salimos.",
"exN": "Trotz des Regens gingen wir raus.",
"pos": "v"
},
{
"t": "la pareja",
"n": "das (Liebes-)Paar; der Partner",
"ex": "Mi pareja es de Chile.",
"exN": "Mein Partner ist aus Chile.",
"pos": "n",
"g": "f"
},
{
"t": "la experiencia",
"n": "die Erfahrung; das Erlebnis",
"ex": "Fue una experiencia increíble.",
"exN": "Es war ein unglaubliches Erlebnis.",
"pos": "n",
"g": "f"
},
{
"t": "la felicidad",
"n": "das Glück (Gefühl)",
"ex": "¡Felicidades!",
"exN": "Herzlichen Glückwunsch!",
"pos": "n",
"g": "f"
},
{
"t": "la bala",
"n": "die Kugel (Waffe)",
"ex": "La bala no le tocó.",
"exN": "Die Kugel traf ihn nicht.",
"pos": "n",
"g": "f"
},
{
"t": "enojarse",
"n": "sich ärgern (Lateinamerika)",
"ex": "No te enojes conmigo.",
"exN": "Sei nicht sauer auf mich.",
"pos": "v"
},
{
"t": "el precio",
"n": "der Preis",
"ex": "El precio incluye el desayuno.",
"exN": "Der Preis enthält das Frühstück.",
"pos": "n",
"g": "m"
},
{
"t": "favorito / favorita",
"n": "Lieblings- (m / f)",
"ex": "Es mi película favorita.",
"exN": "Das ist mein Lieblingsfilm.",
"pos": "adj"
},
{
"t": "principal",
"n": "Haupt-",
"ex": "La calle principal está cerrada.",
"exN": "Die Hauptstraße ist gesperrt.",
"pos": "other"
},
{
"t": "exacto / exacta",
"n": "genau (m / f, Adjektiv); exakt",
"ex": "¡Exacto!",
"exN": "Genau!",
"pos": "adj"
},
{
"t": "inocente",
"n": "unschuldig",
"ex": "Soy inocente.",
"exN": "Ich bin unschuldig.",
"pos": "other"
},
{
"t": "la salida",
"n": "der Ausgang; die Abfahrt",
"ex": "¿Dónde está la salida?",
"exN": "Wo ist der Ausgang?",
"pos": "n",
"g": "f"
},
{
"t": "la radio",
"n": "das Radio",
"ex": "Escucho la radio en el coche.",
"exN": "Ich höre im Auto Radio.",
"pos": "n",
"g": "f"
},
{
"t": "el ejemplo",
"n": "das Beispiel",
"ex": "Por ejemplo, el español.",
"exN": "Zum Beispiel Spanisch.",
"pos": "n",
"g": "m"
},
{
"t": "culpable",
"n": "schuldig",
"ex": "Me siento culpable.",
"exN": "Ich fühle mich schuldig.",
"pos": "other"
},
{
"t": "agarrar",
"n": "greifen; nehmen (Lateinamerika)",
"ex": "Agarra mi mano.",
"exN": "Nimm meine Hand.",
"pos": "v"
},
{
"t": "el norte",
"n": "der Norden",
"ex": "Vivo en el norte de Alemania.",
"exN": "Ich wohne in Norddeutschland.",
"pos": "n",
"g": "m"
},
{
"t": "ordenar",
"n": "aufräumen; bestellen; befehlen",
"ex": "Tengo que ordenar mi cuarto.",
"exN": "Ich muss mein Zimmer aufräumen.",
"pos": "v"
},
{
"t": "estupendo / estupenda",
"n": "toll (m / f)",
"ex": "¡Estupendo, nos vemos mañana!",
"exN": "Toll, wir sehen uns morgen!",
"pos": "adj"
},
{
"t": "el objetivo",
"n": "das Ziel",
"ex": "Mi objetivo es hablar español.",
"exN": "Mein Ziel ist es, Spanisch zu sprechen.",
"pos": "n",
"g": "m"
},
{
"t": "divertirse",
"n": "sich amüsieren",
"ex": "¡Que te diviertas!",
"exN": "Viel Spaß!",
"pos": "v"
},
{
"t": "excepto",
"n": "außer",
"ex": "Abrimos todos los días excepto el lunes.",
"exN": "Wir haben täglich außer montags geöffnet.",
"pos": "other"
},
{
"t": "la pared",
"n": "die Wand",
"ex": "Hay un cuadro en la pared.",
"exN": "An der Wand hängt ein Bild.",
"pos": "n",
"g": "f"
},
{
"t": "la tontería",
"n": "der Unsinn",
"ex": "No digas tonterías.",
"exN": "Red keinen Unsinn.",
"pos": "n",
"g": "f"
},
{
"t": "la herida",
"n": "die Wunde",
"ex": "La herida no es grave.",
"exN": "Die Wunde ist nicht schlimm.",
"pos": "n",
"g": "f"
},
{
"t": "depender",
"n": "abhängen",
"ex": "Depende del tiempo.",
"exN": "Das hängt vom Wetter ab.",
"pos": "v"
},
{
"t": "contestar",
"n": "antworten; rangehen",
"ex": "No contesta al teléfono.",
"exN": "Er geht nicht ans Telefon.",
"pos": "v"
},
{
"t": "firmar",
"n": "unterschreiben",
"ex": "Firme aquí, por favor.",
"exN": "Unterschreiben Sie bitte hier.",
"pos": "v"
},
{
"t": "la cuestión",
"n": "die Frage (Angelegenheit)",
"ex": "Es cuestión de tiempo.",
"exN": "Das ist eine Frage der Zeit.",
"pos": "n",
"g": "f"
},
{
"t": "común",
"n": "gemeinsam; üblich",
"ex": "Tenemos mucho en común.",
"exN": "Wir haben viel gemeinsam.",
"pos": "other"
},
{
"t": "enfadarse",
"n": "sich ärgern (Spanien)",
"ex": "No te enfades.",
"exN": "Ärger dich nicht.",
"pos": "v"
},
{
"t": "el río",
"n": "der Fluss",
"ex": "El río pasa por la ciudad.",
"exN": "Der Fluss fließt durch die Stadt.",
"pos": "n",
"g": "m"
},
{
"t": "acompañar",
"n": "begleiten",
"ex": "¿Te acompaño a casa?",
"exN": "Soll ich dich nach Hause begleiten?",
"pos": "v"
},
{
"t": "la isla",
"n": "die Insel",
"ex": "Mallorca es una isla.",
"exN": "Mallorca ist eine Insel.",
"pos": "n",
"g": "f"
},
{
"t": "sucio / sucia",
"n": "schmutzig (m / f)",
"ex": "Tienes las manos sucias.",
"exN": "Du hast schmutzige Hände.",
"pos": "adj"
},
{
"t": "respecto",
"n": "bezüglich",
"note": "respecto a = bezüglich",
"ex": "Respecto a tu pregunta, no sé.",
"exN": "Was deine Frage angeht, weiß ich es nicht.",
"pos": "other"
},
{
"t": "el regreso",
"n": "die Rückkehr",
"ex": "El regreso es el domingo.",
"exN": "Die Rückreise ist am Sonntag.",
"pos": "n",
"g": "m"
},
{
"t": "partir",
"n": "teilen (zerteilen); abreisen; ab (zeitlich)",
"note": "a partir de = ab",
"ex": "A partir de mañana, no fumo.",
"exN": "Ab morgen rauche ich nicht mehr.",
"pos": "v"
},
{
"t": "completo / completa",
"n": "vollständig; ausgebucht (m / f)",
"ex": "El hotel está completo.",
"exN": "Das Hotel ist ausgebucht.",
"pos": "adj"
},
{
"t": "el héroe",
"n": "der Held",
"ex": "Eres mi héroe.",
"exN": "Du bist mein Held.",
"pos": "n",
"g": "m"
},
{
"t": "el apartamento",
"n": "die Wohnung",
"ex": "Alquilamos un apartamento en la playa.",
"exN": "Wir haben eine Wohnung am Strand gemietet.",
"pos": "n",
"g": "m"
},
{
"t": "debajo",
"n": "darunter; unten drunter",
"note": "debajo de = unter",
"ex": "El gato está debajo de la cama.",
"exN": "Die Katze ist unter dem Bett.",
"pos": "other"
},
{
"t": "el colega",
"n": "der Kollege; (Spanien ugs.) Kumpel",
"ex": "Mi colega habla cuatro idiomas.",
"exN": "Meine Kollegin spricht vier Sprachen.",
"pos": "n",
"g": "m"
},
{
"t": "informar",
"n": "informieren",
"ex": "Le informamos de los cambios.",
"exN": "Wir informieren Sie über die Änderungen.",
"pos": "v"
},
{
"t": "familiar",
"n": "familiär; Familien-",
"ex": "Es una empresa familiar.",
"exN": "Das ist ein Familienunternehmen.",
"pos": "v"
},
{
"t": "acostarse",
"n": "ins Bett gehen",
"ex": "Me acuesto a las once.",
"exN": "Ich gehe um elf ins Bett.",
"pos": "v"
},
{
"t": "brillante",
"n": "glänzend; brillant",
"ex": "Es una idea brillante.",
"exN": "Das ist eine brillante Idee.",
"pos": "other"
},
{
"t": "admitir",
"n": "zugeben",
"ex": "Admito que me equivoqué.",
"exN": "Ich gebe zu, dass ich mich geirrt habe.",
"pos": "v"
},
{
"t": "ridículo / ridícula",
"n": "lächerlich (m / f)",
"ex": "Me siento ridícula.",
"exN": "Ich komme mir lächerlich vor.",
"pos": "adj"
},
{
"t": "borracho / borracha",
"n": "betrunken (m / f)",
"ex": "Estaba un poco borracho.",
"exN": "Er war ein bisschen betrunken.",
"pos": "adj"
},
{
"t": "el espíritu",
"n": "der Geist",
"ex": "Tiene un espíritu joven.",
"exN": "Sie ist jung im Herzen.",
"pos": "n",
"g": "m"
},
{
"t": "la unidad",
"n": "die Einheit",
"ex": "Es una unidad de la policía.",
"exN": "Das ist eine Polizeieinheit.",
"pos": "n",
"g": "f"
},
{
"t": "el beso",
"n": "der Kuss",
"ex": "Dame un beso.",
"exN": "Gib mir einen Kuss.",
"pos": "n",
"g": "m"
},
{
"t": "causar",
"n": "verursachen",
"ex": "La lluvia causó problemas.",
"exN": "Der Regen verursachte Probleme.",
"pos": "v"
},
{
"t": "enorme",
"n": "riesig",
"ex": "La casa es enorme.",
"exN": "Das Haus ist riesig.",
"pos": "other"
},
{
"t": "el detalle",
"n": "das Detail; die Aufmerksamkeit",
"ex": "¡Qué detalle!",
"exN": "Wie aufmerksam!",
"pos": "n",
"g": "m"
},
{
"t": "el vistazo",
"n": "der (kurze) Blick",
"note": "echar un vistazo = einen Blick werfen",
"ex": "Échale un vistazo a esto.",
"exN": "Wirf einen Blick darauf.",
"pos": "n",
"g": "m"
},
{
"t": "el interior",
"n": "das Innere",
"ex": "El interior de la casa es moderno.",
"exN": "Das Innere des Hauses ist modern.",
"pos": "n",
"g": "m"
},
{
"t": "soportar",
"n": "ertragen",
"ex": "No soporto el calor.",
"exN": "Ich ertrage die Hitze nicht.",
"pos": "v"
},
{
"t": "la marcha",
"n": "der Gang (Auto); die Stimmung; der Marsch",
"ex": "¡Vaya marcha hay aquí!",
"exN": "Hier ist ja Stimmung!",
"pos": "n",
"g": "f"
},
{
"t": "americano / americana",
"n": "amerikanisch (m / f)",
"ex": "Un café americano, por favor.",
"exN": "Einen Americano, bitte.",
"pos": "adj"
},
{
"t": "doble",
"n": "doppelt",
"ex": "Una habitación doble.",
"exN": "Ein Doppelzimmer.",
"pos": "other"
},
{
"t": "prestar",
"n": "leihen",
"ex": "¿Me prestas tu bici?",
"exN": "Leihst du mir dein Fahrrad?",
"pos": "v"
},
{
"t": "la marca",
"n": "die Marke",
"ex": "¿De qué marca es tu móvil?",
"exN": "Von welcher Marke ist dein Handy?",
"pos": "n",
"g": "f"
},
{
"t": "bello / bella",
"n": "schön (m / f)",
"ex": "Es una ciudad muy bella.",
"exN": "Das ist eine sehr schöne Stadt.",
"pos": "adj"
},
{
"t": "el estudiante / la estudiante",
"n": "der Student / die Studentin",
"ex": "Soy estudiante de español.",
"exN": "Ich lerne Spanisch.",
"pos": "n"
},
{
"t": "la batalla",
"n": "die Schlacht",
"ex": "Ganaron la batalla.",
"exN": "Sie gewannen die Schlacht.",
"pos": "n",
"g": "f"
},
{
"t": "el sur",
"n": "der Süden",
"ex": "Andalucía está en el sur.",
"exN": "Andalusien liegt im Süden.",
"pos": "n",
"g": "m"
},
{
"t": "desaparecido / desaparecida",
"n": "verschwunden; vermisst (m / f)",
"ex": "Hay un niño desaparecido.",
"exN": "Ein Kind wird vermisst.",
"pos": "adj"
},
{
"t": "gordo / gorda",
"n": "dick (m / f)",
"ex": "El gato está muy gordo.",
"exN": "Die Katze ist sehr dick.",
"pos": "adj"
},
{
"t": "la piel",
"n": "die Haut",
"ex": "Tiene la piel muy blanca.",
"exN": "Sie hat sehr helle Haut.",
"pos": "n",
"g": "f"
},
{
"t": "el riesgo",
"n": "das Risiko",
"ex": "No quiero correr riesgos.",
"exN": "Ich will kein Risiko eingehen.",
"pos": "n",
"g": "m"
},
{
"t": "negar",
"n": "leugnen; verneinen",
"ex": "Niega todo.",
"exN": "Er leugnet alles.",
"pos": "v"
},
{
"t": "lastimar",
"n": "verletzen (Lateinamerika)",
"ex": "Me lastimé la rodilla.",
"exN": "Ich habe mir das Knie verletzt.",
"pos": "v"
},
{
"t": "el estilo",
"n": "der Stil",
"ex": "Me gusta tu estilo.",
"exN": "Mir gefällt dein Stil.",
"pos": "n",
"g": "m"
},
{
"t": "aguantar",
"n": "aushalten",
"ex": "No aguanto más.",
"exN": "Ich halte es nicht mehr aus.",
"pos": "v"
},
{
"t": "el asiento",
"n": "der Sitzplatz",
"ex": "¿Está ocupado este asiento?",
"exN": "Ist dieser Platz besetzt?",
"pos": "n",
"g": "m"
},
{
"t": "la conversación",
"n": "das Gespräch",
"ex": "Fue una conversación interesante.",
"exN": "Es war ein interessantes Gespräch.",
"pos": "n",
"g": "f"
},
{
"t": "sugerir",
"n": "vorschlagen",
"ex": "¿Qué me sugieres?",
"exN": "Was schlägst du mir vor?",
"pos": "v"
},
{
"t": "apagar",
"n": "ausschalten",
"ex": "Apaga el móvil en el cine.",
"exN": "Schalte im Kino das Handy aus.",
"pos": "v"
},
{
"t": "la trampa",
"n": "die Falle; der Betrug",
"note": "hacer trampa = schummeln",
"ex": "¡No hagas trampa!",
"exN": "Schummle nicht!",
"pos": "n",
"g": "f"
},
{
"t": "absoluto / absoluta",
"n": "absolut (m / f)",
"note": "en absoluto = überhaupt nicht",
"ex": "—¿Te molesta? —En absoluto.",
"exN": "„Stört es dich?“ – „Überhaupt nicht.“",
"pos": "adj"
},
{
"t": "el trago",
"n": "der Schluck; der Drink",
"ex": "¿Vamos a tomar un trago?",
"exN": "Gehen wir was trinken?",
"pos": "n",
"g": "m"
},
{
"t": "fumar",
"n": "rauchen",
"ex": "Prohibido fumar.",
"exN": "Rauchen verboten.",
"pos": "v"
}
]
},
{
"id": "freq5",
"name": "Häufigste 801–1000",
"words": [
{
"t": "el camión",
"n": "der Lastwagen; (Mex.) der Bus",
"ex": "El camión de la basura pasa a las seis.",
"exN": "Die Müllabfuhr kommt um sechs.",
"pos": "n",
"g": "m"
},
{
"t": "ciento",
"n": "hundert (vor weiteren Zahlen)",
"note": "ciento uno = 101; vor Nomen: cien",
"ex": "Cuesta ciento veinte euros.",
"exN": "Es kostet hundertzwanzig Euro.",
"pos": "other"
},
{
"t": "a menudo",
"n": "oft",
"ex": "Voy a menudo al cine.",
"exN": "Ich gehe oft ins Kino.",
"pos": "other"
},
{
"t": "la piedra",
"n": "der Stein",
"ex": "La casa es de piedra.",
"exN": "Das Haus ist aus Stein.",
"pos": "n",
"g": "f"
},
{
"t": "el estado",
"n": "der Zustand; der Staat",
"ex": "El coche está en buen estado.",
"exN": "Das Auto ist in gutem Zustand.",
"pos": "n",
"g": "m"
},
{
"t": "el pedido",
"n": "die Bestellung",
"ex": "Su pedido llega mañana.",
"exN": "Ihre Bestellung kommt morgen.",
"pos": "n",
"g": "m"
},
{
"t": "el registro",
"n": "die Registrierung; das Verzeichnis",
"ex": "Haga el registro en la web.",
"exN": "Registrieren Sie sich auf der Website.",
"pos": "n",
"g": "m"
},
{
"t": "cubrir",
"n": "bedecken",
"ex": "La nieve cubre las montañas.",
"exN": "Schnee bedeckt die Berge.",
"pos": "v"
},
{
"t": "avisar",
"n": "Bescheid geben; warnen",
"ex": "Avísame cuando llegues.",
"exN": "Sag mir Bescheid, wenn du ankommst.",
"pos": "v"
},
{
"t": "famoso / famosa",
"n": "berühmt (m / f)",
"ex": "Es una cantante famosa.",
"exN": "Sie ist eine berühmte Sängerin.",
"pos": "adj"
},
{
"t": "la montaña",
"n": "der Berg; das Gebirge",
"ex": "Pasamos el fin de semana en la montaña.",
"exN": "Wir verbrachten das Wochenende in den Bergen.",
"pos": "n",
"g": "f"
},
{
"t": "ojalá",
"n": "hoffentlich",
"ex": "¡Ojalá haga sol mañana!",
"exN": "Hoffentlich scheint morgen die Sonne!",
"pos": "other"
},
{
"t": "la compra",
"n": "der Einkauf",
"ex": "Hago la compra los sábados.",
"exN": "Ich gehe samstags einkaufen.",
"pos": "n",
"g": "f"
},
{
"t": "el verano",
"n": "der Sommer",
"ex": "En verano vamos a la playa.",
"exN": "Im Sommer fahren wir an den Strand.",
"pos": "n",
"g": "m"
},
{
"t": "el anillo",
"n": "der Ring",
"ex": "Le regaló un anillo.",
"exN": "Er schenkte ihr einen Ring.",
"pos": "n",
"g": "m"
},
{
"t": "responsable",
"n": "verantwortlich",
"ex": "¿Quién es el responsable?",
"exN": "Wer ist verantwortlich?",
"pos": "other"
},
{
"t": "la huella",
"n": "die Spur; der Fußabdruck",
"ex": "Dejó huellas en la arena.",
"exN": "Er hinterließ Spuren im Sand.",
"pos": "n",
"g": "f"
},
{
"t": "nueve",
"n": "neun",
"ex": "El tren sale a las nueve.",
"exN": "Der Zug fährt um neun.",
"pos": "other"
},
{
"t": "definitivamente",
"n": "endgültig; definitiv",
"ex": "Me mudo definitivamente a Madrid.",
"exN": "Ich ziehe endgültig nach Madrid.",
"pos": "other"
},
{
"t": "el diente",
"n": "der Zahn",
"ex": "Me duele un diente.",
"exN": "Mir tut ein Zahn weh.",
"pos": "n",
"g": "m"
},
{
"t": "el cuello",
"n": "der Hals",
"ex": "Llevo una bufanda en el cuello.",
"exN": "Ich trage einen Schal um den Hals.",
"pos": "n",
"g": "m"
},
{
"t": "tardar",
"n": "(Zeit) brauchen; sich verspäten",
"ex": "¿Cuánto tardas en llegar?",
"exN": "Wie lange brauchst du bis hierher?",
"pos": "v"
},
{
"t": "verde",
"n": "grün",
"ex": "Los árboles están verdes.",
"exN": "Die Bäume sind grün.",
"pos": "other"
},
{
"t": "el efecto",
"n": "die Wirkung",
"ex": "El medicamento no hace efecto.",
"exN": "Das Medikament wirkt nicht.",
"pos": "n",
"g": "m"
},
{
"t": "visitar",
"n": "besuchen",
"ex": "Visitamos a mis padres.",
"exN": "Wir besuchen meine Eltern.",
"pos": "v"
},
{
"t": "profundo / profunda",
"n": "tief (m / f)",
"ex": "El lago es muy profundo.",
"exN": "Der See ist sehr tief.",
"pos": "adj"
},
{
"t": "los pantalones",
"n": "die Hose",
"ex": "Estos pantalones me quedan grandes.",
"exN": "Diese Hose ist mir zu groß.",
"pos": "n",
"g": "m"
},
{
"t": "el restaurante",
"n": "das Restaurant",
"ex": "Conozco un buen restaurante.",
"exN": "Ich kenne ein gutes Restaurant.",
"pos": "n",
"g": "m"
},
{
"t": "directo / directa",
"n": "direkt (m / f)",
"ex": "Hay un vuelo directo.",
"exN": "Es gibt einen Direktflug.",
"pos": "adj"
},
{
"t": "convencer",
"n": "überzeugen",
"ex": "Me has convencido.",
"exN": "Du hast mich überzeugt.",
"pos": "v"
},
{
"t": "el sonido",
"n": "der Klang; der Ton",
"ex": "El sonido es muy malo.",
"exN": "Der Ton ist sehr schlecht.",
"pos": "n",
"g": "m"
},
{
"t": "la defensa",
"n": "die Verteidigung",
"ex": "La defensa del equipo es muy buena.",
"exN": "Die Abwehr der Mannschaft ist sehr gut.",
"pos": "n",
"g": "f"
},
{
"t": "la presión",
"n": "der Druck",
"ex": "Trabajo bajo mucha presión.",
"exN": "Ich arbeite unter großem Druck.",
"pos": "n",
"g": "f"
},
{
"t": "acaso",
"n": "etwa; vielleicht (Frage)",
"ex": "¿Acaso no lo sabías?",
"exN": "Wusstest du das etwa nicht?",
"pos": "other"
},
{
"t": "el turno",
"n": "die Schicht; die Reihe",
"ex": "Ahora es tu turno.",
"exN": "Jetzt bist du dran.",
"pos": "n",
"g": "m"
},
{
"t": "encantador / encantadora",
"n": "bezaubernd (m / f)",
"ex": "Tu abuela es encantadora.",
"exN": "Deine Oma ist bezaubernd.",
"pos": "adj"
},
{
"t": "la red",
"n": "das Netz",
"ex": "No hay red en el pueblo.",
"exN": "Im Dorf gibt es kein Netz.",
"pos": "n",
"g": "f"
},
{
"t": "la silla",
"n": "der Stuhl",
"ex": "Trae otra silla.",
"exN": "Bring noch einen Stuhl.",
"pos": "n",
"g": "f"
},
{
"t": "el código",
"n": "der Code",
"ex": "¿Cuál es el código del wifi?",
"exN": "Wie lautet das WLAN-Passwort?",
"pos": "n",
"g": "m"
},
{
"t": "la nariz",
"n": "die Nase",
"ex": "Tengo la nariz roja del frío.",
"exN": "Ich habe eine rote Nase von der Kälte.",
"pos": "n",
"g": "f"
},
{
"t": "la emergencia",
"n": "der Notfall",
"ex": "En caso de emergencia, llame al 112.",
"exN": "Im Notfall rufen Sie die 112 an.",
"pos": "n",
"g": "f"
},
{
"t": "embarazada",
"n": "schwanger (nicht: verlegen!)",
"ex": "Mi hermana está embarazada.",
"exN": "Meine Schwester ist schwanger.",
"pos": "other"
},
{
"t": "la justicia",
"n": "die Gerechtigkeit; die Justiz",
"ex": "Pedimos justicia.",
"exN": "Wir fordern Gerechtigkeit.",
"pos": "n",
"g": "f"
},
{
"t": "el archivo",
"n": "die Datei; das Archiv",
"ex": "Te mando el archivo.",
"exN": "Ich schicke dir die Datei.",
"pos": "n",
"g": "m"
},
{
"t": "la condición",
"n": "die Bedingung; der Zustand",
"ex": "Con una condición.",
"exN": "Unter einer Bedingung.",
"pos": "n",
"g": "f"
},
{
"t": "el disparo",
"n": "der Schuss",
"ex": "Se oyó un disparo.",
"exN": "Man hörte einen Schuss.",
"pos": "n",
"g": "m"
},
{
"t": "el interés",
"n": "das Interesse; die Zinsen",
"ex": "No tengo interés.",
"exN": "Ich habe kein Interesse.",
"pos": "n",
"g": "m"
},
{
"t": "obviamente",
"n": "offensichtlich",
"ex": "Obviamente, no vino.",
"exN": "Offensichtlich ist er nicht gekommen.",
"pos": "other"
},
{
"t": "militar",
"n": "militärisch; Militär-",
"ex": "Hizo el servicio militar.",
"exN": "Er hat Wehrdienst geleistet.",
"pos": "v"
},
{
"t": "el calor",
"n": "die Hitze; die Wärme",
"ex": "¡Qué calor hace hoy!",
"exN": "Was für eine Hitze heute!",
"pos": "n",
"g": "m"
},
{
"t": "vacío / vacía",
"n": "leer (m / f)",
"ex": "La nevera está vacía.",
"exN": "Der Kühlschrank ist leer.",
"pos": "adj"
},
{
"t": "el proyecto",
"n": "das Projekt",
"ex": "Trabajo en un proyecto nuevo.",
"exN": "Ich arbeite an einem neuen Projekt.",
"pos": "n",
"g": "m"
},
{
"t": "el pedazo",
"n": "das Stück",
"ex": "Un pedazo de pan.",
"exN": "Ein Stück Brot.",
"pos": "n",
"g": "m"
},
{
"t": "el cine",
"n": "das Kino",
"ex": "¿Vamos al cine esta noche?",
"exN": "Gehen wir heute Abend ins Kino?",
"pos": "n",
"g": "m"
},
{
"t": "alejarse",
"n": "sich entfernen",
"ex": "No te alejes mucho.",
"exN": "Entfern dich nicht zu weit.",
"pos": "v"
},
{
"t": "la memoria",
"n": "das Gedächtnis; der Speicher",
"ex": "Tengo mala memoria.",
"exN": "Ich habe ein schlechtes Gedächtnis.",
"pos": "n",
"g": "f"
},
{
"t": "la intención",
"n": "die Absicht",
"ex": "No era mi intención.",
"exN": "Das war nicht meine Absicht.",
"pos": "n",
"g": "f"
},
{
"t": "adivinar",
"n": "raten",
"ex": "¡Adivina quién soy!",
"exN": "Rate, wer ich bin!",
"pos": "v"
},
{
"t": "absolutamente",
"n": "absolut (Adverb); völlig",
"ex": "Absolutamente nada.",
"exN": "Absolut nichts.",
"pos": "other"
},
{
"t": "la política",
"n": "die Politik",
"ex": "No me interesa la política.",
"exN": "Politik interessiert mich nicht.",
"pos": "n",
"g": "f"
},
{
"t": "el propósito",
"n": "der Zweck; der Vorsatz",
"ex": "Mi propósito para el año nuevo es aprender español.",
"exN": "Mein Vorsatz fürs neue Jahr ist, Spanisch zu lernen.",
"pos": "n",
"g": "m"
},
{
"t": "colgar",
"n": "aufhängen; auflegen",
"ex": "No cuelgues, por favor.",
"exN": "Leg bitte nicht auf.",
"pos": "v"
},
{
"t": "escrito / escrita",
"n": "geschrieben; schriftlich (m / f)",
"ex": "El examen escrito es mañana.",
"exN": "Die schriftliche Prüfung ist morgen.",
"pos": "adj"
},
{
"t": "pegar",
"n": "kleben; schlagen",
"ex": "Pega la foto en la página.",
"exN": "Kleb das Foto auf die Seite.",
"pos": "v"
},
{
"t": "el criminal",
"n": "der Verbrecher",
"ex": "El criminal escapó de la cárcel.",
"exN": "Der Verbrecher floh aus dem Gefängnis.",
"pos": "n",
"g": "m"
},
{
"t": "el taxi",
"n": "das Taxi",
"ex": "Vamos en taxi al aeropuerto.",
"exN": "Wir fahren mit dem Taxi zum Flughafen.",
"pos": "n",
"g": "m"
},
{
"t": "profesional",
"n": "beruflich; professionell",
"ex": "Es una fotógrafa profesional.",
"exN": "Sie ist professionelle Fotografin.",
"pos": "other"
},
{
"t": "las vacaciones",
"n": "der Urlaub; die Ferien",
"ex": "Estoy de vacaciones.",
"exN": "Ich bin im Urlaub.",
"pos": "n",
"g": "f"
},
{
"t": "local",
"n": "örtlich; das Lokal",
"ex": "Prueba la comida local.",
"exN": "Probier das lokale Essen.",
"pos": "other"
},
{
"t": "grave",
"n": "schwer; ernst",
"ex": "No es nada grave.",
"exN": "Es ist nichts Ernstes.",
"pos": "other"
},
{
"t": "el tiro",
"n": "der Schuss",
"ex": "Fue un tiro perfecto.",
"exN": "Das war ein perfekter Schuss.",
"pos": "n",
"g": "m"
},
{
"t": "la evidencia",
"n": "der Beweis (Lateinamerika); die Offensichtlichkeit",
"ex": "No hay evidencia.",
"exN": "Es gibt keine Beweise.",
"pos": "n",
"g": "f"
},
{
"t": "la lucha",
"n": "der Kampf",
"ex": "La lucha por la igualdad sigue.",
"exN": "Der Kampf für Gleichberechtigung geht weiter.",
"pos": "n",
"g": "f"
},
{
"t": "el presente",
"n": "die Gegenwart",
"ex": "Vive el presente.",
"exN": "Lebe im Jetzt.",
"pos": "n",
"g": "m"
},
{
"t": "la confianza",
"n": "das Vertrauen",
"ex": "Tengo confianza en ti.",
"exN": "Ich vertraue dir.",
"pos": "n",
"g": "f"
},
{
"t": "distinto / distinta",
"n": "anders; verschieden (m / f)",
"ex": "Cada día es distinto.",
"exN": "Jeder Tag ist anders.",
"pos": "adj"
},
{
"t": "contratar",
"n": "einstellen; buchen",
"ex": "La empresa contrató a diez personas.",
"exN": "Die Firma stellte zehn Leute ein.",
"pos": "v"
},
{
"t": "la paga",
"n": "der Lohn; das Taschengeld",
"ex": "Los niños reciben paga los sábados.",
"exN": "Die Kinder bekommen samstags Taschengeld.",
"pos": "n",
"g": "f"
},
{
"t": "especialmente",
"n": "besonders (Adverb)",
"ex": "Me gusta especialmente el queso.",
"exN": "Ich mag besonders Käse.",
"pos": "other"
},
{
"t": "el robo",
"n": "der Diebstahl; der Raub",
"ex": "Denunció el robo de su bici.",
"exN": "Sie zeigte den Diebstahl ihres Fahrrads an.",
"pos": "n",
"g": "m"
},
{
"t": "la victoria",
"n": "der Sieg",
"ex": "Celebramos la victoria.",
"exN": "Wir feierten den Sieg.",
"pos": "n",
"g": "f"
},
{
"t": "el líder / la líder",
"n": "der Anführer / die Anführerin",
"ex": "Es la líder del grupo.",
"exN": "Sie ist die Leiterin der Gruppe.",
"pos": "n"
},
{
"t": "al cabo",
"n": "schließlich (letzten Endes)",
"note": "al fin y al cabo = letzten Endes",
"ex": "Al fin y al cabo, es tu decisión.",
"exN": "Letztendlich ist es deine Entscheidung.",
"pos": "other"
},
{
"t": "la cantidad",
"n": "die Menge",
"ex": "Una pequeña cantidad de sal.",
"exN": "Eine kleine Menge Salz.",
"pos": "n",
"g": "f"
},
{
"t": "inmediatamente",
"n": "sofort",
"ex": "Ven inmediatamente.",
"exN": "Komm sofort.",
"pos": "other"
},
{
"t": "el mono",
"n": "der Affe; (Spanien) der Overall",
"ex": "Los monos viven en la selva.",
"exN": "Affen leben im Dschungel.",
"pos": "n",
"g": "m"
},
{
"t": "quemar",
"n": "verbrennen",
"ex": "Me quemé con el café.",
"exN": "Ich habe mich am Kaffee verbrannt.",
"pos": "v"
},
{
"t": "permanecer",
"n": "bleiben",
"ex": "Permanezcan sentados, por favor.",
"exN": "Bitte bleiben Sie sitzen.",
"pos": "v"
},
{
"t": "enfermarse",
"n": "krank werden",
"ex": "Me enfermé en el viaje.",
"exN": "Ich bin auf der Reise krank geworden.",
"pos": "v"
},
{
"t": "la necesidad",
"n": "die Notwendigkeit; das Bedürfnis",
"ex": "No hay necesidad de correr.",
"exN": "Es ist nicht nötig zu rennen.",
"pos": "n",
"g": "f"
},
{
"t": "la amenaza",
"n": "die Drohung",
"ex": "Eso suena a amenaza.",
"exN": "Das klingt nach einer Drohung.",
"pos": "n",
"g": "f"
},
{
"t": "puro / pura",
"n": "rein (m / f)",
"ex": "Es pura casualidad.",
"exN": "Das ist reiner Zufall.",
"pos": "adj"
},
{
"t": "dudar",
"n": "zweifeln",
"ex": "Lo dudo.",
"exN": "Das bezweifle ich.",
"pos": "v"
},
{
"t": "roto / rota",
"n": "kaputt (m / f)",
"ex": "La lavadora está rota.",
"exN": "Die Waschmaschine ist kaputt.",
"pos": "adj"
},
{
"t": "menor",
"n": "jünger; kleiner",
"ex": "Mi hermano menor tiene diez años.",
"exN": "Mein jüngerer Bruder ist zehn.",
"pos": "other"
},
{
"t": "la bola",
"n": "die Kugel; der Ball",
"ex": "Una bola de helado.",
"exN": "Eine Kugel Eis.",
"pos": "n",
"g": "f"
},
{
"t": "charlar",
"n": "plaudern",
"ex": "Charlamos un rato en el café.",
"exN": "Wir plauderten eine Weile im Café.",
"pos": "v"
},
{
"t": "la pieza",
"n": "das Stück; das Teil",
"ex": "Falta una pieza del puzle.",
"exN": "Ein Puzzleteil fehlt.",
"pos": "n",
"g": "f"
},
{
"t": "encender",
"n": "anzünden; einschalten",
"ex": "Enciende la luz.",
"exN": "Mach das Licht an.",
"pos": "v"
},
{
"t": "el área",
"n": "die Fläche; der Bereich (f!)",
"ex": "Es un área protegida.",
"exN": "Das ist ein Schutzgebiet.",
"pos": "n",
"g": "f"
},
{
"t": "ocultar",
"n": "verbergen",
"ex": "No tengo nada que ocultar.",
"exN": "Ich habe nichts zu verbergen.",
"pos": "v"
},
{
"t": "poderoso / poderosa",
"n": "mächtig (m / f)",
"ex": "Es un hombre muy poderoso.",
"exN": "Er ist ein sehr mächtiger Mann.",
"pos": "adj"
},
{
"t": "contrario / contraria",
"n": "gegenteilig (m / f)",
"note": "al contrario = im Gegenteil",
"ex": "Al contrario, me encanta.",
"exN": "Im Gegenteil, ich liebe es.",
"pos": "adj"
},
{
"t": "observar",
"n": "beobachten",
"ex": "Me gusta observar a la gente.",
"exN": "Ich beobachte gern Leute.",
"pos": "v"
},
{
"t": "repetir",
"n": "wiederholen",
"ex": "¿Puede repetir, por favor?",
"exN": "Können Sie das bitte wiederholen?",
"pos": "v"
},
{
"t": "el enfermero",
"n": "der Krankenpfleger",
"ex": "La enfermera me tomó la tensión.",
"exN": "Die Krankenschwester maß meinen Blutdruck.",
"pos": "n",
"g": "m"
},
{
"t": "solamente",
"n": "nur",
"ex": "Solamente quiero dormir.",
"exN": "Ich will nur schlafen.",
"pos": "other"
},
{
"t": "la medicina",
"n": "die Medizin; das Medikament",
"ex": "Estudia medicina.",
"exN": "Sie studiert Medizin.",
"pos": "n",
"g": "f"
},
{
"t": "el desastre",
"n": "die Katastrophe",
"ex": "¡Qué desastre!",
"exN": "Was für eine Katastrophe!",
"pos": "n",
"g": "m"
},
{
"t": "el correo",
"n": "die Post; die E-Mail",
"ex": "Te escribo un correo.",
"exN": "Ich schreibe dir eine E-Mail.",
"pos": "n",
"g": "m"
},
{
"t": "el contrato",
"n": "der Vertrag",
"ex": "Firmé el contrato.",
"exN": "Ich habe den Vertrag unterschrieben.",
"pos": "n",
"g": "m"
},
{
"t": "el acto",
"n": "die Tat; der Akt; die Veranstaltung",
"ex": "El acto empieza a las seis.",
"exN": "Die Veranstaltung beginnt um sechs.",
"pos": "n",
"g": "m"
},
{
"t": "el cabello",
"n": "das Haar (gehoben)",
"ex": "Tiene el cabello largo.",
"exN": "Sie hat langes Haar.",
"pos": "n",
"g": "m"
},
{
"t": "el agujero",
"n": "das Loch",
"ex": "Hay un agujero en el calcetín.",
"exN": "Im Socken ist ein Loch.",
"pos": "n",
"g": "m"
},
{
"t": "el príncipe",
"n": "der Prinz",
"ex": "El príncipe se casó.",
"exN": "Der Prinz hat geheiratet.",
"pos": "n",
"g": "m"
},
{
"t": "interesado / interesada",
"n": "interessiert (m / f)",
"ex": "Estoy interesada en el curso.",
"exN": "Ich bin an dem Kurs interessiert.",
"pos": "adj"
},
{
"t": "comprobar",
"n": "überprüfen",
"ex": "Comprueba la dirección.",
"exN": "Überprüf die Adresse.",
"pos": "v"
},
{
"t": "la cinta",
"n": "das Band; das Klebeband",
"ex": "Necesito cinta adhesiva.",
"exN": "Ich brauche Klebeband.",
"pos": "n",
"g": "f"
},
{
"t": "el pecho",
"n": "die Brust",
"ex": "Me duele el pecho.",
"exN": "Mir tut die Brust weh.",
"pos": "n",
"g": "m"
},
{
"t": "la bebida",
"n": "das Getränk",
"ex": "¿Qué bebida quieres?",
"exN": "Welches Getränk möchtest du?",
"pos": "n",
"g": "f"
},
{
"t": "nacional",
"n": "national",
"ex": "Hoy es fiesta nacional.",
"exN": "Heute ist Nationalfeiertag.",
"pos": "other"
},
{
"t": "el socio",
"n": "der Partner (Geschäft); das Mitglied",
"ex": "Es socio del club.",
"exN": "Er ist Mitglied im Verein.",
"pos": "n",
"g": "m"
},
{
"t": "el autobús",
"n": "der Bus",
"ex": "Cojo el autobús a las ocho.",
"exN": "Ich nehme den Bus um acht.",
"pos": "n",
"g": "m"
},
{
"t": "el amante",
"n": "der Liebhaber",
"ex": "Tenía un amante secreto.",
"exN": "Sie hatte einen heimlichen Liebhaber.",
"pos": "n",
"g": "m"
},
{
"t": "celebrar",
"n": "feiern",
"ex": "Vamos a celebrarlo.",
"exN": "Lass uns das feiern.",
"pos": "v"
},
{
"t": "débil",
"n": "schwach",
"ex": "Me siento débil.",
"exN": "Ich fühle mich schwach.",
"pos": "other"
},
{
"t": "el truco",
"n": "der Trick",
"ex": "Te enseño un truco.",
"exN": "Ich zeige dir einen Trick.",
"pos": "n",
"g": "m"
},
{
"t": "el parque",
"n": "der Park",
"ex": "Paseamos por el parque.",
"exN": "Wir spazieren durch den Park.",
"pos": "n",
"g": "m"
},
{
"t": "el voto",
"n": "die Stimme (Wahl)",
"ex": "Cada voto cuenta.",
"exN": "Jede Stimme zählt.",
"pos": "n",
"g": "m"
},
{
"t": "la rosa",
"n": "die Rose",
"ex": "Le regaló una rosa roja.",
"exN": "Er schenkte ihr eine rote Rose.",
"pos": "n",
"g": "f"
},
{
"t": "el hueso",
"n": "der Knochen",
"ex": "El perro tiene un hueso.",
"exN": "Der Hund hat einen Knochen.",
"pos": "n",
"g": "m"
},
{
"t": "el dato",
"n": "die Angabe; (datos) die Daten",
"ex": "Necesito tus datos personales.",
"exN": "Ich brauche deine persönlichen Daten.",
"pos": "n",
"g": "m"
},
{
"t": "el puente",
"n": "die Brücke; der Brückentag",
"ex": "Este fin de semana es puente.",
"exN": "Dieses Wochenende ist ein langes Wochenende.",
"pos": "n",
"g": "m"
},
{
"t": "completar",
"n": "vervollständigen; ausfüllen",
"ex": "Completa el formulario.",
"exN": "Füll das Formular aus.",
"pos": "v"
},
{
"t": "rendirse",
"n": "aufgeben",
"ex": "¡No te rindas!",
"exN": "Gib nicht auf!",
"pos": "v"
},
{
"t": "cargar",
"n": "laden; tragen",
"ex": "Tengo que cargar el móvil.",
"exN": "Ich muss das Handy aufladen.",
"pos": "v"
},
{
"t": "la prensa",
"n": "die Presse",
"ex": "La prensa habla del escándalo.",
"exN": "Die Presse spricht über den Skandal.",
"pos": "n",
"g": "f"
},
{
"t": "natural",
"n": "natürlich",
"ex": "Es un zumo natural.",
"exN": "Das ist ein frischer Saft.",
"pos": "other"
},
{
"t": "encerrar",
"n": "einsperren",
"ex": "Se encerró en su habitación.",
"exN": "Sie schloss sich in ihrem Zimmer ein.",
"pos": "v"
},
{
"t": "el grado",
"n": "der Grad",
"ex": "Estamos a treinta grados.",
"exN": "Es hat dreißig Grad.",
"pos": "n",
"g": "m"
},
{
"t": "el siglo",
"n": "das Jahrhundert",
"ex": "Es una iglesia del siglo XV.",
"exN": "Das ist eine Kirche aus dem 15. Jahrhundert.",
"pos": "n",
"g": "m"
},
{
"t": "feo / fea",
"n": "hässlich (m / f)",
"ex": "Ese sofá es muy feo.",
"exN": "Das Sofa ist sehr hässlich.",
"pos": "adj"
},
{
"t": "la televisión",
"n": "das Fernsehen",
"ex": "No veo mucha televisión.",
"exN": "Ich schaue nicht viel fern.",
"pos": "n",
"g": "f"
},
{
"t": "la velocidad",
"n": "die Geschwindigkeit",
"ex": "Reduce la velocidad.",
"exN": "Fahr langsamer.",
"pos": "n",
"g": "f"
},
{
"t": "la oferta",
"n": "das Angebot",
"ex": "Hay una oferta de dos por uno.",
"exN": "Es gibt ein Zwei-für-eins-Angebot.",
"pos": "n",
"g": "f"
},
{
"t": "alcanzar",
"n": "erreichen",
"ex": "No alcanzo el estante.",
"exN": "Ich komme nicht an das Regal.",
"pos": "v"
},
{
"t": "la propiedad",
"n": "das Eigentum",
"ex": "Propiedad privada.",
"exN": "Privatbesitz.",
"pos": "n",
"g": "f"
},
{
"t": "seguramente",
"n": "sicherlich; wahrscheinlich",
"ex": "Seguramente está en casa.",
"exN": "Er ist wahrscheinlich zu Hause.",
"pos": "other"
},
{
"t": "inmediato / inmediata",
"n": "sofortig (m / f)",
"note": "de inmediato = sofort",
"ex": "Llámame de inmediato.",
"exN": "Ruf mich sofort an.",
"pos": "adj"
},
{
"t": "el pez",
"n": "der Fisch (lebend)",
"ex": "Tenemos un pez rojo.",
"exN": "Wir haben einen Goldfisch.",
"pos": "n",
"g": "m"
},
{
"t": "soltar",
"n": "loslassen",
"ex": "¡Suéltame!",
"exN": "Lass mich los!",
"pos": "v"
},
{
"t": "la naturaleza",
"n": "die Natur",
"ex": "Me encanta la naturaleza.",
"exN": "Ich liebe die Natur.",
"pos": "n",
"g": "f"
},
{
"t": "superar",
"n": "überwinden; übertreffen",
"ex": "Superó su miedo a volar.",
"exN": "Sie überwand ihre Flugangst.",
"pos": "v"
},
{
"t": "faltar",
"n": "fehlen",
"ex": "Faltan dos sillas.",
"exN": "Es fehlen zwei Stühle.",
"pos": "v"
},
{
"t": "el disco",
"n": "die Platte; die Scheibe",
"ex": "Compré un disco de vinilo.",
"exN": "Ich habe eine Schallplatte gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "la distancia",
"n": "die Entfernung",
"ex": "¿Qué distancia hay hasta Toledo?",
"exN": "Wie weit ist es bis Toledo?",
"pos": "n",
"g": "f"
},
{
"t": "notar",
"n": "bemerken",
"ex": "¿Notas la diferencia?",
"exN": "Merkst du den Unterschied?",
"pos": "v"
},
{
"t": "el espectáculo",
"n": "die Vorstellung; die Show",
"ex": "El espectáculo empieza a las diez.",
"exN": "Die Show beginnt um zehn.",
"pos": "n",
"g": "m"
},
{
"t": "la época",
"n": "die Epoche; die Zeit(spanne)",
"ex": "En aquella época vivía en Berlín.",
"exN": "Damals wohnte ich in Berlin.",
"pos": "n",
"g": "f"
},
{
"t": "la responsabilidad",
"n": "die Verantwortung",
"ex": "Es mi responsabilidad.",
"exN": "Das ist meine Verantwortung.",
"pos": "n",
"g": "f"
},
{
"t": "la espada",
"n": "das Schwert",
"ex": "El caballero sacó la espada.",
"exN": "Der Ritter zog das Schwert.",
"pos": "n",
"g": "f"
},
{
"t": "la pelota",
"n": "der Ball",
"ex": "Los niños juegan a la pelota.",
"exN": "Die Kinder spielen Ball.",
"pos": "n",
"g": "f"
},
{
"t": "el artista / la artista",
"n": "der Künstler / die Künstlerin",
"ex": "Es una artista muy conocida.",
"exN": "Sie ist eine sehr bekannte Künstlerin.",
"pos": "n"
},
{
"t": "incluir",
"n": "einschließen",
"ex": "El desayuno está incluido.",
"exN": "Das Frühstück ist inbegriffen.",
"pos": "v"
},
{
"t": "el peso",
"n": "das Gewicht",
"ex": "He perdido peso.",
"exN": "Ich habe abgenommen.",
"pos": "n",
"g": "m"
},
{
"t": "el modelo",
"n": "das Modell; das Vorbild",
"ex": "Es un modelo nuevo.",
"exN": "Das ist ein neues Modell.",
"pos": "n",
"g": "m"
},
{
"t": "renunciar",
"n": "verzichten; kündigen",
"ex": "Renunció a su trabajo.",
"exN": "Sie hat ihre Stelle gekündigt.",
"pos": "v"
},
{
"t": "corto / corta",
"n": "kurz (m / f)",
"ex": "Tiene el pelo corto.",
"exN": "Er hat kurze Haare.",
"pos": "adj"
},
{
"t": "la planta",
"n": "die Pflanze; das Stockwerk",
"ex": "Vivo en la tercera planta.",
"exN": "Ich wohne im dritten Stock.",
"pos": "n",
"g": "f"
},
{
"t": "el paseo",
"n": "der Spaziergang",
"ex": "Damos un paseo por el río.",
"exN": "Wir machen einen Spaziergang am Fluss.",
"pos": "n",
"g": "m"
},
{
"t": "total",
"n": "gesamt; insgesamt",
"ex": "En total son veinte euros.",
"exN": "Insgesamt sind es zwanzig Euro.",
"pos": "other"
},
{
"t": "el sombrero",
"n": "der Hut",
"ex": "Lleva un sombrero de paja.",
"exN": "Er trägt einen Strohhut.",
"pos": "n",
"g": "m"
},
{
"t": "cómodo / cómoda",
"n": "bequem (m / f)",
"ex": "Este sofá es muy cómodo.",
"exN": "Dieses Sofa ist sehr bequem.",
"pos": "adj"
},
{
"t": "la princesa",
"n": "die Prinzessin",
"ex": "La niña quiere ser princesa.",
"exN": "Das Mädchen will Prinzessin sein.",
"pos": "n",
"g": "f"
},
{
"t": "la belleza",
"n": "die Schönheit",
"ex": "La belleza del paisaje es increíble.",
"exN": "Die Schönheit der Landschaft ist unglaublich.",
"pos": "n",
"g": "f"
},
{
"t": "el científico",
"n": "der Wissenschaftler",
"ex": "Los científicos estudian el clima.",
"exN": "Wissenschaftler untersuchen das Klima.",
"pos": "n",
"g": "m"
},
{
"t": "calmarse",
"n": "sich beruhigen",
"ex": "¡Cálmate!",
"exN": "Beruhig dich!",
"pos": "v"
},
{
"t": "fingir",
"n": "vortäuschen",
"ex": "Finge que no me conoce.",
"exN": "Er tut so, als würde er mich nicht kennen.",
"pos": "v"
},
{
"t": "la mirada",
"n": "der Blick",
"ex": "Tiene una mirada triste.",
"exN": "Sie hat einen traurigen Blick.",
"pos": "n",
"g": "f"
},
{
"t": "fallar",
"n": "versagen; scheitern",
"ex": "Me falló la memoria.",
"exN": "Mein Gedächtnis hat mich im Stich gelassen.",
"pos": "v"
},
{
"t": "el premio",
"n": "der Preis (Auszeichnung)",
"ex": "Ganó el primer premio.",
"exN": "Sie gewann den ersten Preis.",
"pos": "n",
"g": "m"
},
{
"t": "el mercado",
"n": "der Markt",
"ex": "Compro fruta en el mercado.",
"exN": "Ich kaufe Obst auf dem Markt.",
"pos": "n",
"g": "m"
},
{
"t": "la tarea",
"n": "die Aufgabe; die Hausaufgabe",
"ex": "¿Has hecho la tarea?",
"exN": "Hast du die Hausaufgaben gemacht?",
"pos": "n",
"g": "f"
},
{
"t": "el pensamiento",
"n": "der Gedanke",
"ex": "Me leíste el pensamiento.",
"exN": "Du hast meine Gedanken gelesen.",
"pos": "n",
"g": "m"
},
{
"t": "el domingo",
"n": "der Sonntag",
"ex": "El domingo descansamos.",
"exN": "Am Sonntag ruhen wir uns aus.",
"pos": "n",
"g": "m"
},
{
"t": "el aspecto",
"n": "das Aussehen; der Aspekt",
"ex": "Tienes buen aspecto.",
"exN": "Du siehst gut aus.",
"pos": "n",
"g": "m"
},
{
"t": "gastar",
"n": "ausgeben (Geld)",
"ex": "Gasto mucho en ropa.",
"exN": "Ich gebe viel für Kleidung aus.",
"pos": "v"
},
{
"t": "acostumbrarse",
"n": "sich gewöhnen",
"ex": "Ya me acostumbré al horario español.",
"exN": "Ich habe mich schon an die spanischen Zeiten gewöhnt.",
"pos": "v"
},
{
"t": "el adulto",
"n": "der Erwachsene",
"ex": "Entrada: diez euros por adulto.",
"exN": "Eintritt: zehn Euro pro Erwachsenem.",
"pos": "n",
"g": "m"
},
{
"t": "entero / entera",
"n": "ganz; vollständig (m / f)",
"ex": "Me comí la pizza entera.",
"exN": "Ich habe die ganze Pizza gegessen.",
"pos": "adj"
},
{
"t": "lanzar",
"n": "werfen; starten",
"ex": "Lanzaron un nuevo producto.",
"exN": "Sie haben ein neues Produkt herausgebracht.",
"pos": "v"
},
{
"t": "inútil",
"n": "nutzlos",
"ex": "Es inútil discutir.",
"exN": "Es ist sinnlos zu streiten.",
"pos": "other"
},
{
"t": "despacio",
"n": "langsam",
"ex": "Habla más despacio, por favor.",
"exN": "Sprich bitte langsamer.",
"pos": "other"
},
{
"t": "la carretera",
"n": "die Landstraße",
"ex": "La carretera está cortada.",
"exN": "Die Straße ist gesperrt.",
"pos": "n",
"g": "f"
},
{
"t": "escoger",
"n": "auswählen",
"ex": "Escoge el que más te guste.",
"exN": "Such dir den aus, der dir am besten gefällt.",
"pos": "v"
},
{
"t": "defender",
"n": "verteidigen",
"ex": "Siempre defiende a su hermana.",
"exN": "Er verteidigt immer seine Schwester.",
"pos": "v"
},
{
"t": "el viernes",
"n": "der Freitag",
"ex": "El viernes salimos.",
"exN": "Am Freitag gehen wir aus.",
"pos": "n",
"g": "m"
},
{
"t": "el pájaro",
"n": "der Vogel",
"ex": "Los pájaros cantan por la mañana.",
"exN": "Morgens singen die Vögel.",
"pos": "n",
"g": "m"
},
{
"t": "sonreír",
"n": "lächeln",
"ex": "Sonríe a la cámara.",
"exN": "Lächle in die Kamera.",
"pos": "v"
},
{
"t": "la ciencia",
"n": "die Wissenschaft",
"ex": "Me gusta la ciencia ficción.",
"exN": "Ich mag Science-Fiction.",
"pos": "n",
"g": "f"
}
]
},
{
"id": "marina",
"name": "Marina (Buch)",
"words": [
{
"t": "el internado",
"n": "das Internat",
"pos": "n",
"ex": "Óscar vive en un internado en Sarriá.",
"exN": "Óscar lebt in einem Internat in Sarrià.",
"g": "m"
},
{
"t": "escaparse",
"n": "sich davonschleichen; abhauen",
"pos": "v",
"ex": "Óscar se escapaba del internado cada tarde.",
"exN": "Óscar schlich sich jeden Nachmittag aus dem Internat."
},
{
"t": "el reloj",
"n": "die Uhr",
"pos": "n",
"ex": "Óscar se llevó un reloj de bolsillo sin querer.",
"exN": "Óscar nahm aus Versehen eine Taschenuhr mit.",
"g": "m"
},
{
"t": "devolver",
"n": "zurückgeben",
"pos": "v",
"ex": "Volvió a la casa para devolver el reloj.",
"exN": "Er kehrte zum Haus zurück, um die Uhr zurückzugeben."
},
{
"t": "la mansión",
"n": "die Villa; das Herrenhaus",
"pos": "n",
"ex": "La mansión parecía abandonada.",
"exN": "Die Villa wirkte verlassen.",
"g": "f"
},
{
"t": "abandonado / abandonada",
"n": "verlassen (m / f, Adjektiv)",
"pos": "adj",
"ex": "Entraron en una fábrica abandonada.",
"exN": "Sie betraten eine verlassene Fabrik."
},
{
"t": "el jardín",
"n": "der Garten",
"pos": "n",
"ex": "El jardín estaba lleno de maleza.",
"exN": "Der Garten war voller Gestrüpp.",
"g": "m"
},
{
"t": "el gato",
"n": "die Katze; der Kater",
"pos": "n",
"ex": "Un gato gris lo siguió hasta la puerta.",
"exN": "Ein grauer Kater folgte ihm bis zur Tür.",
"g": "m"
},
{
"t": "el pintor",
"n": "der Maler",
"pos": "n",
"ex": "Germán había sido un pintor famoso.",
"exN": "Germán war einmal ein berühmter Maler gewesen.",
"g": "m"
},
{
"t": "el retrato",
"n": "das Porträt",
"pos": "n",
"ex": "En la casa había retratos de una mujer.",
"exN": "Im Haus hingen Porträts einer Frau.",
"g": "m"
},
{
"t": "el cuadro",
"n": "das Gemälde",
"pos": "n",
"ex": "Los cuadros estaban cubiertos de polvo.",
"exN": "Die Gemälde waren mit Staub bedeckt.",
"g": "m"
},
{
"t": "el polvo",
"n": "der Staub",
"pos": "n",
"ex": "Todo olía a polvo y a velas.",
"exN": "Alles roch nach Staub und Kerzen.",
"g": "m"
},
{
"t": "la vela",
"n": "die Kerze",
"pos": "n",
"ex": "Cenaban a la luz de las velas.",
"exN": "Sie aßen bei Kerzenlicht zu Abend.",
"g": "f"
},
{
"t": "el cementerio",
"n": "der Friedhof",
"pos": "n",
"ex": "Marina lo llevó al cementerio de Sarriá.",
"exN": "Marina nahm ihn mit auf den Friedhof von Sarrià.",
"g": "m"
},
{
"t": "la tumba",
"n": "das Grab",
"pos": "n",
"ex": "La tumba no tenía nombre.",
"exN": "Das Grab trug keinen Namen.",
"g": "f"
},
{
"t": "la lápida",
"n": "der Grabstein",
"pos": "n",
"ex": "En la lápida solo había un símbolo.",
"exN": "Auf dem Grabstein war nur ein Symbol.",
"g": "f"
},
{
"t": "la mariposa",
"n": "der Schmetterling",
"pos": "n",
"ex": "El símbolo era una mariposa negra.",
"exN": "Das Symbol war ein schwarzer Schmetterling.",
"g": "f"
},
{
"t": "el símbolo",
"n": "das Symbol",
"pos": "n",
"ex": "El mismo símbolo aparecía por toda la ciudad.",
"exN": "Dasselbe Symbol tauchte überall in der Stadt auf.",
"g": "m"
},
{
"t": "la dama",
"n": "die Dame",
"pos": "n",
"ex": "Una dama vestida de negro visitaba la tumba.",
"exN": "Eine schwarz gekleidete Dame besuchte das Grab.",
"g": "f"
},
{
"t": "el velo",
"n": "der Schleier",
"pos": "n",
"ex": "Llevaba un velo que le cubría la cara.",
"exN": "Sie trug einen Schleier vor dem Gesicht.",
"g": "m"
},
{
"t": "seguir",
"n": "folgen",
"pos": "v",
"ex": "Decidieron seguir a la mujer.",
"exN": "Sie beschlossen, der Frau zu folgen."
},
{
"t": "el carruaje",
"n": "die Kutsche",
"pos": "n",
"ex": "Un carruaje negro la esperaba en la calle.",
"exN": "Eine schwarze Kutsche wartete auf der Straße auf sie.",
"g": "m"
},
{
"t": "el invernadero",
"n": "das Gewächshaus",
"pos": "n",
"ex": "En el invernadero colgaban figuras extrañas.",
"exN": "Im Gewächshaus hingen seltsame Figuren.",
"g": "m"
},
{
"t": "el maniquí",
"n": "die Schaufensterpuppe",
"pos": "n",
"ex": "Los maniquíes parecían moverse.",
"exN": "Die Puppen schienen sich zu bewegen.",
"g": "m"
},
{
"t": "el muñeco",
"n": "die Puppe",
"pos": "n",
"ex": "Encontraron un muñeco de madera roto.",
"exN": "Sie fanden eine kaputte Holzpuppe.",
"g": "m"
},
{
"t": "la madera",
"n": "das Holz",
"pos": "n",
"ex": "Las figuras eran de madera y metal.",
"exN": "Die Figuren waren aus Holz und Metall.",
"g": "f"
},
{
"t": "el álbum",
"n": "das Album",
"pos": "n",
"ex": "El álbum estaba lleno de fotos antiguas.",
"exN": "Das Album war voller alter Fotos.",
"g": "m"
},
{
"t": "la fotografía",
"n": "die Fotografie; das Foto",
"pos": "n",
"ex": "Las fotografías mostraban personas deformes.",
"exN": "Die Fotos zeigten entstellte Menschen.",
"g": "f"
},
{
"t": "la fábrica",
"n": "die Fabrik",
"pos": "n",
"ex": "La fábrica Velo-Granell estaba en ruinas.",
"exN": "Die Fabrik Velo-Granell lag in Trümmern.",
"g": "f"
},
{
"t": "la prótesis",
"n": "die Prothese",
"pos": "n",
"ex": "La empresa fabricaba prótesis.",
"exN": "Die Firma stellte Prothesen her.",
"g": "f"
},
{
"t": "el inventor",
"n": "der Erfinder",
"pos": "n",
"ex": "Kolvenik era un inventor genial.",
"exN": "Kolvenik war ein genialer Erfinder.",
"g": "m"
},
{
"t": "la empresa",
"n": "das Unternehmen",
"pos": "n",
"ex": "La empresa se hizo rica muy rápido.",
"exN": "Das Unternehmen wurde sehr schnell reich.",
"g": "f"
},
{
"t": "el escándalo",
"n": "der Skandal",
"pos": "n",
"ex": "El escándalo llenó los periódicos.",
"exN": "Der Skandal füllte die Zeitungen.",
"g": "m"
},
{
"t": "la policía",
"n": "die Polizei",
"pos": "n",
"ex": "El inspector de policía recordaba el caso.",
"exN": "Der Polizeiinspektor erinnerte sich an den Fall.",
"g": "f"
},
{
"t": "el inspector",
"n": "der Inspektor",
"pos": "n",
"ex": "El inspector les contó lo que sabía.",
"exN": "Der Inspektor erzählte ihnen, was er wusste.",
"g": "m"
},
{
"t": "la cloaca",
"n": "die Kanalisation",
"pos": "n",
"ex": "Bajo la ciudad hay una red de cloacas.",
"exN": "Unter der Stadt gibt es ein Netz aus Abwasserkanälen.",
"g": "f"
},
{
"t": "el túnel",
"n": "der Tunnel",
"pos": "n",
"ex": "El túnel llevaba debajo del teatro.",
"exN": "Der Tunnel führte unter das Theater.",
"g": "m"
},
{
"t": "el teatro",
"n": "das Theater",
"pos": "n",
"ex": "El Gran Teatro Real estaba cerrado desde hacía años.",
"exN": "Das Gran Teatro Real war seit Jahren geschlossen.",
"g": "m"
},
{
"t": "la actriz",
"n": "die Schauspielerin",
"pos": "n",
"ex": "Eva era una actriz y bailarina rusa.",
"exN": "Eva war eine russische Schauspielerin und Tänzerin.",
"g": "f"
},
{
"t": "la boda",
"n": "die Hochzeit",
"pos": "n",
"ex": "La boda fue el evento del año.",
"exN": "Die Hochzeit war das Ereignis des Jahres.",
"g": "f"
},
{
"t": "la oscuridad",
"n": "die Dunkelheit",
"pos": "n",
"ex": "Algo se movía en la oscuridad.",
"exN": "Etwas bewegte sich in der Dunkelheit.",
"g": "f"
},
{
"t": "la sombra",
"n": "der Schatten",
"pos": "n",
"ex": "Una sombra pasó por la ventana.",
"exN": "Ein Schatten huschte am Fenster vorbei.",
"g": "f"
},
{
"t": "el olor",
"n": "der Geruch",
"pos": "n",
"ex": "Un olor a podrido llenaba el túnel.",
"exN": "Ein fauliger Geruch erfüllte den Tunnel.",
"g": "m"
},
{
"t": "el grito",
"n": "der Schrei",
"pos": "n",
"ex": "Un grito rompió el silencio.",
"exN": "Ein Schrei durchbrach die Stille.",
"g": "m"
},
{
"t": "escapar",
"n": "entkommen; fliehen",
"pos": "v",
"ex": "Escaparon por los tejados.",
"exN": "Sie flohen über die Dächer."
},
{
"t": "el tejado",
"n": "das Dach",
"pos": "n",
"ex": "Corrieron por el tejado bajo la lluvia.",
"exN": "Sie rannten im Regen über das Dach.",
"g": "m"
},
{
"t": "la lluvia",
"n": "der Regen",
"pos": "n",
"ex": "La lluvia no paraba sobre Barcelona.",
"exN": "Der Regen über Barcelona hörte nicht auf.",
"g": "f"
},
{
"t": "la niebla",
"n": "der Nebel",
"pos": "n",
"ex": "La niebla cubría las calles de Sarriá.",
"exN": "Nebel lag über den Straßen von Sarrià.",
"g": "f"
},
{
"t": "el monstruo",
"n": "das Monster",
"pos": "n",
"ex": "¿Era Kolvenik un genio o un monstruo?",
"exN": "War Kolvenik ein Genie oder ein Monster?",
"g": "m"
},
{
"t": "la muerte",
"n": "der Tod",
"pos": "n",
"ex": "Kolvenik tenía miedo a la muerte.",
"exN": "Kolvenik hatte Angst vor dem Tod.",
"g": "f"
},
{
"t": "vencer",
"n": "besiegen",
"pos": "v",
"ex": "Quería vencer a la muerte.",
"exN": "Er wollte den Tod besiegen."
},
{
"t": "la enfermedad",
"n": "die Krankheit",
"pos": "n",
"ex": "Marina escondía su enfermedad.",
"exN": "Marina verheimlichte ihre Krankheit.",
"g": "f"
},
{
"t": "el hospital",
"n": "das Krankenhaus",
"pos": "n",
"ex": "Óscar la visitaba cada día en el hospital.",
"exN": "Óscar besuchte sie jeden Tag im Krankenhaus.",
"g": "m"
},
{
"t": "el médico",
"n": "der Arzt",
"pos": "n",
"ex": "El médico no les dio esperanza.",
"exN": "Der Arzt machte ihnen keine Hoffnung.",
"g": "m"
},
{
"t": "la esperanza",
"n": "die Hoffnung",
"pos": "n",
"ex": "Germán nunca perdió la esperanza.",
"exN": "Germán verlor nie die Hoffnung.",
"g": "f"
},
{
"t": "el recuerdo",
"n": "die Erinnerung",
"pos": "n",
"ex": "Le quedan los recuerdos de aquel año.",
"exN": "Ihm bleiben die Erinnerungen an jenes Jahr.",
"g": "m"
},
{
"t": "olvidar",
"n": "vergessen",
"pos": "v",
"ex": "Nunca podrá olvidarla.",
"exN": "Er wird sie nie vergessen können."
},
{
"t": "la promesa",
"n": "das Versprechen",
"pos": "n",
"ex": "Óscar le hizo una promesa.",
"exN": "Óscar gab ihr ein Versprechen.",
"g": "f"
},
{
"t": "el diario",
"n": "das Tagebuch",
"pos": "n",
"ex": "Marina escribía en un cuaderno secreto.",
"exN": "Marina schrieb in ein geheimes Heft.",
"g": "m"
},
{
"t": "el cuaderno",
"n": "das Heft",
"pos": "n",
"ex": "El cuaderno contaba toda la historia.",
"exN": "Das Heft erzählte die ganze Geschichte.",
"g": "m"
},
{
"t": "la catedral",
"n": "die Kathedrale",
"pos": "n",
"ex": "Óscar quería construir catedrales de palabras.",
"exN": "Óscar wollte Kathedralen aus Worten bauen.",
"g": "f"
},
{
"t": "la bicicleta",
"n": "das Fahrrad",
"pos": "n",
"ex": "Marina iba en bicicleta por el barrio.",
"exN": "Marina fuhr mit dem Fahrrad durchs Viertel.",
"g": "f"
},
{
"t": "el compañero",
"n": "der Mitschüler; der Kamerad",
"pos": "n",
"ex": "Su compañero JF le guardaba el secreto.",
"exN": "Sein Mitschüler JF hütete sein Geheimnis.",
"g": "m"
},
{
"t": "el mayordomo",
"n": "der Butler",
"pos": "n",
"ex": "El viejo mayordomo abrió la puerta.",
"exN": "Der alte Butler öffnete die Tür.",
"g": "m"
},
{
"t": "la cicatriz",
"n": "die Narbe",
"pos": "n",
"ex": "Tenía el rostro lleno de cicatrices.",
"exN": "Sein Gesicht war voller Narben.",
"g": "f"
},
{
"t": "el rostro",
"n": "das Gesicht",
"pos": "n",
"ex": "Nunca vieron su rostro.",
"exN": "Sie sahen nie ihr Gesicht.",
"g": "m"
},
{
"t": "extraño / extraña",
"n": "seltsam; fremd (m / f)",
"pos": "adj",
"ex": "Pasaban cosas extrañas en el barrio.",
"exN": "Im Viertel geschahen seltsame Dinge."
},
{
"t": "misterioso / misteriosa",
"n": "geheimnisvoll (m / f)",
"pos": "adj",
"ex": "La mujer misteriosa desapareció.",
"exN": "Die geheimnisvolle Frau verschwand."
},
{
"t": "el misterio",
"n": "das Rätsel; das Geheimnis",
"pos": "n",
"ex": "Juntos resolvieron el misterio.",
"exN": "Gemeinsam lösten sie das Rätsel.",
"g": "m"
},
{
"t": "temblar",
"n": "zittern",
"pos": "v",
"ex": "Le temblaban las manos.",
"exN": "Ihm zitterten die Hände."
},
{
"t": "asustar",
"n": "erschrecken",
"pos": "v",
"ex": "El ruido los asustó.",
"exN": "Das Geräusch erschreckte sie."
},
{
"t": "el ruido",
"n": "das Geräusch; der Lärm",
"pos": "n",
"ex": "Oyeron un ruido en el piso de arriba.",
"exN": "Sie hörten ein Geräusch im oberen Stock.",
"g": "m"
},
{
"t": "el otoño",
"n": "der Herbst",
"pos": "n",
"ex": "Todo empezó un día de otoño.",
"exN": "Alles begann an einem Herbsttag.",
"g": "m"
},
{
"t": "el invierno",
"n": "der Winter",
"pos": "n",
"ex": "El invierno llegó frío y gris.",
"exN": "Der Winter kam kalt und grau.",
"g": "m"
},
{
"t": "la playa",
"n": "der Strand",
"pos": "n",
"ex": "Pasearon por la playa en invierno.",
"exN": "Im Winter gingen sie am Strand spazieren.",
"g": "f"
},
{
"t": "el secreto",
"n": "das Geheimnis",
"pos": "n",
"ex": "Germán guardaba un secreto terrible.",
"exN": "Germán hütete ein schreckliches Geheimnis.",
"g": "m"
},
{
"t": "la leyenda",
"n": "die Legende",
"pos": "n",
"ex": "En el barrio corría una vieja leyenda.",
"exN": "Im Viertel kursierte eine alte Legende.",
"g": "f"
},
{
"t": "el fantasma",
"n": "das Gespenst",
"pos": "n",
"ex": "Óscar pensó que había visto un fantasma.",
"exN": "Óscar dachte, er hätte ein Gespenst gesehen.",
"g": "m"
},
{
"t": "el destino",
"n": "das Schicksal",
"pos": "n",
"ex": "Nadie puede cambiar su destino.",
"exN": "Niemand kann sein Schicksal ändern.",
"g": "m"
},
{
"t": "el tranvía",
"n": "die Straßenbahn",
"pos": "n",
"ex": "Tomaron el tranvía azul.",
"exN": "Sie nahmen die blaue Straßenbahn.",
"g": "m"
}
]
},
{
"id": "mango",
"name": "La casa en Mango Street (Buch)",
"words": [
{
"t": "propio / propia",
"n": "eigen (m / f)",
"pos": "adj",
"ex": "Esperanza sueña con una casa propia.",
"exN": "Esperanza träumt von einem eigenen Haus."
},
{
"t": "mudarse",
"n": "umziehen",
"pos": "v",
"ex": "Se mudaron muchas veces antes de Mango Street.",
"exN": "Vor der Mango Street sind sie oft umgezogen."
},
{
"t": "el barrio",
"n": "das Viertel",
"pos": "n",
"ex": "En el barrio todos se conocen.",
"exN": "Im Viertel kennen sich alle.",
"g": "m"
},
{
"t": "el vecino",
"n": "der Nachbar",
"pos": "n",
"ex": "Los vecinos se sientan en los escalones.",
"exN": "Die Nachbarn sitzen auf den Treppenstufen.",
"g": "m"
},
{
"t": "el escalón",
"n": "die Stufe",
"pos": "n",
"ex": "Las niñas se sientan en el escalón de la entrada.",
"exN": "Die Mädchen sitzen auf der Eingangsstufe.",
"g": "m"
},
{
"t": "la ventana",
"n": "das Fenster",
"pos": "n",
"ex": "Muchas mujeres miran por la ventana.",
"exN": "Viele Frauen schauen aus dem Fenster.",
"g": "f"
},
{
"t": "el ladrillo",
"n": "der Ziegel",
"pos": "n",
"ex": "La casa es de ladrillo rojo.",
"exN": "Das Haus ist aus rotem Backstein.",
"g": "m"
},
{
"t": "el patio",
"n": "der Hof",
"pos": "n",
"ex": "El patio es muy pequeño.",
"exN": "Der Hof ist sehr klein.",
"g": "m"
},
{
"t": "el techo",
"n": "das Dach; die Decke",
"pos": "n",
"ex": "Desde el techo se ve todo el barrio.",
"exN": "Vom Dach aus sieht man das ganze Viertel.",
"g": "m"
},
{
"t": "triste",
"n": "traurig",
"pos": "adj",
"ex": "La casa es pequeña y triste.",
"exN": "Das Haus ist klein und traurig."
},
{
"t": "la vergüenza",
"n": "die Scham",
"pos": "n",
"ex": "Esperanza sintió vergüenza de su casa.",
"exN": "Esperanza schämte sich für ihr Haus.",
"g": "f"
},
{
"t": "señalar",
"n": "zeigen auf",
"pos": "v",
"ex": "La monja señaló su ventana.",
"exN": "Die Nonne zeigte auf ihr Fenster."
},
{
"t": "la monja",
"n": "die Nonne",
"pos": "n",
"ex": "Una monja de la escuela pasó por la calle.",
"exN": "Eine Nonne aus der Schule kam die Straße entlang.",
"g": "f"
},
{
"t": "significar",
"n": "bedeuten",
"pos": "v",
"ex": "En inglés su nombre significa esperanza.",
"exN": "Auf Englisch bedeutet ihr Name Hoffnung."
},
{
"t": "la bisabuela",
"n": "die Urgroßmutter",
"pos": "n",
"ex": "Lleva el nombre de su bisabuela.",
"exN": "Sie trägt den Namen ihrer Urgroßmutter.",
"g": "f"
},
{
"t": "el pelo",
"n": "das Haar",
"pos": "n",
"ex": "Cada persona de la familia tiene un pelo distinto.",
"exN": "Jeder in der Familie hat andere Haare.",
"g": "m"
},
{
"t": "rizado / rizada",
"n": "lockig (m / f)",
"pos": "adj",
"ex": "Mamá tiene el pelo rizado.",
"exN": "Mama hat lockiges Haar."
},
{
"t": "la hermana",
"n": "die Schwester",
"pos": "n",
"ex": "Nenny es su hermana pequeña.",
"exN": "Nenny ist ihre kleine Schwester.",
"g": "f"
},
{
"t": "el hermano",
"n": "der Bruder",
"pos": "n",
"ex": "Sus hermanos no hablan con las niñas en la calle.",
"exN": "Ihre Brüder reden auf der Straße nicht mit den Mädchen.",
"g": "m"
},
{
"t": "la amiga",
"n": "die Freundin",
"pos": "n",
"ex": "Lucy y Rachel son sus nuevas amigas.",
"exN": "Lucy und Rachel sind ihre neuen Freundinnen.",
"g": "f"
},
{
"t": "la bicicleta",
"n": "das Fahrrad",
"pos": "n",
"ex": "Las amigas compraron juntas una bicicleta.",
"exN": "Die Freundinnen kauften zusammen ein Fahrrad.",
"g": "f"
},
{
"t": "los zapatos",
"n": "die Schuhe",
"pos": "n",
"ex": "Encontraron unos zapatos de tacón.",
"exN": "Sie fanden ein Paar Stöckelschuhe.",
"g": "m"
},
{
"t": "el tacón",
"n": "der Absatz",
"pos": "n",
"ex": "Caminaron por la calle con tacones altos.",
"exN": "Sie liefen mit hohen Absätzen die Straße entlang.",
"g": "m"
},
{
"t": "la tienda",
"n": "der Laden",
"pos": "n",
"ex": "En la tienda de segunda mano todo es viejo.",
"exN": "Im Secondhandladen ist alles alt.",
"g": "f"
},
{
"t": "de segunda mano",
"n": "gebraucht; aus zweiter Hand",
"pos": "phr",
"ex": "Su ropa es de segunda mano.",
"exN": "Ihre Kleidung ist aus zweiter Hand."
},
{
"t": "la ropa",
"n": "die Kleidung",
"pos": "n",
"ex": "No le gusta su ropa vieja.",
"exN": "Sie mag ihre alte Kleidung nicht.",
"g": "f"
},
{
"t": "el vestido",
"n": "das Kleid",
"pos": "n",
"ex": "Su tía le compró un vestido nuevo.",
"exN": "Ihre Tante kaufte ihr ein neues Kleid.",
"g": "m"
},
{
"t": "la fiesta",
"n": "das Fest; die Party",
"pos": "n",
"ex": "En la fiesta del bautizo Esperanza no quiso bailar.",
"exN": "Auf der Tauffeier wollte Esperanza nicht tanzen.",
"g": "f"
},
{
"t": "bailar",
"n": "tanzen",
"pos": "v",
"ex": "Su tío baila con ella.",
"exN": "Ihr Onkel tanzt mit ihr."
},
{
"t": "la tía",
"n": "die Tante",
"pos": "n",
"ex": "Su tía Lupe estaba enferma.",
"exN": "Ihre Tante Lupe war krank.",
"g": "f"
},
{
"t": "enfermo / enferma",
"n": "krank (m / f)",
"pos": "adj",
"ex": "La tía estaba enferma desde hacía años.",
"exN": "Die Tante war seit Jahren krank."
},
{
"t": "la abuela",
"n": "die Großmutter",
"pos": "n",
"ex": "La abuela vivía en México.",
"exN": "Die Großmutter lebte in Mexiko.",
"g": "f"
},
{
"t": "el abuelo",
"n": "der Großvater",
"pos": "n",
"ex": "Su padre lloró por el abuelo.",
"exN": "Ihr Vater weinte um den Großvater.",
"g": "m"
},
{
"t": "llorar",
"n": "weinen",
"pos": "v",
"ex": "Nunca había visto llorar a su padre.",
"exN": "Sie hatte ihren Vater nie weinen sehen."
},
{
"t": "el almuerzo",
"n": "das Mittagessen",
"pos": "n",
"ex": "Quería comer el almuerzo en la escuela.",
"exN": "Sie wollte in der Schule zu Mittag essen.",
"g": "m"
},
{
"t": "el sándwich",
"n": "das Sandwich",
"pos": "n",
"ex": "Su mamá le preparó un sándwich de arroz.",
"exN": "Ihre Mutter machte ihr ein Sandwich mit Reis.",
"g": "m"
},
{
"t": "el arroz",
"n": "der Reis",
"pos": "n",
"ex": "Comía arroz casi todos los días.",
"exN": "Sie aß fast jeden Tag Reis.",
"g": "m"
},
{
"t": "ganar",
"n": "verdienen",
"pos": "v",
"ex": "Gana poco dinero, pero ayuda en casa.",
"exN": "Sie verdient wenig, hilft aber zu Hause."
},
{
"t": "pobre",
"n": "arm",
"pos": "adj",
"ex": "La familia es pobre, pero tiene sueños.",
"exN": "Die Familie ist arm, hat aber Träume."
},
{
"t": "los ricos",
"n": "die Reichen",
"pos": "n",
"ex": "Los domingos miraban las casas de los ricos.",
"exN": "Sonntags schauten sie sich die Häuser der Reichen an.",
"g": "m"
},
{
"t": "soñar",
"n": "träumen",
"pos": "v",
"ex": "Esperanza sueña con otra vida.",
"exN": "Esperanza träumt von einem anderen Leben."
},
{
"t": "el sueño",
"n": "der Traum",
"pos": "n",
"ex": "Su sueño es tener una casa blanca.",
"exN": "Ihr Traum ist ein weißes Haus.",
"g": "m"
},
{
"t": "el poema",
"n": "das Gedicht",
"pos": "n",
"ex": "Le leyó un poema a su tía.",
"exN": "Sie las ihrer Tante ein Gedicht vor.",
"g": "m"
},
{
"t": "el cuento",
"n": "die Geschichte (Erzählung); das Märchen",
"pos": "n",
"ex": "Cada capítulo es un cuento corto.",
"exN": "Jedes Kapitel ist eine kurze Geschichte.",
"g": "m"
},
{
"t": "la libertad",
"n": "die Freiheit",
"pos": "n",
"ex": "Esperanza quiere libertad.",
"exN": "Esperanza will Freiheit.",
"g": "f"
},
{
"t": "irse",
"n": "weggehen",
"pos": "v",
"ex": "Algún día se irá de Mango Street.",
"exN": "Eines Tages wird sie die Mango Street verlassen."
},
{
"t": "pertenecer",
"n": "gehören; dazugehören",
"pos": "v",
"ex": "Siente que no pertenece a ese lugar.",
"exN": "Sie hat das Gefühl, nicht dorthin zu gehören."
},
{
"t": "el marido",
"n": "der Ehemann",
"pos": "n",
"ex": "El marido de Sally no la deja salir.",
"exN": "Sallys Mann lässt sie nicht hinaus.",
"g": "m"
},
{
"t": "casarse",
"n": "heiraten",
"pos": "v",
"ex": "Sally se casó muy joven.",
"exN": "Sally hat sehr jung geheiratet."
},
{
"t": "encerrado / encerrada",
"n": "eingesperrt (m / f)",
"pos": "adj",
"ex": "Muchas mujeres viven encerradas en casa.",
"exN": "Viele Frauen leben eingesperrt zu Hause."
},
{
"t": "guapo / guapa",
"n": "gutaussehend; hübsch (Person) (m / f)",
"pos": "adj",
"ex": "Sally es muy guapa.",
"exN": "Sally ist sehr hübsch."
},
{
"t": "el chico",
"n": "der Junge",
"pos": "n",
"ex": "Marin espera a que un chico la saque de allí.",
"exN": "Marin wartet darauf, dass ein Junge sie dort herausholt.",
"g": "m"
},
{
"t": "la esquina",
"n": "die Ecke",
"pos": "n",
"ex": "Los chicos se juntan en la esquina.",
"exN": "Die Jungen treffen sich an der Ecke.",
"g": "f"
},
{
"t": "el árbol",
"n": "der Baum",
"pos": "n",
"ex": "Los cuatro árboles crecen a pesar de todo.",
"exN": "Die vier Bäume wachsen trotz allem.",
"g": "m"
},
{
"t": "crecer",
"n": "wachsen; aufwachsen",
"pos": "v",
"ex": "Esperanza crece entre dos culturas.",
"exN": "Esperanza wächst zwischen zwei Kulturen auf."
},
{
"t": "la nube",
"n": "die Wolke",
"pos": "n",
"ex": "Las niñas inventan nombres para las nubes.",
"exN": "Die Mädchen erfinden Namen für die Wolken.",
"g": "f"
},
{
"t": "el cielo",
"n": "der Himmel",
"pos": "n",
"ex": "Miraban el cielo desde el tejado.",
"exN": "Sie schauten vom Dach aus in den Himmel.",
"g": "m"
},
{
"t": "el carro",
"n": "das Auto (Mex.)",
"pos": "n",
"ex": "Un carro pasó muy rápido por la calle.",
"exN": "Ein Auto fuhr sehr schnell durch die Straße.",
"g": "m",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "la rata",
"n": "die Ratte",
"pos": "n",
"ex": "En el sótano había ratas.",
"exN": "Im Keller gab es Ratten.",
"g": "f"
},
{
"t": "el sótano",
"n": "der Keller",
"pos": "n",
"ex": "Nadie quería bajar al sótano.",
"exN": "Niemand wollte in den Keller gehen.",
"g": "m"
},
{
"t": "la llave",
"n": "der Schlüssel",
"pos": "n",
"ex": "Su madre guardaba la llave de la casa.",
"exN": "Ihre Mutter bewahrte den Hausschlüssel auf.",
"g": "f"
},
{
"t": "el miedo",
"n": "die Angst",
"pos": "n",
"ex": "Las niñas tenían miedo del barrio de noche.",
"exN": "Die Mädchen hatten nachts Angst im Viertel.",
"g": "m"
},
{
"t": "la mentira",
"n": "die Lüge",
"pos": "n",
"ex": "Sally contó una mentira para salir.",
"exN": "Sally erzählte eine Lüge, um rauszukommen.",
"g": "f"
},
{
"t": "el piso",
"n": "der Stock; der Fußboden",
"pos": "n",
"ex": "Antes vivían en el tercer piso.",
"exN": "Früher wohnten sie im dritten Stock.",
"g": "m"
},
{
"t": "la renta",
"n": "die Miete (Mex.)",
"pos": "n",
"ex": "Ya no tienen que pagar renta.",
"exN": "Sie müssen keine Miete mehr zahlen.",
"g": "f",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el dueño",
"n": "der Besitzer; der Vermieter",
"pos": "n",
"ex": "El dueño no arreglaba nada.",
"exN": "Der Vermieter reparierte nichts.",
"g": "m"
},
{
"t": "inglés",
"n": "Englisch (Sprache)",
"pos": "n",
"ex": "Su papá aprendió poco inglés.",
"exN": "Ihr Vater lernte wenig Englisch.",
"g": "m"
},
{
"t": "extrañar",
"n": "vermissen (Lateinamerika)",
"pos": "v",
"ex": "Mamacita extraña su casa en México.",
"exN": "Mamacita vermisst ihr Zuhause in Mexiko.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "la tristeza",
"n": "die Traurigkeit",
"pos": "n",
"ex": "Su canción estaba llena de tristeza.",
"exN": "Ihr Lied war voller Traurigkeit.",
"g": "f"
},
{
"t": "la canción",
"n": "das Lied",
"pos": "n",
"ex": "Mamacita canta canciones en español.",
"exN": "Mamacita singt Lieder auf Spanisch.",
"g": "f"
},
{
"t": "la bruja",
"n": "die Hexe; die Wahrsagerin",
"pos": "n",
"ex": "Una bruja le leyó el futuro.",
"exN": "Eine Wahrsagerin las ihr die Zukunft.",
"g": "f"
},
{
"t": "la identidad",
"n": "die Identität",
"pos": "n",
"ex": "Esperanza busca su identidad.",
"exN": "Esperanza sucht ihre Identität.",
"g": "f"
},
{
"t": "el español",
"n": "Spanisch (Sprache)",
"pos": "n",
"ex": "En casa hablan español.",
"exN": "Zu Hause sprechen sie Spanisch.",
"g": "m"
},
{
"t": "la cultura",
"n": "die Kultur",
"pos": "n",
"ex": "Vive entre dos culturas.",
"exN": "Sie lebt zwischen zwei Kulturen.",
"g": "f"
},
{
"t": "el capítulo",
"n": "das Kapitel",
"pos": "n",
"ex": "Los capítulos son muy cortos.",
"exN": "Die Kapitel sind sehr kurz.",
"g": "m"
},
{
"t": "la acera",
"n": "der Gehweg",
"pos": "n",
"ex": "Los niños juegan en la acera.",
"exN": "Die Kinder spielen auf dem Gehweg.",
"g": "f"
},
{
"t": "el columpio",
"n": "die Schaukel",
"pos": "n",
"ex": "En el parque hay un columpio roto.",
"exN": "Im Park gibt es eine kaputte Schaukel.",
"g": "m"
},
{
"t": "el bautizo",
"n": "die Taufe",
"pos": "n",
"ex": "Toda la familia fue al bautizo del primo.",
"exN": "Die ganze Familie ging zur Taufe des Cousins.",
"g": "m"
},
{
"t": "la mudanza",
"n": "der Umzug",
"pos": "n",
"ex": "Después de la mudanza todo era nuevo.",
"exN": "Nach dem Umzug war alles neu.",
"g": "f"
},
{
"t": "el futuro",
"n": "die Zukunft",
"pos": "n",
"ex": "Esperanza quiere decidir su futuro.",
"exN": "Esperanza will ihre Zukunft selbst bestimmen.",
"g": "m"
}
]
},
{
"id": "harrypotter",
"name": "Harry Potter 1 (Buch)",
"words": [
{
"t": "el mago",
"n": "der Zauberer",
"pos": "n",
"ex": "Harry no sabía que era un mago.",
"exN": "Harry wusste nicht, dass er ein Zauberer war.",
"g": "m"
},
{
"t": "la bruja",
"n": "die Hexe",
"pos": "n",
"ex": "Hermione es la bruja más lista del curso.",
"exN": "Hermine ist die klügste Hexe des Jahrgangs.",
"g": "f"
},
{
"t": "la magia",
"n": "die Magie",
"pos": "n",
"ex": "Los Dursley odiaban todo lo relacionado con la magia.",
"exN": "Die Dursleys hassten alles, was mit Magie zu tun hatte.",
"g": "f"
},
{
"t": "mágico / mágica",
"n": "magisch; Zauber- (m / f)",
"pos": "adj",
"ex": "El callejón Diagon está lleno de tiendas mágicas.",
"exN": "Die Winkelgasse ist voller Zauberläden."
},
{
"t": "el muggle",
"n": "der Muggel",
"pos": "n",
"ex": "Los tíos de Harry son muggles.",
"exN": "Harrys Onkel und Tante sind Muggel.",
"g": "m"
},
{
"t": "los tíos",
"n": "Onkel und Tante",
"pos": "n",
"ex": "Harry vivía con sus tíos.",
"exN": "Harry wohnte bei seinem Onkel und seiner Tante.",
"g": "m"
},
{
"t": "el primo",
"n": "der Cousin",
"pos": "n",
"ex": "Su primo Dudley recibió muchos regalos.",
"exN": "Sein Cousin Dudley bekam viele Geschenke.",
"g": "m"
},
{
"t": "la alacena",
"n": "die Abstellkammer; der Schrank",
"pos": "n",
"ex": "Harry dormía en la alacena debajo de la escalera.",
"exN": "Harry schlief im Schrank unter der Treppe.",
"g": "f"
},
{
"t": "la escalera",
"n": "die Treppe",
"pos": "n",
"ex": "Las escaleras del castillo cambian de lugar.",
"exN": "Die Treppen im Schloss bewegen sich.",
"g": "f"
},
{
"t": "el cumpleaños",
"n": "der Geburtstag",
"pos": "n",
"ex": "Hagrid le trajo una tarta por su cumpleaños.",
"exN": "Hagrid brachte ihm zum Geburtstag einen Kuchen.",
"g": "m"
},
{
"t": "la tarta",
"n": "der Kuchen; die Torte",
"pos": "n",
"ex": "La tarta decía «Feliz cumpleaños, Harry».",
"exN": "Auf dem Kuchen stand „Alles Gute zum Geburtstag, Harry“.",
"g": "f"
},
{
"t": "la carta",
"n": "der Brief",
"pos": "n",
"ex": "Llegaron cientos de cartas para Harry.",
"exN": "Es kamen Hunderte Briefe für Harry.",
"g": "f"
},
{
"t": "el sobre",
"n": "der Umschlag",
"pos": "n",
"ex": "El sobre tenía tinta verde.",
"exN": "Der Umschlag war mit grüner Tinte beschriftet.",
"g": "m"
},
{
"t": "la cicatriz",
"n": "die Narbe",
"pos": "n",
"ex": "Tiene una cicatriz en forma de rayo.",
"exN": "Er hat eine blitzförmige Narbe.",
"g": "f"
},
{
"t": "el rayo",
"n": "der Blitz",
"pos": "n",
"ex": "La cicatriz tiene forma de rayo.",
"exN": "Die Narbe hat die Form eines Blitzes.",
"g": "m"
},
{
"t": "las gafas",
"n": "die Brille",
"pos": "n",
"ex": "Harry lleva gafas redondas.",
"exN": "Harry trägt eine runde Brille.",
"g": "f"
},
{
"t": "el huérfano",
"n": "der Waise",
"pos": "n",
"ex": "Harry es huérfano desde bebé.",
"exN": "Harry ist seit seiner Babyzeit Waise.",
"g": "m"
},
{
"t": "el zoológico",
"n": "der Zoo",
"pos": "n",
"ex": "En el zoológico Harry habló con una serpiente.",
"exN": "Im Zoo sprach Harry mit einer Schlange.",
"g": "m"
},
{
"t": "la serpiente",
"n": "die Schlange",
"pos": "n",
"ex": "La serpiente le guiñó un ojo.",
"exN": "Die Schlange zwinkerte ihm zu.",
"g": "f"
},
{
"t": "el gigante",
"n": "der Riese",
"pos": "n",
"ex": "Hagrid es medio gigante.",
"exN": "Hagrid ist ein Halbriese.",
"g": "m"
},
{
"t": "el guardabosques",
"n": "der Wildhüter",
"pos": "n",
"ex": "Hagrid es el guardabosques de Hogwarts.",
"exN": "Hagrid ist der Wildhüter von Hogwarts.",
"g": "m"
},
{
"t": "el callejón",
"n": "die Gasse",
"pos": "n",
"ex": "Compraron todo en el callejón Diagon.",
"exN": "Sie kauften alles in der Winkelgasse.",
"g": "m"
},
{
"t": "la varita",
"n": "der Zauberstab",
"pos": "n",
"ex": "La varita elige al mago.",
"exN": "Der Zauberstab sucht sich den Zauberer aus.",
"g": "f"
},
{
"t": "la escoba",
"n": "der Besen",
"pos": "n",
"ex": "Harry voló en su escoba por primera vez.",
"exN": "Harry flog zum ersten Mal auf seinem Besen.",
"g": "f"
},
{
"t": "la lechuza",
"n": "die Eule",
"pos": "n",
"ex": "Hedwig es una lechuza blanca.",
"exN": "Hedwig ist eine weiße Schneeeule.",
"g": "f"
},
{
"t": "el búho",
"n": "der Uhu",
"pos": "n",
"ex": "Los búhos traen el correo cada mañana.",
"exN": "Die Eulen bringen jeden Morgen die Post.",
"g": "m"
},
{
"t": "la túnica",
"n": "der Umhang; die Robe",
"pos": "n",
"ex": "Todos los alumnos llevan túnica negra.",
"exN": "Alle Schüler tragen einen schwarzen Umhang.",
"g": "f"
},
{
"t": "el caldero",
"n": "der Kessel",
"pos": "n",
"ex": "Necesitas un caldero de peltre.",
"exN": "Du brauchst einen Zinnkessel.",
"g": "m"
},
{
"t": "el banco",
"n": "die Bank",
"pos": "n",
"ex": "Gringotts es el banco de los magos.",
"exN": "Gringotts ist die Bank der Zauberer.",
"g": "m"
},
{
"t": "el duende",
"n": "der Kobold",
"pos": "n",
"ex": "Los duendes trabajan en el banco.",
"exN": "Die Kobolde arbeiten in der Bank.",
"g": "m"
},
{
"t": "la cámara",
"n": "das Verlies; die Kammer",
"pos": "n",
"ex": "Hagrid sacó un paquete de la cámara 713.",
"exN": "Hagrid holte ein Päckchen aus Verlies 713.",
"g": "f"
},
{
"t": "el andén",
"n": "der Bahnsteig",
"pos": "n",
"ex": "El tren sale del andén nueve y tres cuartos.",
"exN": "Der Zug fährt von Gleis neundreiviertel ab.",
"g": "m"
},
{
"t": "el baúl",
"n": "die Truhe; der (Schrank-)Koffer",
"pos": "n",
"ex": "Su baúl pesaba muchísimo.",
"exN": "Sein Koffer war unglaublich schwer.",
"g": "m"
},
{
"t": "las grageas",
"n": "die Bohnen (Süßigkeit)",
"pos": "n",
"ex": "Las grageas tienen todos los sabores.",
"exN": "Die Bohnen gibt es in allen Geschmacksrichtungen.",
"g": "f"
},
{
"t": "la rana de chocolate",
"n": "der Schokofrosch",
"pos": "n",
"ex": "Ron colecciona cromos de ranas de chocolate.",
"exN": "Ron sammelt Schokofroschkarten.",
"g": "f"
},
{
"t": "el cromo",
"n": "das Sammelbild; die Sammelkarte",
"pos": "n",
"ex": "En el cromo aparecía Dumbledore.",
"exN": "Auf der Karte war Dumbledore abgebildet.",
"g": "m"
},
{
"t": "el colegio",
"n": "die Schule; das Internat",
"pos": "n",
"ex": "Hogwarts es un colegio de magia.",
"exN": "Hogwarts ist eine Zauberschule.",
"g": "m"
},
{
"t": "el castillo",
"n": "das Schloss",
"pos": "n",
"ex": "El castillo tiene cientos de pasillos.",
"exN": "Das Schloss hat Hunderte von Gängen.",
"g": "m"
},
{
"t": "el alumno",
"n": "der Schüler",
"pos": "n",
"ex": "Los alumnos de primero cruzan el lago en barca.",
"exN": "Die Erstklässler überqueren den See im Boot.",
"g": "m"
},
{
"t": "el profesor",
"n": "der Lehrer; der Professor",
"pos": "n",
"ex": "El profesor Snape no soporta a Harry.",
"exN": "Professor Snape kann Harry nicht ausstehen.",
"g": "m"
},
{
"t": "el director",
"n": "der Schulleiter",
"pos": "n",
"ex": "Dumbledore es el director del colegio.",
"exN": "Dumbledore ist der Schulleiter.",
"g": "m"
},
{
"t": "la casa",
"n": "das Haus (in Hogwarts)",
"pos": "n",
"ex": "Harry quiere estar en la casa Gryffindor.",
"exN": "Harry will ins Haus Gryffindor.",
"g": "f"
},
{
"t": "el sombrero seleccionador",
"n": "der Sprechende Hut",
"pos": "n",
"ex": "El sombrero seleccionador decide tu casa.",
"exN": "Der Sprechende Hut entscheidet über dein Haus.",
"g": "m"
},
{
"t": "el prefecto",
"n": "der Vertrauensschüler",
"pos": "n",
"ex": "Percy es prefecto y está muy orgulloso.",
"exN": "Percy ist Vertrauensschüler und sehr stolz.",
"g": "m"
},
{
"t": "la clase",
"n": "der Unterricht; die Klasse",
"pos": "n",
"ex": "La primera clase es de pociones.",
"exN": "Die erste Stunde ist Zaubertränke.",
"g": "f"
},
{
"t": "la asignatura",
"n": "das Schulfach",
"pos": "n",
"ex": "Herbología es su asignatura favorita.",
"exN": "Kräuterkunde ist sein Lieblingsfach.",
"g": "f"
},
{
"t": "la poción",
"n": "der Zaubertrank",
"pos": "n",
"ex": "Neville estropeó la poción otra vez.",
"exN": "Neville hat den Zaubertrank schon wieder verdorben.",
"g": "f"
},
{
"t": "el hechizo",
"n": "der Zauberspruch; der Zauber",
"pos": "n",
"ex": "Hermione domina el hechizo a la primera.",
"exN": "Hermine beherrscht den Zauber auf Anhieb.",
"g": "m"
},
{
"t": "el encantamiento",
"n": "die Verzauberung; der Zauber",
"pos": "n",
"ex": "Practicaron un encantamiento para hacer volar plumas.",
"exN": "Sie übten einen Zauber, um Federn fliegen zu lassen.",
"g": "m"
},
{
"t": "la pluma",
"n": "die Feder",
"pos": "n",
"ex": "La pluma flotó en el aire.",
"exN": "Die Feder schwebte in der Luft.",
"g": "f"
},
{
"t": "el pergamino",
"n": "das Pergament",
"pos": "n",
"ex": "Escribe la respuesta en el pergamino.",
"exN": "Schreib die Antwort aufs Pergament.",
"g": "m"
},
{
"t": "el examen",
"n": "die Prüfung",
"pos": "n",
"ex": "Hermione estudia semanas antes del examen.",
"exN": "Hermine lernt Wochen vor der Prüfung.",
"g": "m"
},
{
"t": "los puntos",
"n": "die Punkte",
"pos": "n",
"ex": "Gryffindor perdió cincuenta puntos.",
"exN": "Gryffindor verlor fünfzig Punkte.",
"g": "m"
},
{
"t": "el castigo",
"n": "die Strafarbeit; die Strafe",
"pos": "n",
"ex": "Su castigo fue entrar en el bosque de noche.",
"exN": "Ihre Strafarbeit war, nachts in den Wald zu gehen.",
"g": "m"
},
{
"t": "el comedor",
"n": "der Speisesaal",
"pos": "n",
"ex": "Las velas flotan sobre el gran comedor.",
"exN": "Die Kerzen schweben über der Großen Halle.",
"g": "m"
},
{
"t": "el banquete",
"n": "das Festessen",
"pos": "n",
"ex": "El banquete de bienvenida fue enorme.",
"exN": "Das Begrüßungsfestessen war riesig.",
"g": "m"
},
{
"t": "el dormitorio",
"n": "der Schlafsaal",
"pos": "n",
"ex": "Harry y Ron comparten dormitorio.",
"exN": "Harry und Ron teilen sich einen Schlafsaal.",
"g": "m"
},
{
"t": "la sala común",
"n": "der Gemeinschaftsraum",
"pos": "n",
"ex": "La sala común de Gryffindor está en una torre.",
"exN": "Der Gryffindor-Gemeinschaftsraum liegt in einem Turm.",
"g": "f"
},
{
"t": "la contraseña",
"n": "das Passwort",
"pos": "n",
"ex": "Sin contraseña no puedes entrar.",
"exN": "Ohne Passwort kommst du nicht hinein.",
"g": "f"
},
{
"t": "el retrato",
"n": "das Porträt; das Bild",
"pos": "n",
"ex": "La señora gorda del retrato pide la contraseña.",
"exN": "Die fette Dame im Porträt fragt nach dem Passwort.",
"g": "m"
},
{
"t": "el pasillo",
"n": "der Gang (Flur)",
"pos": "n",
"ex": "El pasillo del tercer piso está prohibido.",
"exN": "Der Korridor im dritten Stock ist verboten.",
"g": "m"
},
{
"t": "prohibido / prohibida",
"n": "verboten (m / f)",
"pos": "adj",
"ex": "El bosque está prohibido para los alumnos.",
"exN": "Der Wald ist für Schüler verboten."
},
{
"t": "la biblioteca",
"n": "die Bibliothek",
"pos": "n",
"ex": "Buscaron a Flamel en la biblioteca.",
"exN": "Sie suchten in der Bibliothek nach Flamel.",
"g": "f"
},
{
"t": "el partido",
"n": "das Spiel (Sport, Match)",
"pos": "n",
"ex": "Harry ganó su primer partido de quidditch.",
"exN": "Harry gewann sein erstes Quidditchspiel.",
"g": "m"
},
{
"t": "el buscador",
"n": "der Sucher",
"pos": "n",
"ex": "Harry es el buscador más joven en un siglo.",
"exN": "Harry ist der jüngste Sucher seit einem Jahrhundert.",
"g": "m"
},
{
"t": "el equipo",
"n": "die Mannschaft",
"pos": "n",
"ex": "Oliver Wood es el capitán del equipo.",
"exN": "Oliver Wood ist der Kapitän der Mannschaft.",
"g": "m"
},
{
"t": "volar",
"n": "fliegen",
"pos": "v",
"ex": "Harry nació para volar.",
"exN": "Harry ist zum Fliegen geboren."
},
{
"t": "atrapar",
"n": "fangen",
"pos": "v",
"ex": "Harry atrapó la snitch con la boca.",
"exN": "Harry fing den Schnatz mit dem Mund."
},
{
"t": "caerse",
"n": "herunterfallen",
"pos": "v",
"ex": "Neville se cayó de la escoba.",
"exN": "Neville fiel vom Besen."
},
{
"t": "el fantasma",
"n": "das Gespenst",
"pos": "n",
"ex": "Nick Casi Decapitado es el fantasma de Gryffindor.",
"exN": "Der Fast Kopflose Nick ist das Gespenst von Gryffindor.",
"g": "m"
},
{
"t": "el dragón",
"n": "der Drache",
"pos": "n",
"ex": "Hagrid crió un dragón en su cabaña.",
"exN": "Hagrid zog in seiner Hütte einen Drachen auf.",
"g": "m"
},
{
"t": "el huevo",
"n": "das Ei",
"pos": "n",
"ex": "Hagrid ganó un huevo de dragón jugando a las cartas.",
"exN": "Hagrid gewann beim Kartenspiel ein Drachenei.",
"g": "m"
},
{
"t": "el perro",
"n": "der Hund",
"pos": "n",
"ex": "Un perro de tres cabezas vigila la trampilla.",
"exN": "Ein dreiköpfiger Hund bewacht die Falltür.",
"g": "m"
},
{
"t": "la trampilla",
"n": "die Falltür",
"pos": "n",
"ex": "Debajo de la trampilla había una planta.",
"exN": "Unter der Falltür war eine Pflanze.",
"g": "f"
},
{
"t": "el unicornio",
"n": "das Einhorn",
"pos": "n",
"ex": "Alguien está matando unicornios en el bosque.",
"exN": "Jemand tötet Einhörner im Wald.",
"g": "m"
},
{
"t": "el centauro",
"n": "der Zentaur",
"pos": "n",
"ex": "Un centauro salvó a Harry en el bosque.",
"exN": "Ein Zentaur rettete Harry im Wald.",
"g": "m"
},
{
"t": "el bosque",
"n": "der Wald",
"pos": "n",
"ex": "El bosque prohibido da mucho miedo.",
"exN": "Der Verbotene Wald ist unheimlich.",
"g": "m"
},
{
"t": "la capa invisible",
"n": "der Tarnumhang",
"pos": "n",
"ex": "Con la capa invisible nadie lo ve.",
"exN": "Mit dem Tarnumhang sieht ihn niemand.",
"g": "f"
},
{
"t": "invisible",
"n": "unsichtbar",
"pos": "adj",
"ex": "Harry se volvió invisible.",
"exN": "Harry wurde unsichtbar."
},
{
"t": "el espejo",
"n": "der Spiegel",
"pos": "n",
"ex": "En el espejo Harry ve a sus padres.",
"exN": "Im Spiegel sieht Harry seine Eltern.",
"g": "m"
},
{
"t": "el deseo",
"n": "der Wunsch",
"pos": "n",
"ex": "El espejo muestra tu deseo más profundo.",
"exN": "Der Spiegel zeigt deinen tiefsten Wunsch.",
"g": "m"
},
{
"t": "la piedra filosofal",
"n": "der Stein der Weisen",
"pos": "n",
"ex": "Alguien quiere robar la piedra filosofal.",
"exN": "Jemand will den Stein der Weisen stehlen.",
"g": "f"
},
{
"t": "el ajedrez",
"n": "das Schach",
"pos": "n",
"ex": "Ron ganó la partida de ajedrez gigante.",
"exN": "Ron gewann die Partie Zauberschach.",
"g": "m"
},
{
"t": "la llave",
"n": "der Schlüssel",
"pos": "n",
"ex": "Las llaves volaban como pájaros.",
"exN": "Die Schlüssel flogen wie Vögel.",
"g": "f"
},
{
"t": "el enemigo",
"n": "der Feind",
"pos": "n",
"ex": "Voldemort es el peor enemigo de Harry.",
"exN": "Voldemort ist Harrys schlimmster Feind.",
"g": "m"
},
{
"t": "el valor",
"n": "der Mut",
"pos": "n",
"ex": "Neville demostró mucho valor.",
"exN": "Neville bewies viel Mut.",
"g": "m"
},
{
"t": "valiente",
"n": "mutig",
"pos": "adj",
"ex": "Los de Gryffindor son valientes.",
"exN": "Gryffindors sind mutig."
},
{
"t": "sospechar",
"n": "verdächtigen; ahnen",
"pos": "v",
"ex": "Harry sospecha de Snape.",
"exN": "Harry verdächtigt Snape."
},
{
"t": "esconder",
"n": "verstecken",
"pos": "v",
"ex": "Dumbledore escondió la piedra en el castillo.",
"exN": "Dumbledore versteckte den Stein im Schloss."
},
{
"t": "proteger",
"n": "schützen",
"pos": "v",
"ex": "El amor de su madre lo protege.",
"exN": "Die Liebe seiner Mutter beschützt ihn."
},
{
"t": "el trol",
"n": "der Troll",
"pos": "n",
"ex": "Un trol entró en el baño de las chicas.",
"exN": "Ein Troll kam in die Mädchentoilette.",
"g": "m"
}
]
},
{
"id": "alquimista",
"name": "El alquimista (Buch)",
"words": [
{
"t": "el pastor",
"n": "der Hirte",
"pos": "n",
"ex": "Santiago conocía a cada una de sus ovejas.",
"exN": "Santiago kannte jedes seiner Schafe.",
"g": "m"
},
{
"t": "la oveja",
"n": "das Schaf",
"pos": "n",
"ex": "Las ovejas solo piensan en agua y comida.",
"exN": "Die Schafe denken nur an Wasser und Futter.",
"g": "f"
},
{
"t": "el rebaño",
"n": "die Herde",
"pos": "n",
"ex": "Santiago vendió su rebaño para poder viajar.",
"exN": "Santiago verkaufte seine Herde, um reisen zu können.",
"g": "m"
},
{
"t": "la lana",
"n": "die Wolle",
"pos": "n",
"ex": "Cada año vende la lana en el pueblo.",
"exN": "Jedes Jahr verkauft er die Wolle im Dorf.",
"g": "f"
},
{
"t": "el pasto",
"n": "die Weide; das Gras",
"pos": "n",
"ex": "Buscamos un buen pasto para los animales.",
"exN": "Wir suchen eine gute Weide für die Tiere.",
"g": "m"
},
{
"t": "el campo",
"n": "das Land (nicht Stadt); das Feld",
"pos": "n",
"ex": "Pasó su juventud en el campo.",
"exN": "Er verbrachte seine Jugend auf dem Land.",
"g": "m"
},
{
"t": "la iglesia",
"n": "die Kirche",
"pos": "n",
"ex": "Durmió en una vieja iglesia abandonada.",
"exN": "Er schlief in einer alten, verlassenen Kirche.",
"g": "f"
},
{
"t": "el sicómoro",
"n": "die Sykomore (Baum)",
"pos": "n",
"ex": "Un sicómoro crecía donde antes estaba el altar.",
"exN": "Wo früher der Altar stand, wuchs eine Sykomore.",
"g": "m"
},
{
"t": "el sueño",
"n": "der Traum",
"pos": "n",
"ex": "Santiago tuvo el mismo sueño dos veces.",
"exN": "Santiago hatte zweimal denselben Traum.",
"g": "m"
},
{
"t": "soñar",
"n": "träumen",
"pos": "v",
"ex": "Soñé con un tesoro escondido.",
"exN": "Ich habe von einem versteckten Schatz geträumt."
},
{
"t": "la gitana",
"n": "die Wahrsagerin; die Roma-Frau",
"pos": "n",
"ex": "La gitana le leyó la mano.",
"exN": "Die Wahrsagerin las ihm aus der Hand.",
"g": "f"
},
{
"t": "interpretar",
"n": "deuten; auslegen",
"pos": "v",
"ex": "¿Puedes interpretar mi sueño?",
"exN": "Kannst du meinen Traum deuten?"
},
{
"t": "el viajero",
"n": "der Reisende",
"pos": "n",
"ex": "El viajero llegó al puerto al amanecer.",
"exN": "Der Reisende kam im Morgengrauen am Hafen an.",
"g": "m"
},
{
"t": "viajar",
"n": "reisen",
"pos": "v",
"ex": "Siempre quiso viajar por el mundo.",
"exN": "Er wollte immer durch die Welt reisen."
},
{
"t": "el puerto",
"n": "der Hafen",
"pos": "n",
"ex": "Desde el puerto se ve África.",
"exN": "Vom Hafen aus sieht man Afrika.",
"g": "m"
},
{
"t": "el barco",
"n": "das Schiff",
"pos": "n",
"ex": "Tomó un barco para cruzar el estrecho.",
"exN": "Er nahm ein Schiff, um die Meerenge zu überqueren.",
"g": "m"
},
{
"t": "cruzar",
"n": "überqueren",
"pos": "v",
"ex": "Hay que cruzar el desierto.",
"exN": "Man muss die Wüste durchqueren."
},
{
"t": "la caravana",
"n": "die Karawane",
"pos": "n",
"ex": "La caravana salió antes del amanecer.",
"exN": "Die Karawane brach vor dem Morgengrauen auf.",
"g": "f"
},
{
"t": "el camello",
"n": "das Kamel",
"pos": "n",
"ex": "Los camellos pueden andar días sin agua.",
"exN": "Kamele können tagelang ohne Wasser laufen.",
"g": "m"
},
{
"t": "el camellero",
"n": "der Kameltreiber",
"pos": "n",
"ex": "El camellero le contó a Santiago su historia.",
"exN": "Der Kameltreiber erzählte Santiago seine Geschichte.",
"g": "m"
},
{
"t": "el guía",
"n": "der Führer (Person)",
"pos": "n",
"ex": "Sin guía nadie cruza el desierto.",
"exN": "Ohne Führer durchquert niemand die Wüste.",
"g": "m"
},
{
"t": "el rumbo",
"n": "die Richtung; der Kurs",
"pos": "n",
"ex": "Perdimos el rumbo durante la tormenta.",
"exN": "Während des Sturms haben wir die Richtung verloren.",
"g": "m"
},
{
"t": "el horizonte",
"n": "der Horizont",
"pos": "n",
"ex": "Solo se veía arena hasta el horizonte.",
"exN": "Bis zum Horizont sah man nur Sand.",
"g": "m"
},
{
"t": "la meta",
"n": "das Ziel",
"pos": "n",
"ex": "Cada paso lo acerca a su meta.",
"exN": "Jeder Schritt bringt ihn seinem Ziel näher.",
"g": "f"
},
{
"t": "regresar",
"n": "zurückkehren",
"pos": "v",
"ex": "Prometió regresar algún día.",
"exN": "Er versprach, eines Tages zurückzukehren."
},
{
"t": "el ladrón",
"n": "der Dieb",
"pos": "n",
"ex": "En Tánger, un ladrón le robó todo su dinero a Santiago.",
"exN": "In Tanger stahl ein Dieb Santiago sein ganzes Geld.",
"g": "m"
},
{
"t": "robar",
"n": "stehlen; bestehlen",
"pos": "v",
"ex": "Me robaron en el mercado.",
"exN": "Ich wurde auf dem Markt bestohlen."
},
{
"t": "confiar",
"n": "vertrauen",
"pos": "v",
"ex": "No sabía en quién confiar.",
"exN": "Er wusste nicht, wem er vertrauen sollte."
},
{
"t": "el desierto",
"n": "die Wüste",
"pos": "n",
"ex": "El desierto parece vacío, pero está lleno de vida.",
"exN": "Die Wüste wirkt leer, ist aber voller Leben.",
"g": "m"
},
{
"t": "la arena",
"n": "der Sand",
"pos": "n",
"ex": "El viento mueve la arena sin parar.",
"exN": "Der Wind bewegt den Sand ohne Pause.",
"g": "f"
},
{
"t": "el oasis",
"n": "die Oase",
"pos": "n",
"ex": "Por fin llegaron al oasis.",
"exN": "Endlich erreichten sie die Oase.",
"g": "m"
},
{
"t": "la palmera",
"n": "die Palme",
"pos": "n",
"ex": "Vio palmeras en el horizonte.",
"exN": "Er sah Palmen am Horizont.",
"g": "f"
},
{
"t": "la duna",
"n": "die Düne",
"pos": "n",
"ex": "Subió a la duna más alta.",
"exN": "Er stieg auf die höchste Düne.",
"g": "f"
},
{
"t": "el viento",
"n": "der Wind",
"pos": "n",
"ex": "Santiago habló con el viento.",
"exN": "Santiago sprach mit dem Wind.",
"g": "m"
},
{
"t": "el sol",
"n": "die Sonne",
"pos": "n",
"ex": "El sol quemaba la arena.",
"exN": "Die Sonne brannte auf den Sand.",
"g": "m"
},
{
"t": "la estrella",
"n": "der Stern",
"pos": "n",
"ex": "Por la noche se guiaban por las estrellas.",
"exN": "Nachts orientierten sie sich an den Sternen.",
"g": "f"
},
{
"t": "el silencio",
"n": "die Stille",
"pos": "n",
"ex": "El silencio del desierto le daba paz.",
"exN": "Die Stille der Wüste gab ihm Frieden.",
"g": "m"
},
{
"t": "el halcón",
"n": "der Falke",
"pos": "n",
"ex": "Dos halcones volaban sobre el oasis.",
"exN": "Zwei Falken flogen über der Oase.",
"g": "m"
},
{
"t": "la tormenta",
"n": "der Sturm",
"pos": "n",
"ex": "Una tormenta de arena se acercaba.",
"exN": "Ein Sandsturm zog auf.",
"g": "f"
},
{
"t": "el pozo",
"n": "der Brunnen",
"pos": "n",
"ex": "Las mujeres sacan agua del pozo.",
"exN": "Die Frauen holen Wasser aus dem Brunnen.",
"g": "m"
},
{
"t": "la tribu",
"n": "der Stamm",
"pos": "n",
"ex": "Las tribus del desierto estaban en guerra.",
"exN": "Die Wüstenstämme führten Krieg.",
"g": "f"
},
{
"t": "el jefe de la tribu",
"n": "der Stammesführer",
"pos": "n",
"ex": "El jefe de la tribu escuchó al joven.",
"exN": "Der Stammesführer hörte dem jungen Mann zu.",
"g": "m"
},
{
"t": "el guerrero",
"n": "der Krieger",
"pos": "n",
"ex": "Un guerrero en un caballo blanco detuvo a Santiago.",
"exN": "Ein Krieger auf einem weißen Pferd hielt Santiago an.",
"g": "m"
},
{
"t": "el caballo",
"n": "das Pferd",
"pos": "n",
"ex": "El caballo se detuvo frente a él.",
"exN": "Das Pferd blieb vor ihm stehen.",
"g": "m"
},
{
"t": "la tienda",
"n": "das Zelt; der Laden",
"pos": "n",
"ex": "Pasaron la noche en una tienda.",
"exN": "Sie verbrachten die Nacht in einem Zelt.",
"g": "f"
},
{
"t": "el mercader",
"n": "der Händler",
"pos": "n",
"ex": "El mercader de cristales le dio trabajo a Santiago.",
"exN": "Der Kristallwarenhändler gab Santiago Arbeit.",
"g": "m"
},
{
"t": "el comerciante",
"n": "der Kaufmann",
"pos": "n",
"ex": "El comerciante soñaba con ir a La Meca, pero tenía miedo.",
"exN": "Der Kaufmann träumte von Mekka, hatte aber Angst.",
"g": "m"
},
{
"t": "el cristal",
"n": "das Kristall; das Glas",
"pos": "n",
"ex": "Limpió todos los cristales de la tienda.",
"exN": "Er putzte alle Kristallgläser im Laden.",
"g": "m"
},
{
"t": "vender",
"n": "verkaufen",
"pos": "v",
"ex": "Hoy vendimos más que en todo el mes.",
"exN": "Heute haben wir mehr verkauft als im ganzen Monat."
},
{
"t": "ganar",
"n": "verdienen; gewinnen",
"pos": "v",
"ex": "Trabajó un año para ganar dinero.",
"exN": "Er arbeitete ein Jahr, um Geld zu verdienen."
},
{
"t": "la moneda",
"n": "die Münze",
"pos": "n",
"ex": "Le dio dos monedas de oro.",
"exN": "Er gab ihm zwei Goldmünzen.",
"g": "f"
},
{
"t": "el oro",
"n": "das Gold",
"pos": "n",
"ex": "El alquimista convirtió el plomo en oro.",
"exN": "Der Alchemist verwandelte Blei in Gold.",
"g": "m"
},
{
"t": "el té",
"n": "der Tee",
"pos": "n",
"ex": "Santiago propuso vender té en vasos de cristal.",
"exN": "Santiago schlug vor, Tee in Kristallgläsern zu verkaufen.",
"g": "m"
},
{
"t": "el cliente",
"n": "der Kunde",
"pos": "n",
"ex": "Cada día llegaban más clientes.",
"exN": "Jeden Tag kamen mehr Kunden.",
"g": "m"
},
{
"t": "ahorrar",
"n": "sparen",
"pos": "v",
"ex": "Ahorró todo lo que ganaba.",
"exN": "Er sparte alles, was er verdiente."
},
{
"t": "el idioma",
"n": "die Sprache",
"pos": "n",
"ex": "No hablaba el idioma del país.",
"exN": "Er sprach die Sprache des Landes nicht.",
"g": "m"
},
{
"t": "el árabe",
"n": "das Arabisch",
"pos": "n",
"ex": "Aprendió algo de árabe en el mercado.",
"exN": "Auf dem Markt lernte er etwas Arabisch.",
"g": "m"
},
{
"t": "el alquimista",
"n": "der Alchemist",
"pos": "n",
"ex": "El alquimista vivía solo en el oasis.",
"exN": "Der Alchemist lebte allein in der Oase.",
"g": "m"
},
{
"t": "la alquimia",
"n": "die Alchemie",
"pos": "n",
"ex": "La alquimia no se aprende solo en los libros.",
"exN": "Alchemie lernt man nicht nur aus Büchern.",
"g": "f"
},
{
"t": "la piedra filosofal",
"n": "der Stein der Weisen",
"pos": "n",
"ex": "Buscaba la piedra filosofal.",
"exN": "Er suchte den Stein der Weisen.",
"g": "f"
},
{
"t": "el elixir",
"n": "das Elixier",
"pos": "n",
"ex": "El elixir de la larga vida es un secreto.",
"exN": "Das Elixier des langen Lebens ist ein Geheimnis.",
"g": "m"
},
{
"t": "el plomo",
"n": "das Blei",
"pos": "n",
"ex": "Puso el plomo en el fuego.",
"exN": "Er legte das Blei ins Feuer.",
"g": "m"
},
{
"t": "el metal",
"n": "das Metall",
"pos": "n",
"ex": "Todo metal puede transformarse.",
"exN": "Jedes Metall kann sich verwandeln.",
"g": "m"
},
{
"t": "transformar",
"n": "verwandeln",
"pos": "v",
"ex": "El amor transforma a las personas.",
"exN": "Liebe verwandelt Menschen."
},
{
"t": "convertirse en",
"n": "werden zu; sich verwandeln in",
"pos": "v",
"ex": "¿Puedes convertirte en viento?",
"exN": "Kannst du dich in Wind verwandeln?"
},
{
"t": "el laboratorio",
"n": "das Labor",
"pos": "n",
"ex": "Tenía un pequeño laboratorio en su tienda.",
"exN": "Er hatte ein kleines Labor in seinem Zelt.",
"g": "m"
},
{
"t": "el sabio",
"n": "der Weise",
"pos": "n",
"ex": "Fue a ver a un viejo sabio.",
"exN": "Er ging zu einem alten Weisen.",
"g": "m"
},
{
"t": "la sabiduría",
"n": "die Weisheit",
"pos": "n",
"ex": "La sabiduría está en las cosas simples.",
"exN": "Weisheit liegt in den einfachen Dingen.",
"g": "f"
},
{
"t": "el rey",
"n": "der König",
"pos": "n",
"ex": "Un viejo rey le habló a Santiago en la plaza.",
"exN": "Ein alter König sprach Santiago auf dem Platz an.",
"g": "m"
},
{
"t": "el destino",
"n": "das Schicksal; das Ziel",
"pos": "n",
"ex": "Nadie puede escapar de su destino.",
"exN": "Niemand kann seinem Schicksal entkommen.",
"g": "m"
},
{
"t": "la leyenda personal",
"n": "der persönliche Lebenstraum (im Buch)",
"pos": "n",
"ex": "Cada persona tiene una leyenda personal.",
"exN": "Jeder Mensch hat seinen eigenen Lebenstraum.",
"g": "f"
},
{
"t": "el presagio",
"n": "das Omen; das Vorzeichen",
"pos": "n",
"ex": "Para Santiago, los halcones eran un presagio de guerra.",
"exN": "Für Santiago waren die Falken ein Vorzeichen für Krieg.",
"g": "m"
},
{
"t": "la señal",
"n": "das Zeichen",
"pos": "n",
"ex": "Aprende a leer las señales.",
"exN": "Lerne, die Zeichen zu lesen.",
"g": "f"
},
{
"t": "el tesoro",
"n": "der Schatz",
"pos": "n",
"ex": "El tesoro estaba más cerca de lo que pensaba.",
"exN": "Der Schatz war näher, als er dachte.",
"g": "m"
},
{
"t": "las pirámides",
"n": "die Pyramiden",
"pos": "n",
"ex": "Santiago quería ver las pirámides de Egipto.",
"exN": "Santiago wollte die Pyramiden von Ägypten sehen.",
"g": "f"
},
{
"t": "el alma",
"n": "die Seele",
"pos": "n",
"ex": "El alma del mundo nos habla.",
"exN": "Die Weltseele spricht zu uns.",
"g": "f"
},
{
"t": "el alma del mundo",
"n": "die Weltseele (im Buch)",
"pos": "n",
"ex": "Todo forma parte del alma del mundo.",
"exN": "Alles ist Teil der Weltseele.",
"g": "f"
},
{
"t": "el lenguaje",
"n": "die Sprache (Ausdrucksweise)",
"pos": "n",
"ex": "Existe un lenguaje que todos entienden.",
"exN": "Es gibt eine Sprache, die alle verstehen.",
"g": "m"
},
{
"t": "el universo",
"n": "das Universum",
"pos": "n",
"ex": "Todo el universo te ayuda.",
"exN": "Das ganze Universum hilft dir.",
"g": "m"
},
{
"t": "conspirar",
"n": "sich verschwören; zusammenwirken",
"pos": "v",
"ex": "El universo conspira a tu favor.",
"exN": "Das Universum wirkt zu deinen Gunsten zusammen."
},
{
"t": "el corazón",
"n": "das Herz",
"pos": "n",
"ex": "Escucha a tu corazón.",
"exN": "Hör auf dein Herz.",
"g": "m"
},
{
"t": "escuchar",
"n": "zuhören; hören auf",
"pos": "v",
"ex": "Aprendió a escuchar al desierto.",
"exN": "Er lernte, der Wüste zuzuhören."
},
{
"t": "el valor",
"n": "der Mut; der Wert",
"pos": "n",
"ex": "Hace falta valor para seguir un sueño.",
"exN": "Es braucht Mut, einem Traum zu folgen.",
"g": "m"
},
{
"t": "el miedo",
"n": "die Angst",
"pos": "n",
"ex": "El miedo a fracasar lo paralizaba.",
"exN": "Die Angst zu scheitern lähmte ihn.",
"g": "m"
},
{
"t": "fracasar",
"n": "scheitern",
"pos": "v",
"ex": "No tengas miedo de fracasar.",
"exN": "Hab keine Angst zu scheitern."
},
{
"t": "arriesgar",
"n": "riskieren",
"pos": "v",
"ex": "Lo arriesgó todo por su sueño.",
"exN": "Er riskierte alles für seinen Traum."
},
{
"t": "la suerte",
"n": "das Glück (Zufall)",
"pos": "n",
"ex": "La suerte del principiante es real.",
"exN": "Anfängerglück gibt es wirklich.",
"g": "f"
},
{
"t": "el principiante",
"n": "der Anfänger",
"pos": "n",
"ex": "Tuvo suerte de principiante.",
"exN": "Er hatte Anfängerglück.",
"g": "m"
},
{
"t": "la fe",
"n": "der Glaube",
"pos": "n",
"ex": "Sin fe no hay camino.",
"exN": "Ohne Glauben gibt es keinen Weg.",
"g": "f"
},
{
"t": "el amor",
"n": "die Liebe",
"pos": "n",
"ex": "El amor no impide seguir un sueño.",
"exN": "Liebe hindert nicht daran, einem Traum zu folgen.",
"g": "m"
},
{
"t": "enamorarse",
"n": "sich verlieben",
"pos": "v",
"ex": "Santiago se enamoró de Fátima en el oasis.",
"exN": "Santiago verliebte sich in der Oase in Fátima."
},
{
"t": "aprender",
"n": "lernen",
"pos": "v",
"ex": "Cada día aprendía algo nuevo.",
"exN": "Jeden Tag lernte er etwas Neues."
},
{
"t": "la paciencia",
"n": "die Geduld",
"pos": "n",
"ex": "El desierto enseña paciencia.",
"exN": "Die Wüste lehrt Geduld.",
"g": "f"
},
{
"t": "descubrir",
"n": "entdecken",
"pos": "v",
"ex": "Santiago descubrió que el tesoro estaba en España.",
"exN": "Santiago entdeckte, dass der Schatz in Spanien lag."
},
{
"t": "cavar",
"n": "graben",
"pos": "v",
"ex": "Empezó a cavar bajo el árbol.",
"exN": "Er begann, unter dem Baum zu graben."
},
{
"t": "escondido / escondida",
"n": "versteckt (m / f)",
"pos": "adj",
"ex": "Hay un tesoro escondido cerca de aquí.",
"exN": "Hier in der Nähe ist ein Schatz versteckt."
},
{
"t": "el instante",
"n": "der Augenblick",
"pos": "n",
"ex": "En ese instante lo entendió todo.",
"exN": "In diesem Augenblick verstand er alles.",
"g": "m"
}
]
},
{
"id": "azules",
"name": "Las Azules (Serie)",
"words": [
{
"t": "la policía",
"n": "die Polizei; die Polizistin",
"pos": "n",
"ex": "Mi madre quiere ser policía.",
"exN": "Meine Mutter will Polizistin werden.",
"g": "f"
},
{
"t": "el policía",
"n": "der Polizist",
"pos": "n",
"ex": "El policía no la tomó en serio.",
"exN": "Der Polizist hat sie nicht ernst genommen.",
"g": "m"
},
{
"t": "el uniforme",
"n": "die Uniform",
"pos": "n",
"ex": "El uniforme azul le queda grande.",
"exN": "Die blaue Uniform ist ihr zu groß.",
"g": "m"
},
{
"t": "la patrulla",
"n": "die Streife; der Streifenwagen",
"pos": "n",
"ex": "Hoy salimos en la patrulla.",
"exN": "Heute fahren wir Streife.",
"g": "f"
},
{
"t": "el comandante",
"n": "der Kommandant",
"pos": "n",
"ex": "El comandante dio una orden.",
"exN": "Der Kommandant gab einen Befehl.",
"g": "m"
},
{
"t": "el jefe",
"n": "der Chef",
"pos": "n",
"ex": "El jefe no quiere mujeres en la calle.",
"exN": "Der Chef will keine Frauen auf der Straße.",
"g": "m"
},
{
"t": "el agente",
"n": "der Polizeibeamte; der Agent",
"pos": "n",
"ex": "La agente revisó el informe.",
"exN": "Die Beamtin prüfte den Bericht.",
"g": "m"
},
{
"t": "la academia",
"n": "die (Polizei-)Akademie",
"pos": "n",
"ex": "Entramos juntas a la academia.",
"exN": "Wir sind zusammen auf die Akademie gekommen.",
"g": "f"
},
{
"t": "el entrenamiento",
"n": "das Training; die Ausbildung",
"pos": "n",
"ex": "El entrenamiento empieza a las seis.",
"exN": "Das Training beginnt um sechs.",
"g": "m"
},
{
"t": "la pistola",
"n": "die Pistole",
"pos": "n",
"ex": "Todavía no nos dan pistola.",
"exN": "Man gibt uns noch keine Pistole.",
"g": "f"
},
{
"t": "el arma",
"n": "die Waffe",
"pos": "n",
"ex": "Baja el arma, por favor.",
"exN": "Nimm bitte die Waffe runter.",
"g": "m"
},
{
"t": "disparar",
"n": "schießen",
"pos": "v",
"ex": "Nunca he disparado un arma.",
"exN": "Ich habe noch nie eine Waffe abgefeuert."
},
{
"t": "detener",
"n": "festnehmen; anhalten",
"pos": "v",
"ex": "Lo detuvieron anoche.",
"exN": "Sie haben ihn gestern Nacht festgenommen."
},
{
"t": "arrestar",
"n": "verhaften",
"pos": "v",
"ex": "No puedes arrestarlo sin pruebas.",
"exN": "Ohne Beweise kannst du ihn nicht verhaften."
},
{
"t": "el informe",
"n": "der Bericht",
"pos": "n",
"ex": "Tengo que escribir el informe.",
"exN": "Ich muss den Bericht schreiben.",
"g": "m"
},
{
"t": "la comisaría",
"n": "das Polizeirevier",
"pos": "n",
"ex": "Nos vemos en la comisaría.",
"exN": "Wir sehen uns auf dem Revier.",
"g": "f"
},
{
"t": "la placa",
"n": "die Dienstmarke",
"pos": "n",
"ex": "Por fin me dieron mi placa.",
"exN": "Endlich habe ich meine Dienstmarke bekommen.",
"g": "f"
},
{
"t": "vigilar",
"n": "überwachen; aufpassen",
"pos": "v",
"ex": "Alguien vigila la casa.",
"exN": "Jemand beobachtet das Haus."
},
{
"t": "la orden",
"n": "der Befehl",
"pos": "n",
"ex": "Es una orden, no una pregunta.",
"exN": "Das ist ein Befehl, keine Frage.",
"g": "f"
},
{
"t": "el oficial",
"n": "der Beamte; der Offizier",
"pos": "n",
"ex": "El oficial nos mandó a casa.",
"exN": "Der Beamte schickte uns nach Hause.",
"g": "m"
},
{
"t": "el crimen",
"n": "das Verbrechen",
"pos": "n",
"ex": "Nadie quiere hablar del crimen.",
"exN": "Niemand will über das Verbrechen reden.",
"g": "m"
},
{
"t": "el asesino",
"n": "der Mörder",
"pos": "n",
"ex": "El asesino sigue suelto.",
"exN": "Der Mörder ist noch auf freiem Fuß.",
"g": "m"
},
{
"t": "el asesinato",
"n": "der Mord",
"pos": "n",
"ex": "Es el tercer asesinato este mes.",
"exN": "Das ist der dritte Mord diesen Monat.",
"g": "m"
},
{
"t": "matar",
"n": "töten",
"pos": "v",
"ex": "Él no la mató.",
"exN": "Er hat sie nicht getötet."
},
{
"t": "la víctima",
"n": "das Opfer",
"pos": "n",
"ex": "La víctima tenía veinte años.",
"exN": "Das Opfer war zwanzig Jahre alt.",
"g": "f"
},
{
"t": "el cadáver",
"n": "die Leiche",
"pos": "n",
"ex": "Encontraron un cadáver en el parque.",
"exN": "Im Park wurde eine Leiche gefunden.",
"g": "m"
},
{
"t": "el sospechoso",
"n": "der Verdächtige",
"pos": "n",
"ex": "Tenemos un nuevo sospechoso.",
"exN": "Wir haben einen neuen Verdächtigen.",
"g": "m"
},
{
"t": "la pista",
"n": "der Hinweis; die Spur",
"pos": "n",
"ex": "Esta carta es una pista.",
"exN": "Dieser Brief ist eine Spur.",
"g": "f"
},
{
"t": "la prueba",
"n": "der Beweis",
"pos": "n",
"ex": "No hay pruebas contra él.",
"exN": "Es gibt keine Beweise gegen ihn.",
"g": "f"
},
{
"t": "el testigo",
"n": "der Zeuge",
"pos": "n",
"ex": "El testigo tiene miedo.",
"exN": "Der Zeuge hat Angst.",
"g": "m"
},
{
"t": "la investigación",
"n": "die Ermittlung",
"pos": "n",
"ex": "Nos sacaron de la investigación.",
"exN": "Man hat uns von den Ermittlungen abgezogen.",
"g": "f"
},
{
"t": "el caso",
"n": "der Fall",
"pos": "n",
"ex": "Este caso es nuestro.",
"exN": "Dieser Fall gehört uns.",
"g": "m"
},
{
"t": "la denuncia",
"n": "die Anzeige (bei der Polizei)",
"pos": "n",
"ex": "Quiero poner una denuncia.",
"exN": "Ich will Anzeige erstatten.",
"g": "f"
},
{
"t": "desaparecer",
"n": "verschwinden",
"pos": "v",
"ex": "Su hermana desapareció hace una semana.",
"exN": "Ihre Schwester ist vor einer Woche verschwunden."
},
{
"t": "el peligro",
"n": "die Gefahr",
"pos": "n",
"ex": "Estás en peligro.",
"exN": "Du bist in Gefahr.",
"g": "m"
},
{
"t": "peligroso / peligrosa",
"n": "gefährlich (m / f)",
"pos": "adj",
"ex": "Es un hombre muy peligroso.",
"exN": "Er ist ein sehr gefährlicher Mann."
},
{
"t": "la sangre",
"n": "das Blut",
"pos": "n",
"ex": "Había sangre en la puerta.",
"exN": "An der Tür war Blut.",
"g": "f"
},
{
"t": "el miedo",
"n": "die Angst",
"pos": "n",
"ex": "No tengo miedo.",
"exN": "Ich habe keine Angst.",
"g": "m"
},
{
"t": "la culpa",
"n": "die Schuld",
"pos": "n",
"ex": "No fue tu culpa.",
"exN": "Es war nicht deine Schuld.",
"g": "f"
},
{
"t": "la cárcel",
"n": "das Gefängnis",
"pos": "n",
"ex": "Va a terminar en la cárcel.",
"exN": "Er wird im Gefängnis landen.",
"g": "f"
},
{
"t": "el secreto",
"n": "das Geheimnis",
"pos": "n",
"ex": "Guárdame el secreto.",
"exN": "Behalt das Geheimnis für dich.",
"g": "m"
},
{
"t": "mentir",
"n": "lügen",
"pos": "v",
"ex": "¿Por qué me mientes?",
"exN": "Warum lügst du mich an?"
},
{
"t": "el esposo",
"n": "der Ehemann",
"pos": "n",
"ex": "Mi esposo no sabe nada.",
"exN": "Mein Mann weiß nichts davon.",
"g": "m"
},
{
"t": "la esposa",
"n": "die Ehefrau",
"pos": "n",
"ex": "Ya no quiero ser solo la esposa de alguien.",
"exN": "Ich will nicht mehr nur die Ehefrau von jemandem sein.",
"g": "f"
},
{
"t": "el matrimonio",
"n": "die Ehe",
"pos": "n",
"ex": "Su matrimonio tiene problemas.",
"exN": "Ihre Ehe hat Probleme.",
"g": "m"
},
{
"t": "la hermana",
"n": "die Schwester",
"pos": "n",
"ex": "Mi hermana me cuida a los niños.",
"exN": "Meine Schwester passt auf die Kinder auf.",
"g": "f"
},
{
"t": "la suegra",
"n": "die Schwiegermutter",
"pos": "n",
"ex": "Mi suegra vive con nosotros.",
"exN": "Meine Schwiegermutter wohnt bei uns.",
"g": "f"
},
{
"t": "el ama de casa",
"n": "die Hausfrau",
"pos": "n",
"ex": "Era ama de casa hasta ayer.",
"exN": "Bis gestern war ich Hausfrau.",
"g": "f"
},
{
"t": "cuidar",
"n": "sich kümmern; aufpassen",
"pos": "v",
"ex": "¿Quién va a cuidar a los niños?",
"exN": "Wer kümmert sich um die Kinder?"
},
{
"t": "la cocina",
"n": "die Küche",
"pos": "n",
"ex": "No me quedo en la cocina.",
"exN": "Ich bleibe nicht in der Küche.",
"g": "f"
},
{
"t": "el sueldo",
"n": "das Gehalt",
"pos": "n",
"ex": "Con mi sueldo pagamos la renta.",
"exN": "Mit meinem Gehalt zahlen wir die Miete.",
"g": "m"
},
{
"t": "la renta",
"n": "die Miete (Mex.)",
"pos": "n",
"ex": "Este mes no alcanza para la renta.",
"exN": "Diesen Monat reicht es nicht für die Miete.",
"g": "f",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el barrio",
"n": "das Viertel",
"pos": "n",
"ex": "Todo el barrio habla de ella.",
"exN": "Das ganze Viertel redet über sie.",
"g": "m"
},
{
"t": "la vecina",
"n": "die Nachbarin",
"pos": "n",
"ex": "La vecina lo vio todo.",
"exN": "Die Nachbarin hat alles gesehen.",
"g": "f"
},
{
"t": "preocuparse",
"n": "sich Sorgen machen",
"pos": "v",
"ex": "No te preocupes por mí.",
"exN": "Mach dir keine Sorgen um mich."
},
{
"t": "el permiso",
"n": "die Erlaubnis",
"pos": "n",
"ex": "No necesito tu permiso.",
"exN": "Ich brauche deine Erlaubnis nicht.",
"g": "m"
},
{
"t": "la igualdad",
"n": "die Gleichberechtigung",
"pos": "n",
"ex": "Queremos igualdad, nada más.",
"exN": "Wir wollen Gleichberechtigung, mehr nicht.",
"g": "f"
},
{
"t": "el machismo",
"n": "der Machismo; der Sexismus",
"pos": "n",
"ex": "El machismo está en todas partes.",
"exN": "Machismo ist überall.",
"g": "m"
},
{
"t": "machista",
"n": "machohaft; sexistisch",
"pos": "adj",
"ex": "Es un comentario muy machista.",
"exN": "Das ist ein sehr sexistischer Kommentar."
},
{
"t": "valiente",
"n": "mutig",
"pos": "adj",
"ex": "Eres más valiente de lo que crees.",
"exN": "Du bist mutiger, als du denkst."
},
{
"t": "el respeto",
"n": "der Respekt",
"pos": "n",
"ex": "Exigimos respeto.",
"exN": "Wir verlangen Respekt.",
"g": "m"
},
{
"t": "demostrar",
"n": "beweisen; zeigen",
"pos": "v",
"ex": "Vamos a demostrar que podemos.",
"exN": "Wir werden zeigen, dass wir es können."
},
{
"t": "atreverse",
"n": "sich trauen",
"pos": "v",
"ex": "¿Te atreves a decírselo?",
"exN": "Traust du dich, es ihm zu sagen?"
},
{
"t": "la compañera",
"n": "die Kollegin; die Gefährtin",
"pos": "n",
"ex": "Mis compañeras me apoyan.",
"exN": "Meine Kolleginnen unterstützen mich.",
"g": "f"
},
{
"t": "la libertad",
"n": "die Freiheit",
"pos": "n",
"ex": "Por primera vez siento libertad.",
"exN": "Zum ersten Mal fühle ich mich frei.",
"g": "f"
},
{
"t": "el sueño",
"n": "der Traum; der Schlaf",
"pos": "n",
"ex": "Ser policía era mi sueño.",
"exN": "Polizistin zu sein war mein Traum.",
"g": "m"
},
{
"t": "callarse",
"n": "schweigen; den Mund halten",
"pos": "v",
"ex": "No me voy a callar.",
"exN": "Ich werde nicht schweigen."
},
{
"t": "¿qué onda?",
"n": "Was geht? (Mex.)",
"pos": "phr",
"ex": "¿Qué onda, cómo estás?",
"exN": "Was geht, wie geht's dir?",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "¡órale!",
"n": "Los!; Na gut!; Wow! (Mex.)",
"pos": "phr",
"ex": "¡Órale, vámonos!",
"exN": "Los, gehen wir!",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "¡ándale!",
"n": "Los, mach schon!; Genau! (Mex.)",
"pos": "phr",
"ex": "¡Ándale, que llegamos tarde!",
"exN": "Mach schon, wir kommen zu spät!",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "ahorita",
"n": "gleich (zeitlich); jetzt sofort (Mex.)",
"pos": "adv",
"ex": "Ahorita vengo.",
"exN": "Ich komme gleich.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "padre",
"n": "toll, super (Mex., umgangssprachlich)",
"pos": "adj",
"ex": "¡Qué padre tu uniforme!",
"exN": "Deine Uniform ist echt toll!",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "chido / chida",
"n": "cool (Mex.) (m / f)",
"pos": "adj",
"ex": "Tu hermana es bien chida.",
"exN": "Deine Schwester ist echt cool.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "la lana",
"n": "die Kohle, das Geld (Mex.)",
"pos": "n",
"ex": "No tenemos lana.",
"exN": "Wir haben keine Kohle.",
"g": "f",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el chamaco",
"n": "das Kind; der Junge (Mex.)",
"pos": "n",
"ex": "Los chamacos ya están dormidos.",
"exN": "Die Kinder schlafen schon.",
"g": "m",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "güey",
"n": "Alter; Kumpel (Mex., derb)",
"pos": "n",
"ex": "No manches, güey.",
"exN": "Komm schon, Alter.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "¡no manches!",
"n": "Echt jetzt?; Nicht dein Ernst! (Mex.)",
"pos": "phr",
"ex": "¡No manches! ¿Tú, policía?",
"exN": "Nicht dein Ernst! Du, Polizistin?",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el carro",
"n": "das Auto (Lateinamerika)",
"pos": "n",
"ex": "Súbete al carro.",
"exN": "Steig ins Auto.",
"g": "m",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "platicar",
"n": "plaudern; reden (Mex.)",
"pos": "v",
"ex": "Tenemos que platicar.",
"exN": "Wir müssen reden.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el chisme",
"n": "der Klatsch, das Gerede",
"pos": "n",
"ex": "No me gustan los chismes.",
"exN": "Ich mag keinen Klatsch.",
"g": "m"
},
{
"t": "mande",
"n": "Wie bitte?; Ja? (Mex., höflich)",
"pos": "phr",
"ex": "¿Mande? No te escuché.",
"exN": "Wie bitte? Ich habe dich nicht gehört.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "la chamba",
"n": "die Arbeit, der Job (Mex.)",
"pos": "n",
"ex": "Conseguí chamba en la policía.",
"exN": "Ich habe einen Job bei der Polizei gefunden.",
"g": "f",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "el cuate",
"n": "der Kumpel (Mex.)",
"pos": "n",
"ex": "Es un cuate del barrio.",
"exN": "Er ist ein Kumpel aus dem Viertel.",
"g": "m",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "aguas",
"n": "Vorsicht!, Pass auf! (Mex.)",
"pos": "phr",
"ex": "¡Aguas! Viene el jefe.",
"exN": "Pass auf! Der Chef kommt.",
"note": "Mexikanisch / lateinamerikanisch"
},
{
"t": "chingar",
"n": "(vulgär) nerven; kaputtmachen (Mex.)",
"pos": "v",
"ex": "Ya deja de chingar.",
"exN": "Hör endlich auf zu nerven.",
"note": "Mexikanisch / lateinamerikanisch"
}
]
},
{
"id": "laender",
"name": "Länder & Nationalitäten",
"words": [
{
"t": "Alemania",
"n": "Deutschland",
"pos": "name",
"ex": "Soy de Alemania, de Berlín.",
"exN": "Ich komme aus Deutschland, aus Berlin."
},
{
"t": "alemán / alemana",
"n": "deutsch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el alemán",
"n": "Deutsch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Austria",
"n": "Österreich",
"pos": "name",
"ex": "Viena es la capital de Austria.",
"exN": "Wien ist die Hauptstadt Österreichs."
},
{
"t": "austriaco / austriaca",
"n": "österreichisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Suiza",
"n": "die Schweiz",
"pos": "name",
"ex": "En Suiza se hablan cuatro idiomas.",
"exN": "In der Schweiz spricht man vier Sprachen."
},
{
"t": "suizo / suiza",
"n": "schweizerisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "España",
"n": "Spanien",
"pos": "name",
"ex": "En España se cena muy tarde.",
"exN": "In Spanien isst man sehr spät zu Abend."
},
{
"t": "español / española",
"n": "spanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Francia",
"n": "Frankreich",
"pos": "name",
"ex": "Mi amiga francesa vive en Lyon.",
"exN": "Meine französische Freundin wohnt in Lyon."
},
{
"t": "francés / francesa",
"n": "französisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el francés",
"n": "Französisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Italia",
"n": "Italien",
"pos": "name",
"ex": "La comida italiana me encanta.",
"exN": "Ich liebe das italienische Essen."
},
{
"t": "italiano / italiana",
"n": "italienisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el italiano",
"n": "Italienisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Portugal",
"n": "Portugal",
"pos": "name",
"ex": "En Brasil también se habla portugués.",
"exN": "In Brasilien spricht man auch Portugiesisch."
},
{
"t": "portugués / portuguesa",
"n": "portugiesisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el portugués",
"n": "Portugiesisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Inglaterra",
"n": "England",
"pos": "name",
"ex": "El té inglés es famoso.",
"exN": "Englischer Tee ist berühmt."
},
{
"t": "inglés / inglesa",
"n": "englisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el inglés",
"n": "Englisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "el Reino Unido",
"n": "das Vereinigte Königreich",
"pos": "name",
"ex": "Londres es la capital del Reino Unido.",
"exN": "London ist die Hauptstadt des Vereinigten Königreichs."
},
{
"t": "británico / británica",
"n": "britisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Irlanda",
"n": "Irland",
"pos": "name",
"ex": "Irlanda es muy verde.",
"exN": "Irland ist sehr grün."
},
{
"t": "irlandés / irlandesa",
"n": "irisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "los Países Bajos",
"n": "die Niederlande",
"pos": "name",
"ex": "En los Países Bajos todos van en bici.",
"exN": "In den Niederlanden fahren alle Fahrrad."
},
{
"t": "neerlandés / neerlandesa",
"n": "niederländisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el neerlandés",
"n": "Niederländisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Holanda",
"n": "Holland",
"pos": "name",
"ex": "El queso holandés es muy conocido.",
"exN": "Holländischer Käse ist sehr bekannt."
},
{
"t": "holandés / holandesa",
"n": "holländisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Bélgica",
"n": "Belgien",
"pos": "name",
"ex": "El chocolate belga es buenísimo.",
"exN": "Belgische Schokolade ist super lecker."
},
{
"t": "belga",
"n": "belgisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Polonia",
"n": "Polen",
"pos": "name",
"ex": "Mi vecino es polaco.",
"exN": "Mein Nachbar ist Pole."
},
{
"t": "polaco / polaca",
"n": "polnisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el polaco",
"n": "Polnisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Suecia",
"n": "Schweden",
"pos": "name",
"ex": "En Suecia los inviernos son largos.",
"exN": "In Schweden sind die Winter lang."
},
{
"t": "sueco / sueca",
"n": "schwedisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el sueco",
"n": "Schwedisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Noruega",
"n": "Norwegen",
"pos": "name",
"ex": "Noruega tiene fiordos preciosos.",
"exN": "Norwegen hat wunderschöne Fjorde."
},
{
"t": "noruego / noruega",
"n": "norwegisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Dinamarca",
"n": "Dänemark",
"pos": "name",
"ex": "Copenhague es la capital de Dinamarca.",
"exN": "Kopenhagen ist die Hauptstadt Dänemarks."
},
{
"t": "danés / danesa",
"n": "dänisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Grecia",
"n": "Griechenland",
"pos": "name",
"ex": "Las islas griegas son preciosas.",
"exN": "Die griechischen Inseln sind wunderschön."
},
{
"t": "griego / griega",
"n": "griechisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el griego",
"n": "Griechisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Turquía",
"n": "die Türkei",
"pos": "name",
"ex": "Estambul está en Turquía.",
"exN": "Istanbul liegt in der Türkei."
},
{
"t": "turco / turca",
"n": "türkisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el turco",
"n": "Türkisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Rusia",
"n": "Russland",
"pos": "name",
"ex": "El ruso es difícil de aprender.",
"exN": "Russisch ist schwer zu lernen."
},
{
"t": "ruso / rusa",
"n": "russisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el ruso",
"n": "Russisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Ucrania",
"n": "die Ukraine",
"pos": "name",
"ex": "Kiev es la capital de Ucrania.",
"exN": "Kiew ist die Hauptstadt der Ukraine."
},
{
"t": "ucraniano / ucraniana",
"n": "ukrainisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Chequia",
"n": "Tschechien",
"pos": "name",
"ex": "La cerveza checa es famosa.",
"exN": "Tschechisches Bier ist berühmt."
},
{
"t": "checo / checa",
"n": "tschechisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Hungría",
"n": "Ungarn",
"pos": "name",
"ex": "Budapest es la capital de Hungría.",
"exN": "Budapest ist die Hauptstadt Ungarns."
},
{
"t": "húngaro / húngara",
"n": "ungarisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Croacia",
"n": "Kroatien",
"pos": "name",
"ex": "Pasamos el verano en Croacia.",
"exN": "Wir verbringen den Sommer in Kroatien."
},
{
"t": "croata",
"n": "kroatisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "los Estados Unidos",
"n": "die Vereinigten Staaten",
"pos": "name",
"ex": "Mi primo vive en los Estados Unidos.",
"exN": "Mein Cousin wohnt in den Vereinigten Staaten."
},
{
"t": "estadounidense",
"n": "US-amerikanisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Canadá",
"n": "Kanada",
"pos": "name",
"ex": "En Canadá se habla inglés y francés.",
"exN": "In Kanada spricht man Englisch und Französisch."
},
{
"t": "canadiense",
"n": "kanadisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "México",
"n": "Mexiko",
"pos": "name",
"ex": "La comida mexicana es picante.",
"exN": "Mexikanisches Essen ist scharf."
},
{
"t": "mexicano / mexicana",
"n": "mexikanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Guatemala",
"n": "Guatemala",
"pos": "name",
"ex": "Guatemala tiene volcanes enormes.",
"exN": "Guatemala hat riesige Vulkane."
},
{
"t": "guatemalteco / guatemalteca",
"n": "guatemaltekisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Honduras",
"n": "Honduras",
"pos": "name",
"ex": "Honduras está en Centroamérica.",
"exN": "Honduras liegt in Mittelamerika."
},
{
"t": "hondureño / hondureña",
"n": "honduranisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "El Salvador",
"n": "El Salvador",
"pos": "name",
"ex": "El Salvador es el país más pequeño de Centroamérica.",
"exN": "El Salvador ist das kleinste Land Mittelamerikas."
},
{
"t": "salvadoreño / salvadoreña",
"n": "salvadorianisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Nicaragua",
"n": "Nicaragua",
"pos": "name",
"ex": "Nicaragua tiene dos grandes lagos.",
"exN": "Nicaragua hat zwei große Seen."
},
{
"t": "nicaragüense",
"n": "nicaraguanisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Costa Rica",
"n": "Costa Rica",
"pos": "name",
"ex": "En Costa Rica dicen «pura vida».",
"exN": "In Costa Rica sagt man „pura vida“."
},
{
"t": "costarricense",
"n": "costa-ricanisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Panamá",
"n": "Panama",
"pos": "name",
"ex": "El canal de Panamá une dos océanos.",
"exN": "Der Panamakanal verbindet zwei Ozeane."
},
{
"t": "panameño / panameña",
"n": "panamaisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Cuba",
"n": "Kuba",
"pos": "name",
"ex": "La música cubana es muy alegre.",
"exN": "Kubanische Musik ist sehr fröhlich."
},
{
"t": "cubano / cubana",
"n": "kubanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "la República Dominicana",
"n": "die Dominikanische Republik",
"pos": "name",
"ex": "Santo Domingo está en la República Dominicana.",
"exN": "Santo Domingo liegt in der Dominikanischen Republik."
},
{
"t": "dominicano / dominicana",
"n": "dominikanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Puerto Rico",
"n": "Puerto Rico",
"pos": "name",
"ex": "En Puerto Rico se habla español e inglés.",
"exN": "In Puerto Rico spricht man Spanisch und Englisch."
},
{
"t": "puertorriqueño / puertorriqueña",
"n": "puerto-ricanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Colombia",
"n": "Kolumbien",
"pos": "name",
"ex": "El café colombiano es excelente.",
"exN": "Kolumbianischer Kaffee ist ausgezeichnet."
},
{
"t": "colombiano / colombiana",
"n": "kolumbianisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Venezuela",
"n": "Venezuela",
"pos": "name",
"ex": "Las arepas son típicas de Venezuela.",
"exN": "Arepas sind typisch für Venezuela."
},
{
"t": "venezolano / venezolana",
"n": "venezolanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Ecuador",
"n": "Ecuador",
"pos": "name",
"ex": "Quito es la capital de Ecuador.",
"exN": "Quito ist die Hauptstadt Ecuadors."
},
{
"t": "ecuatoriano / ecuatoriana",
"n": "ecuadorianisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Perú",
"n": "Peru",
"pos": "name",
"ex": "Machu Picchu está en Perú.",
"exN": "Machu Picchu liegt in Peru."
},
{
"t": "peruano / peruana",
"n": "peruanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Bolivia",
"n": "Bolivien",
"pos": "name",
"ex": "Bolivia no tiene mar.",
"exN": "Bolivien hat kein Meer."
},
{
"t": "boliviano / boliviana",
"n": "bolivianisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Chile",
"n": "Chile",
"pos": "name",
"ex": "Chile es un país muy largo.",
"exN": "Chile ist ein sehr langes Land."
},
{
"t": "chileno / chilena",
"n": "chilenisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Argentina",
"n": "Argentinien",
"pos": "name",
"ex": "El tango viene de Argentina.",
"exN": "Der Tango kommt aus Argentinien."
},
{
"t": "argentino / argentina",
"n": "argentinisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Uruguay",
"n": "Uruguay",
"pos": "name",
"ex": "En Uruguay se toma mucho mate.",
"exN": "In Uruguay trinkt man viel Mate."
},
{
"t": "uruguayo / uruguaya",
"n": "uruguayisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Paraguay",
"n": "Paraguay",
"pos": "name",
"ex": "En Paraguay se habla español y guaraní.",
"exN": "In Paraguay spricht man Spanisch und Guaraní."
},
{
"t": "paraguayo / paraguaya",
"n": "paraguayisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el guaraní",
"n": "Guaraní (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Brasil",
"n": "Brasilien",
"pos": "name",
"ex": "Brasil es el país más grande de Sudamérica.",
"exN": "Brasilien ist das größte Land Südamerikas."
},
{
"t": "brasileño / brasileña",
"n": "brasilianisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "China",
"n": "China",
"pos": "name",
"ex": "El chino tiene miles de caracteres.",
"exN": "Chinesisch hat Tausende von Schriftzeichen."
},
{
"t": "chino / china",
"n": "chinesisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el chino",
"n": "Chinesisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Japón",
"n": "Japan",
"pos": "name",
"ex": "La comida japonesa es muy sana.",
"exN": "Japanisches Essen ist sehr gesund."
},
{
"t": "japonés / japonesa",
"n": "japanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el japonés",
"n": "Japanisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "Corea del Sur",
"n": "Südkorea",
"pos": "name",
"ex": "Las series coreanas son muy populares.",
"exN": "Koreanische Serien sind sehr beliebt."
},
{
"t": "surcoreano / surcoreana",
"n": "südkoreanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "el coreano",
"n": "Koreanisch (Sprache)",
"pos": "n",
"g": "m"
},
{
"t": "la India",
"n": "Indien",
"pos": "name",
"ex": "La India tiene muchísimos habitantes.",
"exN": "Indien hat sehr viele Einwohner."
},
{
"t": "indio / india",
"n": "indisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Australia",
"n": "Australien",
"pos": "name",
"ex": "En Australia es verano en Navidad.",
"exN": "In Australien ist an Weihnachten Sommer."
},
{
"t": "australiano / australiana",
"n": "australisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Marruecos",
"n": "Marokko",
"pos": "name",
"ex": "Desde Tarifa se ve Marruecos.",
"exN": "Von Tarifa aus sieht man Marokko."
},
{
"t": "marroquí",
"n": "marokkanisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Egipto",
"n": "Ägypten",
"pos": "name",
"ex": "Las pirámides están en Egipto.",
"exN": "Die Pyramiden stehen in Ägypten."
},
{
"t": "egipcio / egipcia",
"n": "ägyptisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Israel",
"n": "Israel",
"pos": "name",
"ex": "Tel Aviv está en Israel.",
"exN": "Tel Aviv liegt in Israel."
},
{
"t": "israelí",
"n": "israelisch",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Sudáfrica",
"n": "Südafrika",
"pos": "name",
"ex": "Ciudad del Cabo está en Sudáfrica.",
"exN": "Kapstadt liegt in Südafrika."
},
{
"t": "sudafricano / sudafricana",
"n": "südafrikanisch (m / f)",
"pos": "adj",
"note": "Nationalitäten schreibt man auf Spanisch klein."
},
{
"t": "Europa",
"n": "Europa",
"pos": "name",
"ex": "Vivo en el centro de Europa.",
"exN": "Ich wohne in der Mitte Europas."
},
{
"t": "América",
"n": "Amerika",
"pos": "name",
"ex": "América tiene muchos países hispanohablantes.",
"exN": "Amerika hat viele spanischsprachige Länder."
},
{
"t": "Sudamérica",
"n": "Südamerika",
"pos": "name",
"ex": "Quiero viajar por Sudamérica.",
"exN": "Ich möchte durch Südamerika reisen."
},
{
"t": "Centroamérica",
"n": "Mittelamerika",
"pos": "name",
"ex": "Centroamérica une el norte y el sur.",
"exN": "Mittelamerika verbindet Nord und Süd."
},
{
"t": "Latinoamérica",
"n": "Lateinamerika",
"pos": "name",
"ex": "En Latinoamérica se dice «carro».",
"exN": "In Lateinamerika sagt man „carro“."
},
{
"t": "África",
"n": "Afrika",
"pos": "name",
"ex": "África es el segundo continente más grande.",
"exN": "Afrika ist der zweitgrößte Kontinent."
},
{
"t": "Asia",
"n": "Asien",
"pos": "name",
"ex": "Asia es el continente más poblado.",
"exN": "Asien ist der bevölkerungsreichste Kontinent."
},
{
"t": "Oceanía",
"n": "Ozeanien",
"pos": "name",
"ex": "Australia está en Oceanía.",
"exN": "Australien liegt in Ozeanien."
},
{
"t": "el continente",
"n": "der Kontinent",
"pos": "n",
"ex": "Hay siete continentes.",
"exN": "Es gibt sieben Kontinente.",
"g": "m"
},
{
"t": "la nacionalidad",
"n": "die Staatsangehörigkeit",
"pos": "n",
"ex": "¿Cuál es tu nacionalidad?",
"exN": "Welche Staatsangehörigkeit hast du?",
"g": "f"
},
{
"t": "el extranjero",
"n": "das Ausland; der Ausländer",
"pos": "n",
"ex": "Trabajé dos años en el extranjero.",
"exN": "Ich habe zwei Jahre im Ausland gearbeitet.",
"g": "m"
},
{
"t": "la frontera",
"n": "die Grenze",
"pos": "n",
"ex": "Cruzamos la frontera en coche.",
"exN": "Wir haben die Grenze mit dem Auto überquert.",
"g": "f"
},
{
"t": "la capital",
"n": "die Hauptstadt",
"pos": "n",
"ex": "Madrid es la capital de España.",
"exN": "Madrid ist die Hauptstadt Spaniens.",
"g": "f"
},
{
"t": "hispanohablante",
"n": "spanischsprachig",
"pos": "adj",
"ex": "Hay más de veinte países hispanohablantes.",
"exN": "Es gibt über zwanzig spanischsprachige Länder."
},
{
"t": "¿De dónde eres?",
"n": "Woher kommst du?",
"pos": "phr",
"ex": "—¿De dónde eres? —Soy de Alemania.",
"exN": "„Woher kommst du?“ – „Ich komme aus Deutschland.“"
},
{
"t": "¿De dónde es usted?",
"n": "Woher kommen Sie?",
"pos": "phr",
"ex": "Perdone, ¿de dónde es usted?",
"exN": "Entschuldigung, woher kommen Sie?"
},
{
"t": "Soy de (…)",
"n": "Ich komme aus …",
"pos": "phr",
"ex": "Soy de Hamburgo, en el norte de Alemania.",
"exN": "Ich komme aus Hamburg, im Norden Deutschlands."
},
{
"t": "Soy alemán / Soy alemana",
"n": "Ich bin Deutscher / Deutsche",
"pos": "phr",
"ex": "Soy alemana, pero vivo en Madrid.",
"exN": "Ich bin Deutsche, aber ich lebe in Madrid."
},
{
"t": "¿Qué idiomas hablas?",
"n": "Welche Sprachen sprichst du?",
"pos": "phr",
"ex": "¿Qué idiomas hablas además del alemán?",
"exN": "Welche Sprachen sprichst du außer Deutsch?"
},
{
"t": "Vivo en (…)",
"n": "Ich wohne in …",
"pos": "phr",
"ex": "Vivo en Berlín desde hace diez años.",
"exN": "Ich wohne seit zehn Jahren in Berlin."
}
]
},
{
"id": "reisen",
"name": "Reisen",
"words": [
{
"t": "el viaje",
"n": "die Reise",
"pos": "n",
"ex": "¡Buen viaje!",
"exN": "Gute Reise!",
"g": "m"
},
{
"t": "el billete",
"n": "die Fahrkarte; das Ticket",
"pos": "n",
"ex": "Necesito un billete de ida y vuelta.",
"exN": "Ich brauche eine Hin- und Rückfahrkarte.",
"g": "m"
},
{
"t": "el aeropuerto",
"n": "der Flughafen",
"pos": "n",
"ex": "¿Cómo llego al aeropuerto?",
"exN": "Wie komme ich zum Flughafen?",
"g": "m"
},
{
"t": "el vuelo",
"n": "der Flug",
"pos": "n",
"ex": "El vuelo sale con retraso.",
"exN": "Der Flug hat Verspätung.",
"g": "m"
},
{
"t": "la maleta",
"n": "der Koffer",
"pos": "n",
"ex": "Mi maleta no ha llegado.",
"exN": "Mein Koffer ist nicht angekommen.",
"g": "f"
},
{
"t": "la estación",
"n": "der Bahnhof",
"pos": "n",
"ex": "La estación está cerca del centro.",
"exN": "Der Bahnhof ist in der Nähe des Zentrums.",
"g": "f"
},
{
"t": "el tren",
"n": "der Zug",
"pos": "n",
"ex": "El tren a Toledo sale a las diez.",
"exN": "Der Zug nach Toledo fährt um zehn.",
"g": "m"
},
{
"t": "el hotel",
"n": "das Hotel",
"pos": "n",
"ex": "El hotel tiene piscina.",
"exN": "Das Hotel hat einen Pool.",
"g": "m"
},
{
"t": "la habitación",
"n": "das Zimmer",
"pos": "n",
"ex": "Quiero una habitación doble.",
"exN": "Ich möchte ein Doppelzimmer.",
"g": "f"
},
{
"t": "la reserva",
"n": "die Reservierung",
"pos": "n",
"ex": "Tengo una reserva a nombre de Kai.",
"exN": "Ich habe eine Reservierung auf den Namen Kai.",
"g": "f"
},
{
"t": "la playa",
"n": "der Strand",
"pos": "n",
"ex": "Pasamos el día en la playa.",
"exN": "Wir verbringen den Tag am Strand.",
"g": "f"
},
{
"t": "el mapa",
"n": "die Karte; der Stadtplan",
"pos": "n",
"ex": "¿Tiene un mapa de la ciudad?",
"exN": "Haben Sie einen Stadtplan?",
"g": "m"
},
{
"t": "la izquierda",
"n": "links; die linke Seite",
"pos": "n",
"ex": "Gire a la izquierda.",
"exN": "Biegen Sie links ab.",
"g": "f"
},
{
"t": "la derecha",
"n": "rechts; die rechte Seite",
"pos": "n",
"ex": "El museo está a la derecha.",
"exN": "Das Museum ist rechts.",
"g": "f"
},
{
"t": "todo recto",
"n": "geradeaus",
"pos": "phr",
"ex": "Siga todo recto.",
"exN": "Gehen Sie geradeaus."
},
{
"t": "cerca",
"n": "in der Nähe; nah",
"pos": "adv",
"ex": "¿Hay un cajero cerca?",
"exN": "Gibt es einen Geldautomaten in der Nähe?"
},
{
"t": "lejos",
"n": "weit weg",
"pos": "adv",
"ex": "El castillo está lejos.",
"exN": "Die Burg ist weit weg."
},
{
"t": "el pasaporte",
"n": "der Reisepass",
"pos": "n",
"ex": "Necesito mi pasaporte.",
"exN": "Ich brauche meinen Reisepass.",
"g": "m"
},
{
"t": "alquilar",
"n": "mieten",
"pos": "v",
"ex": "Queremos alquilar un coche.",
"exN": "Wir möchten ein Auto mieten."
},
{
"t": "el horario",
"n": "der Fahrplan; die Öffnungszeiten",
"pos": "n",
"ex": "¿Cuál es el horario del museo?",
"exN": "Wie sind die Öffnungszeiten des Museums?",
"g": "m"
}
]
},
{
"id": "essen",
"name": "Essen & Trinken",
"words": [
{
"t": "el desayuno",
"n": "das Frühstück",
"pos": "n",
"ex": "El desayuno está incluido.",
"exN": "Das Frühstück ist inklusive.",
"g": "m"
},
{
"t": "la cena",
"n": "das Abendessen",
"pos": "n",
"ex": "La cena es a las nueve.",
"exN": "Das Abendessen ist um neun.",
"g": "f"
},
{
"t": "la cuenta",
"n": "die Rechnung",
"pos": "n",
"ex": "La cuenta, por favor.",
"exN": "Die Rechnung, bitte.",
"g": "f"
},
{
"t": "el camarero",
"n": "der Kellner",
"pos": "n",
"ex": "El camarero es muy amable.",
"exN": "Der Kellner ist sehr freundlich.",
"g": "m"
},
{
"t": "la carta",
"n": "die Speisekarte",
"pos": "n",
"ex": "¿Nos trae la carta, por favor?",
"exN": "Bringen Sie uns bitte die Speisekarte?",
"g": "f"
},
{
"t": "el pan",
"n": "das Brot",
"pos": "n",
"ex": "El pan está recién hecho.",
"exN": "Das Brot ist frisch gebacken.",
"g": "m"
},
{
"t": "el queso",
"n": "der Käse",
"pos": "n",
"ex": "Me encanta el queso manchego.",
"exN": "Ich liebe Manchego-Käse.",
"g": "m"
},
{
"t": "la carne",
"n": "das Fleisch",
"pos": "n",
"ex": "No como carne.",
"exN": "Ich esse kein Fleisch.",
"g": "f"
},
{
"t": "el pescado",
"n": "der Fisch (als Essen)",
"pos": "n",
"ex": "El pescado está muy fresco.",
"exN": "Der Fisch ist sehr frisch.",
"g": "m"
},
{
"t": "la verdura",
"n": "das Gemüse",
"pos": "n",
"ex": "Como mucha verdura.",
"exN": "Ich esse viel Gemüse.",
"g": "f"
},
{
"t": "la fruta",
"n": "das Obst",
"pos": "n",
"ex": "La fruta del mercado es buenísima.",
"exN": "Das Obst vom Markt ist super.",
"g": "f"
},
{
"t": "el huevo",
"n": "das Ei",
"pos": "n",
"ex": "Quiero dos huevos fritos.",
"exN": "Ich möchte zwei Spiegeleier.",
"g": "m"
},
{
"t": "la leche",
"n": "die Milch",
"pos": "n",
"ex": "Un café con leche, por favor.",
"exN": "Einen Milchkaffee, bitte.",
"g": "f"
},
{
"t": "el vino",
"n": "der Wein",
"pos": "n",
"ex": "Una copa de vino tinto.",
"exN": "Ein Glas Rotwein.",
"g": "m"
},
{
"t": "la cerveza",
"n": "das Bier",
"pos": "n",
"ex": "Dos cervezas, por favor.",
"exN": "Zwei Bier, bitte.",
"g": "f"
},
{
"t": "el azúcar",
"n": "der Zucker",
"pos": "n",
"ex": "Sin azúcar, gracias.",
"exN": "Ohne Zucker, danke.",
"g": "m"
},
{
"t": "rico / rica",
"n": "lecker (m / f)",
"pos": "adj",
"ex": "¡Qué rico está!",
"exN": "Wie lecker!"
},
{
"t": "picante",
"n": "scharf",
"pos": "adj",
"ex": "¿Es picante?",
"exN": "Ist es scharf?"
},
{
"t": "cocinar",
"n": "kochen",
"pos": "v",
"ex": "Me gusta cocinar para mis amigos.",
"exN": "Ich koche gern für meine Freunde."
},
{
"t": "tener hambre",
"n": "Hunger haben",
"pos": "phr",
"ex": "Tengo mucha hambre.",
"exN": "Ich habe großen Hunger."
},
{
"t": "la manzana",
"n": "der Apfel",
"pos": "n",
"g": "f",
"ex": "Me como una manzana cada día.",
"exN": "Ich esse jeden Tag einen Apfel."
},
{
"t": "la pera",
"n": "die Birne",
"pos": "n",
"g": "f",
"ex": "Esta pera está muy dulce.",
"exN": "Diese Birne ist sehr süß."
},
{
"t": "el plátano",
"n": "die Banane (Spanien)",
"pos": "n",
"g": "m",
"ex": "El plátano de Canarias es famoso.",
"exN": "Die Kanarische Banane ist berühmt.",
"note": "Regional: Spanien"
},
{
"t": "la banana",
"n": "die Banane (Lateinamerika)",
"pos": "n",
"g": "f",
"ex": "Pon una banana en el batido.",
"exN": "Gib eine Banane in den Shake.",
"note": "Regional: Lateinamerika"
},
{
"t": "la naranja",
"n": "die Orange",
"pos": "n",
"g": "f",
"ex": "Exprimo naranjas para el zumo.",
"exN": "Ich presse Orangen für den Saft."
},
{
"t": "el limón",
"n": "die Zitrone",
"pos": "n",
"g": "m",
"ex": "Un poco de limón en el pescado.",
"exN": "Ein bisschen Zitrone auf den Fisch."
},
{
"t": "la lima",
"n": "die Limette",
"pos": "n",
"g": "f",
"ex": "Los tacos se sirven con lima.",
"exN": "Tacos werden mit Limette serviert."
},
{
"t": "la fresa",
"n": "die Erdbeere",
"pos": "n",
"g": "f",
"ex": "En primavera hay fresas buenas.",
"exN": "Im Frühling gibt es gute Erdbeeren."
},
{
"t": "la frutilla",
"n": "die Erdbeere (Südamerika)",
"pos": "n",
"g": "f",
"ex": "En Argentina dicen frutilla.",
"exN": "In Argentinien sagt man frutilla.",
"note": "Regional: Südamerika"
},
{
"t": "la uva",
"n": "die Weintraube",
"pos": "n",
"g": "f",
"ex": "En Nochevieja comemos doce uvas.",
"exN": "An Silvester essen wir zwölf Trauben."
},
{
"t": "la sandía",
"n": "die Wassermelone",
"pos": "n",
"g": "f",
"ex": "La sandía refresca en verano.",
"exN": "Wassermelone erfrischt im Sommer."
},
{
"t": "el melón",
"n": "die Melone",
"pos": "n",
"g": "m",
"ex": "El melón con jamón es típico.",
"exN": "Melone mit Schinken ist typisch."
},
{
"t": "el melocotón",
"n": "der Pfirsich (Spanien)",
"pos": "n",
"g": "m",
"ex": "Este melocotón es muy jugoso.",
"exN": "Dieser Pfirsich ist sehr saftig.",
"note": "Regional: Spanien"
},
{
"t": "el durazno",
"n": "der Pfirsich (Lateinamerika)",
"pos": "n",
"g": "m",
"ex": "Compré duraznos en el mercado.",
"exN": "Ich habe auf dem Markt Pfirsiche gekauft.",
"note": "Regional: Lateinamerika"
},
{
"t": "la cereza",
"n": "die Kirsche",
"pos": "n",
"g": "f",
"ex": "Las cerezas del Jerte son famosas.",
"exN": "Die Kirschen aus dem Jerte-Tal sind berühmt."
},
{
"t": "la piña",
"n": "die Ananas",
"pos": "n",
"g": "f",
"ex": "La piña da sabor a los tacos al pastor.",
"exN": "Ananas gibt Tacos al pastor Geschmack."
},
{
"t": "el mango",
"n": "die Mango",
"pos": "n",
"g": "m",
"ex": "El mango con chile es muy mexicano.",
"exN": "Mango mit Chili ist sehr mexikanisch."
},
{
"t": "la ciruela",
"n": "die Pflaume",
"pos": "n",
"g": "f",
"ex": "La mermelada de ciruela es casera.",
"exN": "Die Pflaumenmarmelade ist selbstgemacht."
},
{
"t": "el higo",
"n": "die Feige",
"pos": "n",
"g": "m",
"ex": "En agosto comemos higos frescos.",
"exN": "Im August essen wir frische Feigen."
},
{
"t": "la granada",
"n": "der Granatapfel",
"pos": "n",
"g": "f",
"ex": "La granada tiene muchas semillas.",
"exN": "Der Granatapfel hat viele Kerne."
},
{
"t": "el albaricoque",
"n": "die Aprikose (Spanien)",
"pos": "n",
"g": "m",
"ex": "El albaricoque está maduro.",
"exN": "Die Aprikose ist reif.",
"note": "Regional: Spanien"
},
{
"t": "el chabacano",
"n": "die Aprikose (Mex.)",
"pos": "n",
"g": "m",
"ex": "En México el albaricoque se llama chabacano.",
"exN": "In Mexiko heißt die Aprikose chabacano.",
"note": "Regional: Mex."
},
{
"t": "la frambuesa",
"n": "die Himbeere",
"pos": "n",
"g": "f",
"ex": "Una tarta de frambuesas.",
"exN": "Ein Himbeerkuchen."
},
{
"t": "el arándano",
"n": "die Heidelbeere",
"pos": "n",
"g": "m",
"ex": "Pongo arándanos en el yogur.",
"exN": "Ich gebe Heidelbeeren in den Joghurt."
},
{
"t": "el coco",
"n": "die Kokosnuss",
"pos": "n",
"g": "m",
"ex": "El agua de coco está fresca.",
"exN": "Das Kokoswasser ist frisch."
},
{
"t": "la papaya",
"n": "die Papaya",
"pos": "n",
"g": "f",
"ex": "Desayuno papaya con limón.",
"exN": "Ich frühstücke Papaya mit Limette."
},
{
"t": "maduro / madura",
"n": "reif (m / f)",
"pos": "adj",
"ex": "Este plátano todavía no está maduro.",
"exN": "Diese Banane ist noch nicht reif."
},
{
"t": "el tomate",
"n": "die Tomate",
"pos": "n",
"g": "m",
"ex": "Corta el tomate en rodajas.",
"exN": "Schneide die Tomate in Scheiben."
},
{
"t": "el jitomate",
"n": "die Tomate (Mex.)",
"pos": "n",
"g": "m",
"ex": "La salsa lleva jitomate y cebolla.",
"exN": "Die Soße enthält Tomate und Zwiebel.",
"note": "Regional: Mex."
},
{
"t": "la lechuga",
"n": "der Salat (Pflanze)",
"pos": "n",
"g": "f",
"ex": "Lava bien la lechuga.",
"exN": "Wasch den Salat gut."
},
{
"t": "la ensalada",
"n": "der Salat (Gericht)",
"pos": "n",
"g": "f",
"ex": "De primero, una ensalada mixta.",
"exN": "Als Vorspeise einen gemischten Salat."
},
{
"t": "la cebolla",
"n": "die Zwiebel",
"pos": "n",
"g": "f",
"ex": "La cebolla me hace llorar.",
"exN": "Die Zwiebel bringt mich zum Weinen."
},
{
"t": "el ajo",
"n": "der Knoblauch",
"pos": "n",
"g": "m",
"ex": "Las gambas al ajillo llevan mucho ajo.",
"exN": "Knoblauchgarnelen enthalten viel Knoblauch."
},
{
"t": "la patata",
"n": "die Kartoffel (Spanien)",
"pos": "n",
"g": "f",
"ex": "La tortilla se hace con patatas.",
"exN": "Die Tortilla macht man mit Kartoffeln.",
"note": "Regional: Spanien"
},
{
"t": "la papa",
"n": "die Kartoffel (Lateinamerika)",
"pos": "n",
"g": "f",
"ex": "Quiero papas fritas.",
"exN": "Ich möchte Pommes.",
"note": "Regional: Lateinamerika"
},
{
"t": "la zanahoria",
"n": "die Karotte",
"pos": "n",
"g": "f",
"ex": "El conejo come una zanahoria.",
"exN": "Das Kaninchen frisst eine Karotte."
},
{
"t": "el pimiento",
"n": "die Paprika",
"pos": "n",
"g": "m",
"ex": "El pimiento rojo es dulce.",
"exN": "Die rote Paprika ist süß."
},
{
"t": "el chile",
"n": "die Chilischote (Mex.)",
"pos": "n",
"g": "m",
"ex": "Este chile pica mucho.",
"exN": "Diese Chili ist sehr scharf.",
"note": "Regional: Mex."
},
{
"t": "el pepino",
"n": "die Gurke",
"pos": "n",
"g": "m",
"ex": "El gazpacho lleva pepino.",
"exN": "Gazpacho enthält Gurke."
},
{
"t": "el calabacín",
"n": "die Zucchini",
"pos": "n",
"g": "m",
"ex": "Haz una crema de calabacín.",
"exN": "Mach eine Zucchinicremesuppe."
},
{
"t": "la calabaza",
"n": "der Kürbis",
"pos": "n",
"g": "f",
"ex": "En otoño hay sopa de calabaza.",
"exN": "Im Herbst gibt es Kürbissuppe."
},
{
"t": "la berenjena",
"n": "die Aubergine",
"pos": "n",
"g": "f",
"ex": "La berenjena frita está riquísima.",
"exN": "Frittierte Aubergine ist köstlich."
},
{
"t": "las espinacas",
"n": "der Spinat",
"pos": "n",
"g": "f",
"ex": "Las espinacas tienen mucho hierro.",
"exN": "Spinat hat viel Eisen."
},
{
"t": "el brócoli",
"n": "der Brokkoli",
"pos": "n",
"g": "m",
"ex": "Los niños no quieren brócoli.",
"exN": "Die Kinder wollen keinen Brokkoli."
},
{
"t": "la coliflor",
"n": "der Blumenkohl",
"pos": "n",
"g": "f",
"ex": "La coliflor se cuece en diez minutos.",
"exN": "Blumenkohl kocht in zehn Minuten."
},
{
"t": "la col",
"n": "der Kohl",
"pos": "n",
"g": "f",
"ex": "La col se usa en muchas sopas.",
"exN": "Kohl wird in vielen Suppen verwendet."
},
{
"t": "el champiñón",
"n": "der Champignon",
"pos": "n",
"g": "m",
"ex": "Pizza con champiñones, por favor.",
"exN": "Pizza mit Champignons, bitte."
},
{
"t": "la seta",
"n": "der Pilz",
"pos": "n",
"g": "f",
"ex": "En otoño buscamos setas en el bosque.",
"exN": "Im Herbst suchen wir Pilze im Wald."
},
{
"t": "el maíz",
"n": "der Mais",
"pos": "n",
"g": "m",
"ex": "Las tortillas se hacen con maíz.",
"exN": "Tortillas macht man aus Mais."
},
{
"t": "el elote",
"n": "der Maiskolben (Mex.)",
"pos": "n",
"g": "m",
"ex": "En la calle venden elotes con chile.",
"exN": "Auf der Straße verkauft man Maiskolben mit Chili.",
"note": "Regional: Mex."
},
{
"t": "el aguacate",
"n": "die Avocado",
"pos": "n",
"g": "m",
"ex": "El guacamole se hace con aguacate.",
"exN": "Guacamole macht man mit Avocado."
},
{
"t": "la palta",
"n": "die Avocado (Chile/Argentinien)",
"pos": "n",
"g": "f",
"ex": "En Chile el aguacate se llama palta.",
"exN": "In Chile heißt die Avocado palta.",
"note": "Regional: Chile/Argentinien"
},
{
"t": "el puerro",
"n": "der Lauch",
"pos": "n",
"g": "m",
"ex": "Una sopa de puerro y patata.",
"exN": "Eine Lauch-Kartoffel-Suppe."
},
{
"t": "el apio",
"n": "der Sellerie",
"pos": "n",
"g": "m",
"ex": "El apio da sabor al caldo.",
"exN": "Sellerie gibt der Brühe Geschmack."
},
{
"t": "los guisantes",
"n": "die Erbsen (Spanien)",
"pos": "n",
"g": "m",
"ex": "Arroz con guisantes.",
"exN": "Reis mit Erbsen.",
"note": "Regional: Spanien"
},
{
"t": "los chícharos",
"n": "die Erbsen (Mex.)",
"pos": "n",
"g": "m",
"ex": "La sopa lleva chícharos y zanahoria.",
"exN": "Die Suppe enthält Erbsen und Karotten.",
"note": "Regional: Mex."
},
{
"t": "la judía verde",
"n": "die grüne Bohne (Spanien)",
"pos": "n",
"g": "f",
"ex": "Judías verdes con jamón.",
"exN": "Grüne Bohnen mit Schinken.",
"note": "Regional: Spanien"
},
{
"t": "la aceituna",
"n": "die Olive",
"pos": "n",
"g": "f",
"ex": "Unas aceitunas con la cerveza.",
"exN": "Ein paar Oliven zum Bier."
},
{
"t": "fresco / fresca",
"n": "frisch (m / f)",
"pos": "adj",
"ex": "Las verduras están muy frescas.",
"exN": "Das Gemüse ist sehr frisch."
},
{
"t": "la sal",
"n": "das Salz",
"pos": "n",
"g": "f",
"ex": "Le falta sal a la sopa.",
"exN": "In der Suppe fehlt Salz."
},
{
"t": "la pimienta",
"n": "der Pfeffer",
"pos": "n",
"g": "f",
"ex": "Sal y pimienta al gusto.",
"exN": "Salz und Pfeffer nach Geschmack."
},
{
"t": "el aceite",
"n": "das Öl",
"pos": "n",
"g": "m",
"ex": "El aceite de oliva es la base.",
"exN": "Olivenöl ist die Grundlage."
},
{
"t": "el aceite de oliva",
"n": "das Olivenöl",
"pos": "n",
"g": "m",
"ex": "Un chorrito de aceite de oliva.",
"exN": "Ein Schuss Olivenöl."
},
{
"t": "el vinagre",
"n": "der Essig",
"pos": "n",
"g": "m",
"ex": "La ensalada lleva aceite y vinagre.",
"exN": "Der Salat bekommt Öl und Essig."
},
{
"t": "el perejil",
"n": "die Petersilie",
"pos": "n",
"g": "m",
"ex": "Echa perejil picado al final.",
"exN": "Gib am Ende gehackte Petersilie dazu."
},
{
"t": "el cilantro",
"n": "der Koriander",
"pos": "n",
"g": "m",
"ex": "Los tacos llevan cilantro y cebolla.",
"exN": "Tacos bekommen Koriander und Zwiebel."
},
{
"t": "la albahaca",
"n": "das Basilikum",
"pos": "n",
"g": "f",
"ex": "La albahaca huele a verano.",
"exN": "Basilikum riecht nach Sommer."
},
{
"t": "el orégano",
"n": "der Oregano",
"pos": "n",
"g": "m",
"ex": "Orégano para la pizza.",
"exN": "Oregano für die Pizza."
},
{
"t": "el romero",
"n": "der Rosmarin",
"pos": "n",
"g": "m",
"ex": "El cordero con romero es delicioso.",
"exN": "Lamm mit Rosmarin ist köstlich."
},
{
"t": "el tomillo",
"n": "der Thymian",
"pos": "n",
"g": "m",
"ex": "Añade una ramita de tomillo.",
"exN": "Füge einen Zweig Thymian hinzu."
},
{
"t": "la menta",
"n": "die Minze",
"pos": "n",
"g": "f",
"ex": "Un té de menta, por favor.",
"exN": "Einen Minztee, bitte."
},
{
"t": "el laurel",
"n": "das Lorbeerblatt",
"pos": "n",
"g": "m",
"ex": "Pon una hoja de laurel en el guiso.",
"exN": "Leg ein Lorbeerblatt in den Eintopf."
},
{
"t": "el pimentón",
"n": "das Paprikapulver",
"pos": "n",
"g": "m",
"ex": "El chorizo lleva pimentón.",
"exN": "Chorizo enthält Paprikapulver."
},
{
"t": "el azafrán",
"n": "der Safran",
"pos": "n",
"g": "m",
"ex": "Sin azafrán no hay paella.",
"exN": "Ohne Safran keine Paella."
},
{
"t": "el comino",
"n": "der Kreuzkümmel",
"pos": "n",
"g": "m",
"ex": "El comino se usa mucho en México.",
"exN": "Kreuzkümmel wird in Mexiko viel verwendet."
},
{
"t": "la canela",
"n": "der Zimt",
"pos": "n",
"g": "f",
"ex": "El arroz con leche lleva canela.",
"exN": "Milchreis bekommt Zimt."
},
{
"t": "la nuez moscada",
"n": "die Muskatnuss",
"pos": "n",
"g": "f",
"ex": "Un poco de nuez moscada en la bechamel.",
"exN": "Etwas Muskat in die Béchamelsoße."
},
{
"t": "el clavo",
"n": "die Gewürznelke",
"pos": "n",
"g": "m",
"ex": "El vino caliente lleva clavo.",
"exN": "Glühwein enthält Nelken."
},
{
"t": "el jengibre",
"n": "der Ingwer",
"pos": "n",
"g": "m",
"ex": "Tomo té de jengibre cuando estoy resfriado.",
"exN": "Bei Erkältung trinke ich Ingwertee."
},
{
"t": "la vainilla",
"n": "die Vanille",
"pos": "n",
"g": "f",
"ex": "Helado de vainilla, por favor.",
"exN": "Vanilleeis, bitte."
},
{
"t": "la mostaza",
"n": "der Senf",
"pos": "n",
"g": "f",
"ex": "Salchicha con mostaza.",
"exN": "Würstchen mit Senf."
},
{
"t": "la salsa",
"n": "die Soße",
"pos": "n",
"g": "f",
"ex": "Esta salsa pica un poco.",
"exN": "Diese Soße ist ein bisschen scharf."
},
{
"t": "la especia",
"n": "das Gewürz",
"pos": "n",
"g": "f",
"ex": "En el mercado venden especias de todo el mundo.",
"exN": "Auf dem Markt gibt es Gewürze aus aller Welt."
},
{
"t": "el pollo",
"n": "das Hähnchen",
"pos": "n",
"g": "m",
"ex": "Pollo asado con patatas.",
"exN": "Brathähnchen mit Kartoffeln."
},
{
"t": "la ternera",
"n": "das Kalbfleisch; Rind (Spanien)",
"pos": "n",
"g": "f",
"ex": "Un filete de ternera, poco hecho.",
"exN": "Ein Rindersteak, englisch.",
"note": "Regional: Spanien"
},
{
"t": "la carne de res",
"n": "das Rindfleisch (Lateinamerika)",
"pos": "n",
"g": "f",
"ex": "Tacos de carne de res.",
"exN": "Tacos mit Rindfleisch.",
"note": "Regional: Lateinamerika"
},
{
"t": "el cerdo",
"n": "das Schweinefleisch; das Schwein",
"pos": "n",
"g": "m",
"ex": "Costillas de cerdo a la barbacoa.",
"exN": "Schweinerippchen vom Grill."
},
{
"t": "el cordero",
"n": "das Lamm",
"pos": "n",
"g": "m",
"ex": "El cordero asado es típico de Castilla.",
"exN": "Lammbraten ist typisch für Kastilien."
},
{
"t": "el pavo",
"n": "der Truthahn; die Pute",
"pos": "n",
"g": "m",
"ex": "Sándwich de pavo y queso.",
"exN": "Sandwich mit Pute und Käse."
},
{
"t": "el conejo",
"n": "das Kaninchen",
"pos": "n",
"g": "m",
"ex": "La paella valenciana lleva conejo.",
"exN": "Paella Valenciana enthält Kaninchen."
},
{
"t": "el jamón",
"n": "der Schinken",
"pos": "n",
"g": "m",
"ex": "El jamón ibérico es caro.",
"exN": "Iberischer Schinken ist teuer."
},
{
"t": "el jamón serrano",
"n": "der luftgetrocknete Schinken",
"pos": "n",
"g": "m",
"ex": "Un bocadillo de jamón serrano.",
"exN": "Ein Brötchen mit Serranoschinken."
},
{
"t": "el chorizo",
"n": "die Chorizo (Paprikawurst)",
"pos": "n",
"g": "m",
"ex": "Huevos fritos con chorizo.",
"exN": "Spiegeleier mit Chorizo."
},
{
"t": "la salchicha",
"n": "das Würstchen",
"pos": "n",
"g": "f",
"ex": "A los niños les gustan las salchichas.",
"exN": "Kinder mögen Würstchen."
},
{
"t": "el salchichón",
"n": "die Salami (Art)",
"pos": "n",
"g": "m",
"ex": "Un plato de salchichón y queso.",
"exN": "Ein Teller Salami und Käse."
},
{
"t": "el filete",
"n": "das Steak; das Filet",
"pos": "n",
"g": "m",
"ex": "¿Cómo quiere el filete?",
"exN": "Wie möchten Sie das Steak?"
},
{
"t": "la chuleta",
"n": "das Kotelett",
"pos": "n",
"g": "f",
"ex": "Chuletas de cordero a la brasa.",
"exN": "Lammkoteletts vom Grill."
},
{
"t": "la carne picada",
"n": "das Hackfleisch (Spanien)",
"pos": "n",
"g": "f",
"ex": "Albóndigas de carne picada.",
"exN": "Fleischbällchen aus Hackfleisch.",
"note": "Regional: Spanien"
},
{
"t": "la carne molida",
"n": "das Hackfleisch (Lateinamerika)",
"pos": "n",
"g": "f",
"ex": "Compra medio kilo de carne molida.",
"exN": "Kauf ein halbes Kilo Hackfleisch.",
"note": "Regional: Lateinamerika"
},
{
"t": "la albóndiga",
"n": "das Fleischbällchen",
"pos": "n",
"g": "f",
"ex": "Albóndigas en salsa de tomate.",
"exN": "Fleischbällchen in Tomatensoße."
},
{
"t": "el tocino",
"n": "der Speck",
"pos": "n",
"g": "m",
"ex": "Huevos con tocino para desayunar.",
"exN": "Eier mit Speck zum Frühstück."
},
{
"t": "la pechuga",
"n": "die Brust (Geflügel)",
"pos": "n",
"g": "f",
"ex": "Pechuga de pollo a la plancha.",
"exN": "Gegrillte Hähnchenbrust."
},
{
"t": "el muslo",
"n": "die Keule; der Schenkel",
"pos": "n",
"g": "m",
"ex": "Prefiero el muslo a la pechuga.",
"exN": "Ich mag die Keule lieber als die Brust."
},
{
"t": "asado / asada",
"n": "gebraten; gegrillt (m / f)",
"pos": "adj",
"ex": "Pollo asado los domingos.",
"exN": "Sonntags Brathähnchen."
},
{
"t": "crudo / cruda",
"n": "roh (m / f)",
"pos": "adj",
"ex": "No comas la carne cruda.",
"exN": "Iss das Fleisch nicht roh."
},
{
"t": "el atún",
"n": "der Thunfisch",
"pos": "n",
"g": "m",
"ex": "Ensalada con atún.",
"exN": "Salat mit Thunfisch."
},
{
"t": "el salmón",
"n": "der Lachs",
"pos": "n",
"g": "m",
"ex": "Salmón al horno con limón.",
"exN": "Ofenlachs mit Zitrone."
},
{
"t": "la merluza",
"n": "der Seehecht",
"pos": "n",
"g": "f",
"ex": "La merluza es el pescado favorito de España.",
"exN": "Seehecht ist Spaniens Lieblingsfisch."
},
{
"t": "el bacalao",
"n": "der Kabeljau; der Stockfisch",
"pos": "n",
"g": "m",
"ex": "Bacalao a la vizcaína.",
"exN": "Stockfisch nach baskischer Art."
},
{
"t": "la sardina",
"n": "die Sardine",
"pos": "n",
"g": "f",
"ex": "Sardinas a la plancha en la playa.",
"exN": "Gegrillte Sardinen am Strand."
},
{
"t": "la trucha",
"n": "die Forelle",
"pos": "n",
"g": "f",
"ex": "Trucha con jamón, típica de Navarra.",
"exN": "Forelle mit Schinken, typisch für Navarra."
},
{
"t": "la gamba",
"n": "die Garnele (Spanien)",
"pos": "n",
"g": "f",
"ex": "Gambas al ajillo de tapa.",
"exN": "Knoblauchgarnelen als Tapa.",
"note": "Regional: Spanien"
},
{
"t": "el camarón",
"n": "die Garnele (Lateinamerika)",
"pos": "n",
"g": "m",
"ex": "Cóctel de camarón en la playa.",
"exN": "Garnelencocktail am Strand.",
"note": "Regional: Lateinamerika"
},
{
"t": "el langostino",
"n": "die Riesengarnele",
"pos": "n",
"g": "m",
"ex": "Langostinos en Navidad.",
"exN": "Riesengarnelen zu Weihnachten."
},
{
"t": "el mejillón",
"n": "die Miesmuschel",
"pos": "n",
"g": "m",
"ex": "Mejillones al vapor.",
"exN": "Gedämpfte Miesmuscheln."
},
{
"t": "la almeja",
"n": "die Venusmuschel",
"pos": "n",
"g": "f",
"ex": "Almejas a la marinera.",
"exN": "Muscheln nach Seemannsart."
},
{
"t": "el calamar",
"n": "der Tintenfisch",
"pos": "n",
"g": "m",
"ex": "Un bocadillo de calamares en Madrid.",
"exN": "Ein Tintenfischbrötchen in Madrid."
},
{
"t": "el pulpo",
"n": "der Krake",
"pos": "n",
"g": "m",
"ex": "Pulpo a la gallega con pimentón.",
"exN": "Krake nach galicischer Art mit Paprika."
},
{
"t": "la langosta",
"n": "der Hummer",
"pos": "n",
"g": "f",
"ex": "La langosta es muy cara.",
"exN": "Hummer ist sehr teuer."
},
{
"t": "el marisco",
"n": "die Meeresfrüchte",
"pos": "n",
"g": "m",
"ex": "En Galicia se come mucho marisco.",
"exN": "In Galicien isst man viele Meeresfrüchte."
},
{
"t": "la espina",
"n": "die Gräte",
"pos": "n",
"g": "f",
"ex": "Cuidado, el pescado tiene espinas.",
"exN": "Vorsicht, der Fisch hat Gräten."
},
{
"t": "la mantequilla",
"n": "die Butter",
"pos": "n",
"g": "f",
"ex": "Pan con mantequilla y mermelada.",
"exN": "Brot mit Butter und Marmelade."
},
{
"t": "la nata",
"n": "die Sahne (Spanien)",
"pos": "n",
"g": "f",
"ex": "Fresas con nata.",
"exN": "Erdbeeren mit Sahne.",
"note": "Regional: Spanien"
},
{
"t": "la crema",
"n": "die Sahne (Lateinamerika); die Creme",
"pos": "n",
"g": "f",
"ex": "Tacos con crema y queso.",
"exN": "Tacos mit Sahne und Käse.",
"note": "Regional: Lateinamerika"
},
{
"t": "el yogur",
"n": "der Joghurt",
"pos": "n",
"g": "m",
"ex": "Un yogur natural sin azúcar.",
"exN": "Ein Naturjoghurt ohne Zucker."
},
{
"t": "el queso fresco",
"n": "der Frischkäse",
"pos": "n",
"g": "m",
"ex": "Queso fresco con miel.",
"exN": "Frischkäse mit Honig."
},
{
"t": "el queso rallado",
"n": "der geriebene Käse",
"pos": "n",
"g": "m",
"ex": "Pasta con queso rallado.",
"exN": "Nudeln mit geriebenem Käse."
},
{
"t": "la leche desnatada",
"n": "die fettarme Milch",
"pos": "n",
"g": "f",
"ex": "Un café con leche desnatada.",
"exN": "Einen Kaffee mit fettarmer Milch."
},
{
"t": "la clara",
"n": "das Eiweiß",
"pos": "n",
"g": "f",
"ex": "Bate las claras a punto de nieve.",
"exN": "Schlag das Eiweiß steif."
},
{
"t": "la yema",
"n": "das Eigelb",
"pos": "n",
"g": "f",
"ex": "La mayonesa lleva yema de huevo.",
"exN": "Mayonnaise enthält Eigelb."
},
{
"t": "el huevo frito",
"n": "das Spiegelei",
"pos": "n",
"g": "m",
"ex": "Dos huevos fritos con patatas.",
"exN": "Zwei Spiegeleier mit Kartoffeln."
},
{
"t": "el huevo duro",
"n": "das hartgekochte Ei",
"pos": "n",
"g": "m",
"ex": "Un huevo duro en la ensalada.",
"exN": "Ein hartgekochtes Ei im Salat."
},
{
"t": "los huevos revueltos",
"n": "das Rührei",
"pos": "n",
"g": "m",
"ex": "Huevos revueltos para desayunar.",
"exN": "Rührei zum Frühstück."
},
{
"t": "la barra de pan",
"n": "das Baguette; das Weißbrot",
"pos": "n",
"g": "f",
"ex": "Compra una barra de pan en la panadería.",
"exN": "Kauf ein Weißbrot in der Bäckerei."
},
{
"t": "el panecillo",
"n": "das Brötchen",
"pos": "n",
"g": "m",
"ex": "Un panecillo con mantequilla.",
"exN": "Ein Brötchen mit Butter."
},
{
"t": "el bocadillo",
"n": "das belegte Brötchen (Spanien)",
"pos": "n",
"g": "m",
"ex": "Un bocadillo de tortilla para el viaje.",
"exN": "Ein Tortillabrötchen für die Reise.",
"note": "Regional: Spanien"
},
{
"t": "la torta",
"n": "das belegte Brötchen (Mex.); der Kuchen",
"pos": "n",
"g": "f",
"ex": "Una torta de jamón para llevar.",
"exN": "Ein Schinkenbrötchen zum Mitnehmen.",
"note": "Regional: Mex."
},
{
"t": "la tostada",
"n": "der Toast",
"pos": "n",
"g": "f",
"ex": "Tostada con tomate y aceite.",
"exN": "Toast mit Tomate und Öl."
},
{
"t": "la tortilla",
"n": "die Tortilla (Spanien: Omelett, Mex.: Maisfladen)",
"pos": "n",
"g": "f",
"ex": "En México la tortilla es de maíz.",
"exN": "In Mexiko ist die Tortilla aus Mais.",
"note": "Regional: Spanien"
},
{
"t": "la harina",
"n": "das Mehl",
"pos": "n",
"g": "f",
"ex": "Necesito harina para el pastel.",
"exN": "Ich brauche Mehl für den Kuchen."
},
{
"t": "la pasta",
"n": "die Nudeln",
"pos": "n",
"g": "f",
"ex": "La pasta está al dente.",
"exN": "Die Nudeln sind al dente."
},
{
"t": "los cereales",
"n": "das Müsli; die Cornflakes",
"pos": "n",
"g": "m",
"ex": "Cereales con leche por la mañana.",
"exN": "Morgens Müsli mit Milch."
},
{
"t": "la avena",
"n": "der Hafer; die Haferflocken",
"pos": "n",
"g": "f",
"ex": "Avena con fruta para desayunar.",
"exN": "Haferflocken mit Obst zum Frühstück."
},
{
"t": "los frijoles",
"n": "die Bohnen (Lateinamerika)",
"pos": "n",
"g": "m",
"ex": "Frijoles refritos con queso.",
"exN": "Bohnenmus mit Käse.",
"note": "Regional: Lateinamerika"
},
{
"t": "las judías",
"n": "die Bohnen (Spanien)",
"pos": "n",
"g": "f",
"ex": "Judías blancas con chorizo.",
"exN": "Weiße Bohnen mit Chorizo.",
"note": "Regional: Spanien"
},
{
"t": "los garbanzos",
"n": "die Kichererbsen",
"pos": "n",
"g": "m",
"ex": "El cocido madrileño lleva garbanzos.",
"exN": "Der Madrider Eintopf enthält Kichererbsen."
},
{
"t": "las lentejas",
"n": "die Linsen",
"pos": "n",
"g": "f",
"ex": "Lentejas los lunes, como en casa.",
"exN": "Montags Linsen, wie zu Hause."
},
{
"t": "la nuez",
"n": "die Walnuss; die Nuss",
"pos": "n",
"g": "f",
"ex": "Una ensalada con nueces.",
"exN": "Ein Salat mit Walnüssen."
},
{
"t": "la almendra",
"n": "die Mandel",
"pos": "n",
"g": "f",
"ex": "El turrón se hace con almendras.",
"exN": "Turrón macht man aus Mandeln."
},
{
"t": "el cacahuete",
"n": "die Erdnuss (Spanien)",
"pos": "n",
"g": "m",
"ex": "Unos cacahuetes con la cerveza.",
"exN": "Ein paar Erdnüsse zum Bier.",
"note": "Regional: Spanien"
},
{
"t": "el cacahuate",
"n": "die Erdnuss (Mex.)",
"pos": "n",
"g": "m",
"ex": "Dulce de cacahuate.",
"exN": "Erdnusssüßigkeit.",
"note": "Regional: Mex."
},
{
"t": "el café",
"n": "der Kaffee",
"pos": "n",
"g": "m",
"ex": "Un café solo, por favor.",
"exN": "Einen Espresso, bitte."
},
{
"t": "el café con leche",
"n": "der Milchkaffee",
"pos": "n",
"g": "m",
"ex": "Desayuno un café con leche.",
"exN": "Ich frühstücke einen Milchkaffee."
},
{
"t": "el cortado",
"n": "der Espresso mit etwas Milch",
"pos": "n",
"g": "m",
"ex": "Un cortado después de comer.",
"exN": "Ein Cortado nach dem Essen."
},
{
"t": "el zumo",
"n": "der Saft (Spanien)",
"pos": "n",
"g": "m",
"ex": "Un zumo de naranja natural.",
"exN": "Ein frisch gepresster Orangensaft.",
"note": "Regional: Spanien"
},
{
"t": "el jugo",
"n": "der Saft (Lateinamerika)",
"pos": "n",
"g": "m",
"ex": "Un jugo de mango, por favor.",
"exN": "Einen Mangosaft, bitte.",
"note": "Regional: Lateinamerika"
},
{
"t": "el agua con gas",
"n": "das Mineralwasser mit Kohlensäure",
"pos": "n",
"g": "m",
"ex": "¿Agua con gas o sin gas?",
"exN": "Wasser mit oder ohne Kohlensäure?"
},
{
"t": "el refresco",
"n": "die Limonade; das Erfrischungsgetränk",
"pos": "n",
"g": "m",
"ex": "Los niños piden un refresco.",
"exN": "Die Kinder bestellen eine Limo."
},
{
"t": "el vino tinto",
"n": "der Rotwein",
"pos": "n",
"g": "m",
"ex": "Una copa de vino tinto.",
"exN": "Ein Glas Rotwein."
},
{
"t": "el vino blanco",
"n": "der Weißwein",
"pos": "n",
"g": "m",
"ex": "El vino blanco va bien con pescado.",
"exN": "Weißwein passt gut zu Fisch."
},
{
"t": "la caña",
"n": "das kleine Bier vom Fass (Spanien)",
"pos": "n",
"g": "f",
"ex": "Una caña bien fría.",
"exN": "Ein schön kaltes kleines Bier.",
"note": "Regional: Spanien"
},
{
"t": "la sangría",
"n": "die Sangria",
"pos": "n",
"g": "f",
"ex": "La sangría es para los turistas.",
"exN": "Sangria ist für die Touristen."
},
{
"t": "el agua fresca",
"n": "das Fruchtwasser (Mex.)",
"pos": "n",
"g": "f",
"ex": "Un agua fresca de jamaica.",
"exN": "Ein Hibiskus-Fruchtwasser.",
"note": "Regional: Mex."
},
{
"t": "el chocolate caliente",
"n": "die heiße Schokolade",
"pos": "n",
"g": "m",
"ex": "Churros con chocolate caliente.",
"exN": "Churros mit heißer Schokolade."
},
{
"t": "la botella",
"n": "die Flasche",
"pos": "n",
"g": "f",
"ex": "Una botella de agua, por favor.",
"exN": "Eine Flasche Wasser, bitte."
},
{
"t": "el vaso",
"n": "das Glas (Trinkglas)",
"pos": "n",
"g": "m",
"ex": "Un vaso de agua.",
"exN": "Ein Glas Wasser."
},
{
"t": "la copa",
"n": "das Weinglas; der Drink",
"pos": "n",
"g": "f",
"ex": "Vamos a tomar una copa.",
"exN": "Lass uns etwas trinken gehen."
},
{
"t": "el hielo",
"n": "das Eis (Würfel)",
"pos": "n",
"g": "m",
"ex": "Con mucho hielo, por favor.",
"exN": "Mit viel Eis, bitte."
},
{
"t": "el postre",
"n": "die Nachspeise",
"pos": "n",
"g": "m",
"ex": "¿Qué hay de postre?",
"exN": "Was gibt es zum Nachtisch?"
},
{
"t": "el pastel",
"n": "der Kuchen",
"pos": "n",
"g": "m",
"ex": "Un pastel de cumpleaños.",
"exN": "Ein Geburtstagskuchen."
},
{
"t": "la galleta",
"n": "der Keks",
"pos": "n",
"g": "f",
"ex": "Galletas con leche.",
"exN": "Kekse mit Milch."
},
{
"t": "el helado",
"n": "das Eis (Speiseeis)",
"pos": "n",
"g": "m",
"ex": "Un helado de chocolate.",
"exN": "Ein Schokoladeneis."
},
{
"t": "el chocolate",
"n": "die Schokolade",
"pos": "n",
"g": "m",
"ex": "Me encanta el chocolate negro.",
"exN": "Ich liebe dunkle Schokolade."
},
{
"t": "el caramelo",
"n": "das Bonbon",
"pos": "n",
"g": "m",
"ex": "Los niños quieren caramelos.",
"exN": "Die Kinder wollen Bonbons."
},
{
"t": "el dulce",
"n": "die Süßigkeit",
"pos": "n",
"g": "m",
"ex": "En México hay dulces de tamarindo.",
"exN": "In Mexiko gibt es Tamarindensüßigkeiten."
},
{
"t": "la miel",
"n": "der Honig",
"pos": "n",
"g": "f",
"ex": "Té con miel y limón.",
"exN": "Tee mit Honig und Zitrone."
},
{
"t": "la mermelada",
"n": "die Marmelade",
"pos": "n",
"g": "f",
"ex": "Mermelada de fresa.",
"exN": "Erdbeermarmelade."
},
{
"t": "el flan",
"n": "der Karamellpudding",
"pos": "n",
"g": "m",
"ex": "El flan es el postre clásico.",
"exN": "Flan ist die klassische Nachspeise."
},
{
"t": "el arroz con leche",
"n": "der Milchreis",
"pos": "n",
"g": "m",
"ex": "La abuela hace arroz con leche.",
"exN": "Oma macht Milchreis."
},
{
"t": "los churros",
"n": "die Churros (Spritzgebäck)",
"pos": "n",
"g": "m",
"ex": "Churros con chocolate el domingo.",
"exN": "Sonntags Churros mit Schokolade."
},
{
"t": "el turrón",
"n": "der Turrón (Mandelnougat)",
"pos": "n",
"g": "m",
"ex": "En Navidad comemos turrón.",
"exN": "An Weihnachten essen wir Turrón."
},
{
"t": "el pan dulce",
"n": "das süße Gebäck (Mex.)",
"pos": "n",
"g": "m",
"ex": "Pan dulce con café por la tarde.",
"exN": "Nachmittags süßes Gebäck mit Kaffee.",
"note": "Regional: Mex."
},
{
"t": "dulce",
"n": "süß",
"pos": "adj",
"ex": "Este postre es demasiado dulce.",
"exN": "Diese Nachspeise ist zu süß."
},
{
"t": "freír",
"n": "frittieren; braten",
"pos": "v",
"ex": "Fríe las patatas en aceite.",
"exN": "Frittiere die Kartoffeln in Öl."
},
{
"t": "hervir",
"n": "kochen (Wasser)",
"pos": "v",
"ex": "Espera a que hierva el agua.",
"exN": "Warte, bis das Wasser kocht."
},
{
"t": "asar",
"n": "braten; grillen",
"pos": "v",
"ex": "Vamos a asar carne en el jardín.",
"exN": "Wir grillen Fleisch im Garten."
},
{
"t": "hornear",
"n": "backen",
"pos": "v",
"ex": "Hornea el pastel cuarenta minutos.",
"exN": "Back den Kuchen vierzig Minuten."
},
{
"t": "cortar",
"n": "schneiden",
"pos": "v",
"ex": "Corta la cebolla en trozos.",
"exN": "Schneide die Zwiebel in Stücke."
},
{
"t": "picar",
"n": "hacken; scharf sein",
"pos": "v",
"ex": "Pica el ajo muy fino.",
"exN": "Hacke den Knoblauch sehr fein."
},
{
"t": "pelar",
"n": "schälen",
"pos": "v",
"ex": "Pela las patatas.",
"exN": "Schäl die Kartoffeln."
},
{
"t": "mezclar",
"n": "mischen; verrühren",
"pos": "v",
"ex": "Mezcla la harina con los huevos.",
"exN": "Verrühre das Mehl mit den Eiern."
},
{
"t": "batir",
"n": "(Eier, Sahne) schlagen; verquirlen",
"pos": "v",
"ex": "Bate los huevos para la tortilla.",
"exN": "Verquirle die Eier für die Tortilla."
},
{
"t": "añadir",
"n": "hinzufügen",
"pos": "v",
"ex": "Añade un poco de sal.",
"exN": "Füge etwas Salz hinzu."
},
{
"t": "probar",
"n": "probieren",
"pos": "v",
"ex": "¿Quieres probar la sopa?",
"exN": "Willst du die Suppe probieren?"
},
{
"t": "calentar",
"n": "erhitzen; aufwärmen",
"pos": "v",
"ex": "Calienta la leche.",
"exN": "Mach die Milch warm."
},
{
"t": "la sartén",
"n": "die Pfanne",
"pos": "n",
"g": "f",
"ex": "Pon aceite en la sartén.",
"exN": "Gib Öl in die Pfanne."
},
{
"t": "la olla",
"n": "der Kochtopf",
"pos": "n",
"g": "f",
"ex": "La olla está en el fuego.",
"exN": "Der Topf steht auf dem Herd."
},
{
"t": "el horno",
"n": "der Backofen",
"pos": "n",
"g": "m",
"ex": "El pollo está en el horno.",
"exN": "Das Hähnchen ist im Ofen."
},
{
"t": "el cuchillo",
"n": "das Messer",
"pos": "n",
"g": "m",
"ex": "Este cuchillo no corta.",
"exN": "Dieses Messer schneidet nicht."
},
{
"t": "el tenedor",
"n": "die Gabel",
"pos": "n",
"g": "m",
"ex": "Me falta un tenedor.",
"exN": "Mir fehlt eine Gabel."
},
{
"t": "la cuchara",
"n": "der Löffel",
"pos": "n",
"g": "f",
"ex": "Una cuchara para la sopa.",
"exN": "Einen Löffel für die Suppe."
},
{
"t": "el plato",
"n": "der Teller; das Gericht",
"pos": "n",
"g": "m",
"ex": "Un plato de sopa caliente.",
"exN": "Ein Teller heiße Suppe."
},
{
"t": "la receta",
"n": "das Rezept",
"pos": "n",
"g": "f",
"ex": "Es la receta de mi abuela.",
"exN": "Das ist das Rezept meiner Oma."
},
{
"t": "el ingrediente",
"n": "die Zutat",
"pos": "n",
"g": "m",
"ex": "¿Tienes todos los ingredientes?",
"exN": "Hast du alle Zutaten?"
},
{
"t": "la nevera",
"n": "der Kühlschrank (Spanien)",
"pos": "n",
"g": "f",
"ex": "La leche está en la nevera.",
"exN": "Die Milch ist im Kühlschrank.",
"note": "Regional: Spanien"
},
{
"t": "el refrigerador",
"n": "der Kühlschrank (Lateinamerika)",
"pos": "n",
"g": "m",
"ex": "Guarda la fruta en el refrigerador.",
"exN": "Leg das Obst in den Kühlschrank.",
"note": "Regional: Lateinamerika"
},
{
"t": "el kilo",
"n": "das Kilo",
"pos": "n",
"g": "m",
"ex": "Un kilo de tomates, por favor.",
"exN": "Ein Kilo Tomaten, bitte."
},
{
"t": "el trozo",
"n": "das Stück",
"pos": "n",
"g": "m",
"ex": "Un trozo de pastel.",
"exN": "Ein Stück Kuchen."
},
{
"t": "la lata",
"n": "die Dose",
"pos": "n",
"g": "f",
"ex": "Una lata de atún.",
"exN": "Eine Dose Thunfisch."
}
]
},
{
"id": "politik",
"name": "Politik & Gesellschaft",
"words": [
{
"t": "el gobierno",
"n": "die Regierung",
"pos": "n",
"ex": "El gobierno anunció nuevas medidas.",
"exN": "Die Regierung kündigte neue Maßnahmen an.",
"g": "m"
},
{
"t": "las elecciones",
"n": "die Wahlen",
"pos": "n",
"ex": "Las elecciones son en mayo.",
"exN": "Die Wahlen sind im Mai.",
"g": "f"
},
{
"t": "votar",
"n": "wählen (bei einer Wahl); abstimmen",
"pos": "v",
"ex": "Mañana vamos a votar.",
"exN": "Morgen gehen wir wählen."
},
{
"t": "el partido",
"n": "die Partei; das Spiel",
"pos": "n",
"ex": "Es el partido más votado.",
"exN": "Es ist die Partei mit den meisten Stimmen.",
"g": "m"
},
{
"t": "la ley",
"n": "das Gesetz",
"pos": "n",
"ex": "El parlamento aprobó la ley.",
"exN": "Das Parlament hat das Gesetz verabschiedet.",
"g": "f"
},
{
"t": "el derecho",
"n": "das Recht",
"pos": "n",
"ex": "Es un derecho fundamental.",
"exN": "Das ist ein Grundrecht.",
"g": "m"
},
{
"t": "la sociedad",
"n": "die Gesellschaft",
"pos": "n",
"ex": "Es un problema de toda la sociedad.",
"exN": "Das ist ein Problem der ganzen Gesellschaft.",
"g": "f"
},
{
"t": "la crisis",
"n": "die Krise",
"pos": "n",
"ex": "La crisis económica afecta a todos.",
"exN": "Die Wirtschaftskrise betrifft alle.",
"g": "f"
},
{
"t": "la guerra",
"n": "der Krieg",
"pos": "n",
"ex": "La guerra duró tres años.",
"exN": "Der Krieg dauerte drei Jahre.",
"g": "f"
},
{
"t": "la paz",
"n": "der Frieden",
"pos": "n",
"ex": "Todos queremos la paz.",
"exN": "Wir alle wollen Frieden.",
"g": "f"
},
{
"t": "el ciudadano",
"n": "der Bürger",
"pos": "n",
"ex": "Los ciudadanos protestan en la calle.",
"exN": "Die Bürger protestieren auf der Straße.",
"g": "m"
},
{
"t": "la manifestación",
"n": "die Demonstration",
"pos": "n",
"ex": "Hubo una gran manifestación en Madrid.",
"exN": "Es gab eine große Demonstration in Madrid.",
"g": "f"
},
{
"t": "el presidente",
"n": "der Präsident",
"pos": "n",
"ex": "El presidente dio un discurso.",
"exN": "Der Präsident hielt eine Rede.",
"g": "m"
},
{
"t": "el ministro",
"n": "der Minister",
"pos": "n",
"ex": "La ministra de Sanidad habló hoy.",
"exN": "Die Gesundheitsministerin sprach heute.",
"g": "m"
},
{
"t": "la salud",
"n": "die Gesundheit",
"pos": "n",
"ex": "La salud es lo más importante.",
"exN": "Gesundheit ist das Wichtigste.",
"g": "f"
},
{
"t": "la vacuna",
"n": "der Impfstoff; die Impfung",
"pos": "n",
"ex": "La vacuna está disponible para todos.",
"exN": "Der Impfstoff ist für alle verfügbar.",
"g": "f"
},
{
"t": "la pobreza",
"n": "die Armut",
"pos": "n",
"ex": "La pobreza ha aumentado.",
"exN": "Die Armut hat zugenommen.",
"g": "f"
},
{
"t": "la desigualdad",
"n": "die Ungleichheit",
"pos": "n",
"ex": "La desigualdad es un gran problema.",
"exN": "Ungleichheit ist ein großes Problem.",
"g": "f"
},
{
"t": "apoyar",
"n": "unterstützen",
"pos": "v",
"ex": "Muchos apoyan la propuesta.",
"exN": "Viele unterstützen den Vorschlag."
},
{
"t": "exigir",
"n": "fordern; verlangen",
"pos": "v",
"ex": "Los trabajadores exigen mejores sueldos.",
"exN": "Die Arbeiter fordern bessere Löhne."
}
]
},
{
"id": "medien",
"name": "Medien & Kultur",
"words": [
{
"t": "el periódico",
"n": "die Zeitung",
"pos": "n",
"ex": "Leo el periódico cada mañana.",
"exN": "Ich lese jeden Morgen die Zeitung.",
"g": "m"
},
{
"t": "la noticia",
"n": "die Nachricht (Neuigkeit)",
"pos": "n",
"ex": "¿Has visto la noticia?",
"exN": "Hast du die Nachricht gesehen?",
"g": "f"
},
{
"t": "el periodista",
"n": "der Journalist",
"pos": "n",
"ex": "La periodista hizo una entrevista.",
"exN": "Die Journalistin hat ein Interview geführt.",
"g": "m"
},
{
"t": "la entrevista",
"n": "das Interview",
"pos": "n",
"ex": "La entrevista sale mañana.",
"exN": "Das Interview erscheint morgen.",
"g": "f"
},
{
"t": "el artículo",
"n": "der Artikel",
"pos": "n",
"ex": "Escribí un artículo sobre vacunas.",
"exN": "Ich habe einen Artikel über Impfstoffe geschrieben.",
"g": "m"
},
{
"t": "la fuente",
"n": "die Quelle; der Brunnen",
"pos": "n",
"ex": "¿Cuál es la fuente de esta información?",
"exN": "Was ist die Quelle dieser Information?",
"g": "f"
},
{
"t": "investigar",
"n": "recherchieren; forschen",
"pos": "v",
"ex": "Estoy investigando un tema nuevo.",
"exN": "Ich recherchiere zu einem neuen Thema."
},
{
"t": "publicar",
"n": "veröffentlichen",
"pos": "v",
"ex": "Van a publicar el libro en marzo.",
"exN": "Sie veröffentlichen das Buch im März."
},
{
"t": "la película",
"n": "der Film",
"pos": "n",
"ex": "Vimos una película española.",
"exN": "Wir haben einen spanischen Film gesehen.",
"g": "f"
},
{
"t": "el actor",
"n": "der Schauspieler",
"pos": "n",
"ex": "El actor ganó un premio.",
"exN": "Der Schauspieler hat einen Preis gewonnen.",
"g": "m"
},
{
"t": "la obra",
"n": "das Werk; das Theaterstück",
"pos": "n",
"ex": "La obra de teatro fue un éxito.",
"exN": "Das Theaterstück war ein Erfolg.",
"g": "f"
},
{
"t": "el escenario",
"n": "die Bühne",
"pos": "n",
"ex": "Los actores salen al escenario.",
"exN": "Die Schauspieler kommen auf die Bühne.",
"g": "m"
},
{
"t": "el estreno",
"n": "die Premiere",
"pos": "n",
"ex": "El estreno es el viernes.",
"exN": "Die Premiere ist am Freitag.",
"g": "m"
},
{
"t": "la serie",
"n": "die Serie",
"pos": "n",
"ex": "Estoy viendo una serie muy buena.",
"exN": "Ich schaue gerade eine sehr gute Serie.",
"g": "f"
},
{
"t": "el podcast",
"n": "der Podcast",
"pos": "n",
"ex": "Escucho un podcast en español.",
"exN": "Ich höre einen Podcast auf Spanisch.",
"g": "m"
},
{
"t": "la pantalla",
"n": "der Bildschirm; die Leinwand",
"pos": "n",
"ex": "La pantalla es muy pequeña.",
"exN": "Der Bildschirm ist sehr klein.",
"g": "f"
},
{
"t": "el titular",
"n": "die Schlagzeile",
"pos": "n",
"ex": "El titular es muy exagerado.",
"exN": "Die Schlagzeile ist sehr übertrieben.",
"g": "m"
},
{
"t": "la portada",
"n": "die Titelseite",
"pos": "n",
"ex": "La noticia sale en portada.",
"exN": "Die Nachricht steht auf der Titelseite.",
"g": "f"
},
{
"t": "emitir",
"n": "senden; ausstrahlen",
"pos": "v",
"ex": "El programa se emite a las diez.",
"exN": "Die Sendung läuft um zehn."
},
{
"t": "el público",
"n": "das Publikum",
"pos": "n",
"ex": "El público aplaudió mucho.",
"exN": "Das Publikum hat viel geklatscht.",
"g": "m"
}
]
}
],
  deck: [
{
"t": "de",
"n": "von; aus",
"pos": "prep",
"ex": "Soy de Alemania.",
"exN": "Ich bin aus Deutschland."
},
{
"t": "que",
"n": "dass; der/die/das (Relativ)",
"pos": "conj",
"note": "Fragewort „was“ = qué.",
"ex": "Creo que tienes razón.",
"exN": "Ich glaube, dass du recht hast."
},
{
"t": "y",
"n": "und",
"pos": "conj",
"ex": "Pan y agua, por favor.",
"exN": "Brot und Wasser, bitte."
},
{
"t": "a",
"n": "zu; nach; an",
"pos": "prep",
"ex": "Mañana voy a Madrid.",
"exN": "Morgen fahre ich nach Madrid."
},
{
"t": "en",
"n": "in; auf",
"pos": "prep",
"ex": "Vivo en una ciudad pequeña.",
"exN": "Ich wohne in einer kleinen Stadt."
},
{
"t": "un / una",
"n": "ein (m) / eine (f)",
"pos": "art",
"ex": "Tengo un hermano y una hermana.",
"exN": "Ich habe einen Bruder und eine Schwester."
},
{
"t": "ser",
"n": "sein (Wesen, dauerhaft)",
"pos": "v",
"note": "Wer/was jemand ist: Soy alemán. Soy alto.",
"ex": "Mi madre es médica.",
"exN": "Meine Mutter ist Ärztin."
},
{
"t": "no",
"n": "nicht; nein",
"pos": "adv",
"ex": "No hablo francés.",
"exN": "Ich spreche kein Französisch."
},
{
"t": "haber",
"n": "haben / es gibt",
"pos": "v",
"note": "Hilfsverb: he comido = ich habe gegessen. hay = es gibt. Besitzen = tener.",
"ex": "Hay un café en la esquina.",
"exN": "Es gibt ein Café an der Ecke."
},
{
"t": "por",
"n": "durch; wegen; für (Grund)",
"pos": "prep",
"note": "Grund, Weg, Austausch: gracias por todo. Zweck/Empfänger = para.",
"ex": "Gracias por tu ayuda.",
"exN": "Danke für deine Hilfe."
},
{
"t": "con",
"n": "mit",
"pos": "prep",
"ex": "Café con leche, por favor.",
"exN": "Kaffee mit Milch, bitte."
},
{
"t": "para",
"n": "für (Zweck, Empfänger); um zu",
"pos": "prep",
"note": "Es para ti. Grund = por.",
"ex": "Este regalo es para ti.",
"exN": "Dieses Geschenk ist für dich."
},
{
"t": "como",
"n": "wie (Vergleich)",
"pos": "conj",
"note": "Ohne Akzent. Fragewort = cómo.",
"ex": "Duerme como un niño.",
"exN": "Er schläft wie ein Kind."
},
{
"t": "estar",
"n": "sein (Zustand, Ort)",
"pos": "v",
"note": "Wie/wo jemand ist: Estoy cansado. Estoy en casa.",
"ex": "Estoy cansado hoy.",
"exN": "Ich bin heute müde."
},
{
"t": "tener",
"n": "haben (besitzen)",
"pos": "v",
"note": "Tengo un perro = Ich habe einen Hund. Hilfsverb ist haber.",
"ex": "Tengo dos gatos.",
"exN": "Ich habe zwei Katzen."
},
{
"t": "todo / toda",
"n": "ganz (m / f); alles",
"pos": "pron",
"ex": "Todo está bien.",
"exN": "Alles ist gut."
},
{
"t": "pero",
"n": "aber",
"pos": "conj",
"note": "Mit einem r. perro = Hund.",
"ex": "Es caro, pero es bueno.",
"exN": "Es ist teuer, aber gut."
},
{
"t": "más",
"n": "mehr",
"pos": "adv",
"ex": "Quiero más agua.",
"exN": "Ich möchte mehr Wasser."
},
{
"t": "hacer",
"n": "machen; tun",
"pos": "v",
"ex": "¿Qué haces mañana?",
"exN": "Was machst du morgen?"
},
{
"t": "o",
"n": "oder",
"pos": "conj",
"ex": "¿Té o café?",
"exN": "Tee oder Kaffee?"
},
{
"t": "poder",
"n": "können (fähig sein, dürfen)",
"pos": "v",
"note": "¿Puedo entrar? Gelernt können (z. B. schwimmen) = saber.",
"ex": "¿Puedo abrir la ventana?",
"exN": "Darf ich das Fenster öffnen?"
},
{
"t": "decir",
"n": "sagen",
"pos": "v",
"ex": "¿Qué dice el médico?",
"exN": "Was sagt der Arzt?"
},
{
"t": "este / esta",
"n": "dieser (m) / diese (f)",
"pos": "pron",
"ex": "Esta casa es muy bonita.",
"exN": "Dieses Haus ist sehr schön."
},
{
"t": "ir",
"n": "gehen; fahren (hin)",
"pos": "v",
"ex": "Vamos a la playa.",
"exN": "Wir gehen zum Strand."
},
{
"t": "otro / otra",
"n": "anderer (m) / andere (f)",
"pos": "adj",
"note": "Nie \"un otro\": otro libro = ein anderes Buch.",
"ex": "Quiero otro café.",
"exN": "Ich möchte noch einen Kaffee."
},
{
"t": "si",
"n": "wenn (Bedingung); ob",
"pos": "conj",
"note": "Ohne Akzent. sí = ja. Zeitlich „wenn“ = cuando.",
"ex": "Si llueve, me quedo en casa.",
"exN": "Wenn es regnet, bleibe ich zu Hause."
},
{
"t": "ya",
"n": "schon",
"pos": "adv",
"ex": "Ya he comido.",
"exN": "Ich habe schon gegessen."
},
{
"t": "ver",
"n": "sehen",
"pos": "v",
"ex": "¿Ves el mar desde aquí?",
"exN": "Siehst du das Meer von hier?"
},
{
"t": "porque",
"n": "weil",
"pos": "conj",
"note": "Zusammen, ohne Akzent. por qué = warum.",
"ex": "Estudio español porque me gusta.",
"exN": "Ich lerne Spanisch, weil es mir gefällt."
},
{
"t": "dar",
"n": "geben",
"pos": "v",
"ex": "Te doy mi número.",
"exN": "Ich gebe dir meine Nummer."
},
{
"t": "cuando",
"n": "wenn (zeitlich); als",
"pos": "conj",
"note": "Bedingung „wenn“ = si.",
"ex": "Cuando llego a casa, cocino.",
"exN": "Wenn ich nach Hause komme, koche ich."
},
{
"t": "él",
"n": "er",
"pos": "pron",
"note": "Mit Akzent. el = der.",
"ex": "Él trabaja en un banco.",
"exN": "Er arbeitet in einer Bank."
},
{
"t": "muy",
"n": "sehr",
"pos": "adv",
"ex": "La sopa está muy caliente.",
"exN": "Die Suppe ist sehr heiß."
},
{
"t": "sin",
"n": "ohne",
"pos": "prep",
"ex": "Un café sin azúcar.",
"exN": "Einen Kaffee ohne Zucker."
},
{
"t": "la vez",
"n": "das Mal",
"pos": "n",
"g": "f",
"note": "Plural: las veces.",
"ex": "La próxima vez pago yo.",
"exN": "Nächstes Mal zahle ich."
},
{
"t": "mucho / mucha",
"n": "viel (m / f)",
"pos": "adj",
"ex": "Hace mucho calor.",
"exN": "Es ist sehr heiß."
},
{
"t": "saber",
"n": "wissen; können (gelernt)",
"pos": "v",
"note": "Fakten wissen oder etwas gelernt haben: Sé nadar. Personen/Orte kennen = conocer.",
"ex": "No sé dónde está.",
"exN": "Ich weiß nicht, wo er ist."
},
{
"t": "qué",
"n": "was (Frage)",
"pos": "pron",
"note": "Mit Akzent. que = dass.",
"ex": "¿Qué quieres comer?",
"exN": "Was möchtest du essen?"
},
{
"t": "sobre",
"n": "über",
"pos": "prep",
"ex": "El libro está sobre la mesa.",
"exN": "Das Buch liegt auf dem Tisch."
},
{
"t": "mi",
"n": "mein",
"pos": "pron",
"note": "Ohne Akzent. mí = mich (nach Präposition).",
"ex": "Mi casa es tu casa.",
"exN": "Mein Haus ist dein Haus."
},
{
"t": "yo",
"n": "ich",
"pos": "pron",
"ex": "Yo me llamo Kai.",
"exN": "Ich heiße Kai."
},
{
"t": "también",
"n": "auch",
"pos": "adv",
"ex": "Yo también quiero ir.",
"exN": "Ich will auch mitkommen."
},
{
"t": "hasta",
"n": "bis",
"pos": "prep",
"ex": "¡Hasta mañana!",
"exN": "Bis morgen!"
},
{
"t": "el año",
"n": "das Jahr",
"pos": "n",
"g": "m",
"note": "Mit ñ! ano heißt etwas ganz anderes.",
"ex": "El año que viene voy a España.",
"exN": "Nächstes Jahr fahre ich nach Spanien."
},
{
"t": "dos",
"n": "zwei",
"pos": "num",
"ex": "Tengo dos hijos.",
"exN": "Ich habe zwei Kinder."
},
{
"t": "querer",
"n": "wollen; lieben",
"pos": "v",
"ex": "Quiero aprender español.",
"exN": "Ich will Spanisch lernen."
},
{
"t": "entre",
"n": "zwischen",
"pos": "prep",
"ex": "La farmacia está entre el banco y el bar.",
"exN": "Die Apotheke ist zwischen der Bank und der Bar."
},
{
"t": "así",
"n": "so (auf diese Weise)",
"pos": "adv",
"note": "Así es. Vor Adjektiv = tan.",
"ex": "Así no funciona.",
"exN": "So funktioniert das nicht."
},
{
"t": "primero / primera",
"n": "erster (m) / erste (f)",
"pos": "adj",
"ex": "Es mi primer viaje a México.",
"exN": "Es ist meine erste Reise nach Mexiko."
},
{
"t": "desde",
"n": "seit; von",
"pos": "prep",
"ex": "Vivo aquí desde 2020.",
"exN": "Ich wohne seit 2020 hier."
},
{
"t": "grande",
"n": "groß (Größe)",
"pos": "adj",
"note": "Körpergröße = alto.",
"ex": "Madrid es una ciudad grande.",
"exN": "Madrid ist eine große Stadt."
},
{
"t": "llegar",
"n": "ankommen",
"pos": "v",
"ex": "El tren llega a las ocho.",
"exN": "Der Zug kommt um acht an."
},
{
"t": "pasar",
"n": "passieren; verbringen",
"pos": "v",
"ex": "¿Qué pasa?",
"exN": "Was ist los?"
},
{
"t": "el tiempo",
"n": "die Zeit; das Wetter",
"pos": "n",
"g": "m",
"ex": "Hoy hace buen tiempo.",
"exN": "Heute ist schönes Wetter."
},
{
"t": "ella",
"n": "sie (Einzahl)",
"pos": "pron",
"note": "Einzahl: sie (eine Frau).",
"ex": "Ella habla tres idiomas.",
"exN": "Sie spricht drei Sprachen."
},
{
"t": "sí",
"n": "ja",
"pos": "adv",
"note": "Mit Akzent. si = wenn.",
"ex": "Sí, claro.",
"exN": "Ja, natürlich."
},
{
"t": "el día",
"n": "der Tag",
"pos": "n",
"g": "m",
"note": "Endet auf -a, ist aber maskulin.",
"ex": "Hoy es un buen día.",
"exN": "Heute ist ein guter Tag."
},
{
"t": "bien",
"n": "gut (Adverb)",
"pos": "adv",
"note": "Estoy bien. Adjektiv = bueno.",
"ex": "Estoy bien, gracias.",
"exN": "Mir geht es gut, danke."
},
{
"t": "poco / poca",
"n": "wenig (m / f)",
"pos": "adj",
"ex": "Hablo un poco de español.",
"exN": "Ich spreche ein bisschen Spanisch."
},
{
"t": "deber",
"n": "müssen; sollen",
"pos": "v",
"ex": "Debes descansar.",
"exN": "Du solltest dich ausruhen."
},
{
"t": "entonces",
"n": "dann (in dem Fall); also",
"pos": "adv",
"ex": "Entonces, ¿vienes o no?",
"exN": "Also, kommst du oder nicht?"
},
{
"t": "poner",
"n": "setzen; stellen; legen",
"pos": "v",
"ex": "Pon la leche en la nevera.",
"exN": "Stell die Milch in den Kühlschrank."
},
{
"t": "la cosa",
"n": "die Sache; das Ding",
"pos": "n",
"g": "f",
"ex": "Tengo muchas cosas que hacer.",
"exN": "Ich habe viel zu tun."
},
{
"t": "el hombre",
"n": "der Mann; der Mensch",
"pos": "n",
"g": "m",
"ex": "Ese hombre es mi vecino.",
"exN": "Dieser Mann ist mein Nachbar."
},
{
"t": "nuestro / nuestra",
"n": "unser (m) / unsere (f)",
"pos": "pron",
"ex": "Nuestro piso es pequeño.",
"exN": "Unsere Wohnung ist klein."
},
{
"t": "tan",
"n": "so (+ Adjektiv)",
"pos": "adv",
"note": "tan grande = so groß. „auf diese Weise“ = así.",
"ex": "¡Eres tan amable!",
"exN": "Du bist so nett!"
},
{
"t": "donde",
"n": "wo (im Relativsatz)",
"pos": "adv",
"note": "la casa donde vivo. Fragewort = dónde.",
"ex": "Esta es la casa donde vivo.",
"exN": "Das ist das Haus, in dem ich wohne."
},
{
"t": "ahora",
"n": "jetzt",
"pos": "adv",
"ex": "Ahora no tengo tiempo.",
"exN": "Jetzt habe ich keine Zeit."
},
{
"t": "después",
"n": "danach; nachher",
"pos": "adv",
"ex": "Después de comer, duermo la siesta.",
"exN": "Nach dem Essen mache ich Siesta."
},
{
"t": "la vida",
"n": "das Leben",
"pos": "n",
"g": "f",
"ex": "La vida es bella.",
"exN": "Das Leben ist schön."
},
{
"t": "siempre",
"n": "immer",
"pos": "adv",
"ex": "Siempre bebo café por la mañana.",
"exN": "Morgens trinke ich immer Kaffee."
},
{
"t": "creer",
"n": "glauben",
"pos": "v",
"ex": "Creo que va a llover.",
"exN": "Ich glaube, es wird regnen."
},
{
"t": "hablar",
"n": "sprechen",
"pos": "v",
"ex": "¿Hablas inglés?",
"exN": "Sprichst du Englisch?"
},
{
"t": "llevar",
"n": "tragen; (mit)bringen",
"pos": "v",
"ex": "Llevo un paraguas.",
"exN": "Ich habe einen Regenschirm dabei."
},
{
"t": "nada",
"n": "nichts",
"pos": "pron",
"ex": "No pasa nada.",
"exN": "Macht nichts."
},
{
"t": "cada",
"n": "jeder; jede; jedes",
"pos": "adj",
"ex": "Voy al gimnasio cada día.",
"exN": "Ich gehe jeden Tag ins Fitnessstudio."
},
{
"t": "menos",
"n": "weniger",
"pos": "adv",
"ex": "Hoy hace menos frío.",
"exN": "Heute ist es weniger kalt."
},
{
"t": "nuevo / nueva",
"n": "neu (m / f)",
"pos": "adj",
"ex": "Tengo un móvil nuevo.",
"exN": "Ich habe ein neues Handy."
},
{
"t": "encontrar",
"n": "finden",
"pos": "v",
"ex": "No encuentro mis llaves.",
"exN": "Ich finde meine Schlüssel nicht."
},
{
"t": "algo",
"n": "etwas",
"pos": "pron",
"ex": "¿Quieres algo de beber?",
"exN": "Möchtest du etwas trinken?"
},
{
"t": "solo",
"n": "nur; allein",
"pos": "adv",
"ex": "Solo quiero un café.",
"exN": "Ich möchte nur einen Kaffee."
},
{
"t": "pensar",
"n": "denken",
"pos": "v",
"ex": "¿Qué piensas?",
"exN": "Was denkst du?"
},
{
"t": "la casa",
"n": "das Haus",
"pos": "n",
"g": "f",
"ex": "Vuelvo a casa a las seis.",
"exN": "Ich komme um sechs nach Hause."
},
{
"t": "el mundo",
"n": "die Welt",
"pos": "n",
"g": "m",
"ex": "Quiero viajar por todo el mundo.",
"exN": "Ich möchte um die ganze Welt reisen."
},
{
"t": "el país",
"n": "das Land (Staat)",
"pos": "n",
"g": "m",
"note": "Mit Akzent auf dem í. Boden/Erde = la tierra.",
"ex": "España es un país muy bonito.",
"exN": "Spanien ist ein sehr schönes Land."
},
{
"t": "tres",
"n": "drei",
"pos": "num",
"ex": "Son las tres.",
"exN": "Es ist drei Uhr."
},
{
"t": "salir",
"n": "ausgehen; hinausgehen",
"pos": "v",
"ex": "Salgo de casa a las ocho.",
"exN": "Ich gehe um acht aus dem Haus."
},
{
"t": "volver",
"n": "zurückkommen",
"pos": "v",
"ex": "¿Cuándo vuelves?",
"exN": "Wann kommst du zurück?"
},
{
"t": "tomar",
"n": "nehmen; (etwas) trinken",
"pos": "v",
"note": "¿Qué quieres tomar? = Was möchtest du trinken?",
"ex": "¿Qué vas a tomar?",
"exN": "Was nimmst du?"
},
{
"t": "conocer",
"n": "kennen (Person, Ort); kennenlernen",
"pos": "v",
"note": "Conozco Madrid. Wissen (Fakten) = saber.",
"ex": "¿Conoces a mi hermana?",
"exN": "Kennst du meine Schwester?"
},
{
"t": "vivir",
"n": "leben; wohnen",
"pos": "v",
"ex": "Vivo en Berlín.",
"exN": "Ich wohne in Berlin."
},
{
"t": "sentir",
"n": "fühlen",
"pos": "v",
"ex": "Lo siento mucho.",
"exN": "Es tut mir sehr leid."
},
{
"t": "mirar",
"n": "anschauen",
"pos": "v",
"ex": "Mira, ¡qué bonito!",
"exN": "Schau mal, wie schön!"
},
{
"t": "empezar",
"n": "anfangen",
"pos": "v",
"ex": "La clase empieza a las nueve.",
"exN": "Der Unterricht fängt um neun an."
},
{
"t": "esperar",
"n": "warten; hoffen",
"pos": "v",
"ex": "Te espero en la estación.",
"exN": "Ich warte am Bahnhof auf dich."
},
{
"t": "buscar",
"n": "suchen",
"pos": "v",
"ex": "Busco un hotel barato.",
"exN": "Ich suche ein günstiges Hotel."
},
{
"t": "entrar",
"n": "hineingehen; eintreten",
"pos": "v",
"ex": "¿Podemos entrar?",
"exN": "Dürfen wir hereinkommen?"
},
{
"t": "trabajar",
"n": "arbeiten",
"pos": "v",
"ex": "Trabajo en casa los lunes.",
"exN": "Montags arbeite ich zu Hause."
},
{
"t": "escribir",
"n": "schreiben",
"pos": "v",
"ex": "Te escribo un mensaje.",
"exN": "Ich schreibe dir eine Nachricht."
},
{
"t": "perder",
"n": "verlieren",
"pos": "v",
"ex": "He perdido el autobús.",
"exN": "Ich habe den Bus verpasst."
},
{
"t": "entender",
"n": "verstehen",
"pos": "v",
"ex": "No entiendo la pregunta.",
"exN": "Ich verstehe die Frage nicht."
},
{
"t": "pedir",
"n": "bitten; bestellen",
"pos": "v",
"ex": "Voy a pedir una paella.",
"exN": "Ich bestelle eine Paella."
},
{
"t": "recordar",
"n": "sich erinnern",
"pos": "v",
"ex": "No recuerdo su nombre.",
"exN": "Ich erinnere mich nicht an seinen Namen."
},
{
"t": "terminar",
"n": "beenden",
"pos": "v",
"ex": "La película termina a las diez.",
"exN": "Der Film endet um zehn."
},
{
"t": "necesitar",
"n": "brauchen",
"pos": "v",
"ex": "Necesito ayuda.",
"exN": "Ich brauche Hilfe."
},
{
"t": "leer",
"n": "lesen",
"pos": "v",
"ex": "Me gusta leer por la noche.",
"exN": "Ich lese gern abends."
},
{
"t": "cambiar",
"n": "ändern; wechseln",
"pos": "v",
"ex": "Quiero cambiar dinero.",
"exN": "Ich möchte Geld wechseln."
},
{
"t": "abrir",
"n": "öffnen",
"pos": "v",
"ex": "¿A qué hora abre el museo?",
"exN": "Wann öffnet das Museum?"
},
{
"t": "oír",
"n": "hören",
"pos": "v",
"ex": "¿Me oyes bien?",
"exN": "Hörst du mich gut?"
},
{
"t": "comer",
"n": "essen",
"pos": "v",
"ex": "Comemos a las dos.",
"exN": "Wir essen um zwei zu Mittag."
},
{
"t": "beber",
"n": "trinken",
"pos": "v",
"ex": "No bebo alcohol.",
"exN": "Ich trinke keinen Alkohol."
},
{
"t": "dormir",
"n": "schlafen",
"pos": "v",
"ex": "Duermo ocho horas.",
"exN": "Ich schlafe acht Stunden."
},
{
"t": "venir",
"n": "kommen (hierher)",
"pos": "v",
"note": "Weggehen/hingehen = ir.",
"ex": "¿Vienes con nosotros?",
"exN": "Kommst du mit uns?"
},
{
"t": "gustar",
"n": "gefallen",
"pos": "v",
"note": "Me gusta = Es gefällt mir / Ich mag.",
"ex": "Me gusta mucho la música.",
"exN": "Ich mag Musik sehr."
},
{
"t": "jugar",
"n": "spielen",
"pos": "v",
"ex": "Los niños juegan en el parque.",
"exN": "Die Kinder spielen im Park."
},
{
"t": "la mujer",
"n": "die Frau",
"pos": "n",
"g": "f",
"ex": "Esa mujer es mi jefa.",
"exN": "Diese Frau ist meine Chefin."
},
{
"t": "el momento",
"n": "der Moment; der Augenblick",
"pos": "n",
"g": "m",
"ex": "Un momento, por favor.",
"exN": "Einen Moment, bitte."
},
{
"t": "el lugar",
"n": "der Ort",
"pos": "n",
"g": "m",
"ex": "Es un lugar tranquilo.",
"exN": "Es ist ein ruhiger Ort."
},
{
"t": "la persona",
"n": "die Person",
"pos": "n",
"g": "f",
"ex": "Es una persona muy simpática.",
"exN": "Sie ist ein sehr netter Mensch."
},
{
"t": "el trabajo",
"n": "die Arbeit",
"pos": "n",
"g": "m",
"ex": "Tengo mucho trabajo.",
"exN": "Ich habe viel Arbeit."
},
{
"t": "la hora",
"n": "die Stunde; die Uhrzeit",
"pos": "n",
"g": "f",
"ex": "¿Qué hora es?",
"exN": "Wie spät ist es?"
},
{
"t": "la mano",
"n": "die Hand",
"pos": "n",
"g": "f",
"note": "Endet auf -o, ist aber feminin.",
"ex": "Lávate las manos.",
"exN": "Wasch dir die Hände."
},
{
"t": "la ciudad",
"n": "die Stadt",
"pos": "n",
"g": "f",
"note": "Wörter auf -dad sind feminin.",
"ex": "Barcelona es una ciudad preciosa.",
"exN": "Barcelona ist eine wunderschöne Stadt."
},
{
"t": "la noche",
"n": "die Nacht; der (späte) Abend",
"pos": "n",
"g": "f",
"ex": "¡Buenas noches!",
"exN": "Gute Nacht!"
},
{
"t": "el problema",
"n": "das Problem",
"pos": "n",
"g": "m",
"note": "Endet auf -a, ist aber maskulin (wie viele Wörter auf -ma).",
"ex": "No hay problema.",
"exN": "Kein Problem."
},
{
"t": "el agua",
"n": "das Wasser",
"pos": "n",
"g": "f",
"note": "Feminin, aber \"el agua\" wegen des betonten a am Anfang.",
"ex": "El agua está fría.",
"exN": "Das Wasser ist kalt."
},
{
"t": "la gente",
"n": "die Leute",
"pos": "n",
"g": "f",
"note": "Einzahl im Spanischen: la gente es simpática.",
"ex": "La gente aquí es muy amable.",
"exN": "Die Leute hier sind sehr freundlich."
},
{
"t": "la familia",
"n": "die Familie",
"pos": "n",
"g": "f",
"ex": "Mi familia vive en Hamburgo.",
"exN": "Meine Familie wohnt in Hamburg."
},
{
"t": "el nombre",
"n": "der Name",
"pos": "n",
"g": "m",
"ex": "¿Cuál es tu nombre?",
"exN": "Wie ist dein Name?"
},
{
"t": "la palabra",
"n": "das Wort",
"pos": "n",
"g": "f",
"ex": "No conozco esta palabra.",
"exN": "Ich kenne dieses Wort nicht."
},
{
"t": "el padre",
"n": "der Vater",
"pos": "n",
"g": "m",
"ex": "Mi padre cocina muy bien.",
"exN": "Mein Vater kocht sehr gut."
},
{
"t": "la madre",
"n": "die Mutter",
"pos": "n",
"g": "f",
"ex": "Mi madre vive en el campo.",
"exN": "Meine Mutter wohnt auf dem Land."
},
{
"t": "el hijo",
"n": "der Sohn",
"pos": "n",
"g": "m",
"note": "la hija = die Tochter.",
"ex": "Su hijo tiene cinco años.",
"exN": "Ihr Sohn ist fünf Jahre alt."
},
{
"t": "el amigo",
"n": "der Freund",
"pos": "n",
"g": "m",
"note": "la amiga = die Freundin.",
"ex": "Voy al cine con un amigo.",
"exN": "Ich gehe mit einem Freund ins Kino."
},
{
"t": "la semana",
"n": "die Woche",
"pos": "n",
"g": "f",
"ex": "Nos vemos la semana que viene.",
"exN": "Wir sehen uns nächste Woche."
},
{
"t": "el mes",
"n": "der Monat",
"pos": "n",
"g": "m",
"ex": "El mes pasado estuve en Sevilla.",
"exN": "Letzten Monat war ich in Sevilla."
},
{
"t": "la historia",
"n": "die Geschichte",
"pos": "n",
"g": "f",
"ex": "Me encanta la historia de España.",
"exN": "Ich liebe die Geschichte Spaniens."
},
{
"t": "el camino",
"n": "der Weg",
"pos": "n",
"g": "m",
"ex": "¿Es este el camino a la playa?",
"exN": "Ist das der Weg zum Strand?"
},
{
"t": "la cabeza",
"n": "der Kopf",
"pos": "n",
"g": "f",
"ex": "Me duele la cabeza.",
"exN": "Ich habe Kopfschmerzen."
},
{
"t": "el ojo",
"n": "das Auge",
"pos": "n",
"g": "m",
"ex": "Tiene los ojos azules.",
"exN": "Sie hat blaue Augen."
},
{
"t": "la calle",
"n": "die Straße",
"pos": "n",
"g": "f",
"ex": "Vivo en esta calle.",
"exN": "Ich wohne in dieser Straße."
},
{
"t": "el libro",
"n": "das Buch",
"pos": "n",
"g": "m",
"ex": "Estoy leyendo un libro muy bueno.",
"exN": "Ich lese gerade ein sehr gutes Buch."
},
{
"t": "el dinero",
"n": "das Geld",
"pos": "n",
"g": "m",
"ex": "No tengo dinero.",
"exN": "Ich habe kein Geld."
},
{
"t": "la puerta",
"n": "die Tür",
"pos": "n",
"g": "f",
"ex": "Cierra la puerta, por favor.",
"exN": "Mach bitte die Tür zu."
},
{
"t": "la verdad",
"n": "die Wahrheit",
"pos": "n",
"g": "f",
"ex": "¿Es verdad?",
"exN": "Stimmt das?"
},
{
"t": "la idea",
"n": "die Idee",
"pos": "n",
"g": "f",
"ex": "¡Qué buena idea!",
"exN": "Was für eine gute Idee!"
},
{
"t": "la tierra",
"n": "die Erde; das Land (Boden)",
"pos": "n",
"g": "f",
"ex": "La tierra está seca.",
"exN": "Die Erde ist trocken."
},
{
"t": "el fin",
"n": "das Ende",
"pos": "n",
"g": "m",
"ex": "Por fin es viernes.",
"exN": "Endlich ist Freitag."
},
{
"t": "la razón",
"n": "der Grund; die Vernunft",
"pos": "n",
"g": "f",
"note": "tener razón = recht haben.",
"ex": "Tienes razón.",
"exN": "Du hast recht."
},
{
"t": "la mañana",
"n": "der Morgen (Tageszeit)",
"pos": "n",
"g": "f",
"ex": "Trabajo por la mañana.",
"exN": "Ich arbeite vormittags."
},
{
"t": "la tarde",
"n": "der Nachmittag; der frühe Abend",
"pos": "n",
"g": "f",
"note": "Als Adverb: tarde = spät.",
"ex": "¡Buenas tardes!",
"exN": "Guten Tag! (nachmittags)"
},
{
"t": "el coche",
"n": "das Auto",
"pos": "n",
"g": "m",
"ex": "Vamos en coche.",
"exN": "Wir fahren mit dem Auto."
},
{
"t": "la comida",
"n": "das Essen",
"pos": "n",
"g": "f",
"ex": "La comida está lista.",
"exN": "Das Essen ist fertig."
},
{
"t": "la escuela",
"n": "die Schule",
"pos": "n",
"g": "f",
"ex": "Los niños van a la escuela.",
"exN": "Die Kinder gehen zur Schule."
},
{
"t": "el niño",
"n": "das Kind (Junge)",
"pos": "n",
"g": "m",
"note": "la niña = das Mädchen.",
"ex": "El niño tiene hambre.",
"exN": "Das Kind hat Hunger."
},
{
"t": "bueno / buena",
"n": "gut (m / f, Adjektiv)",
"pos": "adj",
"note": "Vor männl. Substantiv: buen. Adverb = bien.",
"ex": "Es un buen restaurante.",
"exN": "Es ist ein gutes Restaurant."
},
{
"t": "mejor",
"n": "besser",
"pos": "adj",
"ex": "Hoy me siento mejor.",
"exN": "Heute geht es mir besser."
},
{
"t": "pequeño / pequeña",
"n": "klein (m / f)",
"pos": "adj",
"ex": "Tengo un perro pequeño.",
"exN": "Ich habe einen kleinen Hund."
},
{
"t": "largo / larga",
"n": "lang (m / f)",
"pos": "adj",
"note": "Falscher Freund: largo heißt nicht \"groß\".",
"ex": "Es un viaje muy largo.",
"exN": "Es ist eine sehr lange Reise."
},
{
"t": "importante",
"n": "wichtig",
"pos": "adj",
"ex": "Es muy importante.",
"exN": "Das ist sehr wichtig."
},
{
"t": "posible",
"n": "möglich",
"pos": "adj",
"ex": "¿Es posible pagar con tarjeta?",
"exN": "Kann man mit Karte zahlen?"
},
{
"t": "difícil",
"n": "schwierig",
"pos": "adj",
"ex": "El examen fue difícil.",
"exN": "Die Prüfung war schwierig."
},
{
"t": "fácil",
"n": "leicht; einfach",
"pos": "adj",
"ex": "El español no es tan difícil, es fácil.",
"exN": "Spanisch ist nicht so schwer, es ist leicht."
},
{
"t": "alto / alta",
"n": "hoch; groß (Körpergröße) (m / f)",
"pos": "adj",
"ex": "Mi hermano es muy alto.",
"exN": "Mein Bruder ist sehr groß."
},
{
"t": "joven",
"n": "jung",
"pos": "adj",
"ex": "Mi abuela se siente joven.",
"exN": "Meine Oma fühlt sich jung."
},
{
"t": "malo / mala",
"n": "schlecht (m / f)",
"pos": "adj",
"ex": "Hace mal tiempo.",
"exN": "Es ist schlechtes Wetter."
},
{
"t": "claro / clara",
"n": "klar; hell (m / f)",
"pos": "adj",
"note": "¡Claro! = Natürlich!",
"ex": "¿Vienes? ¡Claro!",
"exN": "Kommst du? Klar!"
},
{
"t": "viejo / vieja",
"n": "alt (m / f)",
"pos": "adj",
"ex": "Es un edificio muy viejo.",
"exN": "Das ist ein sehr altes Gebäude."
},
{
"t": "blanco / blanca",
"n": "weiß (m / f)",
"pos": "adj",
"ex": "Quiero vino blanco.",
"exN": "Ich möchte Weißwein."
},
{
"t": "nunca",
"n": "nie",
"pos": "adv",
"ex": "Nunca como carne.",
"exN": "Ich esse nie Fleisch."
},
{
"t": "aquí",
"n": "hier",
"pos": "adv",
"ex": "Vivo aquí.",
"exN": "Ich wohne hier."
},
{
"t": "allí",
"n": "dort",
"pos": "adv",
"ex": "El hotel está allí.",
"exN": "Das Hotel ist dort."
},
{
"t": "hoy",
"n": "heute",
"pos": "adv",
"ex": "Hoy es lunes.",
"exN": "Heute ist Montag."
},
{
"t": "ayer",
"n": "gestern",
"pos": "adv",
"ex": "Ayer fui al cine.",
"exN": "Gestern war ich im Kino."
},
{
"t": "mañana",
"n": "morgen (Zeitangabe)",
"pos": "adv",
"note": "Ohne Artikel = morgen. la mañana = der Morgen.",
"ex": "Mañana tengo tiempo.",
"exN": "Morgen habe ich Zeit."
},
{
"t": "casi",
"n": "fast",
"pos": "adv",
"ex": "Son casi las diez.",
"exN": "Es ist fast zehn Uhr."
},
{
"t": "mientras",
"n": "während (+ Satz)",
"pos": "conj",
"note": "mientras como = während ich esse. Vor Nomen = durante.",
"ex": "Escucho música mientras cocino.",
"exN": "Ich höre Musik, während ich koche."
},
{
"t": "aunque",
"n": "obwohl",
"pos": "conj",
"ex": "Salgo aunque llueve.",
"exN": "Ich gehe raus, obwohl es regnet."
},
{
"t": "contra",
"n": "gegen",
"pos": "prep",
"ex": "Estoy contra la guerra.",
"exN": "Ich bin gegen den Krieg."
},
{
"t": "durante",
"n": "während (+ Nomen)",
"pos": "prep",
"note": "durante la cena. Vor Satz = mientras.",
"ex": "Durmió durante el viaje.",
"exN": "Sie hat während der Reise geschlafen."
},
{
"t": "antes",
"n": "vorher; früher",
"pos": "adv",
"ex": "Antes vivía en Múnich.",
"exN": "Früher wohnte ich in München."
},
{
"t": "luego",
"n": "dann (danach); später",
"pos": "adv",
"ex": "¡Hasta luego!",
"exN": "Bis später!"
},
{
"t": "además",
"n": "außerdem",
"pos": "adv",
"ex": "Es barato y además está cerca.",
"exN": "Es ist billig und außerdem in der Nähe."
},
{
"t": "tal vez",
"n": "vielleicht (2 Wörter)",
"note": "Gleiche Bedeutung wie quizá / quizás",
"pos": "adv",
"ex": "Tal vez mañana.",
"exN": "Vielleicht morgen."
},
{
"t": "quién",
"n": "wer",
"pos": "pron",
"ex": "¿Quién es?",
"exN": "Wer ist da?"
},
{
"t": "cómo",
"n": "wie (Frage)",
"pos": "adv",
"note": "Fragewort: ¿Cómo estás?",
"ex": "¿Cómo te llamas?",
"exN": "Wie heißt du?"
},
{
"t": "dónde",
"n": "wo (Frage)",
"pos": "adv",
"note": "Fragewort: ¿Dónde está?",
"ex": "¿Dónde está el baño?",
"exN": "Wo ist die Toilette?"
},
{
"t": "cuándo",
"n": "wann",
"pos": "adv",
"ex": "¿Cuándo empieza la película?",
"exN": "Wann fängt der Film an?"
},
{
"t": "por qué",
"n": "warum",
"pos": "adv",
"note": "Getrennt, mit Akzent. porque = weil.",
"ex": "¿Por qué estudias español?",
"exN": "Warum lernst du Spanisch?"
},
{
"t": "nosotros",
"n": "wir",
"pos": "pron",
"ex": "Nosotros somos de Berlín.",
"exN": "Wir sind aus Berlin."
},
{
"t": "tú",
"n": "du",
"pos": "pron",
"note": "Mit Akzent. tu = dein.",
"ex": "¿Y tú?",
"exN": "Und du?"
},
{
"t": "usted",
"n": "Sie (höflich)",
"pos": "pron",
"note": "Höfliche Anrede.",
"ex": "¿Usted es el señor García?",
"exN": "Sind Sie Herr García?"
},
{
"t": "ellos",
"n": "sie (Mehrzahl)",
"pos": "pron",
"note": "Mehrzahl.",
"ex": "Ellos llegan mañana.",
"exN": "Sie kommen morgen an."
},
{
"t": "cuatro",
"n": "vier",
"pos": "num",
"ex": "Somos cuatro personas.",
"exN": "Wir sind vier Personen."
},
{
"t": "cinco",
"n": "fünf",
"pos": "num",
"ex": "Cinco euros, por favor.",
"exN": "Fünf Euro, bitte."
},
{
"t": "diez",
"n": "zehn",
"pos": "num",
"ex": "Abrimos a las diez.",
"exN": "Wir öffnen um zehn."
},
{
"t": "cien",
"n": "hundert",
"pos": "num",
"ex": "Cuesta cien euros.",
"exN": "Es kostet hundert Euro."
},
{
"t": "gracias",
"n": "danke",
"pos": "phr",
"ex": "Muchas gracias.",
"exN": "Vielen Dank."
},
{
"t": "por favor",
"n": "bitte",
"pos": "phr",
"ex": "Un café, por favor.",
"exN": "Einen Kaffee, bitte."
},
{
"t": "hola",
"n": "hallo",
"pos": "phr",
"note": "Das h ist stumm.",
"ex": "¡Hola! ¿Qué tal?",
"exN": "Hallo! Wie geht's?"
}
]
};
