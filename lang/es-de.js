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
  // Feminine, but with "el" in the singular because the first a is stressed: el agua fría.
  elFem: ("agua águila ágata ágora ala alba alga álgebra alma alta alza ama anca ancla áncora ánfora ánima ansia arca área aria arma arpa asa asma aspa asta " +
    "aula aura ave acta afta haba habla hacha hada hambre hampa haya").split(" "),
  pluralOnly: ["vacaciones", "gafas", "tijeras", "afueras", "celos", "alrededores", "víveres", "modales"], // las vacaciones, not la
  // Example sentences for words that are not in any list, used when you add them yourself.
  ownEx: { "dispuesto a": ["¿Hasta dónde estás dispuesto a llegar?", "Wie weit bist du bereit zu gehen?"] },
  phrasesUrl: "lang/es-phrases.txt", // expressions of several words ("dispuesto a"), see phrases.js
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
  // Words added later. They appear as new words in the next session, then follow the normal timing.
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
"n": "proben (Theater, Musik); üben (für einen Auftritt)",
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
"n": "überheblich; arrogant (spielt seine Macht aus)",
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
"n": "der Brunnen (zum Wasserholen)",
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
"n": "aufnehmen; aufzeichnen (Ton, Video)",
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
"n": "die Anzeige (Zeitung, Internet); die Ankündigung; die Werbung (einzelner Spot)",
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
},
{
"t": "la charola",
"n": "das Tablett (Mexiko); das Backblech",
"pos": "n",
"g": "f",
"note": "Vor allem in Mexiko, sonst meist: la bandeja. Backblech genauer: la charola para hornear. In Mexiko umgangssprachlich auch: die Polizeimarke.",
"ex": "El mesero trae las bebidas en una charola.",
"exN": "Der Kellner bringt die Getränke auf einem Tablett.",
"tags": [
"essen"
]
}
],
  // Theme decks: switched on under "Themen". Their words come in like the Top 200.
  // Words with exactly the same meaning: on a card for one of them, the others count as right too.
  synonyms: [["empezar", "comenzar"], ["entender", "comprender"], ["recordar", "acordarse"], ["terminar", "acabar"], ["fin", "final"], ["lugar", "sitio"], ["solo", "solamente"], ["usar", "utilizar"], ["aún", "todavía"], ["cara", "rostro"], ["enviar", "mandar"], ["doctor", "médico"], ["hermoso", "precioso"], ["estúpido", "tonto"], ["horrible", "terrible"], ["responder", "contestar"], ["revisar", "comprobar"], ["enseguida", "inmediatamente"], ["prisión", "cárcel"], ["objetivo", "meta"], ["disparo", "tiro"], ["pedazo", "trozo"], ["marido", "esposo"], ["tarta", "pastel"], ["cabello", "pelo"], ["diferente", "distinto"], ["quedarse", "permanecer"], ["tal vez", "quizá"], ["vuelta", "regreso"], ["marcharse", "irse"], ["evidencia", "prueba"], ["bonito", "lindo"], ["andar", "caminar"], ["pasar", "ocurrir"], ["razón", "motivo"], ["escuela", "colegio"], ["despectivo", "peyorativo"], ["cierto", "verdadero"], ["dentro", "adentro"], ["echar", "tirar", "lanzar"], ["muchacho", "chico"], ["atrás", "detrás"], ["raro", "extraño"], ["cuarto", "habitación"], ["lograr", "alcanzar"], ["maestro", "profesor"], ["pelear", "discutir"], ["tejado", "techo"], ["inglés", "el inglés"], ["coche", "auto", "carro"], ["aquí", "acá"], ["enojarse", "enfadarse"], ["conducir", "manejar"], ["trabajo", "chamba"], ["charlar", "platicar"], ["plátano", "banana"], ["fresa", "frutilla"], ["melocotón", "durazno"], ["albaricoque", "chabacano"], ["tomate", "jitomate"], ["aguacate", "palta"], ["guisantes", "chícharos"], ["carne picada", "carne molida"], ["gamba", "camarón"], ["nata", "crema"], ["cacahuete", "cacahuate"], ["zumo", "jugo"], ["frijoles", "judías"], ["nevera", "refrigerador"], ["patata", "papa"], ["tomar", "coger"], ["encontrar", "hallar"], ["gustar", "agradar"], ["antes", "anteriormente"], ["loco", "chiflado"], ["socorro", "auxilio"], ["rápidamente", "deprisa"], ["incluso", "aun"], ["oportunidad", "ocasión"], ["idiota", "el imbécil"], ["salvar", "rescatar"], ["arreglar", "reparar"], ["parar", "detenerse"], ["destruir", "destrozar"], ["chiste", "broma"], ["principio", "comienzo", "inicio"], ["amable", "gentil"], ["regla", "norma"], ["resolver", "solucionar"], ["enfrentar", "afrontar"], ["borracho", "ebrio"], ["causar", "provocar"], ["enorme", "inmenso"], ["sugerir", "proponer"], ["conversación", "charla"], ["lucha", "combate"], ["enfermarse", "enfermar"], ["encender", "prender"], ["agujero", "hoyo"], ["autobús", "bus"], ["pelota", "balón"], ["despacio", "lentamente"], ["pájaro", "ave"], ["convertir", "transformar"], ["guardia", "guardián"], ["apuntar", "anotar"], ["obligar", "forzar"], ["computador", "ordenador"], ["magnífico", "grandioso"], ["homicidio", "asesinato"], ["concentrarse", "centrarse"], ["móvil", "celular"], ["cura", "sacerdote"], ["anterior", "previo"], ["atravesar", "cruzar"], ["capturar", "atrapar"], ["desgraciado", "infeliz"], ["arresto", "detención"], ["comportamiento", "conducta"], ["beneficio", "ganancia"], ["desafío", "reto"], ["apreciar", "valorar"], ["costumbre", "hábito"], ["comportarse", "portarse"], ["coincidir", "concordar"], ["fantasía", "imaginación"], ["boleto", "billete", "pasaje"], ["dispositivo", "aparato"], ["derrotar", "vencer"], ["escape", "fuga"], ["propuesta", "sugerencia"], ["fiel", "leal"], ["estallar", "reventar"], ["engaño", "fraude"], ["agitar", "sacudir"], ["lentes", "gafas"], ["fiarse", "confiar"], ["agregar", "añadir"], ["rabia", "furia"], ["estricto", "severo"], ["sentencia", "veredicto"], ["progreso", "avance"], ["chica", "muchacha"], ["simple", "sencillo"], ["real", "auténtico"], ["puesto", "empleo"], ["gusto", "sabor"], ["baile", "danza"], ["contento", "satisfecho"], ["invitado", "huésped"], ["estupendo", "padre", "guay"], ["lastimar", "herir"], ["montaña", "monte"], ["huella", "rastro"], ["pantalones", "pantalón"], ["obvio", "evidente"], ["paga", "salario"], ["seguramente", "ciertamente"], ["aspecto", "apariencia"], ["tribunal", "juzgado"], ["parecido", "similar"], ["apurarse", "apresurarse"], ["curar", "sanar"], ["honesto", "sincero"], ["casualidad", "coincidencia"], ["audiencia", "público"], ["signo", "señal"], ["alquiler", "renta"], ["reporte", "informe"], ["factura", "cuenta"], ["coraje", "valor"], ["jefe", "patrón"], ["error", "fallo", "falla"], ["después", "luego"], ["volver", "regresar"], ["nunca", "jamás"], ["elegir", "escoger"], ["prepotente", "arrogante"], ["charola", "bandeja"], ["allí", "allá"], ["instante", "momento"], ["lograr", "conseguir"], ["realmente", "verdaderamente"], ["completamente", "totalmente"], ["sala", "salón"], ["huir", "escapar"], ["revisar", "verificar"], ["comprobar", "verificar"], ["diablo", "demonio"], ["foto", "fotografía"], ["televisión", "tele"], ["adecuado", "apropiado"], ["estadounidense", "norteamericano"], ["salario", "sueldo"], ["dueño", "propietario"], ["aguantar", "soportar"], ["esconder", "ocultar"], ["crédito", "préstamo"], ["rabia", "ira"], ["furia", "ira"], ["asombroso", "sorprendente"], ["lanzar", "arrojar"], ["tirar", "arrojar"], ["rito", "ritual"], ["lejano", "remoto"], ["comerciante", "mercader"], ["hechizo", "encantamiento"], ["emocionante", "excitante"], ["complejo", "complicado"], ["genial", "estupendo"], ["cariño", "afecto"]],
  // Words that also count as right on the first card, but not the other way round (they have further meanings).
  alsoRight: {"imbécil": ["idiota"], "mostrar": ["enseñar"], "golpear": ["pegar"], "apartamento": ["departamento"], "medicamento": ["medicina"], "asignatura": ["materia"], "poema": ["poesía"], "vidrio": ["cristal"], "cigarrillo": ["cigarro"], "suceder": ["pasar", "ocurrir"], "arrestar": ["detener"], "testificar": ["declarar"], "provenir": ["proceder"], "maletín": ["cartera"], "manera": ["forma", "modo"], "continuar": ["seguir"]},
  // Former theme decks that were merged into another one (old id -> new id).
  mergedTopics: { "essen-obst": "essen", "essen-gemuese": "essen", "essen-gewuerze": "essen", "essen-fleisch": "essen", "essen-fisch": "essen", "essen-milch": "essen", "essen-brot": "essen", "essen-getraenke": "essen", "essen-suess": "essen", "essen-kochen": "essen" },
  topics: [
{
"id": "freq2",
"name": "Häufigste 201–400",
"words": [
{
"t": "dejar",
"n": "lassen; verlassen (jemanden); aufhören (mit etw.)",
"note": "dejar de + Infinitiv = aufhören zu …",
"ex": "Deja de mirar el móvil.",
"exN": "Hör auf, aufs Handy zu schauen.",
"pos": "v"
},
{
"t": "alguno / alguna",
"n": "irgendein; einige (manche) (m / f)",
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
"n": "derselbe; selbst (ich selbst) (m / f)",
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
"n": "rufen; anrufen; nennen (beim Namen)",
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
"n": "solch; so (ein)",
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
"n": "der Typ (Kerl); die Art (Sorte)",
"ex": "Es un tipo muy simpático.",
"exN": "Er ist ein sehr netter Typ.",
"pos": "n",
"g": "m"
},
{
"t": "valer",
"n": "wert sein; gelten (gültig sein); kosten (wert sein)",
"ex": "¿Cuánto vale esta camiseta?",
"exN": "Was kostet dieses T-Shirt?",
"pos": "v"
},
{
"t": "seguro / segura",
"n": "sicher (gewiss; ungefährlich) (m / f)",
"ex": "¿Estás segura?",
"exN": "Bist du sicher?",
"pos": "adj"
},
{
"t": "quedar",
"n": "übrig bleiben; sich verabreden; bleiben (übrig sein)",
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
"n": "sich anziehen (sich ankleiden)",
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
"n": "behandeln; versuchen (mit „de“ + Infinitiv)",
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
"n": "wichtig sein; ausmachen (stören)",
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
"n": "versuchen (direkt mit Infinitiv)",
"ex": "Voy a intentarlo otra vez.",
"exN": "Ich versuche es noch einmal.",
"pos": "v"
},
{
"t": "traer",
"n": "bringen; mitbringen (hierher)",
"ex": "¿Traes el vino?",
"exN": "Bringst du den Wein mit?",
"pos": "v"
},
{
"t": "conseguir",
"n": "schaffen (hinkriegen); bekommen (sich beschaffen)",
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
"n": "Sorgen machen (jemandem)",
"note": "me preocupa = es macht mir Sorgen",
"ex": "Me preocupa tu salud.",
"exN": "Deine Gesundheit macht mir Sorgen.",
"pos": "v"
},
{
"t": "realmente",
"n": "wirklich (Adverb)",
"ex": "¿Realmente quieres ir?",
"exN": "Willst du wirklich gehen?",
"pos": "other"
},
{
"t": "cierto / cierta",
"n": "wahr; gewiss (Adjektiv) (m / f)",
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
"n": "noch (3 Buchstaben, mit Akzent)",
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
"n": "fragen (etwas wissen wollen)",
"ex": "¿Le preguntamos al camarero?",
"exN": "Fragen wir den Kellner?",
"pos": "v"
},
{
"t": "serio / seria",
"n": "ernst (nicht zum Lachen) (m / f)",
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
"n": "jeder beliebige; irgendein (egal welcher)",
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
"n": "die Hilfe (allgemein)",
"ex": "Gracias por tu ayuda.",
"exN": "Danke für deine Hilfe.",
"pos": "n",
"g": "f"
},
{
"t": "todavía",
"n": "noch (immer noch; langes Wort)",
"ex": "Todavía estoy en el trabajo.",
"exN": "Ich bin noch auf der Arbeit.",
"pos": "other"
},
{
"t": "el lado",
"n": "die Seite (links, rechts)",
"ex": "Siéntate a mi lado.",
"exN": "Setz dich neben mich.",
"pos": "n",
"g": "m"
},
{
"t": "maldito / maldita",
"n": "verflucht; verdammt (Fluch) (m / f)",
"ex": "¡Maldito tráfico!",
"exN": "Verdammter Verkehr!",
"pos": "adj"
},
{
"t": "mantener",
"n": "halten (beibehalten); aufrechterhalten",
"ex": "Mantén la calma.",
"exN": "Bleib ruhig.",
"pos": "v"
},
{
"t": "la pregunta",
"n": "die Frage (die man stellt)",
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
"n": "schnell (Adjektiv) (m / f)",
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
"n": "genial; super (großartig)",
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
"n": "glücklich (froh)",
"ex": "¡Feliz cumpleaños!",
"exN": "Alles Gute zum Geburtstag!",
"pos": "other"
},
{
"t": "por supuesto",
"n": "selbstverständlich (2 Wörter)",
"ex": "—¿Me ayudas? —Por supuesto.",
"exN": "„Hilfst du mir?“ – „Selbstverständlich.“",
"pos": "other"
},
{
"t": "pues",
"n": "also (Füllwort am Satzanfang); nun ja",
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
"n": "herausnehmen; holen (aus etwas heraus)",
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
"n": "vielleicht (1 Wort)",
"note": "quizá und quizás sind gleich, beides ist richtig. Gleiche Bedeutung: tal vez",
"ex": "Quizá llueva mañana.",
"exN": "Vielleicht regnet es morgen.",
"pos": "other"
},
{
"t": "ocurrir",
"n": "passieren (geschehen); einfallen (Idee)",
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
"n": "lieb (Anrede); geliebt (m / f)",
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
"n": "bald; früh (eher als erwartet)",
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
"n": "gerecht; genau (passend) (m / f)",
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
"n": "genug (ausreichend, Adjektiv)",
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
"n": "das Spiel (zum Spielen)",
"ex": "Es solo un juego.",
"exN": "Es ist nur ein Spiel.",
"pos": "n",
"g": "m"
},
{
"t": "bajo / baja",
"n": "niedrig; klein (Körpergröße) (m / f)",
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
"n": "ziemlich; genug (ganz schön viel)",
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
"n": "die Rückkehr; der Spaziergang (kleine Runde); das Wechselgeld (Spanien)",
"ex": "Vamos a dar una vuelta.",
"exN": "Lass uns eine Runde drehen.",
"pos": "n",
"g": "f"
},
{
"t": "correr",
"n": "rennen; laufen (schnell)",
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
"n": "die Nummer; die Zahl (1, 2, 3 …)",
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
"n": "dort (weit weg, ungefähre Richtung)",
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
"n": "erlauben (zulassen)",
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
"n": "bewegen (etwas)",
"ex": "No puedo mover el brazo.",
"exN": "Ich kann den Arm nicht bewegen.",
"pos": "v"
},
{
"t": "el plan",
"n": "der Plan (Vorhaben)",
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
"n": "heilig (Person) (m / f)",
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
"n": "richtig (korrekt) (m / f)",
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
"n": "hübsch; schön (Sache, Ort) (m / f)",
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
"n": "das Foto (kurzes Wort)",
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
"n": "das Mädchen (Jugendliche); die junge Frau",
"ex": "La chica de la tienda es muy amable.",
"exN": "Die junge Frau im Laden ist sehr nett.",
"pos": "n",
"g": "f"
},
{
"t": "el negocio",
"n": "das Geschäft (Firma, Deal)",
"ex": "Tiene un negocio de ropa.",
"exN": "Sie hat ein Bekleidungsgeschäft.",
"pos": "n",
"g": "m"
},
{
"t": "el muchacho",
"n": "der Junge (Jugendlicher); der Bursche",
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
"n": "nächster (kommender) (m / f)",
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
"n": "bleiben (an einem Ort)",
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
"n": "perfekt (Adjektiv) (m / f)",
"ex": "¡Perfecto, nos vemos allí!",
"exN": "Perfekt, wir sehen uns dort!",
"pos": "adj"
},
{
"t": "raro / rara",
"n": "seltsam (ungewöhnlich); selten (m / f)",
"ex": "Qué raro, no contesta.",
"exN": "Komisch, er antwortet nicht.",
"pos": "adj"
},
{
"t": "probablemente",
"n": "wahrscheinlich (Adverb)",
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
"n": "erschaffen; gründen (neu schaffen)",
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
"n": "wegnehmen; ausziehen (ein Kleidungsstück)",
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
"n": "stören (belästigen)",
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
"n": "der Ort; der Platz (Stelle, Sitzplatz)",
"ex": "No hay sitio para aparcar.",
"exN": "Es gibt keinen Parkplatz.",
"pos": "n",
"g": "m"
},
{
"t": "imaginar",
"n": "sich vorstellen (im Kopf)",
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
"n": "gehen (umherlaufen); laufen (auch: funktionieren)",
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
"n": "das Büro (allgemein)",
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
"n": "ruhig (entspannt) (m / f)",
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
"n": "verbinden (zusammenfügen); vereinen",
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
"n": "lehren; zeigen (jemandem etwas)",
"ex": "Te enseño la casa.",
"exN": "Ich zeige dir das Haus.",
"pos": "v"
},
{
"t": "parar",
"n": "anhalten (stoppen); aufhören (Schluss machen)",
"ex": "Para aquí, por favor.",
"exN": "Halt bitte hier.",
"pos": "v"
},
{
"t": "real",
"n": "echt (gibt es wirklich); königlich",
"ex": "Es una historia real.",
"exN": "Das ist eine wahre Geschichte.",
"pos": "other"
},
{
"t": "romper",
"n": "zerbrechen; kaputt machen (allgemein)",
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
"n": "zeigen (jemandem etwas)",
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
"n": "die Änderung; das Wechselgeld (allgemein)",
"ex": "¿Tienes cambio de veinte?",
"exN": "Kannst du zwanzig wechseln?",
"pos": "n",
"g": "m"
},
{
"t": "el cuarto",
"n": "das Zimmer; das Viertel (1/4)",
"ex": "Son las tres y cuarto.",
"exN": "Es ist Viertel nach drei.",
"pos": "n",
"g": "m"
},
{
"t": "presentar",
"n": "vorstellen (jemanden, etwas)",
"ex": "Te presento a mi novia.",
"exN": "Ich stelle dir meine Freundin vor.",
"pos": "v"
},
{
"t": "el puesto",
"n": "die Stelle (Arbeitsplatz); der Stand (Markt)",
"ex": "Busco un puesto de trabajo.",
"exN": "Ich suche eine Arbeitsstelle.",
"pos": "n",
"g": "m"
},
{
"t": "explicar",
"n": "erklären (erläutern)",
"ex": "¿Me lo explicas otra vez?",
"exN": "Erklärst du es mir noch einmal?",
"pos": "v"
},
{
"t": "despertarse",
"n": "aufwachen (von selbst)",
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
"n": "unglaublich (Adjektiv)",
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
"n": "wahr; echt (nicht falsch) (m / f)",
"ex": "Es un verdadero amigo.",
"exN": "Er ist ein echter Freund.",
"pos": "adj"
},
{
"t": "divertido / divertida",
"n": "lustig (macht Spaß); unterhaltsam (m / f)",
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
"n": "die Entschuldigung (Bitte um Verzeihung)",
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
"n": "hinten; hinter (mit „de“)",
"note": "detrás de = hinter",
"ex": "El parque está detrás del hotel.",
"exN": "Der Park ist hinter dem Hotel.",
"pos": "other"
},
{
"t": "golpear",
"n": "schlagen (einen Schlag versetzen)",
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
"n": "lieben (tief, leidenschaftlich)",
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
"n": "die Stimme (zum Sprechen)",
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
"n": "folgend; nächster (in der Reihenfolge)",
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
"n": "weitermachen; fortsetzen",
"ex": "Continúa recto.",
"exN": "Geh geradeaus weiter.",
"pos": "v"
},
{
"t": "levantarse",
"n": "aufstehen (aus dem Bett, vom Stuhl)",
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
"n": "das Bad; die Toilette (allgemein)",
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
"n": "persönlich (Adjektiv)",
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
"n": "werfen; wegwerfen (in den Müll); ziehen (an etwas)",
"ex": "No tires papeles al suelo.",
"exN": "Wirf kein Papier auf den Boden.",
"pos": "v"
},
{
"t": "la pena",
"n": "die Strafe (vor Gericht); der Kummer",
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
"n": "erscheinen; auftauchen (sichtbar werden)",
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
"n": "oben drauf; auf (mit „de“)",
"note": "encima de = auf",
"ex": "El libro está encima de la mesa.",
"exN": "Das Buch liegt auf dem Tisch.",
"pos": "other"
},
{
"t": "la atención",
"n": "die Aufmerksamkeit (Konzentration)",
"ex": "Presta atención, por favor.",
"exN": "Pass bitte auf.",
"pos": "n",
"g": "f"
},
{
"t": "la calma",
"n": "die Ruhe (Gelassenheit)",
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
"n": "der Verstand; der Geist (Denken)",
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
"n": "erfahren (eine Neuigkeit); mitbekommen",
"ex": "¿Te has enterado de la noticia?",
"exN": "Hast du die Nachricht mitbekommen?",
"pos": "v"
},
{
"t": "el gusto",
"n": "der Geschmack (Vorliebe); das Vergnügen",
"ex": "Mucho gusto.",
"exN": "Freut mich.",
"pos": "n",
"g": "m"
},
{
"t": "la compañía",
"n": "die Gesellschaft (Begleitung); die Firma (Unternehmen)",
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
"n": "der Lehrer (Grundschule); der Meister (Könner)",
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
"n": "herum; ungefähr (mit „de“)",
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
"n": "kämpfen (für etwas, gegen etwas)",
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
"n": "die Besprechung; das Treffen (Versammlung)",
"ex": "Tengo una reunión a las diez.",
"exN": "Ich habe um zehn eine Besprechung.",
"pos": "n",
"g": "f"
},
{
"t": "el traje",
"n": "der Anzug; das Kostüm (Bühne, Tracht)",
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
"n": "das Amt; die Verantwortung (Aufsicht)",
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
"n": "nötig; notwendig (m / f)",
"ex": "No es necesario.",
"exN": "Das ist nicht nötig.",
"pos": "adj"
},
{
"t": "abandonar",
"n": "verlassen (im Stich lassen); aufgeben (Vorhaben)",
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
"n": "die Aussicht; der Blick (Ausblick)",
"ex": "¡Qué vista tan bonita!",
"exN": "Was für eine schöne Aussicht!",
"pos": "n",
"g": "f"
},
{
"t": "obtener",
"n": "erhalten (erlangen)",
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
"n": "nach (zeitlich); hinter (kurzes Wort)",
"ex": "Tras la cena, fuimos a bailar.",
"exN": "Nach dem Abendessen gingen wir tanzen.",
"pos": "other"
},
{
"t": "el placer",
"n": "das Vergnügen (Genuss)",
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
"n": "die Adresse; die Richtung (wohin)",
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
"n": "das Programm; die Sendung (TV)",
"ex": "Es mi programa favorito.",
"exN": "Das ist meine Lieblingssendung.",
"pos": "n",
"g": "m"
},
{
"t": "la broma",
"n": "der Witz (Streich, Spaß); der Scherz",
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
"n": "schrecklich (Adjektiv)",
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
"n": "witzig (Person, Bemerkung) (m / f)",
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
"n": "kämpfen (mit Fäusten); sich prügeln; streiten",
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
"n": "abholen; aufräumen (Sachen aufheben)",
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
"n": "schrecklich (Adjektiv)",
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
"n": "das Bein (Mensch)",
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
"n": "völlig (ganz und gar)",
"ex": "Estoy completamente de acuerdo.",
"exN": "Ich bin völlig einverstanden.",
"pos": "other"
},
{
"t": "totalmente",
"n": "total (Adverb); völlig (ganz und gar)",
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
"n": "alt (aus früherer Zeit); ehemalig (Adjektiv) (m / f)",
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
"n": "der Saal (Kino, Krankenhaus); das Wohnzimmer",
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
"n": "die Probe (Muster); das Zeichen (Beweis)",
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
"n": "die Handlung (Tat); die Aktion",
"ex": "Me gustan las películas de acción.",
"exN": "Ich mag Actionfilme.",
"pos": "n",
"g": "f"
},
{
"t": "dirigir",
"n": "leiten (Firma, Orchester); Regie führen (Film)",
"ex": "Dirige una empresa pequeña.",
"exN": "Sie leitet ein kleines Unternehmen.",
"pos": "v"
},
{
"t": "la prisa",
"n": "die Eile (Zeitdruck)",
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
"n": "der Boden (unter den Füßen)",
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
"n": "schicken; befehlen (das Sagen haben)",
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
"n": "kosten (einen Preis haben)",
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
"n": "anziehen (ein Kleidungsstück); werden (Gefühl)",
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
"n": "der Grund (Boden, Tiefe); der Hintergrund",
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
"n": "betrügen (belügen); täuschen",
"ex": "Las apariencias engañan.",
"exN": "Der Schein trügt.",
"pos": "v"
},
{
"t": "lleno / llena",
"n": "voll (nicht leer) (m / f)",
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
"n": "abgeben; liefern (übergeben)",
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
"n": "der Streit (heftig); der Kampf (Schlägerei)",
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
"n": "erkennen (wiedererkennen); zugeben (einsehen)",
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
"n": "heiß; warm (Temperatur)",
"ex": "Una sopa caliente, por favor.",
"exN": "Eine heiße Suppe, bitte.",
"pos": "other"
},
{
"t": "delante",
"n": "vorne; vor (räumlich, mit „de“)",
"note": "delante de = vor",
"ex": "Te espero delante del cine.",
"exN": "Ich warte vor dem Kino auf dich.",
"pos": "other"
},
{
"t": "simple",
"n": "einfach (nicht kompliziert, Adjektiv)",
"ex": "Es muy simple.",
"exN": "Es ist ganz einfach.",
"pos": "other"
},
{
"t": "el color",
"n": "die Farbe (rot, blau …)",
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
"n": "fahren (Auto, Lateinamerika); handhaben (umgehen mit)",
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
"n": "bereit (vorbereitet); vorbereitet (m / f)",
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
"n": "die Mission; der Auftrag (Aufgabe)",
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
"n": "sich stellen (einem Problem); konfrontieren",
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
"n": "die Abteilung (Firma, Kaufhaus); (Lateinamerika) die Wohnung",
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
"n": "lösen (Problem, Rätsel)",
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
"n": "vor (vor jemandem, angesichts von); angesichts",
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
"n": "die Ursache; der Grund (Auslöser)",
"ex": "¿Cuál es la causa del problema?",
"exN": "Was ist die Ursache des Problems?",
"pos": "n",
"g": "f"
},
{
"t": "falso / falsa",
"n": "falsch (unwahr); unecht (m / f)",
"ex": "La noticia es falsa.",
"exN": "Die Nachricht ist falsch.",
"pos": "adj"
},
{
"t": "guardar",
"n": "aufbewahren (weglegen); speichern",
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
"n": "die Tüte; die Tasche (Beutel); die Börse",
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
"n": "das Niveau (Stufe, Höhe)",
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
"n": "planen (ein Vorhaben)",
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
"n": "das Studium (Lernen); das Studio; die Studie",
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
"n": "früh (am Tag; nicht spät)",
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
"n": "das Treffen (Begegnung); die Begegnung",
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
"n": "das Bild (Abbildung)",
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
"n": "die Band (Musik); die Bande (Verbrecher)",
"ex": "Toca en una banda de rock.",
"exN": "Er spielt in einer Rockband.",
"pos": "n",
"g": "f"
},
{
"t": "estudiar",
"n": "lernen (Stoff für die Schule); studieren",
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
"n": "erwähnen (nennen)",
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
"n": "das Gefühl (Emotion)",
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
"n": "trennen (auseinanderbringen)",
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
"n": "der Grund (für etwas)",
"ex": "¿Cuál es el motivo?",
"exN": "Was ist der Grund?",
"pos": "n",
"g": "m"
},
{
"t": "la operación",
"n": "die Operation (allgemein)",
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
"n": "der Prozess (vor Gericht); das Urteil (Urteilsvermögen)",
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
"n": "streiten (mit Worten); diskutieren",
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
"n": "das Mitglied (einer Gruppe)",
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
"n": "die Bewegung (allgemein)",
"ex": "El movimiento feminista creció mucho.",
"exN": "Die feministische Bewegung wuchs stark.",
"pos": "n",
"g": "m"
},
{
"t": "encargarse",
"n": "sich kümmern um (eine Aufgabe übernehmen)",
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
"n": "das (Liebes-)Paar; der Partner (Beziehung)",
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
"n": "der Preis (was es kostet)",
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
"n": "Haupt- (wichtigster)",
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
"n": "greifen (packen); nehmen (Lateinamerika)",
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
"n": "aufräumen (Ordnung machen); bestellen (im Restaurant); befehlen (anordnen)",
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
"n": "das Ziel (das man erreichen will)",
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
"n": "die Wand (im Haus)",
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
"n": "gemeinsam; üblich (weit verbreitet)",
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
"n": "vollständig (nichts fehlt); ausgebucht (m / f)",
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
"n": "zugeben (eingestehen); zulassen",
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
"n": "der Geist (Seele, Wesen)",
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
"n": "das Detail; die Aufmerksamkeit (nette Geste)",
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
"n": "ertragen (aushalten)",
"ex": "No soporto el calor.",
"exN": "Ich ertrage die Hitze nicht.",
"pos": "v"
},
{
"t": "la marcha",
"n": "der Gang (Auto); die Stimmung (Party); der Marsch",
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
"n": "leihen (jemandem)",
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
"n": "schön (wie ein Kunstwerk) (m / f)",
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
"n": "aushalten (ertragen)",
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
"n": "die Falle; der Betrug (Schummelei)",
"note": "hacer trampa = schummeln",
"ex": "¡No hagas trampa!",
"exN": "Schummle nicht!",
"pos": "n",
"g": "f"
},
{
"t": "absoluto / absoluta",
"n": "absolut (Adjektiv) (m / f)",
"note": "en absoluto = überhaupt nicht",
"ex": "—¿Te molesta? —En absoluto.",
"exN": "„Stört es dich?“ – „Überhaupt nicht.“",
"pos": "adj"
},
{
"t": "el trago",
"n": "der Schluck; der Drink (Alkohol)",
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
"n": "oft (2 Wörter)",
"ex": "Voy a menudo al cine.",
"exN": "Ich gehe oft ins Kino.",
"pos": "other"
},
{
"t": "la piedra",
"n": "der Stein (allgemein)",
"ex": "La casa es de piedra.",
"exN": "Das Haus ist aus Stein.",
"pos": "n",
"g": "f"
},
{
"t": "el estado",
"n": "der Zustand (wie etwas ist); der Staat",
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
"n": "Bescheid geben; warnen (vorher informieren)",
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
"n": "der Berg; das Gebirge (Landschaft)",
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
"n": "die Spur (Abdruck); der Fußabdruck",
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
"n": "endgültig (Adverb); definitiv",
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
"n": "der Hals (außen)",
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
"n": "besuchen (Person, Ort)",
"ex": "Visitamos a mis padres.",
"exN": "Wir besuchen meine Eltern.",
"pos": "v"
},
{
"t": "profundo / profunda",
"n": "tief (Adjektiv) (m / f)",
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
"n": "direkt (Adjektiv) (m / f)",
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
"n": "der Klang; der Ton (Hörbares)",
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
"n": "die Schicht (Arbeit); die Reihe (wer dran ist)",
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
"n": "die Bedingung; der Zustand (Verfassung)",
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
"n": "offensichtlich (Adverb); natürlich (klar!)",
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
"n": "das Stück (abgebrochen, abgeschnitten)",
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
"n": "absolut (Adverb); völlig (ohne Ausnahme)",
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
"n": "aufhängen (an die Wand); auflegen (Telefon)",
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
"n": "kleben; schlagen (jemanden)",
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
"n": "örtlich; lokal",
"ex": "Prueba la comida local.",
"exN": "Probier das lokale Essen.",
"pos": "adj"
},
{
"t": "el local",
"n": "das Lokal; der Laden (Geschäftsraum)",
"ex": "El local está cerrado los lunes.",
"exN": "Das Lokal ist montags geschlossen.",
"pos": "n",
"g": "m"
},
{
"t": "grave",
"n": "schwer (schlimm); ernst (Lage, Krankheit)",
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
"n": "der Kampf (Einsatz, Ringen)",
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
"n": "einstellen (Mitarbeiter); buchen (Dienst)",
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
"n": "schließlich (letzten Endes, 2 Wörter)",
"note": "al fin y al cabo = letzten Endes",
"ex": "Al fin y al cabo, es tu decisión.",
"exN": "Letztendlich ist es deine Entscheidung.",
"pos": "other"
},
{
"t": "la cantidad",
"n": "die Menge (wie viel)",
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
"n": "bleiben (weiter dort oder so bleiben)",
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
"n": "die Kugel (rund); der Ball (klein)",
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
"n": "das Stück (Einzelteil); das Teil",
"ex": "Falta una pieza del puzle.",
"exN": "Ein Puzzleteil fehlt.",
"pos": "n",
"g": "f"
},
{
"t": "encender",
"n": "anzünden; einschalten (Licht, Gerät)",
"ex": "Enciende la luz.",
"exN": "Mach das Licht an.",
"pos": "v"
},
{
"t": "el área",
"n": "die Fläche (Gebiet); der Bereich (f!)",
"ex": "Es un área protegida.",
"exN": "Das ist ein Schutzgebiet.",
"pos": "n",
"g": "f"
},
{
"t": "ocultar",
"n": "verbergen (nicht sehen lassen)",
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
"n": "der Vertrag (Arbeit, Miete)",
"ex": "Firmé el contrato.",
"exN": "Ich habe den Vertrag unterschrieben.",
"pos": "n",
"g": "m"
},
{
"t": "el acto",
"n": "die Tat; der Akt (Theater); die Veranstaltung (Feierakt)",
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
"n": "das Loch (Öffnung)",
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
"n": "das Band (Streifen); das Klebeband",
"ex": "Necesito cinta adhesiva.",
"exN": "Ich brauche Klebeband.",
"pos": "n",
"g": "f"
},
{
"t": "el pecho",
"n": "die Brust (Mensch)",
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
"n": "der Partner (Geschäft); das Mitglied (Verein)",
"ex": "Es socio del club.",
"exN": "Er ist Mitglied im Verein.",
"pos": "n",
"g": "m"
},
{
"t": "el autobús",
"n": "der Bus (allgemein)",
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
"n": "vervollständigen; ausfüllen (Lücken)",
"ex": "Completa el formulario.",
"exN": "Füll das Formular aus.",
"pos": "v"
},
{
"t": "rendirse",
"n": "aufgeben (sich geschlagen geben)",
"ex": "¡No te rindas!",
"exN": "Gib nicht auf!",
"pos": "v"
},
{
"t": "cargar",
"n": "laden; tragen (schwere Last)",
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
"n": "natürlich (Adjektiv)",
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
"n": "das Angebot (Ware, Preis)",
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
"n": "sicherlich; wahrscheinlich (ziemlich sicher)",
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
"n": "bemerken (spüren)",
"ex": "¿Notas la diferencia?",
"exN": "Merkst du den Unterschied?",
"pos": "v"
},
{
"t": "el espectáculo",
"n": "die Vorstellung (Bühne); die Show",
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
"n": "die Verantwortung (Pflicht)",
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
"n": "der Ball (allgemein)",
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
"n": "kurz (Länge) (m / f)",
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
"n": "der Spaziergang (allgemein)",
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
"n": "der Blick (der Augen)",
"ex": "Tiene una mirada triste.",
"exN": "Sie hat einen traurigen Blick.",
"pos": "n",
"g": "f"
},
{
"t": "fallar",
"n": "versagen; scheitern (nicht funktionieren)",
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
"n": "das Aussehen (wie etwas wirkt); der Aspekt",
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
"n": "ganz (am Stück); vollständig (ungeteilt) (m / f)",
"ex": "Me comí la pizza entera.",
"exN": "Ich habe die ganze Pizza gegessen.",
"pos": "adj"
},
{
"t": "lanzar",
"n": "werfen; starten (Rakete, Produkt)",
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
"n": "langsam (Adverb, kurzes Wort)",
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
"id": "freq6",
"name": "Häufigste 1001–1200",
"words": [
{
"t": "la gracia",
"n": "die Anmut; der Witz (lustig sein)",
"ex": "No le veo la gracia.",
"exN": "Ich finde das nicht witzig.",
"pos": "n",
"g": "f"
},
{
"t": "ocupar",
"n": "besetzen; einnehmen (Platz)",
"ex": "Este asiento está ocupado.",
"exN": "Dieser Platz ist besetzt.",
"pos": "v"
},
{
"t": "convertir",
"n": "verwandeln; umwandeln",
"ex": "El agua se convirtió en hielo.",
"exN": "Das Wasser wurde zu Eis.",
"pos": "v"
},
{
"t": "despertar",
"n": "wecken (jemanden); aufwachen",
"ex": "Despiértame a las siete.",
"exN": "Weck mich um sieben.",
"pos": "v"
},
{
"t": "el dado",
"n": "der Würfel (zum Spielen)",
"ex": "Tira el dado.",
"exN": "Wirf den Würfel.",
"pos": "n",
"g": "m"
},
{
"t": "levantar",
"n": "heben; hochheben",
"ex": "Levanta la mano.",
"exN": "Heb die Hand.",
"pos": "v"
},
{
"t": "asesinar",
"n": "ermorden",
"ex": "Lo asesinaron en su casa.",
"exN": "Er wurde in seinem Haus ermordet.",
"pos": "v"
},
{
"t": "cansar",
"n": "ermüden; müde machen",
"ex": "Este trabajo me cansa.",
"exN": "Diese Arbeit macht mich müde.",
"pos": "v"
},
{
"t": "el lamento",
"n": "das Klagen; die Klage (Jammern)",
"ex": "Se oía un lamento.",
"exN": "Man hörte ein Klagen.",
"pos": "n",
"g": "m"
},
{
"t": "el detective",
"n": "der Detektiv",
"ex": "El detective encontró una pista.",
"exN": "Der Detektiv fand eine Spur.",
"pos": "n",
"g": "m"
},
{
"t": "reunir",
"n": "versammeln; sammeln (Personen, Informationen)",
"ex": "Reunimos a toda la familia.",
"exN": "Wir haben die ganze Familie versammelt.",
"pos": "v"
},
{
"t": "el trasero",
"n": "der Hintern",
"ex": "Me duele el trasero.",
"exN": "Mir tut der Hintern weh.",
"pos": "n",
"g": "m"
},
{
"t": "acordar",
"n": "vereinbaren; ausmachen (abmachen)",
"ex": "Acordamos un precio.",
"exN": "Wir haben einen Preis vereinbart.",
"pos": "v"
},
{
"t": "la maldición",
"n": "der Fluch",
"ex": "Es una vieja maldición.",
"exN": "Es ist ein alter Fluch.",
"pos": "n",
"g": "f"
},
{
"t": "moverse",
"n": "sich bewegen",
"ex": "No te muevas.",
"exN": "Beweg dich nicht.",
"pos": "v"
},
{
"t": "el guardia / la guardia",
"n": "der Wächter / die Wache (Person) (m / f)",
"ex": "El guardia abrió la puerta.",
"exN": "Der Wächter öffnete die Tür.",
"pos": "n"
},
{
"t": "despedir",
"n": "verabschieden; entlassen (Job)",
"ex": "Lo despidieron del trabajo.",
"exN": "Er wurde entlassen.",
"pos": "v"
},
{
"t": "el teniente",
"n": "der Leutnant",
"ex": "El teniente dio una orden.",
"exN": "Der Leutnant gab einen Befehl.",
"pos": "n",
"g": "m"
},
{
"t": "encargar",
"n": "bestellen (in Auftrag geben); beauftragen",
"ex": "Encargué una pizza.",
"exN": "Ich habe eine Pizza bestellt.",
"pos": "v"
},
{
"t": "marchar",
"n": "marschieren; laufen (gut/schlecht)",
"ex": "Todo marcha bien.",
"exN": "Alles läuft gut.",
"pos": "v"
},
{
"t": "suelto / suelta",
"n": "lose; locker (m / f)",
"ex": "Lleva el pelo suelto.",
"exN": "Sie trägt die Haare offen.",
"pos": "adj"
},
{
"t": "aun",
"n": "sogar; selbst (3 Buchstaben, ohne Akzent)",
"ex": "Aun así, no me convence.",
"exN": "Selbst so überzeugt es mich nicht.",
"pos": "other"
},
{
"t": "el nene / la nena",
"n": "das Kleinkind; der Kleine / die Kleine (m / f)",
"ex": "El nene está dormido.",
"exN": "Der Kleine schläft.",
"pos": "n"
},
{
"t": "el sargento",
"n": "der Feldwebel; der Sergeant",
"ex": "El sargento gritó.",
"exN": "Der Feldwebel schrie.",
"pos": "n",
"g": "m"
},
{
"t": "el coronel",
"n": "der Oberst",
"ex": "El coronel no tiene quien le escriba.",
"exN": "Der Oberst hat niemanden, der ihm schreibt.",
"pos": "n",
"g": "m"
},
{
"t": "la elección",
"n": "die Wahl (Auswahl; Abstimmung)",
"ex": "Fue una buena elección.",
"exN": "Es war eine gute Wahl.",
"pos": "n",
"g": "f"
},
{
"t": "hallar",
"n": "finden (gehoben)",
"ex": "Hallaron el tesoro.",
"exN": "Sie fanden den Schatz.",
"pos": "v"
},
{
"t": "imbécil",
"n": "blöd (Schimpfwort)",
"ex": "Ese comentario fue imbécil.",
"exN": "Dieser Kommentar war blöd.",
"pos": "adj"
},
{
"t": "el imbécil / la imbécil",
"n": "der Idiot / die Idiotin (Schimpfwort)",
"ex": "Ese imbécil casi me atropella.",
"exN": "Dieser Idiot hat mich fast überfahren.",
"pos": "n"
},
{
"t": "acabado / acabada",
"n": "fertig (abgeschlossen); erledigt (m / f)",
"ex": "El trabajo está acabado.",
"exN": "Die Arbeit ist fertig.",
"pos": "adj"
},
{
"t": "la majestad",
"n": "die Majestät",
"ex": "Su majestad, el rey.",
"exN": "Seine Majestät, der König.",
"pos": "n",
"g": "f"
},
{
"t": "parir",
"n": "gebären",
"ex": "Parió a su hijo en casa.",
"exN": "Sie hat ihr Kind zu Hause geboren.",
"pos": "v"
},
{
"t": "el pantalón",
"n": "die Hose",
"ex": "Me compré un pantalón negro.",
"exN": "Ich habe mir eine schwarze Hose gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "enfermar",
"n": "krank werden",
"ex": "Enfermó en invierno.",
"exN": "Er wurde im Winter krank.",
"pos": "v"
},
{
"t": "deshacer",
"n": "rückgängig machen; auspacken (Koffer)",
"ex": "Todavía no he deshecho la maleta.",
"exN": "Ich habe den Koffer noch nicht ausgepackt.",
"pos": "v"
},
{
"t": "perseguir",
"n": "verfolgen (hinterherjagen)",
"ex": "La policía persigue al ladrón.",
"exN": "Die Polizei verfolgt den Dieb.",
"pos": "v"
},
{
"t": "involucrar",
"n": "verwickeln (hineinziehen); einbeziehen",
"ex": "No quiero involucrarte.",
"exN": "Ich will dich nicht hineinziehen.",
"pos": "v"
},
{
"t": "disponer",
"n": "verfügen (über)",
"ex": "Dispongo de poco tiempo.",
"exN": "Ich habe wenig Zeit zur Verfügung.",
"pos": "v"
},
{
"t": "liberar",
"n": "befreien; freilassen (aus Gefangenschaft)",
"ex": "Liberaron a los rehenes.",
"exN": "Die Geiseln wurden freigelassen.",
"pos": "v"
},
{
"t": "el ganado",
"n": "das Vieh",
"ex": "El ganado pasta en el campo.",
"exN": "Das Vieh weidet auf dem Feld.",
"pos": "n",
"g": "m"
},
{
"t": "enterrar",
"n": "begraben; beerdigen",
"ex": "Enterraron al perro en el jardín.",
"exN": "Sie haben den Hund im Garten begraben.",
"pos": "v"
},
{
"t": "llevarse bien",
"n": "sich gut verstehen",
"ex": "Me llevo bien con mi hermana.",
"exN": "Ich verstehe mich gut mit meiner Schwester.",
"pos": "other"
},
{
"t": "conectar",
"n": "anschließen; verbinden (technisch)",
"ex": "Conecta el cable.",
"exN": "Schließ das Kabel an.",
"pos": "v"
},
{
"t": "apuntar",
"n": "notieren; zielen",
"ex": "Apunta mi número.",
"exN": "Notier dir meine Nummer.",
"pos": "v"
},
{
"t": "el bastardo",
"n": "der Bastard",
"ex": "Ese bastardo me mintió.",
"exN": "Dieser Bastard hat mich angelogen.",
"pos": "n",
"g": "m"
},
{
"t": "formar",
"n": "bilden; formen",
"ex": "Formamos un equipo.",
"exN": "Wir bilden ein Team.",
"pos": "v"
},
{
"t": "retirar",
"n": "zurückziehen (etwas); abheben (Geld)",
"ex": "Retiré dinero del cajero.",
"exN": "Ich habe Geld am Automaten abgehoben.",
"pos": "v"
},
{
"t": "colocar",
"n": "hinstellen; platzieren",
"ex": "Coloca los libros en la estantería.",
"exN": "Stell die Bücher ins Regal.",
"pos": "v"
},
{
"t": "adorar",
"n": "anbeten; über alles lieben",
"ex": "Adoro el chocolate.",
"exN": "Ich liebe Schokolade über alles.",
"pos": "v"
},
{
"t": "declarar",
"n": "aussagen (vor Gericht); erklären (offiziell)",
"ex": "El testigo declaró ayer.",
"exN": "Der Zeuge hat gestern ausgesagt.",
"pos": "v"
},
{
"t": "la carga",
"n": "die Ladung; die Last",
"ex": "El camión lleva mucha carga.",
"exN": "Der Lkw hat viel Ladung.",
"pos": "n",
"g": "f"
},
{
"t": "inventar",
"n": "erfinden",
"ex": "¿Quién inventó el teléfono?",
"exN": "Wer hat das Telefon erfunden?",
"pos": "v"
},
{
"t": "identificar",
"n": "identifizieren; erkennen (feststellen, wer oder was)",
"ex": "Identificaron al ladrón.",
"exN": "Der Dieb wurde identifiziert.",
"pos": "v"
},
{
"t": "obligar",
"n": "zwingen",
"ex": "Nadie te obliga.",
"exN": "Niemand zwingt dich.",
"pos": "v"
},
{
"t": "el papi",
"n": "der Papi",
"ex": "Papi, ven aquí.",
"exN": "Papi, komm her.",
"pos": "n",
"g": "m"
},
{
"t": "confirmar",
"n": "bestätigen (Termin, Nachricht)",
"ex": "Confirmé la reserva.",
"exN": "Ich habe die Reservierung bestätigt.",
"pos": "v"
},
{
"t": "mejorar",
"n": "verbessern (Leistung, Zustand); besser werden",
"ex": "Tu español ha mejorado mucho.",
"exN": "Dein Spanisch ist viel besser geworden.",
"pos": "v"
},
{
"t": "judío / judía",
"n": "jüdisch (m / f)",
"ex": "Es un barrio judío.",
"exN": "Es ist ein jüdisches Viertel.",
"pos": "adj"
},
{
"t": "culpar",
"n": "beschuldigen (Schuld zuschieben); die Schuld geben",
"ex": "No me culpes a mí.",
"exN": "Gib nicht mir die Schuld.",
"pos": "v"
},
{
"t": "advertir",
"n": "warnen (vor einer Gefahr)",
"ex": "Te lo advertí.",
"exN": "Ich habe dich gewarnt.",
"pos": "v"
},
{
"t": "el mando",
"n": "das Kommando; die Fernbedienung",
"ex": "¿Dónde está el mando de la tele?",
"exN": "Wo ist die Fernbedienung?",
"pos": "n",
"g": "m"
},
{
"t": "confundir",
"n": "verwechseln; verwirren",
"ex": "Siempre confundo a los gemelos.",
"exN": "Ich verwechsle immer die Zwillinge.",
"pos": "v"
},
{
"t": "organizar",
"n": "organisieren",
"ex": "Organizamos una fiesta.",
"exN": "Wir organisieren eine Party.",
"pos": "v"
},
{
"t": "asumir",
"n": "übernehmen (Verantwortung); akzeptieren",
"ex": "Asumo la responsabilidad.",
"exN": "Ich übernehme die Verantwortung.",
"pos": "v"
},
{
"t": "suficientemente",
"n": "ausreichend; genug (Adverb)",
"ex": "No es suficientemente grande.",
"exN": "Es ist nicht groß genug.",
"pos": "other"
},
{
"t": "complicar",
"n": "verkomplizieren; erschweren",
"ex": "No lo compliques más.",
"exN": "Mach es nicht noch komplizierter.",
"pos": "v"
},
{
"t": "social",
"n": "sozial; gesellschaftlich",
"ex": "Las redes sociales.",
"exN": "Die sozialen Netzwerke.",
"pos": "other"
},
{
"t": "empujar",
"n": "schieben; schubsen",
"ex": "No me empujes.",
"exN": "Schubs mich nicht.",
"pos": "v"
},
{
"t": "eliminar",
"n": "entfernen (beseitigen); beseitigen",
"ex": "Eliminé el archivo.",
"exN": "Ich habe die Datei gelöscht.",
"pos": "v"
},
{
"t": "el descanso",
"n": "die Pause; die Erholung (Ausruhen)",
"ex": "Hacemos un descanso.",
"exN": "Wir machen eine Pause.",
"pos": "n",
"g": "m"
},
{
"t": "el apoyo",
"n": "die Unterstützung",
"ex": "Gracias por tu apoyo.",
"exN": "Danke für deine Unterstützung.",
"pos": "n",
"g": "m"
},
{
"t": "la teoría",
"n": "die Theorie",
"ex": "En teoría, funciona.",
"exN": "Theoretisch funktioniert es.",
"pos": "n",
"g": "f"
},
{
"t": "dedicarse",
"n": "sich widmen; beruflich machen",
"ex": "¿A qué te dedicas?",
"exN": "Was machst du beruflich?",
"pos": "v"
},
{
"t": "montar",
"n": "reiten; aufbauen; einsteigen",
"ex": "¿Sabes montar a caballo?",
"exN": "Kannst du reiten?",
"pos": "v"
},
{
"t": "el prisionero / la prisionera",
"n": "der Gefangene / die Gefangene (m / f)",
"ex": "Los prisioneros escaparon.",
"exN": "Die Gefangenen flohen.",
"pos": "n"
},
{
"t": "registrar",
"n": "durchsuchen; registrieren",
"ex": "La policía registró la casa.",
"exN": "Die Polizei hat das Haus durchsucht.",
"pos": "v"
},
{
"t": "el jurado",
"n": "die Jury; die Geschworenen",
"ex": "El jurado decidió.",
"exN": "Die Jury hat entschieden.",
"pos": "n",
"g": "m"
},
{
"t": "el computador",
"n": "der Computer (Lateinamerika)",
"ex": "Mi computador es lento.",
"exN": "Mein Computer ist langsam.",
"pos": "n",
"g": "m"
},
{
"t": "el pago",
"n": "die Zahlung",
"ex": "El pago se hace en efectivo.",
"exN": "Die Zahlung erfolgt bar.",
"pos": "n",
"g": "m"
},
{
"t": "superior",
"n": "höher; oberer; überlegen",
"ex": "El piso superior.",
"exN": "Das obere Stockwerk.",
"pos": "other"
},
{
"t": "bendecir",
"n": "segnen",
"ex": "Dios te bendiga.",
"exN": "Gott segne dich.",
"pos": "v"
},
{
"t": "extra",
"n": "zusätzlich; extra (Adjektiv)",
"ex": "Necesito una manta extra.",
"exN": "Ich brauche eine zusätzliche Decke.",
"pos": "other"
},
{
"t": "rechazar",
"n": "ablehnen; zurückweisen",
"ex": "Rechazó la oferta.",
"exN": "Er hat das Angebot abgelehnt.",
"pos": "v"
},
{
"t": "quieto / quieta",
"n": "still; ruhig (sich nicht bewegen) (m / f)",
"ex": "¡Quieto!",
"exN": "Keine Bewegung!",
"pos": "adj"
},
{
"t": "el uso",
"n": "der Gebrauch; die Benutzung",
"ex": "Es de uso diario.",
"exN": "Es ist für den täglichen Gebrauch.",
"pos": "n",
"g": "m"
},
{
"t": "la declaración",
"n": "die Aussage; die Erklärung (offiziell)",
"ex": "Firmó la declaración.",
"exN": "Er hat die Aussage unterschrieben.",
"pos": "n",
"g": "f"
},
{
"t": "el empleado / la empleada",
"n": "der Angestellte / die Angestellte (m / f)",
"ex": "Es empleada de banco.",
"exN": "Sie ist Bankangestellte.",
"pos": "n"
},
{
"t": "explotar",
"n": "explodieren; ausbeuten",
"ex": "La bomba explotó.",
"exN": "Die Bombe explodierte.",
"pos": "v"
},
{
"t": "la página",
"n": "die Seite (Buch, Web)",
"ex": "Abre el libro en la página diez.",
"exN": "Schlag das Buch auf Seite zehn auf.",
"pos": "n",
"g": "f"
},
{
"t": "el fiscal / la fiscal",
"n": "der Staatsanwalt / die Staatsanwältin (m / f)",
"ex": "El fiscal pidió diez años.",
"exN": "Der Staatsanwalt forderte zehn Jahre.",
"pos": "n"
},
{
"t": "central",
"n": "zentral; Haupt- (Sitz, Stelle)",
"ex": "La estación central.",
"exN": "Der Hauptbahnhof.",
"pos": "other"
},
{
"t": "ex",
"n": "Ex-; ehemalig (Vorsilbe)",
"ex": "Mi ex novio vive aquí.",
"exN": "Mein Exfreund wohnt hier.",
"pos": "other"
},
{
"t": "avergonzarse",
"n": "sich schämen",
"ex": "No te avergüences.",
"exN": "Schäm dich nicht.",
"pos": "v"
},
{
"t": "la criatura",
"n": "das Geschöpf; das Wesen",
"ex": "Una criatura extraña.",
"exN": "Ein seltsames Wesen.",
"pos": "n",
"g": "f"
},
{
"t": "la habilidad",
"n": "die Fähigkeit (Können); die Geschicklichkeit",
"ex": "Tiene habilidad con las manos.",
"exN": "Sie ist geschickt mit den Händen.",
"pos": "n",
"g": "f"
},
{
"t": "mentiroso / mentirosa",
"n": "lügnerisch (m / f)",
"ex": "No confío en gente mentirosa.",
"exN": "Ich traue verlogenen Leuten nicht.",
"pos": "adj"
},
{
"t": "el mentiroso / la mentirosa",
"n": "der Lügner / die Lügnerin",
"ex": "¡Eres un mentiroso!",
"exN": "Du bist ein Lügner!",
"pos": "n"
},
{
"t": "el talento",
"n": "das Talent",
"ex": "Tiene mucho talento.",
"exN": "Sie hat viel Talent.",
"pos": "n",
"g": "m"
},
{
"t": "cercano / cercana",
"n": "nahe; nahestehend (m / f)",
"ex": "Un amigo cercano.",
"exN": "Ein enger Freund.",
"pos": "adj"
},
{
"t": "el oeste",
"n": "der Westen",
"ex": "El sol se pone por el oeste.",
"exN": "Die Sonne geht im Westen unter.",
"pos": "n",
"g": "m"
},
{
"t": "realizar",
"n": "durchführen; verwirklichen",
"ex": "Realizó su sueño.",
"exN": "Er hat seinen Traum verwirklicht.",
"pos": "v"
},
{
"t": "la venta",
"n": "der Verkauf",
"ex": "La casa está en venta.",
"exN": "Das Haus steht zum Verkauf.",
"pos": "n",
"g": "f"
},
{
"t": "avanzar",
"n": "vorankommen; vorrücken",
"ex": "Avanzamos poco a poco.",
"exN": "Wir kommen langsam voran.",
"pos": "v"
},
{
"t": "la costa",
"n": "die Küste",
"ex": "Vivimos en la costa.",
"exN": "Wir wohnen an der Küste.",
"pos": "n",
"g": "f"
},
{
"t": "directamente",
"n": "direkt (Adverb)",
"ex": "Ve directamente a casa.",
"exN": "Geh direkt nach Hause.",
"pos": "other"
},
{
"t": "representar",
"n": "darstellen; vertreten",
"ex": "Representa a su país.",
"exN": "Sie vertritt ihr Land.",
"pos": "v"
},
{
"t": "grandioso / grandiosa",
"n": "großartig; grandios (m / f)",
"ex": "Fue un concierto grandioso.",
"exN": "Es war ein großartiges Konzert.",
"pos": "adj"
},
{
"t": "atender",
"n": "bedienen (Kunden); sich kümmern um (Gäste, Patienten)",
"ex": "¿Ya la atienden?",
"exN": "Werden Sie schon bedient?",
"pos": "v"
},
{
"t": "el motor",
"n": "der Motor",
"ex": "El motor no arranca.",
"exN": "Der Motor springt nicht an.",
"pos": "n",
"g": "m"
},
{
"t": "la pérdida",
"n": "der Verlust",
"ex": "Es una pérdida de tiempo.",
"exN": "Das ist Zeitverschwendung.",
"pos": "n",
"g": "f"
},
{
"t": "salvaje",
"n": "wild (Tier, Natur)",
"ex": "Un animal salvaje.",
"exN": "Ein wildes Tier.",
"pos": "other"
},
{
"t": "pretender",
"n": "vorhaben; beabsichtigen (nicht: vortäuschen)",
"ex": "¿Qué pretendes hacer?",
"exN": "Was hast du vor?",
"pos": "v"
},
{
"t": "el jugador / la jugadora",
"n": "der Spieler / die Spielerin (m / f)",
"ex": "Es el mejor jugador del equipo.",
"exN": "Er ist der beste Spieler der Mannschaft.",
"pos": "n"
},
{
"t": "la pintura",
"n": "die Malerei; die Farbe (zum Streichen)",
"ex": "La pintura todavía está fresca.",
"exN": "Die Farbe ist noch frisch.",
"pos": "n",
"g": "f"
},
{
"t": "la copia",
"n": "die Kopie",
"ex": "Hazme una copia.",
"exN": "Mach mir eine Kopie.",
"pos": "n",
"g": "f"
},
{
"t": "últimamente",
"n": "in letzter Zeit",
"ex": "Últimamente duermo mal.",
"exN": "In letzter Zeit schlafe ich schlecht.",
"pos": "other"
},
{
"t": "el entrenador / la entrenadora",
"n": "der Trainer / die Trainerin (m / f)",
"ex": "El entrenador está enfadado.",
"exN": "Der Trainer ist sauer.",
"pos": "n"
},
{
"t": "el límite",
"n": "das Limit; die Grenze (allgemein)",
"ex": "Todo tiene un límite.",
"exN": "Alles hat eine Grenze.",
"pos": "n",
"g": "m"
},
{
"t": "el humor",
"n": "der Humor; die Laune",
"ex": "Está de buen humor.",
"exN": "Er hat gute Laune.",
"pos": "n",
"g": "m"
},
{
"t": "el bote",
"n": "das Boot (klein); die Dose (Behälter mit Deckel)",
"ex": "Subimos al bote.",
"exN": "Wir stiegen ins Boot.",
"pos": "n",
"g": "m"
},
{
"t": "el gas",
"n": "das Gas",
"ex": "Huele a gas.",
"exN": "Es riecht nach Gas.",
"pos": "n",
"g": "m"
},
{
"t": "entrenar",
"n": "trainieren",
"ex": "Entreno tres veces por semana.",
"exN": "Ich trainiere dreimal pro Woche.",
"pos": "v"
},
{
"t": "traicionar",
"n": "verraten (jemanden)",
"ex": "Me traicionó.",
"exN": "Er hat mich verraten.",
"pos": "v"
},
{
"t": "el material",
"n": "das Material",
"ex": "¿De qué material es?",
"exN": "Aus welchem Material ist es?",
"pos": "n",
"g": "m"
},
{
"t": "insistir",
"n": "bestehen (auf); darauf beharren",
"ex": "Si insistes, voy.",
"exN": "Wenn du darauf bestehst, gehe ich.",
"pos": "v"
},
{
"t": "el tribunal",
"n": "das Gericht (Justiz)",
"ex": "El caso llegó al tribunal.",
"exN": "Der Fall kam vor Gericht.",
"pos": "n",
"g": "m"
},
{
"t": "la conexión",
"n": "die Verbindung (Internet, Anschluss)",
"ex": "No hay conexión a internet.",
"exN": "Es gibt keine Internetverbindung.",
"pos": "n",
"g": "f"
},
{
"t": "el acceso",
"n": "der Zugang",
"ex": "No tengo acceso.",
"exN": "Ich habe keinen Zugang.",
"pos": "n",
"g": "m"
},
{
"t": "el enviado / la enviada",
"n": "der Gesandte / die Gesandte (m / f)",
"ex": "Un enviado del rey.",
"exN": "Ein Gesandter des Königs.",
"pos": "n"
},
{
"t": "parecido / parecida",
"n": "ähnlich (Aussehen, Art) (m / f)",
"ex": "Somos muy parecidos.",
"exN": "Wir sind uns sehr ähnlich.",
"pos": "adj"
},
{
"t": "el comienzo",
"n": "der Anfang; der Beginn",
"ex": "Al comienzo no entendía nada.",
"exN": "Am Anfang verstand ich nichts.",
"pos": "n",
"g": "m"
},
{
"t": "la camisa",
"n": "das Hemd",
"ex": "Llevas la camisa al revés.",
"exN": "Du hast das Hemd verkehrt herum an.",
"pos": "n",
"g": "f"
},
{
"t": "impresionante",
"n": "beeindruckend",
"ex": "La vista es impresionante.",
"exN": "Die Aussicht ist beeindruckend.",
"pos": "other"
},
{
"t": "la libra",
"n": "das Pfund",
"ex": "Cuesta diez libras.",
"exN": "Es kostet zehn Pfund.",
"pos": "n",
"g": "f"
},
{
"t": "confesar",
"n": "gestehen",
"ex": "Confesó el crimen.",
"exN": "Er hat das Verbrechen gestanden.",
"pos": "v"
},
{
"t": "la búsqueda",
"n": "die Suche",
"ex": "La búsqueda duró días.",
"exN": "Die Suche dauerte Tage.",
"pos": "n",
"g": "f"
},
{
"t": "original",
"n": "originell; ursprünglich",
"ex": "Es una idea muy original.",
"exN": "Das ist eine sehr originelle Idee.",
"pos": "other"
},
{
"t": "el sábado",
"n": "der Samstag",
"ex": "Nos vemos el sábado.",
"exN": "Wir sehen uns am Samstag.",
"pos": "n",
"g": "m"
},
{
"t": "apurarse",
"n": "sich beeilen (Lateinamerika)",
"ex": "¡Apúrate!",
"exN": "Beeil dich!",
"pos": "v"
},
{
"t": "gratis",
"n": "gratis; kostenlos",
"ex": "La entrada es gratis.",
"exN": "Der Eintritt ist kostenlos.",
"pos": "other"
},
{
"t": "curar",
"n": "heilen",
"ex": "La herida ya está curada.",
"exN": "Die Wunde ist schon verheilt.",
"pos": "v"
},
{
"t": "indicar",
"n": "anzeigen (Gerät, Schild); hinweisen",
"ex": "La flecha indica la salida.",
"exN": "Der Pfeil zeigt den Ausgang an.",
"pos": "v"
},
{
"t": "el bolsillo",
"n": "die Tasche (an der Kleidung)",
"ex": "Tengo las llaves en el bolsillo.",
"exN": "Ich habe die Schlüssel in der Tasche.",
"pos": "n",
"g": "m"
},
{
"t": "el genio",
"n": "das Genie; der Flaschengeist",
"ex": "¡Eres un genio!",
"exN": "Du bist ein Genie!",
"pos": "n",
"g": "m"
},
{
"t": "la firma",
"n": "die Unterschrift; die Firma (gleiches Wort wie im Deutschen)",
"ex": "Necesito tu firma aquí.",
"exN": "Ich brauche hier deine Unterschrift.",
"pos": "n",
"g": "f"
},
{
"t": "el esfuerzo",
"n": "die Anstrengung; die Mühe (Kraftaufwand)",
"ex": "Vale la pena el esfuerzo.",
"exN": "Die Mühe lohnt sich.",
"pos": "n",
"g": "m"
},
{
"t": "el campamento",
"n": "das Zeltlager; das Camp",
"ex": "Volvimos al campamento.",
"exN": "Wir kehrten ins Lager zurück.",
"pos": "n",
"g": "m"
},
{
"t": "alimentar",
"n": "ernähren; füttern",
"ex": "Hay que alimentar al gato.",
"exN": "Man muss die Katze füttern.",
"pos": "v"
},
{
"t": "el proceso",
"n": "der Vorgang; der Prozess (Ablauf)",
"ex": "Es un proceso largo.",
"exN": "Es ist ein langer Prozess.",
"pos": "n",
"g": "m"
},
{
"t": "la lengua",
"n": "die Zunge; die Sprache (Muttersprache)",
"ex": "Me mordí la lengua.",
"exN": "Ich habe mir auf die Zunge gebissen.",
"pos": "n",
"g": "f"
},
{
"t": "ciego / ciega",
"n": "blind (m / f)",
"ex": "Mi abuelo es ciego.",
"exN": "Mein Großvater ist blind.",
"pos": "adj"
},
{
"t": "producir",
"n": "produzieren; herstellen (erzeugen)",
"ex": "La fábrica produce coches.",
"exN": "Die Fabrik stellt Autos her.",
"pos": "v"
},
{
"t": "sostener",
"n": "(fest)halten; stützen",
"ex": "Sostén esto un momento.",
"exN": "Halt das mal kurz.",
"pos": "v"
},
{
"t": "el lobo",
"n": "der Wolf",
"ex": "El lobo aulló.",
"exN": "Der Wolf heulte.",
"pos": "n",
"g": "m"
},
{
"t": "la aventura",
"n": "das Abenteuer",
"ex": "Fue una gran aventura.",
"exN": "Es war ein großes Abenteuer.",
"pos": "n",
"g": "f"
},
{
"t": "arrancar",
"n": "ausreißen; anspringen (Motor)",
"ex": "El coche no arranca.",
"exN": "Das Auto springt nicht an.",
"pos": "v"
},
{
"t": "el homicidio",
"n": "der Mord; die Tötung",
"ex": "Investigan un homicidio.",
"exN": "Sie ermitteln in einem Mordfall.",
"pos": "n",
"g": "m"
},
{
"t": "legal",
"n": "legal; gesetzlich",
"ex": "¿Es legal?",
"exN": "Ist das legal?",
"pos": "other"
},
{
"t": "morder",
"n": "beißen",
"ex": "El perro no muerde.",
"exN": "Der Hund beißt nicht.",
"pos": "v"
},
{
"t": "la lección",
"n": "die Lektion",
"ex": "Aprendí la lección.",
"exN": "Ich habe meine Lektion gelernt.",
"pos": "n",
"g": "f"
},
{
"t": "perfectamente",
"n": "perfekt (Adverb); völlig",
"ex": "Te entiendo perfectamente.",
"exN": "Ich verstehe dich perfekt.",
"pos": "other"
},
{
"t": "la lástima",
"n": "das Mitleid; schade (¡Qué …!)",
"ex": "¡Qué lástima!",
"exN": "Wie schade!",
"pos": "n",
"g": "f"
},
{
"t": "amenazar",
"n": "bedrohen; drohen",
"ex": "Me amenazó con un cuchillo.",
"exN": "Er hat mich mit einem Messer bedroht.",
"pos": "v"
},
{
"t": "asqueroso / asquerosa",
"n": "ekelhaft (m / f)",
"ex": "¡Qué asqueroso!",
"exN": "Wie ekelhaft!",
"pos": "adj"
},
{
"t": "el piloto / la piloto",
"n": "der Pilot / die Pilotin (m / f)",
"ex": "El piloto aterrizó bien.",
"exN": "Der Pilot ist gut gelandet.",
"pos": "n"
},
{
"t": "el sujeto",
"n": "das Subjekt; der Typ (Person, abwertend)",
"ex": "Un sujeto sospechoso.",
"exN": "Ein verdächtiger Typ.",
"pos": "n",
"g": "m"
},
{
"t": "apostar",
"n": "wetten",
"ex": "Te apuesto diez euros.",
"exN": "Ich wette zehn Euro mit dir.",
"pos": "v"
},
{
"t": "la rueda",
"n": "das Rad",
"ex": "Se pinchó una rueda.",
"exN": "Ein Reifen ist geplatzt.",
"pos": "n",
"g": "f"
},
{
"t": "el discurso",
"n": "die Rede",
"ex": "Dio un discurso muy largo.",
"exN": "Er hat eine sehr lange Rede gehalten.",
"pos": "n",
"g": "m"
},
{
"t": "lucir",
"n": "zur Schau tragen; toll aussehen",
"ex": "Luces muy bien hoy.",
"exN": "Du siehst heute toll aus.",
"pos": "v"
},
{
"t": "normalmente",
"n": "normalerweise",
"ex": "Normalmente desayuno café.",
"exN": "Normalerweise frühstücke ich Kaffee.",
"pos": "other"
},
{
"t": "la autoridad",
"n": "die Autorität; die Behörde",
"ex": "Hay que avisar a las autoridades.",
"exN": "Man muss die Behörden benachrichtigen.",
"pos": "n",
"g": "f"
},
{
"t": "comprometerse",
"n": "sich verpflichten; sich verloben",
"ex": "Se comprometieron en Navidad.",
"exN": "Sie haben sich an Weihnachten verlobt.",
"pos": "v"
},
{
"t": "la voluntad",
"n": "der Wille",
"ex": "Lo hizo por voluntad propia.",
"exN": "Er hat es aus freiem Willen getan.",
"pos": "n",
"g": "f"
},
{
"t": "el documento",
"n": "das Dokument",
"ex": "Firma este documento.",
"exN": "Unterschreib dieses Dokument.",
"pos": "n",
"g": "m"
},
{
"t": "la sensación",
"n": "die Empfindung; das Gefühl (Eindruck)",
"ex": "Tengo la sensación de que miente.",
"exN": "Ich habe das Gefühl, dass er lügt.",
"pos": "n",
"g": "f"
},
{
"t": "el crédito",
"n": "der Kredit",
"ex": "Pidió un crédito al banco.",
"exN": "Er nahm beim Bank einen Kredit auf.",
"pos": "n",
"g": "m"
},
{
"t": "provocar",
"n": "verursachen; provozieren",
"ex": "El fuego provocó daños.",
"exN": "Das Feuer verursachte Schäden.",
"pos": "v"
},
{
"t": "el secretario / la secretaria",
"n": "der Sekretär / die Sekretärin (m / f)",
"ex": "La secretaria contestó el teléfono.",
"exN": "Die Sekretärin nahm den Anruf entgegen.",
"pos": "n"
},
{
"t": "el zorro",
"n": "der Fuchs",
"ex": "El zorro es muy listo.",
"exN": "Der Fuchs ist sehr schlau.",
"pos": "n",
"g": "m"
},
{
"t": "el pecado",
"n": "die Sünde",
"ex": "Es un pecado tirar comida.",
"exN": "Es ist eine Sünde, Essen wegzuwerfen.",
"pos": "n",
"g": "m"
},
{
"t": "el guarda / la guarda",
"n": "der Aufseher / die Aufseherin (m / f)",
"ex": "El guarda del parque.",
"exN": "Der Parkwächter.",
"pos": "n"
},
{
"t": "sencillo / sencilla",
"n": "einfach (nicht kompliziert, Adjektiv); schlicht (m / f)",
"ex": "Es una receta sencilla.",
"exN": "Es ist ein einfaches Rezept.",
"pos": "adj"
},
{
"t": "rezar",
"n": "beten",
"ex": "Mi abuela reza cada noche.",
"exN": "Meine Oma betet jeden Abend.",
"pos": "v"
},
{
"t": "la ocasión",
"n": "die Gelegenheit; der Anlass",
"ex": "Es una ocasión especial.",
"exN": "Es ist ein besonderer Anlass.",
"pos": "n",
"g": "f"
},
{
"t": "lavar",
"n": "waschen",
"ex": "Lava los platos.",
"exN": "Spül das Geschirr.",
"pos": "v"
},
{
"t": "interrumpir",
"n": "unterbrechen",
"ex": "No me interrumpas.",
"exN": "Unterbrich mich nicht.",
"pos": "v"
},
{
"t": "resistir",
"n": "widerstehen; aushalten (standhalten)",
"ex": "No pude resistir la tentación.",
"exN": "Ich konnte der Versuchung nicht widerstehen.",
"pos": "v"
},
{
"t": "la fecha",
"n": "das Datum",
"ex": "¿Qué fecha es hoy?",
"exN": "Welches Datum ist heute?",
"pos": "n",
"g": "f"
},
{
"t": "la roca",
"n": "der Fels; der Stein (groß)",
"ex": "Se sentó en una roca.",
"exN": "Er setzte sich auf einen Felsen.",
"pos": "n",
"g": "f"
},
{
"t": "en efectivo",
"n": "bar (bezahlen)",
"ex": "¿Pagas en efectivo o con tarjeta?",
"exN": "Zahlst du bar oder mit Karte?",
"pos": "other"
},
{
"t": "soltero / soltera",
"n": "ledig; Single (m / f)",
"ex": "Sigo soltera.",
"exN": "Ich bin noch Single.",
"pos": "adj"
},
{
"t": "acusar",
"n": "beschuldigen (einer Tat); anklagen",
"ex": "Lo acusan de robo.",
"exN": "Er wird des Diebstahls beschuldigt.",
"pos": "v"
},
{
"t": "practicar",
"n": "üben (trainieren); (Sport) treiben",
"ex": "Practico el piano cada día.",
"exN": "Ich übe jeden Tag Klavier.",
"pos": "v"
},
{
"t": "pillar",
"n": "erwischen (umgangssprachlich)",
"ex": "Me pilló la lluvia.",
"exN": "Der Regen hat mich erwischt.",
"pos": "v"
},
{
"t": "el prometido / la prometida",
"n": "der Verlobte / die Verlobte (m / f)",
"ex": "Te presento a mi prometida.",
"exN": "Darf ich dir meine Verlobte vorstellen?",
"pos": "n"
},
{
"t": "concentrarse",
"n": "sich konzentrieren",
"ex": "No puedo concentrarme.",
"exN": "Ich kann mich nicht konzentrieren.",
"pos": "v"
},
{
"t": "el acusado / la acusada",
"n": "der Angeklagte / die Angeklagte (m / f)",
"ex": "El acusado es inocente.",
"exN": "Der Angeklagte ist unschuldig.",
"pos": "n"
},
{
"t": "la revista",
"n": "die Zeitschrift",
"ex": "Leo una revista en el tren.",
"exN": "Ich lese im Zug eine Zeitschrift.",
"pos": "n",
"g": "f"
},
{
"t": "la cuerda",
"n": "das Seil; die Saite",
"ex": "Agárrate a la cuerda.",
"exN": "Halt dich am Seil fest.",
"pos": "n",
"g": "f"
},
{
"t": "castigar",
"n": "bestrafen",
"ex": "Lo castigaron sin salir.",
"exN": "Er bekam Hausarrest.",
"pos": "v"
},
{
"t": "el objeto",
"n": "der Gegenstand",
"ex": "Un objeto extraño.",
"exN": "Ein seltsamer Gegenstand.",
"pos": "n",
"g": "m"
}
]
},
{
"id": "freq7",
"name": "Häufigste 1201–1400",
"words": [
{
"t": "el experto / la experta",
"n": "der Experte / die Expertin (m / f)",
"ex": "Es experta en arte.",
"exN": "Sie ist Kunstexpertin.",
"pos": "n"
},
{
"t": "el móvil",
"n": "das Handy (Spanien)",
"ex": "Se me cayó el móvil.",
"exN": "Mir ist das Handy runtergefallen.",
"pos": "n",
"g": "m"
},
{
"t": "el milagro",
"n": "das Wunder (Übernatürliches)",
"ex": "¡Es un milagro!",
"exN": "Es ist ein Wunder!",
"pos": "n",
"g": "m"
},
{
"t": "aprovechar",
"n": "nutzen (Gelegenheit); ausnutzen (Vorteil ziehen)",
"ex": "Aprovecha el buen tiempo.",
"exN": "Nutze das gute Wetter.",
"pos": "v"
},
{
"t": "el cigarrillo",
"n": "die Zigarette",
"ex": "Apagó el cigarrillo.",
"exN": "Er drückte die Zigarette aus.",
"pos": "n",
"g": "m"
},
{
"t": "la cadena",
"n": "die Kette; der (TV-)Sender (Sendergruppe)",
"ex": "Una cadena de oro.",
"exN": "Eine Goldkette.",
"pos": "n",
"g": "f"
},
{
"t": "llenar",
"n": "füllen; ausfüllen (Formular)",
"ex": "Llena el vaso de agua.",
"exN": "Füll das Glas mit Wasser.",
"pos": "v"
},
{
"t": "apartar",
"n": "beiseiteschieben; trennen (absondern)",
"ex": "Aparta la silla.",
"exN": "Schieb den Stuhl beiseite.",
"pos": "v"
},
{
"t": "la temporada",
"n": "die Saison; die Staffel (Serie)",
"ex": "Ya salió la nueva temporada.",
"exN": "Die neue Staffel ist schon draußen.",
"pos": "n",
"g": "f"
},
{
"t": "celoso / celosa",
"n": "eifersüchtig (m / f)",
"ex": "Está celoso de su hermano.",
"exN": "Er ist eifersüchtig auf seinen Bruder.",
"pos": "adj"
},
{
"t": "el tamaño",
"n": "die Größe (Ausmaß)",
"ex": "¿De qué tamaño es?",
"exN": "Wie groß ist es?",
"pos": "n",
"g": "m"
},
{
"t": "afortunado / afortunada",
"n": "vom Glück begünstigt; glücklich (hat Glück) (m / f)",
"ex": "Eres muy afortunado.",
"exN": "Du hast großes Glück.",
"pos": "adj"
},
{
"t": "el paquete",
"n": "das Paket; die Packung",
"ex": "Ha llegado un paquete.",
"exN": "Ein Paket ist angekommen.",
"pos": "n",
"g": "m"
},
{
"t": "desconocido / desconocida",
"n": "unbekannt (m / f)",
"ex": "Un número desconocido.",
"exN": "Eine unbekannte Nummer.",
"pos": "adj"
},
{
"t": "el desconocido / la desconocida",
"n": "der Fremde / die Fremde",
"ex": "Un desconocido llamó a la puerta.",
"exN": "Ein Fremder klopfte an die Tür.",
"pos": "n"
},
{
"t": "la emoción",
"n": "die Emotion; die Aufregung",
"ex": "¡Qué emoción!",
"exN": "Wie aufregend!",
"pos": "n",
"g": "f"
},
{
"t": "el personaje",
"n": "die Figur (Film, Buch)",
"ex": "Es mi personaje favorito.",
"exN": "Das ist meine Lieblingsfigur.",
"pos": "n",
"g": "m"
},
{
"t": "la pesadilla",
"n": "der Albtraum",
"ex": "Tuve una pesadilla.",
"exN": "Ich hatte einen Albtraum.",
"pos": "n",
"g": "f"
},
{
"t": "respetar",
"n": "respektieren",
"ex": "Respeta a tus mayores.",
"exN": "Respektiere die Älteren.",
"pos": "v"
},
{
"t": "rodear",
"n": "umgeben; umringen",
"ex": "La casa está rodeada de árboles.",
"exN": "Das Haus ist von Bäumen umgeben.",
"pos": "v"
},
{
"t": "federal",
"n": "Bundes-; föderal",
"ex": "El gobierno federal.",
"exN": "Die Bundesregierung.",
"pos": "other"
},
{
"t": "pesado / pesada",
"n": "schwer (Gewicht); nervig (m / f)",
"ex": "¡Qué pesado eres!",
"exN": "Bist du nervig!",
"pos": "adj"
},
{
"t": "impresionar",
"n": "beeindrucken",
"ex": "Me impresionó su voz.",
"exN": "Ihre Stimme hat mich beeindruckt.",
"pos": "v"
},
{
"t": "internet",
"n": "das Internet",
"ex": "Lo busqué en internet.",
"exN": "Ich habe es im Internet gesucht.",
"pos": "other"
},
{
"t": "atraer",
"n": "anziehen (Magnet, Interesse)",
"ex": "Los imanes atraen el metal.",
"exN": "Magnete ziehen Metall an.",
"pos": "v"
},
{
"t": "aparte",
"n": "beiseite; außerdem (noch dazu); extra (getrennt)",
"ex": "Eso es otro tema aparte.",
"exN": "Das ist ein anderes Thema.",
"pos": "other"
},
{
"t": "el alcohol",
"n": "der Alkohol",
"ex": "No bebo alcohol.",
"exN": "Ich trinke keinen Alkohol.",
"pos": "n",
"g": "m"
},
{
"t": "cancelar",
"n": "absagen; stornieren",
"ex": "Cancelaron el vuelo.",
"exN": "Der Flug wurde gestrichen.",
"pos": "v"
},
{
"t": "atractivo / atractiva",
"n": "attraktiv (m / f)",
"ex": "Es un hombre atractivo.",
"exN": "Er ist ein attraktiver Mann.",
"pos": "adj"
},
{
"t": "el cura",
"n": "der Priester; der Pfarrer (katholisch)",
"ex": "El cura dio la misa.",
"exN": "Der Priester hielt die Messe.",
"pos": "n",
"g": "m"
},
{
"t": "cobarde",
"n": "feige",
"ex": "Fue una decisión cobarde.",
"exN": "Es war eine feige Entscheidung.",
"pos": "adj"
},
{
"t": "el cobarde / la cobarde",
"n": "der Feigling",
"ex": "Eres un cobarde.",
"exN": "Du bist ein Feigling.",
"pos": "n"
},
{
"t": "contactar",
"n": "kontaktieren",
"ex": "Contacta con nosotros.",
"exN": "Kontaktiere uns.",
"pos": "v"
},
{
"t": "delicioso / deliciosa",
"n": "köstlich; lecker (sehr gut) (m / f)",
"ex": "La sopa está deliciosa.",
"exN": "Die Suppe ist köstlich.",
"pos": "adj"
},
{
"t": "deprisa",
"n": "schnell; eilig (Adverb, kurzes Wort)",
"ex": "Come muy deprisa.",
"exN": "Er isst sehr hastig.",
"pos": "other"
},
{
"t": "la rodilla",
"n": "das Knie",
"ex": "Me duele la rodilla.",
"exN": "Mir tut das Knie weh.",
"pos": "n",
"g": "f"
},
{
"t": "el curso",
"n": "der Kurs (Unterricht); das Schuljahr",
"ex": "Hago un curso de español.",
"exN": "Ich mache einen Spanischkurs.",
"pos": "n",
"g": "m"
},
{
"t": "ignorar",
"n": "ignorieren; nicht wissen",
"ex": "Ignoro la respuesta.",
"exN": "Ich weiß die Antwort nicht.",
"pos": "v"
},
{
"t": "el lago",
"n": "der See",
"ex": "Nadamos en el lago.",
"exN": "Wir schwimmen im See.",
"pos": "n",
"g": "m"
},
{
"t": "honesto / honesta",
"n": "ehrlich (anständig) (m / f)",
"ex": "Es una persona honesta.",
"exN": "Sie ist ein ehrlicher Mensch.",
"pos": "adj"
},
{
"t": "secuestrar",
"n": "entführen",
"ex": "Secuestraron un avión.",
"exN": "Sie haben ein Flugzeug entführt.",
"pos": "v"
},
{
"t": "el anciano / la anciana",
"n": "der alte Mann / die alte Frau (m / f)",
"ex": "Ayudó a una anciana.",
"exN": "Er half einer alten Frau.",
"pos": "n"
},
{
"t": "el fútbol",
"n": "der Fußball (Sport)",
"ex": "Juego al fútbol los domingos.",
"exN": "Sonntags spiele ich Fußball.",
"pos": "n",
"g": "m"
},
{
"t": "civil",
"n": "zivil; bürgerlich",
"ex": "La guerra civil.",
"exN": "Der Bürgerkrieg.",
"pos": "other"
},
{
"t": "la gloria",
"n": "der Ruhm (Ehre)",
"ex": "Luchó por la gloria.",
"exN": "Er kämpfte für den Ruhm.",
"pos": "n",
"g": "f"
},
{
"t": "firme",
"n": "fest (nicht wackelig); standhaft",
"ex": "Mantente firme.",
"exN": "Bleib standhaft.",
"pos": "other"
},
{
"t": "la torre",
"n": "der Turm",
"ex": "La torre de la iglesia.",
"exN": "Der Kirchturm.",
"pos": "n",
"g": "f"
},
{
"t": "el instituto",
"n": "das Gymnasium (Spanien); das Institut",
"ex": "Voy al instituto en bici.",
"exN": "Ich fahre mit dem Rad zur Schule.",
"pos": "n",
"g": "m"
},
{
"t": "anterior",
"n": "vorherig; vorige",
"ex": "La semana anterior.",
"exN": "Die Woche davor.",
"pos": "other"
},
{
"t": "adecuado / adecuada",
"n": "passend; angemessen (geeignet) (m / f)",
"ex": "No es el momento adecuado.",
"exN": "Es ist nicht der passende Moment.",
"pos": "adj"
},
{
"t": "apestar",
"n": "stinken",
"ex": "Esto apesta.",
"exN": "Das stinkt.",
"pos": "v"
},
{
"t": "el salón",
"n": "das Wohnzimmer; der Saal (Festsaal)",
"ex": "Estamos en el salón.",
"exN": "Wir sind im Wohnzimmer.",
"pos": "n",
"g": "m"
},
{
"t": "la medida",
"n": "das Maß; die Maßnahme",
"ex": "Tomaron medidas.",
"exN": "Sie haben Maßnahmen ergriffen.",
"pos": "n",
"g": "f"
},
{
"t": "la excusa",
"n": "die Ausrede",
"ex": "No me pongas excusas.",
"exN": "Komm mir nicht mit Ausreden.",
"pos": "n",
"g": "f"
},
{
"t": "opinar",
"n": "meinen; denken (Meinung)",
"ex": "¿Tú qué opinas?",
"exN": "Was meinst du?",
"pos": "v"
},
{
"t": "el cheque",
"n": "der Scheck",
"ex": "Pagó con un cheque.",
"exN": "Er hat mit Scheck bezahlt.",
"pos": "n",
"g": "m"
},
{
"t": "el funeral",
"n": "die Trauerfeier; die Beerdigung",
"ex": "Fuimos al funeral.",
"exN": "Wir gingen zur Beerdigung.",
"pos": "n",
"g": "m"
},
{
"t": "el ganador / la ganadora",
"n": "der Gewinner / die Gewinnerin (m / f)",
"ex": "¡Y el ganador es…!",
"exN": "Und der Gewinner ist …!",
"pos": "n"
},
{
"t": "el lío",
"n": "das Durcheinander; der Ärger",
"ex": "Me metí en un lío.",
"exN": "Ich bin in Schwierigkeiten geraten.",
"pos": "n",
"g": "m"
},
{
"t": "claramente",
"n": "deutlich; klar (Adverb)",
"ex": "Habla claramente.",
"exN": "Sprich deutlich.",
"pos": "other"
},
{
"t": "arrastrar",
"n": "schleifen; ziehen (am Boden)",
"ex": "Arrastra la maleta.",
"exN": "Er zieht den Koffer hinter sich her.",
"pos": "v"
},
{
"t": "la gira",
"n": "die Tournee; die Rundreise",
"ex": "La banda está de gira.",
"exN": "Die Band ist auf Tournee.",
"pos": "n",
"g": "f"
},
{
"t": "el oso",
"n": "der Bär",
"ex": "Vimos un oso en el bosque.",
"exN": "Wir sahen einen Bären im Wald.",
"pos": "n",
"g": "m"
},
{
"t": "la protección",
"n": "der Schutz",
"ex": "Usa protección solar.",
"exN": "Benutz Sonnenschutz.",
"pos": "n",
"g": "f"
},
{
"t": "trabajador / trabajadora",
"n": "fleißig (m / f)",
"ex": "Es muy trabajadora.",
"exN": "Sie ist sehr fleißig.",
"pos": "adj"
},
{
"t": "el trabajador / la trabajadora",
"n": "der Arbeiter / die Arbeiterin (allgemein)",
"ex": "Los trabajadores piden mejores sueldos.",
"exN": "Die Arbeiter fordern bessere Löhne.",
"pos": "n"
},
{
"t": "juzgar",
"n": "urteilen; beurteilen",
"ex": "No me juzgues.",
"exN": "Urteile nicht über mich.",
"pos": "v"
},
{
"t": "proponer",
"n": "vorschlagen",
"ex": "Te propongo un trato.",
"exN": "Ich schlage dir einen Deal vor.",
"pos": "v"
},
{
"t": "la corriente",
"n": "der Strom (fließend); die Strömung",
"ex": "Se fue la corriente.",
"exN": "Der Strom ist ausgefallen.",
"pos": "n",
"g": "f"
},
{
"t": "la muñeca",
"n": "die Puppe (Spielzeug); das Handgelenk",
"ex": "Mi hija juega con su muñeca.",
"exN": "Meine Tochter spielt mit ihrer Puppe.",
"pos": "n",
"g": "f"
},
{
"t": "la diversión",
"n": "der Spaß; die Unterhaltung",
"ex": "Solo es por diversión.",
"exN": "Es ist nur zum Spaß.",
"pos": "n",
"g": "f"
},
{
"t": "la nieve",
"n": "der Schnee",
"ex": "Hay mucha nieve.",
"exN": "Es liegt viel Schnee.",
"pos": "n",
"g": "f"
},
{
"t": "el empleo",
"n": "die Stelle; die Beschäftigung (Arbeitsverhältnis)",
"ex": "Busco empleo.",
"exN": "Ich suche eine Stelle.",
"pos": "n",
"g": "m"
},
{
"t": "la solución",
"n": "die Lösung",
"ex": "No hay solución.",
"exN": "Es gibt keine Lösung.",
"pos": "n",
"g": "f"
},
{
"t": "afectar",
"n": "betreffen; beeinträchtigen",
"ex": "La crisis nos afecta a todos.",
"exN": "Die Krise betrifft uns alle.",
"pos": "v"
},
{
"t": "mundial",
"n": "weltweit; Welt-",
"ex": "Es un problema mundial.",
"exN": "Es ist ein weltweites Problem.",
"pos": "other"
},
{
"t": "fijarse",
"n": "achten (auf); bemerken (genau hinsehen)",
"ex": "Fíjate en los detalles.",
"exN": "Achte auf die Details.",
"pos": "v"
},
{
"t": "la deuda",
"n": "die Schuld (Geld)",
"ex": "Tengo deudas.",
"exN": "Ich habe Schulden.",
"pos": "n",
"g": "f"
},
{
"t": "la venganza",
"n": "die Rache",
"ex": "Quiere venganza.",
"exN": "Er will Rache.",
"pos": "n",
"g": "f"
},
{
"t": "cobrar",
"n": "kassieren; (Geld) verlangen",
"ex": "¿Cuánto te cobraron?",
"exN": "Wie viel haben sie dir abverlangt?",
"pos": "v"
},
{
"t": "lento / lenta",
"n": "langsam (Adjektiv) (m / f)",
"ex": "El tren es muy lento.",
"exN": "Der Zug ist sehr langsam.",
"pos": "adj"
},
{
"t": "útil",
"n": "nützlich",
"ex": "Es un consejo muy útil.",
"exN": "Das ist ein sehr nützlicher Rat.",
"pos": "other"
},
{
"t": "el rastro",
"n": "die Spur (Fährte); der Flohmarkt (Madrid)",
"ex": "No dejó rastro.",
"exN": "Er hinterließ keine Spur.",
"pos": "n",
"g": "m"
},
{
"t": "molesto / molesta",
"n": "lästig; verärgert (m / f)",
"ex": "Está molesta conmigo.",
"exN": "Sie ist sauer auf mich.",
"pos": "adj"
},
{
"t": "el incendio",
"n": "der Brand",
"ex": "Hubo un incendio en el bosque.",
"exN": "Es gab einen Waldbrand.",
"pos": "n",
"g": "m"
},
{
"t": "emocionarse",
"n": "gerührt sein; sich begeistern",
"ex": "Me emocioné al verla.",
"exN": "Ich war gerührt, als ich sie sah.",
"pos": "v"
},
{
"t": "la milla",
"n": "die Meile",
"ex": "Está a una milla de aquí.",
"exN": "Es ist eine Meile von hier.",
"pos": "n",
"g": "f"
},
{
"t": "la letra",
"n": "der Buchstabe; der Liedtext",
"ex": "Escribe con letra clara.",
"exN": "Schreib mit deutlicher Schrift.",
"pos": "n",
"g": "f"
},
{
"t": "la granja",
"n": "der Bauernhof",
"ex": "Mis tíos tienen una granja.",
"exN": "Mein Onkel und meine Tante haben einen Bauernhof.",
"pos": "n",
"g": "f"
},
{
"t": "ofender",
"n": "beleidigen (Gefühle verletzen); kränken",
"ex": "No quería ofenderte.",
"exN": "Ich wollte dich nicht kränken.",
"pos": "v"
},
{
"t": "destrozar",
"n": "zerstören; kaputt machen (völlig)",
"ex": "La tormenta destrozó el tejado.",
"exN": "Der Sturm zerstörte das Dach.",
"pos": "v"
},
{
"t": "la entrega",
"n": "die Lieferung (Übergabe); die Abgabe",
"ex": "La entrega es mañana.",
"exN": "Die Lieferung ist morgen.",
"pos": "n",
"g": "f"
},
{
"t": "probable",
"n": "wahrscheinlich (Adjektiv)",
"ex": "Es probable que llueva.",
"exN": "Es ist wahrscheinlich, dass es regnet.",
"pos": "other"
},
{
"t": "la camioneta",
"n": "der Lieferwagen; der Pick-up",
"ex": "Llegaron en una camioneta blanca.",
"exN": "Sie kamen in einem weißen Lieferwagen.",
"pos": "n",
"g": "f"
},
{
"t": "romántico / romántica",
"n": "romantisch (m / f)",
"ex": "Una cena romántica.",
"exN": "Ein romantisches Abendessen.",
"pos": "adj"
},
{
"t": "presionar",
"n": "Druck machen; drücken (Knopf)",
"ex": "No me presiones.",
"exN": "Setz mich nicht unter Druck.",
"pos": "v"
},
{
"t": "la tecnología",
"n": "die Technik (allgemein); die Technologie",
"ex": "La tecnología avanza rápido.",
"exN": "Die Technik entwickelt sich schnell.",
"pos": "n",
"g": "f"
},
{
"t": "el bolso",
"n": "die Handtasche",
"ex": "¿Has visto mi bolso?",
"exN": "Hast du meine Handtasche gesehen?",
"pos": "n",
"g": "m"
},
{
"t": "la comunidad",
"n": "die Gemeinschaft",
"ex": "Una comunidad pequeña.",
"exN": "Eine kleine Gemeinschaft.",
"pos": "n",
"g": "f"
},
{
"t": "el conocimiento",
"n": "das Wissen; das Bewusstsein (bei … sein)",
"ex": "Perdió el conocimiento.",
"exN": "Er verlor das Bewusstsein.",
"pos": "n",
"g": "m"
},
{
"t": "violar",
"n": "verletzen (Gesetz, Regel); vergewaltigen",
"ex": "Violó la ley.",
"exN": "Er hat gegen das Gesetz verstoßen.",
"pos": "v"
},
{
"t": "el celular",
"n": "das Handy (Lateinamerika)",
"ex": "Te llamo al celular.",
"exN": "Ich rufe dich auf dem Handy an.",
"pos": "n",
"g": "m"
},
{
"t": "la altura",
"n": "die Höhe",
"ex": "Tengo miedo a las alturas.",
"exN": "Ich habe Höhenangst.",
"pos": "n",
"g": "f"
},
{
"t": "la amistad",
"n": "die Freundschaft",
"ex": "Nuestra amistad es importante.",
"exN": "Unsere Freundschaft ist wichtig.",
"pos": "n",
"g": "f"
},
{
"t": "el reino",
"n": "das Königreich; das Reich (eines Königs)",
"ex": "El Reino Unido.",
"exN": "Das Vereinigte Königreich.",
"pos": "n",
"g": "m"
},
{
"t": "el asistente / la asistente",
"n": "der Assistent / die Assistentin (m / f)",
"ex": "Habla con mi asistente.",
"exN": "Sprich mit meinem Assistenten.",
"pos": "n"
},
{
"t": "el centavo",
"n": "der Cent",
"ex": "No tengo ni un centavo.",
"exN": "Ich habe keinen Cent.",
"pos": "n",
"g": "m"
},
{
"t": "atravesar",
"n": "überqueren; durchqueren (hindurchgehen)",
"ex": "Atravesamos el río.",
"exN": "Wir überquerten den Fluss.",
"pos": "v"
},
{
"t": "el esclavo / la esclava",
"n": "der Sklave / die Sklavin (m / f)",
"ex": "No soy tu esclavo.",
"exN": "Ich bin nicht dein Sklave.",
"pos": "n"
},
{
"t": "apretar",
"n": "fest drücken; drücken (Schuhe)",
"ex": "Me aprietan los zapatos.",
"exN": "Die Schuhe drücken mich.",
"pos": "v"
},
{
"t": "recién",
"n": "gerade erst; frisch (soeben gemacht)",
"ex": "Recién llegué.",
"exN": "Ich bin gerade erst angekommen.",
"pos": "other"
},
{
"t": "el compromiso",
"n": "die Verpflichtung; die Verlobung",
"ex": "Tengo un compromiso esta noche.",
"exN": "Ich habe heute Abend eine Verpflichtung.",
"pos": "n",
"g": "m"
},
{
"t": "establecer",
"n": "festlegen (Regeln); gründen (errichten)",
"ex": "Establecimos unas reglas.",
"exN": "Wir haben Regeln festgelegt.",
"pos": "v"
},
{
"t": "la taza",
"n": "die Tasse",
"ex": "Una taza de té.",
"exN": "Eine Tasse Tee.",
"pos": "n",
"g": "f"
},
{
"t": "el producto",
"n": "das Produkt",
"ex": "Es un producto nuevo.",
"exN": "Es ist ein neues Produkt.",
"pos": "n",
"g": "m"
},
{
"t": "la clave",
"n": "der Schlüssel (Lösung); das Passwort (Code)",
"ex": "La clave es la paciencia.",
"exN": "Der Schlüssel ist Geduld.",
"pos": "n",
"g": "f"
},
{
"t": "relacionar",
"n": "in Verbindung bringen",
"ex": "No lo relaciono con nada.",
"exN": "Ich bringe es mit nichts in Verbindung.",
"pos": "v"
},
{
"t": "el hombro",
"n": "die Schulter",
"ex": "Me duele el hombro.",
"exN": "Mir tut die Schulter weh.",
"pos": "n",
"g": "m"
},
{
"t": "el evento",
"n": "das Ereignis; die Veranstaltung (Event)",
"ex": "Es un evento importante.",
"exN": "Es ist eine wichtige Veranstaltung.",
"pos": "n",
"g": "m"
},
{
"t": "el ala",
"n": "der Flügel (Vogel, Flugzeug)",
"ex": "El pájaro tiene un ala rota.",
"exN": "Der Vogel hat einen gebrochenen Flügel.",
"pos": "n",
"g": "f"
},
{
"t": "la visión",
"n": "die Vision; die Sicht",
"ex": "Tiene una visión clara del futuro.",
"exN": "Sie hat eine klare Vorstellung von der Zukunft.",
"pos": "n",
"g": "f"
},
{
"t": "ilegal",
"n": "illegal",
"ex": "Eso es ilegal.",
"exN": "Das ist illegal.",
"pos": "other"
},
{
"t": "el rumor",
"n": "das Gerücht",
"ex": "Es solo un rumor.",
"exN": "Es ist nur ein Gerücht.",
"pos": "n",
"g": "m"
},
{
"t": "la risa",
"n": "das Lachen",
"ex": "Me dio la risa.",
"exN": "Ich musste lachen.",
"pos": "n",
"g": "f"
},
{
"t": "la felicitación",
"n": "der Glückwunsch",
"ex": "¡Felicitaciones!",
"exN": "Herzlichen Glückwunsch!",
"pos": "n",
"g": "f"
},
{
"t": "marcar",
"n": "markieren; wählen (Telefon); ein Tor schießen",
"ex": "Marcó un gol.",
"exN": "Er hat ein Tor geschossen.",
"pos": "v"
},
{
"t": "el labio",
"n": "die Lippe",
"ex": "Tengo los labios secos.",
"exN": "Ich habe trockene Lippen.",
"pos": "n",
"g": "m"
},
{
"t": "requerir",
"n": "erfordern",
"ex": "Requiere mucha paciencia.",
"exN": "Es erfordert viel Geduld.",
"pos": "v"
},
{
"t": "parado / parada",
"n": "arbeitslos (Spanien); stehend (Lateinamerika) (m / f)",
"ex": "Está parado desde mayo.",
"exN": "Er ist seit Mai arbeitslos.",
"pos": "adj"
},
{
"t": "el cero",
"n": "die Null",
"ex": "Dos a cero.",
"exN": "Zwei zu null.",
"pos": "n",
"g": "m"
},
{
"t": "el canal",
"n": "der Kanal; der (TV-)Sender (Programm)",
"ex": "Cambia de canal.",
"exN": "Schalt um.",
"pos": "n",
"g": "m"
},
{
"t": "el mate",
"n": "der Mate-Tee",
"ex": "Tomamos mate.",
"exN": "Wir trinken Mate.",
"pos": "n",
"g": "m"
},
{
"t": "la cirugía",
"n": "die Chirurgie; die Operation (Eingriff)",
"ex": "Necesita cirugía.",
"exN": "Er muss operiert werden.",
"pos": "n",
"g": "f"
},
{
"t": "la fortuna",
"n": "das Vermögen; das Glück (Schicksal)",
"ex": "Hizo una fortuna.",
"exN": "Er hat ein Vermögen gemacht.",
"pos": "n",
"g": "f"
},
{
"t": "el lunes",
"n": "der Montag",
"ex": "El lunes empiezo.",
"exN": "Am Montag fange ich an.",
"pos": "n",
"g": "m"
},
{
"t": "la nación",
"n": "die Nation",
"ex": "Las Naciones Unidas.",
"exN": "Die Vereinten Nationen.",
"pos": "n",
"g": "f"
},
{
"t": "el sobrino / la sobrina",
"n": "der Neffe / die Nichte (m / f)",
"ex": "Mi sobrina tiene tres años.",
"exN": "Meine Nichte ist drei Jahre alt.",
"pos": "n"
},
{
"t": "la alegría",
"n": "die Freude",
"ex": "¡Qué alegría verte!",
"exN": "Was für eine Freude, dich zu sehen!",
"pos": "n",
"g": "f"
},
{
"t": "la ira",
"n": "der Zorn; die Wut (heftiger Zorn)",
"ex": "Gritó con ira.",
"exN": "Er schrie vor Wut.",
"pos": "n",
"g": "f"
},
{
"t": "la pata",
"n": "die Pfote; das Bein (Tier, Möbel)",
"ex": "El perro me dio la pata.",
"exN": "Der Hund gab mir die Pfote.",
"pos": "n",
"g": "f"
},
{
"t": "el cáncer",
"n": "der Krebs (Krankheit)",
"ex": "Superó el cáncer.",
"exN": "Sie hat den Krebs besiegt.",
"pos": "n",
"g": "m"
},
{
"t": "la mina",
"n": "das Bergwerk; die Mine",
"ex": "Trabajaba en una mina.",
"exN": "Er arbeitete in einem Bergwerk.",
"pos": "n",
"g": "f"
},
{
"t": "el conductor / la conductora",
"n": "der Fahrer / die Fahrerin (m / f)",
"ex": "El conductor frenó.",
"exN": "Der Fahrer bremste.",
"pos": "n"
},
{
"t": "prohibir",
"n": "verbieten",
"ex": "Está prohibido fumar.",
"exN": "Rauchen ist verboten.",
"pos": "v"
},
{
"t": "suave",
"n": "weich; sanft",
"ex": "Una tela muy suave.",
"exN": "Ein sehr weicher Stoff.",
"pos": "other"
},
{
"t": "nadar",
"n": "schwimmen (Sport)",
"ex": "¿Sabes nadar?",
"exN": "Kannst du schwimmen?",
"pos": "v"
},
{
"t": "bravo / brava",
"n": "wild (Stier); mutig (draufgängerisch); (Lateinamerika) wütend (m / f)",
"ex": "El mar está bravo.",
"exN": "Das Meer ist wild.",
"pos": "adj"
},
{
"t": "decepcionar",
"n": "enttäuschen",
"ex": "No me decepciones.",
"exN": "Enttäusch mich nicht.",
"pos": "v"
},
{
"t": "la charla",
"n": "das Gespräch; der Vortrag (locker)",
"ex": "Tuvimos una charla.",
"exN": "Wir hatten ein Gespräch.",
"pos": "n",
"g": "f"
},
{
"t": "el combate",
"n": "der Kampf (Gefecht)",
"ex": "Murió en combate.",
"exN": "Er fiel im Kampf.",
"pos": "n",
"g": "m"
},
{
"t": "la inteligencia",
"n": "die Intelligenz",
"ex": "La inteligencia artificial.",
"exN": "Die künstliche Intelligenz.",
"pos": "n",
"g": "f"
},
{
"t": "pintar",
"n": "malen; streichen",
"ex": "Pintamos la pared de azul.",
"exN": "Wir haben die Wand blau gestrichen.",
"pos": "v"
},
{
"t": "el abrigo",
"n": "der Mantel",
"ex": "Ponte el abrigo, hace frío.",
"exN": "Zieh den Mantel an, es ist kalt.",
"pos": "n",
"g": "m"
},
{
"t": "la explosión",
"n": "die Explosion",
"ex": "Se oyó una explosión.",
"exN": "Man hörte eine Explosion.",
"pos": "n",
"g": "f"
},
{
"t": "el estómago",
"n": "der Magen",
"ex": "Me duele el estómago.",
"exN": "Ich habe Bauchschmerzen.",
"pos": "n",
"g": "m"
},
{
"t": "la campaña",
"n": "die Kampagne; der Wahlkampf",
"ex": "La campaña electoral.",
"exN": "Der Wahlkampf.",
"pos": "n",
"g": "f"
},
{
"t": "la ventaja",
"n": "der Vorteil",
"ex": "Tiene muchas ventajas.",
"exN": "Es hat viele Vorteile.",
"pos": "n",
"g": "f"
},
{
"t": "la agencia",
"n": "die Agentur",
"ex": "Una agencia de viajes.",
"exN": "Ein Reisebüro.",
"pos": "n",
"g": "f"
},
{
"t": "la cola",
"n": "die Schlange (Warteschlange); der Schwanz",
"ex": "Hay mucha cola.",
"exN": "Es gibt eine lange Schlange.",
"pos": "n",
"g": "f"
},
{
"t": "la sonrisa",
"n": "das Lächeln",
"ex": "Tiene una sonrisa bonita.",
"exN": "Sie hat ein schönes Lächeln.",
"pos": "n",
"g": "f"
},
{
"t": "despejar",
"n": "räumen; aufklaren",
"ex": "Despeja la mesa.",
"exN": "Räum den Tisch frei.",
"pos": "v"
},
{
"t": "el vehículo",
"n": "das Fahrzeug",
"ex": "Un vehículo robado.",
"exN": "Ein gestohlenes Fahrzeug.",
"pos": "n",
"g": "m"
},
{
"t": "el terrorista / la terrorista",
"n": "der Terrorist / die Terroristin (m / f)",
"ex": "Detuvieron a un terrorista.",
"exN": "Ein Terrorist wurde festgenommen.",
"pos": "n"
},
{
"t": "comercial",
"n": "kommerziell; Handels-",
"ex": "Un centro comercial.",
"exN": "Ein Einkaufszentrum.",
"pos": "other"
},
{
"t": "rápidamente",
"n": "schnell (Adverb, langes Wort)",
"ex": "Respondió rápidamente.",
"exN": "Er antwortete schnell.",
"pos": "other"
},
{
"t": "capturar",
"n": "fangen; gefangen nehmen",
"ex": "Capturaron al fugitivo.",
"exN": "Sie fassten den Flüchtigen.",
"pos": "v"
},
{
"t": "a bordo",
"n": "an Bord",
"ex": "Bienvenidos a bordo.",
"exN": "Willkommen an Bord.",
"pos": "other"
},
{
"t": "la violencia",
"n": "die Gewalt",
"ex": "No a la violencia.",
"exN": "Nein zur Gewalt.",
"pos": "n",
"g": "f"
},
{
"t": "desgraciado / desgraciada",
"n": "unglücklich (m / f)",
"ex": "Tuvo una vida desgraciada.",
"exN": "Er hatte ein unglückliches Leben.",
"pos": "adj"
},
{
"t": "el desgraciado / la desgraciada",
"n": "der Mistkerl / das Miststück",
"ex": "Ese desgraciado me robó el dinero.",
"exN": "Dieser Mistkerl hat mir das Geld gestohlen.",
"pos": "n"
},
{
"t": "el ritmo",
"n": "der Rhythmus; das Tempo",
"ex": "Sigue el ritmo.",
"exN": "Halt den Rhythmus.",
"pos": "n",
"g": "m"
},
{
"t": "la pizza",
"n": "die Pizza",
"ex": "Pedimos una pizza.",
"exN": "Wir bestellen eine Pizza.",
"pos": "n",
"g": "f"
},
{
"t": "aumentar",
"n": "zunehmen; erhöhen (Menge, Preis)",
"ex": "Los precios aumentan.",
"exN": "Die Preise steigen.",
"pos": "v"
},
{
"t": "asombroso / asombrosa",
"n": "erstaunlich (m / f)",
"ex": "Es asombroso.",
"exN": "Das ist erstaunlich.",
"pos": "adj"
},
{
"t": "la desgracia",
"n": "das Unglück",
"ex": "Por desgracia, no puedo.",
"exN": "Leider kann ich nicht.",
"pos": "n",
"g": "f"
},
{
"t": "la presencia",
"n": "die Anwesenheit",
"ex": "Gracias por su presencia.",
"exN": "Danke für Ihre Anwesenheit.",
"pos": "n",
"g": "f"
},
{
"t": "el cable",
"n": "das Kabel",
"ex": "Este cable no funciona.",
"exN": "Dieses Kabel funktioniert nicht.",
"pos": "n",
"g": "m"
},
{
"t": "la chaqueta",
"n": "die Jacke",
"ex": "Me quito la chaqueta.",
"exN": "Ich ziehe die Jacke aus.",
"pos": "n",
"g": "f"
},
{
"t": "el tratamiento",
"n": "die Behandlung",
"ex": "El tratamiento dura un mes.",
"exN": "Die Behandlung dauert einen Monat.",
"pos": "n",
"g": "m"
},
{
"t": "comunicar",
"n": "mitteilen",
"ex": "Le comunicamos la noticia.",
"exN": "Wir haben ihm die Nachricht mitgeteilt.",
"pos": "v"
},
{
"t": "animar",
"n": "ermutigen; aufmuntern",
"ex": "Me animó a seguir.",
"exN": "Er hat mich ermutigt weiterzumachen.",
"pos": "v"
},
{
"t": "revelar",
"n": "enthüllen; verraten (Geheimnis)",
"ex": "No reveles el secreto.",
"exN": "Verrate das Geheimnis nicht.",
"pos": "v"
},
{
"t": "la hoja",
"n": "das Blatt (Baum, Papier)",
"ex": "Las hojas caen en otoño.",
"exN": "Im Herbst fallen die Blätter.",
"pos": "n",
"g": "f"
},
{
"t": "la bestia",
"n": "die Bestie",
"ex": "Es una bestia.",
"exN": "Er ist eine Bestie.",
"pos": "n",
"g": "f"
},
{
"t": "el marco",
"n": "der Rahmen (Bild, Tür)",
"ex": "Un marco de madera.",
"exN": "Ein Holzrahmen.",
"pos": "n",
"g": "m"
},
{
"t": "aparentemente",
"n": "anscheinend",
"ex": "Aparentemente, nadie lo vio.",
"exN": "Anscheinend hat ihn niemand gesehen.",
"pos": "other"
},
{
"t": "el patrón / la patrona",
"n": "der Chef / die Chefin; der Schutzheilige (m / f)",
"ex": "El patrón no está.",
"exN": "Der Chef ist nicht da.",
"pos": "n"
},
{
"t": "el tratado",
"n": "der Vertrag (zwischen Staaten)",
"ex": "Firmaron un tratado de paz.",
"exN": "Sie unterzeichneten einen Friedensvertrag.",
"pos": "n",
"g": "m"
},
{
"t": "el coma",
"n": "das Koma",
"ex": "Estuvo en coma.",
"exN": "Er lag im Koma.",
"pos": "n",
"g": "m"
},
{
"t": "la fila",
"n": "die Reihe (Sitze, Personen); die Schlange (Lateinamerika)",
"ex": "Nos sentamos en la primera fila.",
"exN": "Wir setzten uns in die erste Reihe.",
"pos": "n",
"g": "f"
},
{
"t": "la coincidencia",
"n": "der Zufall (Zusammentreffen); die Übereinstimmung",
"ex": "¡Qué coincidencia!",
"exN": "Was für ein Zufall!",
"pos": "n",
"g": "f"
},
{
"t": "interno / interna",
"n": "intern; innere (m / f)",
"ex": "Un problema interno.",
"exN": "Ein internes Problem.",
"pos": "adj"
},
{
"t": "describir",
"n": "beschreiben",
"ex": "Describe al hombre.",
"exN": "Beschreib den Mann.",
"pos": "v"
},
{
"t": "la moda",
"n": "die Mode",
"ex": "Está de moda.",
"exN": "Es ist in Mode.",
"pos": "n",
"g": "f"
},
{
"t": "la comunicación",
"n": "die Kommunikation",
"ex": "La comunicación es clave.",
"exN": "Kommunikation ist entscheidend.",
"pos": "n",
"g": "f"
},
{
"t": "la sesión",
"n": "die Sitzung",
"ex": "La sesión empieza a las diez.",
"exN": "Die Sitzung beginnt um zehn.",
"pos": "n",
"g": "f"
},
{
"t": "curioso / curiosa",
"n": "neugierig; seltsam (kurios) (m / f)",
"ex": "No seas tan curioso.",
"exN": "Sei nicht so neugierig.",
"pos": "adj"
},
{
"t": "el concierto",
"n": "das Konzert",
"ex": "Vamos a un concierto.",
"exN": "Wir gehen auf ein Konzert.",
"pos": "n",
"g": "m"
},
{
"t": "el delito",
"n": "die Straftat; das Delikt",
"ex": "Cometió un delito.",
"exN": "Er hat eine Straftat begangen.",
"pos": "n",
"g": "m"
},
{
"t": "el detenido / la detenida",
"n": "der Festgenommene / die Festgenommene (m / f)",
"ex": "El detenido no habló.",
"exN": "Der Festgenommene sagte nichts.",
"pos": "n"
},
{
"t": "el senador / la senadora",
"n": "der Senator / die Senatorin (m / f)",
"ex": "El senador votó en contra.",
"exN": "Der Senator stimmte dagegen.",
"pos": "n"
},
{
"t": "la explicación",
"n": "die Erklärung (Erläuterung)",
"ex": "No hay explicación.",
"exN": "Es gibt keine Erklärung.",
"pos": "n",
"g": "f"
},
{
"t": "basarse",
"n": "beruhen (auf)",
"ex": "La película se basa en un libro.",
"exN": "Der Film beruht auf einem Buch.",
"pos": "v"
},
{
"t": "la ruta",
"n": "die Route; die Strecke (Reiseweg)",
"ex": "Tomamos otra ruta.",
"exN": "Wir nahmen eine andere Route.",
"pos": "n",
"g": "f"
}
]
},
{
"id": "freq8",
"name": "Häufigste 1401–1600",
"words": [
{
"t": "el vampiro",
"n": "der Vampir",
"ex": "No creo en vampiros.",
"exN": "Ich glaube nicht an Vampire.",
"pos": "n",
"g": "m"
},
{
"t": "cuidarse",
"n": "auf sich aufpassen",
"ex": "¡Cuídate!",
"exN": "Pass auf dich auf!",
"pos": "v"
},
{
"t": "el armario",
"n": "der Schrank (für Kleidung); der Kleiderschrank",
"ex": "La ropa está en el armario.",
"exN": "Die Kleidung ist im Schrank.",
"pos": "n",
"g": "m"
},
{
"t": "aburrido / aburrida",
"n": "langweilig; gelangweilt (m / f)",
"ex": "Estoy aburrido.",
"exN": "Mir ist langweilig.",
"pos": "adj"
},
{
"t": "el espía / la espía",
"n": "der Spion / die Spionin (m / f)",
"ex": "Era un espía ruso.",
"exN": "Er war ein russischer Spion.",
"pos": "n"
},
{
"t": "el whisky",
"n": "der Whisky",
"ex": "Un whisky con hielo.",
"exN": "Ein Whisky mit Eis.",
"pos": "n",
"g": "m"
},
{
"t": "magnífico / magnífica",
"n": "großartig; herrlich (m / f)",
"ex": "¡Magnífico trabajo!",
"exN": "Großartige Arbeit!",
"pos": "adj"
},
{
"t": "la maravilla",
"n": "das Wunder (etwas Großartiges); etwas Wunderbares",
"ex": "Es una maravilla.",
"exN": "Es ist wunderbar.",
"pos": "n",
"g": "f"
},
{
"t": "el botón",
"n": "der Knopf",
"ex": "Pulsa el botón rojo.",
"exN": "Drück den roten Knopf.",
"pos": "n",
"g": "m"
},
{
"t": "impedir",
"n": "verhindern",
"ex": "Nadie puede impedirlo.",
"exN": "Niemand kann es verhindern.",
"pos": "v"
},
{
"t": "la actividad",
"n": "die Aktivität; die Tätigkeit",
"ex": "Hay muchas actividades.",
"exN": "Es gibt viele Aktivitäten.",
"pos": "n",
"g": "f"
},
{
"t": "obvio / obvia",
"n": "offensichtlich (Adjektiv, kurzes Wort) (m / f)",
"ex": "Es obvio.",
"exN": "Das ist offensichtlich.",
"pos": "adj"
},
{
"t": "el palacio",
"n": "der Palast",
"ex": "El palacio real.",
"exN": "Der Königspalast.",
"pos": "n",
"g": "m"
},
{
"t": "muchísimo / muchísima",
"n": "sehr viel (m / f)",
"ex": "Te quiero muchísimo.",
"exN": "Ich hab dich sehr, sehr lieb.",
"pos": "adj"
},
{
"t": "el chiste",
"n": "der Witz (den man erzählt)",
"ex": "Cuéntame un chiste.",
"exN": "Erzähl mir einen Witz.",
"pos": "n",
"g": "m"
},
{
"t": "el perdedor / la perdedora",
"n": "der Verlierer / die Verliererin (m / f)",
"ex": "No seas mal perdedor.",
"exN": "Sei kein schlechter Verlierer.",
"pos": "n"
},
{
"t": "reducir",
"n": "verringern; reduzieren",
"ex": "Reduce la velocidad.",
"exN": "Verringere die Geschwindigkeit.",
"pos": "v"
},
{
"t": "desesperado / desesperada",
"n": "verzweifelt (m / f)",
"ex": "Estoy desesperada.",
"exN": "Ich bin verzweifelt.",
"pos": "adj"
},
{
"t": "seco / seca",
"n": "trocken (m / f)",
"ex": "La ropa ya está seca.",
"exN": "Die Wäsche ist schon trocken.",
"pos": "adj"
},
{
"t": "el arresto",
"n": "die Festnahme; der Arrest",
"ex": "Queda usted bajo arresto.",
"exN": "Sie sind verhaftet.",
"pos": "n",
"g": "m"
},
{
"t": "la ambulancia",
"n": "der Krankenwagen",
"ex": "¡Llamen a una ambulancia!",
"exN": "Ruft einen Krankenwagen!",
"pos": "n",
"g": "f"
},
{
"t": "la alarma",
"n": "der Alarm (Signal); die Alarmanlage",
"ex": "Sonó la alarma.",
"exN": "Der Alarm ging los.",
"pos": "n",
"g": "f"
},
{
"t": "el diamante",
"n": "der Diamant",
"ex": "Un anillo de diamantes.",
"exN": "Ein Diamantring.",
"pos": "n",
"g": "m"
},
{
"t": "la importancia",
"n": "die Bedeutung (Wichtigkeit); die Wichtigkeit",
"ex": "No tiene importancia.",
"exN": "Das ist nicht wichtig.",
"pos": "n",
"g": "f"
},
{
"t": "cruel",
"n": "grausam",
"ex": "No seas cruel.",
"exN": "Sei nicht grausam.",
"pos": "other"
},
{
"t": "forzar",
"n": "zwingen; aufbrechen",
"ex": "Forzaron la puerta.",
"exN": "Sie haben die Tür aufgebrochen.",
"pos": "v"
},
{
"t": "girar",
"n": "abbiegen; sich drehen (im Kreis)",
"ex": "Gira a la derecha.",
"exN": "Bieg rechts ab.",
"pos": "v"
},
{
"t": "personalmente",
"n": "persönlich (Adverb)",
"ex": "Personalmente, no me gusta.",
"exN": "Mir persönlich gefällt es nicht.",
"pos": "other"
},
{
"t": "despierto / despierta",
"n": "wach (m / f)",
"ex": "¿Estás despierto?",
"exN": "Bist du wach?",
"pos": "adj"
},
{
"t": "agradar",
"n": "gefallen (gehoben)",
"ex": "Me agrada tu compañía.",
"exN": "Deine Gesellschaft gefällt mir.",
"pos": "v"
},
{
"t": "el encargo",
"n": "der Auftrag (Bestellung); die Besorgung",
"ex": "Tengo que hacer un encargo.",
"exN": "Ich muss etwas besorgen.",
"pos": "n",
"g": "m"
},
{
"t": "arrepentirse",
"n": "bereuen",
"ex": "No me arrepiento de nada.",
"exN": "Ich bereue nichts.",
"pos": "v"
},
{
"t": "arrojar",
"n": "schleudern; wegwerfen (wegschleudern)",
"ex": "Prohibido arrojar basura.",
"exN": "Müll wegwerfen verboten.",
"pos": "v"
},
{
"t": "contener",
"n": "enthalten; zurückhalten (Tränen, Gefühle)",
"ex": "La caja contiene libros.",
"exN": "Die Kiste enthält Bücher.",
"pos": "v"
},
{
"t": "el plano",
"n": "der Plan (Grundriss, Stadtplan)",
"ex": "Mira el plano de la ciudad.",
"exN": "Schau auf den Stadtplan.",
"pos": "n",
"g": "m"
},
{
"t": "el despacho",
"n": "das Büro (Zimmer)",
"ex": "Está en su despacho.",
"exN": "Er ist in seinem Büro.",
"pos": "n",
"g": "m"
},
{
"t": "participar",
"n": "teilnehmen (aktiv mitmachen)",
"ex": "¿Quieres participar?",
"exN": "Willst du mitmachen?",
"pos": "v"
},
{
"t": "la celda",
"n": "die Zelle (Gefängnis)",
"ex": "Lo llevaron a una celda.",
"exN": "Sie brachten ihn in eine Zelle.",
"pos": "n",
"g": "f"
},
{
"t": "la licencia",
"n": "die Lizenz; die Erlaubnis (behördlich)",
"ex": "Licencia de conducir.",
"exN": "Führerschein.",
"pos": "n",
"g": "f"
},
{
"t": "atar",
"n": "festbinden; fesseln",
"ex": "Ata al perro.",
"exN": "Bind den Hund an.",
"pos": "v"
},
{
"t": "la hierba",
"n": "das Gras (Wiese); das Kraut",
"ex": "No pises la hierba.",
"exN": "Betritt nicht den Rasen.",
"pos": "n",
"g": "f"
},
{
"t": "saludar",
"n": "grüßen; begrüßen",
"ex": "Saluda a tu madre de mi parte.",
"exN": "Grüß deine Mutter von mir.",
"pos": "v"
},
{
"t": "armar",
"n": "zusammenbauen; bewaffnen",
"ex": "Armamos el mueble.",
"exN": "Wir haben das Möbelstück zusammengebaut.",
"pos": "v"
},
{
"t": "particular",
"n": "Privat-; besonders (eigen)",
"ex": "Una clase particular.",
"exN": "Eine Privatstunde.",
"pos": "v"
},
{
"t": "localizar",
"n": "ausfindig machen; orten",
"ex": "Localizaron su móvil.",
"exN": "Sie haben sein Handy geortet.",
"pos": "v"
},
{
"t": "exterior",
"n": "äußere; Außen-",
"ex": "El mundo exterior.",
"exN": "Die Außenwelt.",
"pos": "adj"
},
{
"t": "el exterior",
"n": "das Ausland (z. B. Außenhandel)",
"ex": "La empresa vende mucho en el exterior.",
"exN": "Die Firma verkauft viel im Ausland.",
"pos": "n",
"g": "m"
},
{
"t": "el suicidio",
"n": "der Selbstmord",
"ex": "Fue un suicidio.",
"exN": "Es war Selbstmord.",
"pos": "n",
"g": "m"
},
{
"t": "el saco",
"n": "der Sack; das Sakko (Lateinamerika)",
"ex": "Un saco de patatas.",
"exN": "Ein Sack Kartoffeln.",
"pos": "n",
"g": "m"
},
{
"t": "popular",
"n": "beliebt; Volks-",
"ex": "Es una canción muy popular.",
"exN": "Es ist ein sehr beliebtes Lied.",
"pos": "v"
},
{
"t": "el saludo",
"n": "der Gruß",
"ex": "Un saludo a todos.",
"exN": "Liebe Grüße an alle.",
"pos": "n",
"g": "m"
},
{
"t": "expulsar",
"n": "ausweisen; rauswerfen",
"ex": "Lo expulsaron del colegio.",
"exN": "Er flog von der Schule.",
"pos": "v"
},
{
"t": "amarillo / amarilla",
"n": "gelb (m / f)",
"ex": "Un coche amarillo.",
"exN": "Ein gelbes Auto.",
"pos": "adj"
},
{
"t": "el campeón / la campeona",
"n": "der Meister / die Meisterin (Sport) (m / f)",
"ex": "Somos los campeones.",
"exN": "Wir sind die Meister.",
"pos": "n"
},
{
"t": "sagrado / sagrada",
"n": "heilig (geweiht) (m / f)",
"ex": "Un lugar sagrado.",
"exN": "Ein heiliger Ort.",
"pos": "adj"
},
{
"t": "veinte",
"n": "zwanzig",
"ex": "Tengo veinte años.",
"exN": "Ich bin zwanzig Jahre alt.",
"pos": "other"
},
{
"t": "el comisario / la comisaria",
"n": "der Kommissar / die Kommissarin (m / f)",
"ex": "El comisario lo interrogó.",
"exN": "Der Kommissar verhörte ihn.",
"pos": "n"
},
{
"t": "la sección",
"n": "der Abschnitt (Teil); die Abteilung (Rubrik, Teilbereich)",
"ex": "La sección de deportes.",
"exN": "Der Sportteil.",
"pos": "n",
"g": "f"
},
{
"t": "el divorcio",
"n": "die Scheidung",
"ex": "Pidió el divorcio.",
"exN": "Sie reichte die Scheidung ein.",
"pos": "n",
"g": "m"
},
{
"t": "la caza",
"n": "die Jagd",
"ex": "Va de caza.",
"exN": "Er geht auf die Jagd.",
"pos": "n",
"g": "f"
},
{
"t": "el adolescente / la adolescente",
"n": "der Jugendliche / die Jugendliche (m / f)",
"ex": "Mi hijo es adolescente.",
"exN": "Mein Sohn ist ein Teenager.",
"pos": "n"
},
{
"t": "malvado / malvada",
"n": "böse; bösartig (m / f)",
"ex": "Un brujo malvado.",
"exN": "Ein böser Zauberer.",
"pos": "adj"
},
{
"t": "solicitar",
"n": "beantragen; sich bewerben (um)",
"ex": "Solicité un visado.",
"exN": "Ich habe ein Visum beantragt.",
"pos": "v"
},
{
"t": "alerta",
"n": "wachsam",
"ex": "Estad alerta.",
"exN": "Seid wachsam.",
"pos": "adj"
},
{
"t": "la alerta",
"n": "der Alarm (Warnstufe)",
"ex": "Hay una alerta por fuertes lluvias.",
"exN": "Es gibt eine Warnung vor starkem Regen.",
"pos": "n",
"g": "f"
},
{
"t": "el gobernador / la gobernadora",
"n": "der Gouverneur / die Gouverneurin (m / f)",
"ex": "El gobernador del estado.",
"exN": "Der Gouverneur des Bundesstaates.",
"pos": "n"
},
{
"t": "la ducha",
"n": "die Dusche",
"ex": "Me doy una ducha.",
"exN": "Ich gehe duschen.",
"pos": "n",
"g": "f"
},
{
"t": "la piscina",
"n": "das Schwimmbad; der Pool",
"ex": "Vamos a la piscina.",
"exN": "Wir gehen ins Schwimmbad.",
"pos": "n",
"g": "f"
},
{
"t": "mental",
"n": "geistig (im Kopf); psychisch",
"ex": "La salud mental.",
"exN": "Die psychische Gesundheit.",
"pos": "other"
},
{
"t": "la tropa",
"n": "die Truppe",
"ex": "Las tropas avanzan.",
"exN": "Die Truppen rücken vor.",
"pos": "n",
"g": "f"
},
{
"t": "herir",
"n": "verletzen (Körper, Gefühle); verwunden",
"ex": "No quería herirte.",
"exN": "Ich wollte dich nicht verletzen.",
"pos": "v"
},
{
"t": "el traidor / la traidora",
"n": "der Verräter / die Verräterin (m / f)",
"ex": "¡Traidor!",
"exN": "Verräter!",
"pos": "n"
},
{
"t": "el juguete",
"n": "das Spielzeug",
"ex": "Recoge tus juguetes.",
"exN": "Räum dein Spielzeug auf.",
"pos": "n",
"g": "m"
},
{
"t": "la práctica",
"n": "die Praxis; die Übung (Erfahrung)",
"ex": "En la práctica es difícil.",
"exN": "In der Praxis ist es schwierig.",
"pos": "n",
"g": "f"
},
{
"t": "adorable",
"n": "liebenswert; entzückend",
"ex": "¡Qué perrito tan adorable!",
"exN": "Was für ein entzückender Hund!",
"pos": "other"
},
{
"t": "condenado / condenada",
"n": "verurteilt; verdammt (zu etwas) (m / f)",
"ex": "Fue condenado a cinco años.",
"exN": "Er wurde zu fünf Jahren verurteilt.",
"pos": "adj"
},
{
"t": "el aviso",
"n": "die Benachrichtigung; die Warnung (Mitteilung)",
"ex": "Sin previo aviso.",
"exN": "Ohne Vorwarnung.",
"pos": "n",
"g": "m"
},
{
"t": "la traducción",
"n": "die Übersetzung",
"ex": "La traducción es mala.",
"exN": "Die Übersetzung ist schlecht.",
"pos": "n",
"g": "f"
},
{
"t": "disponible",
"n": "verfügbar",
"ex": "No está disponible.",
"exN": "Es ist nicht verfügbar.",
"pos": "other"
},
{
"t": "la circunstancia",
"n": "der Umstand",
"ex": "En estas circunstancias…",
"exN": "Unter diesen Umständen …",
"pos": "n",
"g": "f"
},
{
"t": "el impuesto",
"n": "die Steuer (Abgabe)",
"ex": "Pagamos muchos impuestos.",
"exN": "Wir zahlen viele Steuern.",
"pos": "n",
"g": "m"
},
{
"t": "la educación",
"n": "die Bildung; die Erziehung; gutes Benehmen",
"ex": "Es cuestión de educación.",
"exN": "Das ist eine Frage des Anstands.",
"pos": "n",
"g": "f"
},
{
"t": "positivo / positiva",
"n": "positiv (m / f)",
"ex": "Piensa en positivo.",
"exN": "Denk positiv.",
"pos": "adj"
},
{
"t": "la versión",
"n": "die Version; die Fassung",
"ex": "En versión original.",
"exN": "In Originalfassung.",
"pos": "n",
"g": "f"
},
{
"t": "el episodio",
"n": "die Folge (Serie); die Episode",
"ex": "Vi el último episodio.",
"exN": "Ich habe die letzte Folge gesehen.",
"pos": "n",
"g": "m"
},
{
"t": "mínimo / mínima",
"n": "minimal; mindest- (m / f)",
"ex": "El salario mínimo.",
"exN": "Der Mindestlohn.",
"pos": "adj"
},
{
"t": "criar",
"n": "aufziehen; großziehen",
"ex": "Me crió mi abuela.",
"exN": "Meine Oma hat mich großgezogen.",
"pos": "v"
},
{
"t": "la recompensa",
"n": "die Belohnung",
"ex": "Ofrecen una recompensa.",
"exN": "Sie bieten eine Belohnung.",
"pos": "n",
"g": "f"
},
{
"t": "la vía",
"n": "das Gleis; der Weg (Verkehrsweg)",
"ex": "El tren sale de la vía tres.",
"exN": "Der Zug fährt von Gleis drei ab.",
"pos": "n",
"g": "f"
},
{
"t": "la plata",
"n": "das Silber; (Lateinamerika) das Geld",
"ex": "No tengo plata.",
"exN": "Ich habe kein Geld.",
"pos": "n",
"g": "f"
},
{
"t": "el título",
"n": "der Titel; der Abschluss",
"ex": "¿Cuál es el título del libro?",
"exN": "Wie heißt das Buch?",
"pos": "n",
"g": "m"
},
{
"t": "la humanidad",
"n": "die Menschheit",
"ex": "La historia de la humanidad.",
"exN": "Die Geschichte der Menschheit.",
"pos": "n",
"g": "f"
},
{
"t": "franco / franca",
"n": "offen (ehrlich) (m / f)",
"ex": "Seré franco contigo.",
"exN": "Ich werde offen mit dir sein.",
"pos": "adj"
},
{
"t": "largarse",
"n": "abhauen (umgangssprachlich)",
"ex": "¡Lárgate!",
"exN": "Hau ab!",
"pos": "v"
},
{
"t": "el comportamiento",
"n": "das Verhalten",
"ex": "Su comportamiento fue raro.",
"exN": "Sein Verhalten war seltsam.",
"pos": "n",
"g": "m"
},
{
"t": "básicamente",
"n": "im Grunde",
"ex": "Básicamente, es lo mismo.",
"exN": "Im Grunde ist es dasselbe.",
"pos": "other"
},
{
"t": "retroceder",
"n": "zurückweichen; zurückgehen",
"ex": "No vamos a retroceder.",
"exN": "Wir werden nicht zurückweichen.",
"pos": "v"
},
{
"t": "elegante",
"n": "elegant; schick",
"ex": "Vas muy elegante.",
"exN": "Du siehst sehr schick aus.",
"pos": "other"
},
{
"t": "la conferencia",
"n": "die Konferenz; der Vortrag (Fachvortrag)",
"ex": "Dio una conferencia.",
"exN": "Er hielt einen Vortrag.",
"pos": "n",
"g": "f"
},
{
"t": "cazar",
"n": "jagen",
"ex": "Los gatos cazan ratones.",
"exN": "Katzen jagen Mäuse.",
"pos": "v"
},
{
"t": "extraordinario / extraordinaria",
"n": "außergewöhnlich (m / f)",
"ex": "Una mujer extraordinaria.",
"exN": "Eine außergewöhnliche Frau.",
"pos": "adj"
},
{
"t": "la virgen",
"n": "die Jungfrau (Maria)",
"ex": "La Virgen de Guadalupe.",
"exN": "Die Jungfrau von Guadalupe.",
"pos": "n",
"g": "f"
},
{
"t": "el deporte",
"n": "der Sport",
"ex": "¿Haces deporte?",
"exN": "Treibst du Sport?",
"pos": "n",
"g": "m"
},
{
"t": "la generación",
"n": "die Generation",
"ex": "La nueva generación.",
"exN": "Die neue Generation.",
"pos": "n",
"g": "f"
},
{
"t": "rastrear",
"n": "aufspüren (einer Fährte nach); verfolgen (Spur)",
"ex": "Rastrearon la llamada.",
"exN": "Sie haben den Anruf zurückverfolgt.",
"pos": "v"
},
{
"t": "la oreja",
"n": "das Ohr (äußeres)",
"ex": "Tiene las orejas grandes.",
"exN": "Er hat große Ohren.",
"pos": "n",
"g": "f"
},
{
"t": "ciertamente",
"n": "sicherlich; gewiss (Adverb)",
"ex": "Ciertamente es difícil.",
"exN": "Es ist sicherlich schwierig.",
"pos": "other"
},
{
"t": "el tráfico",
"n": "der Verkehr (auf der Straße)",
"ex": "Hay mucho tráfico.",
"exN": "Es ist viel Verkehr.",
"pos": "n",
"g": "m"
},
{
"t": "la cubierta",
"n": "das Deck; die Abdeckung",
"ex": "Subimos a la cubierta del barco.",
"exN": "Wir gingen an Deck.",
"pos": "n",
"g": "f"
},
{
"t": "mortal",
"n": "tödlich (Wunde, Unfall); sterblich",
"ex": "Una enfermedad mortal.",
"exN": "Eine tödliche Krankheit.",
"pos": "other"
},
{
"t": "la conciencia",
"n": "das Gewissen; das Bewusstsein (für etwas)",
"ex": "Tengo la conciencia tranquila.",
"exN": "Ich habe ein reines Gewissen.",
"pos": "n",
"g": "f"
},
{
"t": "el león",
"n": "der Löwe",
"ex": "El león es el rey de la selva.",
"exN": "Der Löwe ist der König des Dschungels.",
"pos": "n",
"g": "m"
},
{
"t": "auténtico / auténtica",
"n": "echt (keine Kopie); authentisch (m / f)",
"ex": "Es cuero auténtico.",
"exN": "Es ist echtes Leder.",
"pos": "adj"
},
{
"t": "el término",
"n": "der Fachbegriff; das Ende (Abschluss)",
"ex": "En términos generales…",
"exN": "Allgemein gesagt …",
"pos": "n",
"g": "m"
},
{
"t": "llover",
"n": "regnen",
"ex": "Está lloviendo.",
"exN": "Es regnet.",
"pos": "v"
},
{
"t": "el beneficio",
"n": "der Gewinn; der Nutzen",
"ex": "Los beneficios del deporte.",
"exN": "Die Vorteile von Sport.",
"pos": "n",
"g": "m"
},
{
"t": "la pastilla",
"n": "die Tablette",
"ex": "Tómate una pastilla.",
"exN": "Nimm eine Tablette.",
"pos": "n",
"g": "f"
},
{
"t": "la preocupación",
"n": "die Sorge",
"ex": "Gracias por tu preocupación.",
"exN": "Danke für deine Sorge.",
"pos": "n",
"g": "f"
},
{
"t": "la marina",
"n": "die Marine",
"ex": "Sirvió en la marina.",
"exN": "Er diente bei der Marine.",
"pos": "n",
"g": "f"
},
{
"t": "el análisis",
"n": "die Analyse; die Untersuchung (Blut, Daten)",
"ex": "Un análisis de sangre.",
"exN": "Eine Blutuntersuchung.",
"pos": "n",
"g": "m"
},
{
"t": "aéreo / aérea",
"n": "Luft- (m / f)",
"ex": "Una compañía aérea.",
"exN": "Eine Fluggesellschaft.",
"pos": "adj"
},
{
"t": "vomitar",
"n": "sich übergeben",
"ex": "Tengo ganas de vomitar.",
"exN": "Mir ist schlecht, ich muss mich übergeben.",
"pos": "v"
},
{
"t": "violento / violenta",
"n": "gewalttätig (m / f)",
"ex": "Una película violenta.",
"exN": "Ein gewalttätiger Film.",
"pos": "adj"
},
{
"t": "aburrirse",
"n": "sich langweilen",
"ex": "Me aburro en casa.",
"exN": "Ich langweile mich zu Hause.",
"pos": "v"
},
{
"t": "el gemelo / la gemela",
"n": "der Zwilling (m / f)",
"ex": "Tengo una hermana gemela.",
"exN": "Ich habe eine Zwillingsschwester.",
"pos": "n"
},
{
"t": "colarse",
"n": "sich vordrängeln; sich einschleichen",
"ex": "¡No te cueles!",
"exN": "Drängel dich nicht vor!",
"pos": "v"
},
{
"t": "la sopa",
"n": "die Suppe",
"ex": "Una sopa de verduras.",
"exN": "Eine Gemüsesuppe.",
"pos": "n",
"g": "f"
},
{
"t": "interrogar",
"n": "verhören",
"ex": "La policía lo interrogó.",
"exN": "Die Polizei hat ihn verhört.",
"pos": "v"
},
{
"t": "iniciar",
"n": "beginnen; starten (förmlich)",
"ex": "Iniciamos el proyecto.",
"exN": "Wir starten das Projekt.",
"pos": "v"
},
{
"t": "moderno / moderna",
"n": "modern (m / f)",
"ex": "Un edificio moderno.",
"exN": "Ein modernes Gebäude.",
"pos": "adj"
},
{
"t": "suicidarse",
"n": "Selbstmord begehen",
"ex": "Intentó suicidarse.",
"exN": "Er versuchte, sich das Leben zu nehmen.",
"pos": "v"
},
{
"t": "patear",
"n": "treten (mit dem Fuß)",
"ex": "No patees la pelota en casa.",
"exN": "Kick den Ball nicht im Haus.",
"pos": "v"
},
{
"t": "la identificación",
"n": "der Ausweis; die Identifizierung",
"ex": "Muéstreme su identificación.",
"exN": "Zeigen Sie mir Ihren Ausweis.",
"pos": "n",
"g": "f"
},
{
"t": "la curiosidad",
"n": "die Neugier",
"ex": "Por curiosidad, ¿cuántos años tienes?",
"exN": "Aus Neugier: Wie alt bist du?",
"pos": "n",
"g": "f"
},
{
"t": "desagradable",
"n": "unangenehm (nicht nett)",
"ex": "Un olor desagradable.",
"exN": "Ein unangenehmer Geruch.",
"pos": "other"
},
{
"t": "hundir",
"n": "versenken; untergehen",
"ex": "El barco se hundió.",
"exN": "Das Schiff ist gesunken.",
"pos": "v"
},
{
"t": "el tanque",
"n": "der Panzer; der Tank (Behälter)",
"ex": "Un tanque de gasolina.",
"exN": "Ein Benzintank.",
"pos": "n",
"g": "m"
},
{
"t": "el círculo",
"n": "der Kreis",
"ex": "Dibuja un círculo.",
"exN": "Zeichne einen Kreis.",
"pos": "n",
"g": "m"
},
{
"t": "congelar",
"n": "einfrieren",
"ex": "Congela la carne.",
"exN": "Friere das Fleisch ein.",
"pos": "v"
},
{
"t": "anteriormente",
"n": "vorher (Adverb, langes Wort); zuvor",
"ex": "Como dije anteriormente…",
"exN": "Wie ich vorher sagte …",
"pos": "other"
},
{
"t": "el ordenador",
"n": "der Computer (Spanien)",
"ex": "Enciende el ordenador.",
"exN": "Schalte den Computer ein.",
"pos": "n",
"g": "m"
},
{
"t": "la vigilancia",
"n": "die Überwachung",
"ex": "Cámaras de vigilancia.",
"exN": "Überwachungskameras.",
"pos": "n",
"g": "f"
},
{
"t": "el ejercicio",
"n": "die Übung (Aufgabe); die Bewegung (Sport)",
"ex": "Haz ejercicio cada día.",
"exN": "Beweg dich jeden Tag.",
"pos": "n",
"g": "m"
},
{
"t": "comparar",
"n": "vergleichen",
"ex": "No me compares con él.",
"exN": "Vergleich mich nicht mit ihm.",
"pos": "v"
},
{
"t": "la consecuencia",
"n": "die Folge (Auswirkung); die Konsequenz",
"ex": "Asume las consecuencias.",
"exN": "Trag die Konsequenzen.",
"pos": "n",
"g": "f"
},
{
"t": "la audiencia",
"n": "das Publikum; die Anhörung",
"ex": "La audiencia aplaudió.",
"exN": "Das Publikum applaudierte.",
"pos": "n",
"g": "f"
},
{
"t": "la joya",
"n": "das Schmuckstück; das Juwel",
"ex": "Guarda las joyas en la caja.",
"exN": "Bewahr den Schmuck in der Schatulle auf.",
"pos": "n",
"g": "f"
},
{
"t": "aprobar",
"n": "bestehen (Prüfung); genehmigen (Gesetz, Plan)",
"ex": "Aprobé el examen.",
"exN": "Ich habe die Prüfung bestanden.",
"pos": "v"
},
{
"t": "el desafío",
"n": "die Herausforderung",
"ex": "Es un gran desafío.",
"exN": "Es ist eine große Herausforderung.",
"pos": "n",
"g": "m"
},
{
"t": "filmar",
"n": "filmen",
"ex": "Lo filmó con el móvil.",
"exN": "Er hat es mit dem Handy gefilmt.",
"pos": "v"
},
{
"t": "dañar",
"n": "beschädigen; schaden",
"ex": "El sol daña la piel.",
"exN": "Die Sonne schadet der Haut.",
"pos": "v"
},
{
"t": "extremo / extrema",
"n": "extrem (Adjektiv); äußerst (Adjektiv) (m / f)",
"ex": "Un frío extremo.",
"exN": "Eine extreme Kälte.",
"pos": "adj"
},
{
"t": "el océano",
"n": "der Ozean",
"ex": "El océano Atlántico.",
"exN": "Der Atlantische Ozean.",
"pos": "n",
"g": "m"
},
{
"t": "la actitud",
"n": "die Einstellung; die Haltung",
"ex": "Tienes que cambiar de actitud.",
"exN": "Du musst deine Einstellung ändern.",
"pos": "n",
"g": "f"
},
{
"t": "el palo",
"n": "der Stock (Holz); der Stab",
"ex": "Se apoya en un palo.",
"exN": "Er stützt sich auf einen Stock.",
"pos": "n",
"g": "m"
},
{
"t": "la impresión",
"n": "der Eindruck",
"ex": "Me dio buena impresión.",
"exN": "Er machte einen guten Eindruck auf mich.",
"pos": "n",
"g": "f"
},
{
"t": "noble",
"n": "edel; adlig",
"ex": "Un gesto noble.",
"exN": "Eine edle Geste.",
"pos": "other"
},
{
"t": "eléctrico / eléctrica",
"n": "elektrisch (m / f)",
"ex": "Un coche eléctrico.",
"exN": "Ein Elektroauto.",
"pos": "adj"
},
{
"t": "el escritorio",
"n": "der Schreibtisch",
"ex": "Los papeles están en el escritorio.",
"exN": "Die Papiere liegen auf dem Schreibtisch.",
"pos": "n",
"g": "m"
},
{
"t": "la frase",
"n": "der Satz (aus Wörtern)",
"ex": "Repite la frase.",
"exN": "Wiederhol den Satz.",
"pos": "n",
"g": "f"
},
{
"t": "aterrizar",
"n": "landen",
"ex": "El avión aterrizó.",
"exN": "Das Flugzeug ist gelandet.",
"pos": "v"
},
{
"t": "el terreno",
"n": "das Gelände; das Grundstück",
"ex": "Compraron un terreno.",
"exN": "Sie haben ein Grundstück gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "el distrito",
"n": "der Bezirk",
"ex": "Vive en otro distrito.",
"exN": "Er wohnt in einem anderen Bezirk.",
"pos": "n",
"g": "m"
},
{
"t": "helar",
"n": "gefrieren; frieren (Wetter)",
"ex": "Anoche heló.",
"exN": "Letzte Nacht hat es gefroren.",
"pos": "v"
},
{
"t": "el sofá",
"n": "das Sofa",
"ex": "Duermo en el sofá.",
"exN": "Ich schlafe auf dem Sofa.",
"pos": "n",
"g": "m"
},
{
"t": "la organización",
"n": "die Organisation",
"ex": "Una organización benéfica.",
"exN": "Eine Wohltätigkeitsorganisation.",
"pos": "n",
"g": "f"
},
{
"t": "desnudarse",
"n": "sich ausziehen (sich nackt machen)",
"ex": "Se desnudó y se metió al agua.",
"exN": "Er zog sich aus und ging ins Wasser.",
"pos": "v"
},
{
"t": "la muchacha",
"n": "das Mädchen (Jugendliche); die junge Frau",
"ex": "Una muchacha simpática.",
"exN": "Eine nette junge Frau.",
"pos": "n",
"g": "f"
},
{
"t": "la pasión",
"n": "die Leidenschaft",
"ex": "La música es su pasión.",
"exN": "Musik ist seine Leidenschaft.",
"pos": "n",
"g": "f"
},
{
"t": "el incidente",
"n": "der Vorfall",
"ex": "Hubo un incidente.",
"exN": "Es gab einen Vorfall.",
"pos": "n",
"g": "m"
},
{
"t": "apreciar",
"n": "schätzen (gernhaben); zu schätzen wissen",
"ex": "Aprecio tu ayuda.",
"exN": "Ich weiß deine Hilfe zu schätzen.",
"pos": "v"
},
{
"t": "la barra",
"n": "die Stange; die Theke",
"ex": "Nos sentamos en la barra.",
"exN": "Wir setzten uns an die Theke.",
"pos": "n",
"g": "f"
},
{
"t": "la casualidad",
"n": "der Zufall (Zusammentreffen)",
"ex": "Por casualidad.",
"exN": "Zufällig.",
"pos": "n",
"g": "f"
},
{
"t": "la lágrima",
"n": "die Träne",
"ex": "Lloró lágrimas de alegría.",
"exN": "Sie weinte Freudentränen.",
"pos": "n",
"g": "f"
},
{
"t": "el orgullo",
"n": "der Stolz",
"ex": "Lo digo con orgullo.",
"exN": "Ich sage es mit Stolz.",
"pos": "n",
"g": "m"
},
{
"t": "la garganta",
"n": "der Hals (innen); die Kehle",
"ex": "Me duele la garganta.",
"exN": "Ich habe Halsschmerzen.",
"pos": "n",
"g": "f"
},
{
"t": "el experimento",
"n": "das Experiment",
"ex": "Hicimos un experimento.",
"exN": "Wir haben ein Experiment gemacht.",
"pos": "n",
"g": "m"
},
{
"t": "operar",
"n": "operieren",
"ex": "Lo operaron ayer.",
"exN": "Er wurde gestern operiert.",
"pos": "v"
},
{
"t": "el veneno",
"n": "das Gift",
"ex": "Es veneno para ratas.",
"exN": "Das ist Rattengift.",
"pos": "n",
"g": "m"
},
{
"t": "el amanecer",
"n": "der Sonnenaufgang; die Morgendämmerung",
"ex": "Salimos al amanecer.",
"exN": "Wir brachen bei Tagesanbruch auf.",
"pos": "n",
"g": "m"
},
{
"t": "forense",
"n": "gerichtsmedizinisch",
"ex": "Esperan el informe forense.",
"exN": "Sie warten auf den gerichtsmedizinischen Bericht.",
"pos": "adj"
},
{
"t": "el forense / la forense",
"n": "der Gerichtsmediziner / die Gerichtsmedizinerin",
"ex": "El forense examinó el cuerpo.",
"exN": "Der Gerichtsmediziner untersuchte die Leiche.",
"pos": "n"
},
{
"t": "fácilmente",
"n": "leicht (Adverb); mühelos",
"ex": "Se rompe fácilmente.",
"exN": "Es geht leicht kaputt.",
"pos": "other"
},
{
"t": "el humo",
"n": "der Rauch",
"ex": "Sale humo de la cocina.",
"exN": "Aus der Küche kommt Rauch.",
"pos": "n",
"g": "m"
},
{
"t": "incómodo / incómoda",
"n": "unbequem; unangenehm (peinlich) (m / f)",
"ex": "Esta silla es incómoda.",
"exN": "Dieser Stuhl ist unbequem.",
"pos": "adj"
},
{
"t": "arder",
"n": "brennen (Feuer)",
"ex": "La casa está ardiendo.",
"exN": "Das Haus brennt.",
"pos": "v"
},
{
"t": "precisamente",
"n": "eben; ausgerechnet",
"ex": "Precisamente hoy llueve.",
"exN": "Ausgerechnet heute regnet es.",
"pos": "other"
},
{
"t": "máximo / máxima",
"n": "maximal; höchste (m / f)",
"ex": "La velocidad máxima.",
"exN": "Die Höchstgeschwindigkeit.",
"pos": "adj"
},
{
"t": "el camarada / la camarada",
"n": "der Genosse / die Genossin (m / f)",
"ex": "Gracias, camarada.",
"exN": "Danke, Genosse.",
"pos": "n"
},
{
"t": "abrazar",
"n": "umarmen",
"ex": "Abrázame.",
"exN": "Umarme mich.",
"pos": "v"
},
{
"t": "clásico / clásica",
"n": "klassisch (m / f)",
"ex": "Música clásica.",
"exN": "Klassische Musik.",
"pos": "adj"
},
{
"t": "obligado / obligada",
"n": "gezwungen; verpflichtet (m / f)",
"ex": "No estás obligado a venir.",
"exN": "Du musst nicht kommen.",
"pos": "adj"
},
{
"t": "desnudo / desnuda",
"n": "nackt (m / f)",
"ex": "Duerme desnudo.",
"exN": "Er schläft nackt.",
"pos": "adj"
},
{
"t": "el comentario",
"n": "der Kommentar; die Bemerkung (Äußerung)",
"ex": "Fue un comentario tonto.",
"exN": "Es war eine dumme Bemerkung.",
"pos": "n",
"g": "m"
},
{
"t": "emocionante",
"n": "spannend; aufregend",
"ex": "¡Qué partido tan emocionante!",
"exN": "Was für ein spannendes Spiel!",
"pos": "other"
},
{
"t": "el muro",
"n": "die Mauer",
"ex": "El muro de Berlín.",
"exN": "Die Berliner Mauer.",
"pos": "n",
"g": "m"
},
{
"t": "la ronda",
"n": "die Runde",
"ex": "Esta ronda la pago yo.",
"exN": "Diese Runde zahle ich.",
"pos": "n",
"g": "f"
},
{
"t": "brillar",
"n": "glänzen; leuchten",
"ex": "Las estrellas brillan.",
"exN": "Die Sterne leuchten.",
"pos": "v"
},
{
"t": "el recurso",
"n": "das Mittel; die Ressource",
"ex": "No tenemos recursos.",
"exN": "Wir haben keine Mittel.",
"pos": "n",
"g": "m"
},
{
"t": "consciente",
"n": "bewusst; bei Bewusstsein",
"ex": "Soy consciente del problema.",
"exN": "Ich bin mir des Problems bewusst.",
"pos": "other"
},
{
"t": "activo / activa",
"n": "aktiv (m / f)",
"ex": "Es una persona muy activa.",
"exN": "Sie ist ein sehr aktiver Mensch.",
"pos": "adj"
},
{
"t": "la cruz",
"n": "das Kreuz",
"ex": "La Cruz Roja.",
"exN": "Das Rote Kreuz.",
"pos": "n",
"g": "f"
},
{
"t": "urgente",
"n": "dringend",
"ex": "Es urgente.",
"exN": "Es ist dringend.",
"pos": "other"
}
]
},
{
"id": "freq9",
"name": "Häufigste 1601–1800",
"words": [
{
"t": "solucionar",
"n": "lösen (Problem)",
"ex": "Lo solucionamos mañana.",
"exN": "Wir lösen es morgen.",
"pos": "v"
},
{
"t": "la costumbre",
"n": "die Gewohnheit; der Brauch",
"ex": "Es una costumbre española.",
"exN": "Das ist ein spanischer Brauch.",
"pos": "n",
"g": "f"
},
{
"t": "la demanda",
"n": "die Klage (vor Gericht); die Nachfrage",
"ex": "Presentó una demanda.",
"exN": "Er hat Klage eingereicht.",
"pos": "n",
"g": "f"
},
{
"t": "la competencia",
"n": "die Konkurrenz; der Wettbewerb (am Markt)",
"ex": "Hay mucha competencia.",
"exN": "Es gibt viel Konkurrenz.",
"pos": "n",
"g": "f"
},
{
"t": "la bota",
"n": "der Stiefel",
"ex": "Unas botas de cuero.",
"exN": "Lederstiefel.",
"pos": "n",
"g": "f"
},
{
"t": "espacial",
"n": "Weltraum-",
"ex": "Una nave espacial.",
"exN": "Ein Raumschiff.",
"pos": "other"
},
{
"t": "la moto",
"n": "das Motorrad",
"ex": "Va al trabajo en moto.",
"exN": "Er fährt mit dem Motorrad zur Arbeit.",
"pos": "n",
"g": "f"
},
{
"t": "aclarar",
"n": "klären; aufhellen",
"ex": "Quiero aclarar una cosa.",
"exN": "Ich möchte eine Sache klären.",
"pos": "v"
},
{
"t": "doce",
"n": "zwölf",
"ex": "Son las doce.",
"exN": "Es ist zwölf Uhr.",
"pos": "other"
},
{
"t": "garantizar",
"n": "garantieren",
"ex": "Te lo garantizo.",
"exN": "Das garantiere ich dir.",
"pos": "v"
},
{
"t": "la reacción",
"n": "die Reaktion",
"ex": "¿Cuál fue su reacción?",
"exN": "Wie hat er reagiert?",
"pos": "n",
"g": "f"
},
{
"t": "el ensayo",
"n": "die Probe (Theater); der Essay",
"ex": "Tenemos ensayo a las seis.",
"exN": "Wir haben um sechs Probe.",
"pos": "n",
"g": "m"
},
{
"t": "la violación",
"n": "die Vergewaltigung; die Verletzung (Gesetz)",
"ex": "Una violación de los derechos humanos.",
"exN": "Eine Verletzung der Menschenrechte.",
"pos": "n",
"g": "f"
},
{
"t": "nuclear",
"n": "Kern-; nuklear",
"ex": "Energía nuclear.",
"exN": "Atomenergie.",
"pos": "v"
},
{
"t": "la despedida",
"n": "der Abschied",
"ex": "Una fiesta de despedida.",
"exN": "Eine Abschiedsfeier.",
"pos": "n",
"g": "f"
},
{
"t": "el transporte",
"n": "der Transport; der Verkehr (öffentlich)",
"ex": "El transporte público.",
"exN": "Die öffentlichen Verkehrsmittel.",
"pos": "n",
"g": "m"
},
{
"t": "la moral",
"n": "die Moral",
"ex": "Tiene la moral alta.",
"exN": "Er ist gut gelaunt.",
"pos": "n",
"g": "f"
},
{
"t": "la docena",
"n": "das Dutzend",
"ex": "Una docena de huevos.",
"exN": "Ein Dutzend Eier.",
"pos": "n",
"g": "f"
},
{
"t": "el criado / la criada",
"n": "der Diener / das Dienstmädchen (m / f)",
"ex": "La criada abrió la puerta.",
"exN": "Das Dienstmädchen öffnete die Tür.",
"pos": "n"
},
{
"t": "la alteza",
"n": "die Hoheit",
"ex": "Su alteza real.",
"exN": "Ihre königliche Hoheit.",
"pos": "n",
"g": "f"
},
{
"t": "el comité",
"n": "der Ausschuss; das Komitee",
"ex": "El comité decidió.",
"exN": "Der Ausschuss hat entschieden.",
"pos": "n",
"g": "m"
},
{
"t": "la instrucción",
"n": "die Anweisung; die Anleitung",
"ex": "Lee las instrucciones.",
"exN": "Lies die Anleitung.",
"pos": "n",
"g": "f"
},
{
"t": "el sacerdote",
"n": "der Priester",
"ex": "El sacerdote bendijo la boda.",
"exN": "Der Priester segnete die Hochzeit.",
"pos": "n",
"g": "m"
},
{
"t": "juntar",
"n": "zusammenfügen; sammeln (zusammenlegen)",
"ex": "Juntamos las mesas.",
"exN": "Wir haben die Tische zusammengestellt.",
"pos": "v"
},
{
"t": "tranquilizar",
"n": "beruhigen (jemanden)",
"ex": "Intenté tranquilizarla.",
"exN": "Ich versuchte, sie zu beruhigen.",
"pos": "v"
},
{
"t": "el robot",
"n": "der Roboter",
"ex": "Un robot de cocina.",
"exN": "Eine Küchenmaschine.",
"pos": "n",
"g": "m"
},
{
"t": "el jueves",
"n": "der Donnerstag",
"ex": "El jueves tengo clase.",
"exN": "Am Donnerstag habe ich Unterricht.",
"pos": "n",
"g": "m"
},
{
"t": "la medianoche",
"n": "die Mitternacht",
"ex": "Volvió a medianoche.",
"exN": "Er kam um Mitternacht zurück.",
"pos": "n",
"g": "f"
},
{
"t": "encajar",
"n": "passen (wie ein Puzzleteil)",
"ex": "Esta pieza no encaja.",
"exN": "Dieses Teil passt nicht.",
"pos": "v"
},
{
"t": "el dibujo",
"n": "die Zeichnung",
"ex": "Un dibujo de mi hijo.",
"exN": "Eine Zeichnung meines Sohnes.",
"pos": "n",
"g": "m"
},
{
"t": "la colina",
"n": "der Hügel",
"ex": "La casa está en una colina.",
"exN": "Das Haus steht auf einem Hügel.",
"pos": "n",
"g": "f"
},
{
"t": "ahogarse",
"n": "ertrinken; ersticken",
"ex": "Casi se ahoga en el mar.",
"exN": "Er wäre fast im Meer ertrunken.",
"pos": "v"
},
{
"t": "la clínica",
"n": "die Klinik",
"ex": "Una clínica privada.",
"exN": "Eine Privatklinik.",
"pos": "n",
"g": "f"
},
{
"t": "exagerar",
"n": "übertreiben",
"ex": "No exageres.",
"exN": "Übertreib nicht.",
"pos": "v"
},
{
"t": "el ambiente",
"n": "die Atmosphäre (Stimmung); die Umwelt",
"ex": "Hay buen ambiente.",
"exN": "Die Stimmung ist gut.",
"pos": "n",
"g": "m"
},
{
"t": "la primavera",
"n": "der Frühling",
"ex": "En primavera florecen los árboles.",
"exN": "Im Frühling blühen die Bäume.",
"pos": "n",
"g": "f"
},
{
"t": "exponer",
"n": "ausstellen; darlegen",
"ex": "Expone sus cuadros en Madrid.",
"exN": "Sie stellt ihre Bilder in Madrid aus.",
"pos": "v"
},
{
"t": "súper",
"n": "super (kurz, umgangssprachlich); total",
"ex": "Es súper fácil.",
"exN": "Es ist total einfach.",
"pos": "v"
},
{
"t": "el martes",
"n": "der Dienstag",
"ex": "Nos vemos el martes.",
"exN": "Wir sehen uns am Dienstag.",
"pos": "n",
"g": "m"
},
{
"t": "el cinturón",
"n": "der Gürtel",
"ex": "Abróchense el cinturón.",
"exN": "Schnallen Sie sich an.",
"pos": "n",
"g": "m"
},
{
"t": "cojo / coja",
"n": "hinkend (m / f)",
"ex": "Está cojo desde el accidente.",
"exN": "Seit dem Unfall hinkt er.",
"pos": "adj"
},
{
"t": "el escritor / la escritora",
"n": "der Schriftsteller / die Schriftstellerin (m / f)",
"ex": "Es un escritor famoso.",
"exN": "Er ist ein berühmter Schriftsteller.",
"pos": "n"
},
{
"t": "el cierre",
"n": "die Schließung; der Reißverschluss",
"ex": "El cierre de la fábrica.",
"exN": "Die Schließung der Fabrik.",
"pos": "n",
"g": "m"
},
{
"t": "la reputación",
"n": "der Ruf (guter oder schlechter); das Ansehen",
"ex": "Tiene mala reputación.",
"exN": "Er hat einen schlechten Ruf.",
"pos": "n",
"g": "f"
},
{
"t": "abierto / abierta",
"n": "offen (nicht zu); geöffnet (m / f)",
"ex": "La tienda está abierta.",
"exN": "Der Laden ist geöffnet.",
"pos": "adj"
},
{
"t": "regalar",
"n": "schenken",
"ex": "Le regalé un libro.",
"exN": "Ich habe ihm ein Buch geschenkt.",
"pos": "v"
},
{
"t": "el socorro",
"n": "Hilfe! (Notruf)",
"ex": "¡Socorro!",
"exN": "Hilfe!",
"pos": "n",
"g": "m"
},
{
"t": "el rescate",
"n": "die Rettung; das Lösegeld",
"ex": "Pidieron un rescate.",
"exN": "Sie forderten Lösegeld.",
"pos": "n",
"g": "m"
},
{
"t": "sincero / sincera",
"n": "aufrichtig; ehrlich (Adjektiv) (m / f)",
"ex": "Sé sincero conmigo.",
"exN": "Sei ehrlich zu mir.",
"pos": "adj"
},
{
"t": "el templo",
"n": "der Tempel",
"ex": "Un templo antiguo.",
"exN": "Ein alter Tempel.",
"pos": "n",
"g": "m"
},
{
"t": "comportarse",
"n": "sich benehmen",
"ex": "¡Compórtate!",
"exN": "Benimm dich!",
"pos": "v"
},
{
"t": "anunciar",
"n": "ankündigen; werben",
"ex": "Anunciaron la boda.",
"exN": "Sie haben die Hochzeit angekündigt.",
"pos": "v"
},
{
"t": "la estupidez",
"n": "die Dummheit",
"ex": "Fue una estupidez.",
"exN": "Das war eine Dummheit.",
"pos": "n",
"g": "f"
},
{
"t": "el ayudante / la ayudante",
"n": "der Helfer / die Helferin (m / f)",
"ex": "Necesito un ayudante.",
"exN": "Ich brauche einen Helfer.",
"pos": "n"
},
{
"t": "actual",
"n": "aktuell; heutig (nicht: tatsächlich)",
"ex": "La situación actual.",
"exN": "Die aktuelle Lage.",
"pos": "other"
},
{
"t": "nocturno / nocturna",
"n": "nächtlich; Nacht- (m / f)",
"ex": "Un vuelo nocturno.",
"exN": "Ein Nachtflug.",
"pos": "adj"
},
{
"t": "sujetar",
"n": "festhalten",
"ex": "Sujeta la escalera.",
"exN": "Halt die Leiter fest.",
"pos": "v"
},
{
"t": "cristiano / cristiana",
"n": "christlich (m / f)",
"ex": "Una familia cristiana.",
"exN": "Eine christliche Familie.",
"pos": "adj"
},
{
"t": "el cristiano / la cristiana",
"n": "der Christ / die Christin",
"ex": "Los cristianos celebran la Navidad.",
"exN": "Die Christen feiern Weihnachten.",
"pos": "n"
},
{
"t": "la bandera",
"n": "die Fahne; die Flagge",
"ex": "La bandera de España.",
"exN": "Die Flagge Spaniens.",
"pos": "n",
"g": "f"
},
{
"t": "dividir",
"n": "aufteilen; teilen (Mathe)",
"ex": "Divide la pizza en ocho.",
"exN": "Teile die Pizza in acht Stücke.",
"pos": "v"
},
{
"t": "el territorio",
"n": "das Gebiet; das Territorium",
"ex": "Territorio enemigo.",
"exN": "Feindliches Gebiet.",
"pos": "n",
"g": "m"
},
{
"t": "la queja",
"n": "die Beschwerde",
"ex": "Tengo una queja.",
"exN": "Ich habe eine Beschwerde.",
"pos": "n",
"g": "f"
},
{
"t": "el ave",
"n": "der Vogel (allgemein)",
"ex": "Un ave rara.",
"exN": "Ein seltener Vogel.",
"pos": "n",
"g": "f"
},
{
"t": "fabuloso / fabulosa",
"n": "fabelhaft (m / f)",
"ex": "Un viaje fabuloso.",
"exN": "Eine fabelhafte Reise.",
"pos": "adj"
},
{
"t": "el museo",
"n": "das Museum",
"ex": "Visitamos el museo del Prado.",
"exN": "Wir haben den Prado besucht.",
"pos": "n",
"g": "m"
},
{
"t": "la superficie",
"n": "die Oberfläche; die Fläche (Größe, Ausdehnung)",
"ex": "La superficie del agua.",
"exN": "Die Wasseroberfläche.",
"pos": "n",
"g": "f"
},
{
"t": "la discusión",
"n": "der Streit (mit Worten); die Diskussion",
"ex": "Tuvimos una discusión.",
"exN": "Wir hatten einen Streit.",
"pos": "n",
"g": "f"
},
{
"t": "la terapia",
"n": "die Therapie",
"ex": "Va a terapia.",
"exN": "Er geht zur Therapie.",
"pos": "n",
"g": "f"
},
{
"t": "nublado / nublada",
"n": "bewölkt (m / f)",
"ex": "El cielo está nublado.",
"exN": "Der Himmel ist bewölkt.",
"pos": "adj"
},
{
"t": "la actuación",
"n": "der Auftritt; die schauspielerische Leistung",
"ex": "Una actuación brillante.",
"exN": "Ein glänzender Auftritt.",
"pos": "n",
"g": "f"
},
{
"t": "el almacén",
"n": "das Lagerhaus; das Lager (Waren)",
"ex": "Está en el almacén.",
"exN": "Es ist im Lager.",
"pos": "n",
"g": "m"
},
{
"t": "el conde / la condesa",
"n": "der Graf / die Gräfin (m / f)",
"ex": "El conde Drácula.",
"exN": "Graf Dracula.",
"pos": "n"
},
{
"t": "julio",
"n": "Juli",
"ex": "Nací en julio.",
"exN": "Ich bin im Juli geboren.",
"pos": "other"
},
{
"t": "el grano",
"n": "das Korn; der Pickel",
"ex": "Me salió un grano.",
"exN": "Ich habe einen Pickel bekommen.",
"pos": "n",
"g": "m"
},
{
"t": "rescatar",
"n": "retten; befreien (aus Gefahr)",
"ex": "Rescataron a los niños.",
"exN": "Sie retteten die Kinder.",
"pos": "v"
},
{
"t": "el helicóptero",
"n": "der Hubschrauber",
"ex": "Llegó en helicóptero.",
"exN": "Er kam mit dem Hubschrauber.",
"pos": "n",
"g": "m"
},
{
"t": "alterar",
"n": "verändern; aufregen (aus der Ruhe bringen)",
"ex": "No te alteres.",
"exN": "Reg dich nicht auf.",
"pos": "v"
},
{
"t": "el pánico",
"n": "die Panik",
"ex": "No entres en pánico.",
"exN": "Gerate nicht in Panik.",
"pos": "n",
"g": "m"
},
{
"t": "oponerse",
"n": "sich widersetzen; dagegen sein",
"ex": "Me opongo a esa idea.",
"exN": "Ich bin gegen diese Idee.",
"pos": "v"
},
{
"t": "sangrar",
"n": "bluten",
"ex": "Te sangra la nariz.",
"exN": "Deine Nase blutet.",
"pos": "v"
},
{
"t": "quejarse",
"n": "sich beschweren; jammern",
"ex": "Siempre se queja.",
"exN": "Er beschwert sich immer.",
"pos": "v"
},
{
"t": "el payaso / la payasa",
"n": "der Clown (m / f)",
"ex": "El payaso hace reír a los niños.",
"exN": "Der Clown bringt die Kinder zum Lachen.",
"pos": "n"
},
{
"t": "internacional",
"n": "international",
"ex": "Un aeropuerto internacional.",
"exN": "Ein internationaler Flughafen.",
"pos": "other"
},
{
"t": "diseñar",
"n": "entwerfen; designen",
"ex": "Diseña ropa.",
"exN": "Sie entwirft Kleidung.",
"pos": "v"
},
{
"t": "pasear",
"n": "spazieren gehen",
"ex": "Paseamos por el parque.",
"exN": "Wir gehen im Park spazieren.",
"pos": "v"
},
{
"t": "el signo",
"n": "das Zeichen (Symbol); das Sternzeichen",
"ex": "¿Cuál es tu signo?",
"exN": "Was ist dein Sternzeichen?",
"pos": "n",
"g": "m"
},
{
"t": "la técnica",
"n": "die Technik (Methode)",
"ex": "Tiene buena técnica.",
"exN": "Sie hat eine gute Technik.",
"pos": "n",
"g": "f"
},
{
"t": "la máscara",
"n": "die Maske",
"ex": "Llevaba una máscara.",
"exN": "Er trug eine Maske.",
"pos": "n",
"g": "f"
},
{
"t": "poseer",
"n": "besitzen",
"ex": "Posee tres casas.",
"exN": "Er besitzt drei Häuser.",
"pos": "v"
},
{
"t": "experimentar",
"n": "erleben; experimentieren",
"ex": "Experimenté un gran cambio.",
"exN": "Ich habe eine große Veränderung erlebt.",
"pos": "v"
},
{
"t": "el ron",
"n": "der Rum",
"ex": "Ron con cola.",
"exN": "Rum mit Cola.",
"pos": "n",
"g": "m"
},
{
"t": "la punta",
"n": "die Spitze",
"ex": "La punta del lápiz.",
"exN": "Die Bleistiftspitze.",
"pos": "n",
"g": "f"
},
{
"t": "el refugio",
"n": "die Zuflucht; die Hütte (Schutzhütte)",
"ex": "Buscamos refugio de la lluvia.",
"exN": "Wir suchten Schutz vor dem Regen.",
"pos": "n",
"g": "m"
},
{
"t": "surgir",
"n": "entstehen; auftauchen (Problem, Frage)",
"ex": "Surgió un problema.",
"exN": "Es ist ein Problem aufgetaucht.",
"pos": "v"
},
{
"t": "telefónico / telefónica",
"n": "telefonisch; Telefon- (m / f)",
"ex": "Una llamada telefónica.",
"exN": "Ein Telefonanruf.",
"pos": "adj"
},
{
"t": "apetecer",
"n": "Lust haben (auf etw.)",
"note": "me apetece = ich habe Lust auf",
"ex": "¿Te apetece un café?",
"exN": "Hast du Lust auf einen Kaffee?",
"pos": "v"
},
{
"t": "la raza",
"n": "die Rasse",
"ex": "¿De qué raza es tu perro?",
"exN": "Welche Rasse ist dein Hund?",
"pos": "n",
"g": "f"
},
{
"t": "harto / harta",
"n": "satt (es satt haben); genervt (estar … de) (m / f)",
"ex": "Estoy harto de esperar.",
"exN": "Ich habe es satt zu warten.",
"pos": "adj"
},
{
"t": "el cazador / la cazadora",
"n": "der Jäger / die Jägerin (m / f)",
"ex": "El cazador vio un ciervo.",
"exN": "Der Jäger sah einen Hirsch.",
"pos": "n"
},
{
"t": "estropear",
"n": "kaputt machen (Gerät); verderben (Essen)",
"ex": "Has estropeado la sorpresa.",
"exN": "Du hast die Überraschung verdorben.",
"pos": "v"
},
{
"t": "la división",
"n": "die Teilung; die Abteilung (Militär, Konzern)",
"ex": "La división del trabajo.",
"exN": "Die Arbeitsteilung.",
"pos": "n",
"g": "f"
},
{
"t": "el encanto",
"n": "der Charme",
"ex": "Tiene mucho encanto.",
"exN": "Sie hat viel Charme.",
"pos": "n",
"g": "m"
},
{
"t": "el asco",
"n": "der Ekel",
"ex": "¡Qué asco!",
"exN": "Wie eklig!",
"pos": "n",
"g": "m"
},
{
"t": "el tono",
"n": "der Ton (Stimme, Musik); der Tonfall",
"ex": "No me hables en ese tono.",
"exN": "Sprich nicht in diesem Ton mit mir.",
"pos": "n",
"g": "m"
},
{
"t": "el sabor",
"n": "der Geschmack (von Essen)",
"ex": "¿De qué sabor es el helado?",
"exN": "Welche Geschmacksrichtung hat das Eis?",
"pos": "n",
"g": "m"
},
{
"t": "el chef",
"n": "der Küchenchef",
"ex": "El chef recomienda el pescado.",
"exN": "Der Küchenchef empfiehlt den Fisch.",
"pos": "n",
"g": "m"
},
{
"t": "nuevamente",
"n": "erneut; wieder",
"ex": "Lo intentó nuevamente.",
"exN": "Er versuchte es erneut.",
"pos": "other"
},
{
"t": "el depósito",
"n": "der Tank (Auto); die Kaution (Geld)",
"ex": "Llena el depósito.",
"exN": "Tank voll.",
"pos": "n",
"g": "m"
},
{
"t": "valioso / valiosa",
"n": "wertvoll (m / f)",
"ex": "Un consejo valioso.",
"exN": "Ein wertvoller Rat.",
"pos": "adj"
},
{
"t": "la grabación",
"n": "die Aufnahme (Ton, Video)",
"ex": "Escucha esta grabación.",
"exN": "Hör dir diese Aufnahme an.",
"pos": "n",
"g": "f"
},
{
"t": "tragar",
"n": "schlucken",
"ex": "No puedo tragar.",
"exN": "Ich kann nicht schlucken.",
"pos": "v"
},
{
"t": "el cañón",
"n": "die Kanone; die Schlucht",
"ex": "El Gran Cañón.",
"exN": "Der Grand Canyon.",
"pos": "n",
"g": "m"
},
{
"t": "la capacidad",
"n": "die Kapazität; die Fähigkeit (Vermögen)",
"ex": "Tiene capacidad para cien personas.",
"exN": "Es bietet Platz für hundert Personen.",
"pos": "n",
"g": "f"
},
{
"t": "el collar",
"n": "die Halskette; das Halsband",
"ex": "Un collar de perlas.",
"exN": "Eine Perlenkette.",
"pos": "n",
"g": "m"
},
{
"t": "patético / patética",
"n": "erbärmlich (peinlich) (m / f)",
"ex": "Es patético.",
"exN": "Das ist erbärmlich.",
"pos": "adj"
},
{
"t": "coincidir",
"n": "übereinstimmen; zusammenfallen",
"ex": "Coincido contigo.",
"exN": "Ich stimme dir zu.",
"pos": "v"
},
{
"t": "la norma",
"n": "die Regel; die Norm",
"ex": "Hay que seguir las normas.",
"exN": "Man muss sich an die Regeln halten.",
"pos": "n",
"g": "f"
},
{
"t": "absurdo / absurda",
"n": "absurd (m / f)",
"ex": "Es una idea absurda.",
"exN": "Das ist eine absurde Idee.",
"pos": "adj"
},
{
"t": "la paliza",
"n": "die Tracht Prügel; die Schinderei",
"ex": "Le dieron una paliza.",
"exN": "Er wurde verprügelt.",
"pos": "n",
"g": "f"
},
{
"t": "barato / barata",
"n": "billig; günstig (Preis) (m / f)",
"ex": "Es muy barato.",
"exN": "Es ist sehr günstig.",
"pos": "adj"
},
{
"t": "el pasajero / la pasajera",
"n": "der Fahrgast; der Passagier (m / f)",
"ex": "Los pasajeros esperan.",
"exN": "Die Fahrgäste warten.",
"pos": "n"
},
{
"t": "el método",
"n": "die Methode",
"ex": "Un buen método.",
"exN": "Eine gute Methode.",
"pos": "n",
"g": "m"
},
{
"t": "la fantasía",
"n": "die Fantasie",
"ex": "Es pura fantasía.",
"exN": "Das ist reine Fantasie.",
"pos": "n",
"g": "f"
},
{
"t": "físico / física",
"n": "körperlich; physisch (m / f)",
"ex": "El ejercicio físico.",
"exN": "Die körperliche Bewegung.",
"pos": "adj"
},
{
"t": "la fiebre",
"n": "das Fieber",
"ex": "Tengo fiebre.",
"exN": "Ich habe Fieber.",
"pos": "n",
"g": "f"
},
{
"t": "el piano",
"n": "das Klavier",
"ex": "Toca el piano.",
"exN": "Sie spielt Klavier.",
"pos": "n",
"g": "m"
},
{
"t": "ejecutar",
"n": "ausführen; hinrichten",
"ex": "Ejecutar un programa.",
"exN": "Ein Programm ausführen.",
"pos": "v"
},
{
"t": "el voluntario / la voluntaria",
"n": "der Freiwillige / die Freiwillige (m / f)",
"ex": "Trabaja como voluntaria.",
"exN": "Sie arbeitet ehrenamtlich.",
"pos": "n"
},
{
"t": "el guante",
"n": "der Handschuh",
"ex": "Ponte los guantes.",
"exN": "Zieh die Handschuhe an.",
"pos": "n",
"g": "m"
},
{
"t": "la invitación",
"n": "die Einladung",
"ex": "Gracias por la invitación.",
"exN": "Danke für die Einladung.",
"pos": "n",
"g": "f"
},
{
"t": "la ceremonia",
"n": "die Zeremonie",
"ex": "La ceremonia fue bonita.",
"exN": "Die Zeremonie war schön.",
"pos": "n",
"g": "f"
},
{
"t": "el bailarín / la bailarina",
"n": "der Tänzer / die Tänzerin (m / f)",
"ex": "Quiere ser bailarina.",
"exN": "Sie will Tänzerin werden.",
"pos": "n"
},
{
"t": "determinar",
"n": "bestimmen (ermitteln); festlegen (entscheiden)",
"ex": "Hay que determinar la causa.",
"exN": "Man muss die Ursache bestimmen.",
"pos": "v"
},
{
"t": "pescar",
"n": "angeln; fischen",
"ex": "Vamos a pescar al lago.",
"exN": "Wir gehen am See angeln.",
"pos": "v"
},
{
"t": "la masa",
"n": "die Masse; der Teig",
"ex": "La masa de la pizza.",
"exN": "Der Pizzateig.",
"pos": "n",
"g": "f"
},
{
"t": "el expediente",
"n": "die Akte",
"ex": "Revisa su expediente.",
"exN": "Sieh dir seine Akte an.",
"pos": "n",
"g": "m"
},
{
"t": "el arreglo",
"n": "die Reparatur; die Abmachung (Regelung)",
"ex": "Llegamos a un arreglo.",
"exN": "Wir haben eine Einigung erzielt.",
"pos": "n",
"g": "m"
},
{
"t": "la camiseta",
"n": "das T-Shirt",
"ex": "Una camiseta blanca.",
"exN": "Ein weißes T-Shirt.",
"pos": "n",
"g": "f"
},
{
"t": "asistir",
"n": "teilnehmen (anwesend sein); besuchen (Kurs, Veranstaltung)",
"ex": "Asistí a la reunión.",
"exN": "Ich habe an der Besprechung teilgenommen.",
"pos": "v"
},
{
"t": "expresar",
"n": "ausdrücken",
"ex": "No sé cómo expresarlo.",
"exN": "Ich weiß nicht, wie ich es ausdrücken soll.",
"pos": "v"
},
{
"t": "decente",
"n": "anständig",
"ex": "Un trabajo decente.",
"exN": "Eine anständige Arbeit.",
"pos": "other"
},
{
"t": "admirar",
"n": "bewundern",
"ex": "Admiro tu valor.",
"exN": "Ich bewundere deinen Mut.",
"pos": "v"
},
{
"t": "detenerse",
"n": "anhalten (selbst stehen bleiben); stehen bleiben",
"ex": "Se detuvo en la puerta.",
"exN": "Er blieb an der Tür stehen.",
"pos": "v"
},
{
"t": "el rehén / la rehén",
"n": "die Geisel (m / f)",
"ex": "Tienen tres rehenes.",
"exN": "Sie haben drei Geiseln.",
"pos": "n"
},
{
"t": "literalmente",
"n": "wörtlich; buchstäblich",
"ex": "Literalmente no dormí nada.",
"exN": "Ich habe buchstäblich nicht geschlafen.",
"pos": "other"
},
{
"t": "el aprecio",
"n": "die Wertschätzung",
"ex": "Te tengo mucho aprecio.",
"exN": "Ich schätze dich sehr.",
"pos": "n",
"g": "m"
},
{
"t": "negativo / negativa",
"n": "negativ (m / f)",
"ex": "La prueba dio negativo.",
"exN": "Der Test war negativ.",
"pos": "adj"
},
{
"t": "el condado",
"n": "die Grafschaft; der Landkreis",
"ex": "El condado de Los Ángeles.",
"exN": "Das County Los Angeles.",
"pos": "n",
"g": "m"
},
{
"t": "el sacrificio",
"n": "das Opfer (Verzicht)",
"ex": "Hizo muchos sacrificios.",
"exN": "Sie hat viele Opfer gebracht.",
"pos": "n",
"g": "m"
},
{
"t": "la tripulación",
"n": "die Besatzung; die Crew",
"ex": "La tripulación del avión.",
"exN": "Die Besatzung des Flugzeugs.",
"pos": "n",
"g": "f"
},
{
"t": "el alimento",
"n": "das Nahrungsmittel",
"ex": "Alimentos frescos.",
"exN": "Frische Lebensmittel.",
"pos": "n",
"g": "m"
},
{
"t": "la tele",
"n": "der Fernseher; das Fernsehen (umgangssprachlich)",
"ex": "¿Qué hay en la tele?",
"exN": "Was kommt im Fernsehen?",
"pos": "n",
"g": "f"
},
{
"t": "la custodia",
"n": "das Sorgerecht; der Gewahrsam",
"ex": "Tiene la custodia de los niños.",
"exN": "Sie hat das Sorgerecht für die Kinder.",
"pos": "n",
"g": "f"
},
{
"t": "examinar",
"n": "untersuchen; prüfen",
"ex": "El médico me examinó.",
"exN": "Der Arzt hat mich untersucht.",
"pos": "v"
},
{
"t": "el alquiler",
"n": "die Miete",
"ex": "El alquiler es caro.",
"exN": "Die Miete ist teuer.",
"pos": "n",
"g": "m"
},
{
"t": "la herramienta",
"n": "das Werkzeug",
"ex": "Una caja de herramientas.",
"exN": "Ein Werkzeugkasten.",
"pos": "n",
"g": "f"
},
{
"t": "el nacimiento",
"n": "die Geburt (Zur-Welt-Kommen)",
"ex": "Fecha de nacimiento.",
"exN": "Geburtsdatum.",
"pos": "n",
"g": "m"
},
{
"t": "el concurso",
"n": "der Wettbewerb (mit Preis); die Quizshow",
"ex": "Ganó un concurso.",
"exN": "Er hat einen Wettbewerb gewonnen.",
"pos": "n",
"g": "m"
},
{
"t": "el abrazo",
"n": "die Umarmung",
"ex": "Un abrazo fuerte.",
"exN": "Eine feste Umarmung.",
"pos": "n",
"g": "m"
},
{
"t": "la función",
"n": "die Funktion; die Vorstellung (Theater)",
"ex": "La función empieza a las ocho.",
"exN": "Die Vorstellung beginnt um acht.",
"pos": "n",
"g": "f"
},
{
"t": "honestamente",
"n": "ehrlich gesagt",
"ex": "Honestamente, no lo sé.",
"exN": "Ehrlich gesagt weiß ich es nicht.",
"pos": "other"
},
{
"t": "la temperatura",
"n": "die Temperatur",
"ex": "La temperatura baja de noche.",
"exN": "Nachts sinkt die Temperatur.",
"pos": "n",
"g": "f"
},
{
"t": "el recibo",
"n": "die Quittung; der Beleg",
"ex": "¿Me da el recibo?",
"exN": "Geben Sie mir die Quittung?",
"pos": "n",
"g": "m"
},
{
"t": "traducir",
"n": "übersetzen",
"ex": "¿Puedes traducir esto?",
"exN": "Kannst du das übersetzen?",
"pos": "v"
},
{
"t": "el asalto",
"n": "der Überfall",
"ex": "Un asalto a un banco.",
"exN": "Ein Banküberfall.",
"pos": "n",
"g": "m"
},
{
"t": "ligero / ligera",
"n": "leicht (Gewicht) (m / f)",
"ex": "Una maleta ligera.",
"exN": "Ein leichter Koffer.",
"pos": "adj"
},
{
"t": "la puesta de sol",
"n": "der Sonnenuntergang",
"ex": "Vimos la puesta de sol.",
"exN": "Wir sahen den Sonnenuntergang.",
"pos": "n",
"g": "f"
},
{
"t": "sensible",
"n": "empfindlich; sensibel (nicht: vernünftig)",
"ex": "Tengo la piel sensible.",
"exN": "Ich habe empfindliche Haut.",
"pos": "other"
},
{
"t": "el pariente / la pariente",
"n": "der Verwandte / die Verwandte (m / f)",
"ex": "Es un pariente lejano.",
"exN": "Er ist ein entfernter Verwandter.",
"pos": "n"
},
{
"t": "almorzar",
"n": "zu Mittag essen",
"ex": "¿Dónde almorzamos?",
"exN": "Wo essen wir zu Mittag?",
"pos": "v"
},
{
"t": "el salto",
"n": "der Sprung",
"ex": "Dio un salto.",
"exN": "Er machte einen Sprung.",
"pos": "n",
"g": "m"
},
{
"t": "la pinta",
"n": "das Aussehen (umgangssprachlich)",
"ex": "Tiene buena pinta.",
"exN": "Es sieht gut aus.",
"pos": "n",
"g": "f"
},
{
"t": "generoso / generosa",
"n": "großzügig (freigebig) (m / f)",
"ex": "Es muy generoso.",
"exN": "Er ist sehr großzügig.",
"pos": "adj"
},
{
"t": "desarrollar",
"n": "entwickeln",
"ex": "Desarrollan un nuevo producto.",
"exN": "Sie entwickeln ein neues Produkt.",
"pos": "v"
},
{
"t": "el emperador / la emperatriz",
"n": "der Kaiser / die Kaiserin (m / f)",
"ex": "El emperador romano.",
"exN": "Der römische Kaiser.",
"pos": "n"
},
{
"t": "la figura",
"n": "die Figur (Form, Körper); die Gestalt",
"ex": "Una figura de madera.",
"exN": "Eine Holzfigur.",
"pos": "n",
"g": "f"
},
{
"t": "agotar",
"n": "erschöpfen; aufbrauchen",
"ex": "Las entradas están agotadas.",
"exN": "Die Karten sind ausverkauft.",
"pos": "v"
},
{
"t": "amén",
"n": "Amen",
"ex": "Y todos dijeron: amén.",
"exN": "Und alle sagten: Amen.",
"pos": "other"
},
{
"t": "drogar",
"n": "unter Drogen setzen",
"ex": "Lo drogaron.",
"exN": "Sie haben ihn unter Drogen gesetzt.",
"pos": "v"
},
{
"t": "la acusación",
"n": "die Anschuldigung; die Anklage",
"ex": "Es una acusación grave.",
"exN": "Das ist eine schwere Anschuldigung.",
"pos": "n",
"g": "f"
},
{
"t": "la gasolina",
"n": "das Benzin",
"ex": "Nos quedamos sin gasolina.",
"exN": "Uns ist das Benzin ausgegangen.",
"pos": "n",
"g": "f"
},
{
"t": "conservar",
"n": "erhalten (bewahren); haltbar machen; aufbewahren (auf Dauer)",
"ex": "Conserva la calma.",
"exN": "Bewahre Ruhe.",
"pos": "v"
},
{
"t": "miserable",
"n": "elend; erbärmlich (armselig)",
"ex": "Una vida miserable.",
"exN": "Ein elendes Leben.",
"pos": "other"
},
{
"t": "la lanza",
"n": "der Speer; die Lanze",
"ex": "Lanzó una lanza.",
"exN": "Er warf einen Speer.",
"pos": "n",
"g": "f"
},
{
"t": "la revolución",
"n": "die Revolution",
"ex": "La Revolución Francesa.",
"exN": "Die Französische Revolution.",
"pos": "n",
"g": "f"
},
{
"t": "la industria",
"n": "die Industrie",
"ex": "La industria del cine.",
"exN": "Die Filmindustrie.",
"pos": "n",
"g": "f"
},
{
"t": "extender",
"n": "ausbreiten; verlängern",
"ex": "Extiende el mapa.",
"exN": "Breite die Karte aus.",
"pos": "v"
},
{
"t": "la ola",
"n": "die Welle (Meer)",
"ex": "Las olas son altas.",
"exN": "Die Wellen sind hoch.",
"pos": "n",
"g": "f"
},
{
"t": "el nieto / la nieta",
"n": "der Enkel / die Enkelin (m / f)",
"ex": "Tengo dos nietos.",
"exN": "Ich habe zwei Enkel.",
"pos": "n"
},
{
"t": "la corona",
"n": "die Krone",
"ex": "La corona del rey.",
"exN": "Die Krone des Königs.",
"pos": "n",
"g": "f"
},
{
"t": "la sospecha",
"n": "der Verdacht",
"ex": "Tengo mis sospechas.",
"exN": "Ich habe meinen Verdacht.",
"pos": "n",
"g": "f"
},
{
"t": "nombrar",
"n": "ernennen; nennen (erwähnen)",
"ex": "Lo nombraron director.",
"exN": "Er wurde zum Direktor ernannt.",
"pos": "v"
},
{
"t": "la partida",
"n": "die Partie (Spiel); die Abreise",
"ex": "Una partida de ajedrez.",
"exN": "Eine Partie Schach.",
"pos": "n",
"g": "f"
},
{
"t": "la flor",
"n": "die Blume",
"ex": "Te traje flores.",
"exN": "Ich habe dir Blumen mitgebracht.",
"pos": "n",
"g": "f"
},
{
"t": "eterno / eterna",
"n": "ewig (m / f)",
"ex": "El amor eterno.",
"exN": "Die ewige Liebe.",
"pos": "adj"
},
{
"t": "femenino / femenina",
"n": "weiblich (m / f)",
"ex": "El equipo femenino.",
"exN": "Die Frauenmannschaft.",
"pos": "adj"
},
{
"t": "sacrificar",
"n": "opfern",
"ex": "Lo sacrificó todo por ella.",
"exN": "Er hat alles für sie geopfert.",
"pos": "v"
},
{
"t": "la batería",
"n": "die Batterie (Auto, Handy); das Schlagzeug",
"ex": "Se me acabó la batería.",
"exN": "Mein Akku ist leer.",
"pos": "n",
"g": "f"
},
{
"t": "el reporte",
"n": "der Bericht (Lateinamerika)",
"ex": "Escribe un reporte.",
"exN": "Schreib einen Bericht.",
"pos": "n",
"g": "m"
},
{
"t": "la mancha",
"n": "der Fleck",
"ex": "Tienes una mancha en la camisa.",
"exN": "Du hast einen Fleck auf dem Hemd.",
"pos": "n",
"g": "f"
}
]
},
{
"id": "freq10",
"name": "Häufigste 1801–2000",
"words": [
{
"t": "romano / romana",
"n": "römisch (m / f)",
"ex": "El Imperio romano.",
"exN": "Das Römische Reich.",
"pos": "adj"
},
{
"t": "típico / típica",
"n": "typisch (m / f)",
"ex": "Es un plato típico.",
"exN": "Es ist ein typisches Gericht.",
"pos": "adj"
},
{
"t": "el procedimiento",
"n": "das Verfahren; die Vorgehensweise",
"ex": "Es el procedimiento normal.",
"exN": "Das ist das übliche Verfahren.",
"pos": "n",
"g": "m"
},
{
"t": "recientemente",
"n": "kürzlich; vor kurzem",
"ex": "Se mudó recientemente.",
"exN": "Er ist vor kurzem umgezogen.",
"pos": "other"
},
{
"t": "limitar",
"n": "begrenzen; einschränken",
"ex": "Limita el uso del móvil.",
"exN": "Schränke die Handynutzung ein.",
"pos": "v"
},
{
"t": "aplastar",
"n": "zerquetschen; plattmachen",
"ex": "Aplastó la lata.",
"exN": "Er zerdrückte die Dose.",
"pos": "v"
},
{
"t": "el boleto",
"n": "die Fahrkarte; das Ticket (Lateinamerika)",
"ex": "Compré un boleto de avión.",
"exN": "Ich habe ein Flugticket gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "el gasto",
"n": "die Ausgabe (Geld)",
"ex": "Tenemos muchos gastos.",
"exN": "Wir haben viele Ausgaben.",
"pos": "n",
"g": "m"
},
{
"t": "la onda",
"n": "die Welle (Physik); der Vibe (Lateinamerika)",
"ex": "¿Qué onda?",
"exN": "Was geht?",
"pos": "n",
"g": "f"
},
{
"t": "la biblia",
"n": "die Bibel",
"ex": "Lo dice la Biblia.",
"exN": "Das steht in der Bibel.",
"pos": "n",
"g": "f"
},
{
"t": "alegre",
"n": "fröhlich",
"ex": "Es una persona alegre.",
"exN": "Sie ist ein fröhlicher Mensch.",
"pos": "other"
},
{
"t": "la hamburguesa",
"n": "der Hamburger",
"ex": "Una hamburguesa con queso.",
"exN": "Ein Cheeseburger.",
"pos": "n",
"g": "f"
},
{
"t": "conceder",
"n": "gewähren; erteilen",
"ex": "Le concedieron el premio.",
"exN": "Ihm wurde der Preis verliehen.",
"pos": "v"
},
{
"t": "retener",
"n": "zurückhalten (festhalten); behalten",
"ex": "Me retuvieron en el aeropuerto.",
"exN": "Ich wurde am Flughafen festgehalten.",
"pos": "v"
},
{
"t": "la personalidad",
"n": "die Persönlichkeit",
"ex": "Tiene mucha personalidad.",
"exN": "Sie hat eine starke Persönlichkeit.",
"pos": "n",
"g": "f"
},
{
"t": "recomendar",
"n": "empfehlen",
"ex": "¿Qué me recomiendas?",
"exN": "Was empfiehlst du mir?",
"pos": "v"
},
{
"t": "el ascensor",
"n": "der Aufzug",
"ex": "Tomamos el ascensor.",
"exN": "Wir nehmen den Aufzug.",
"pos": "n",
"g": "m"
},
{
"t": "el dispositivo",
"n": "das Gerät",
"ex": "Un dispositivo móvil.",
"exN": "Ein Mobilgerät.",
"pos": "n",
"g": "m"
},
{
"t": "el elemento",
"n": "das Element; der Bestandteil",
"ex": "Un elemento clave.",
"exN": "Ein Schlüsselelement.",
"pos": "n",
"g": "m"
},
{
"t": "furioso / furiosa",
"n": "wütend (sehr) (m / f)",
"ex": "Está furiosa.",
"exN": "Sie ist wütend.",
"pos": "adj"
},
{
"t": "el alcance",
"n": "die Reichweite",
"ex": "Fuera del alcance de los niños.",
"exN": "Außerhalb der Reichweite von Kindern.",
"pos": "n",
"g": "m"
},
{
"t": "la flota",
"n": "die Flotte",
"ex": "Una flota de barcos.",
"exN": "Eine Schiffsflotte.",
"pos": "n",
"g": "f"
},
{
"t": "el tatuaje",
"n": "das Tattoo",
"ex": "Tiene un tatuaje en el brazo.",
"exN": "Sie hat ein Tattoo am Arm.",
"pos": "n",
"g": "m"
},
{
"t": "la plaza",
"n": "der Platz (in der Stadt)",
"ex": "La Plaza Mayor.",
"exN": "Der Hauptplatz.",
"pos": "n",
"g": "f"
},
{
"t": "el apellido",
"n": "der Nachname",
"ex": "¿Cuál es tu apellido?",
"exN": "Wie ist dein Nachname?",
"pos": "n",
"g": "m"
},
{
"t": "el nervio",
"n": "der Nerv",
"ex": "Me pones de los nervios.",
"exN": "Du gehst mir auf die Nerven.",
"pos": "n",
"g": "m"
},
{
"t": "el instinto",
"n": "der Instinkt",
"ex": "Sigue tu instinto.",
"exN": "Folge deinem Instinkt.",
"pos": "n",
"g": "m"
},
{
"t": "chocar",
"n": "zusammenstoßen",
"ex": "Dos coches chocaron.",
"exN": "Zwei Autos sind zusammengestoßen.",
"pos": "v"
},
{
"t": "el vendedor / la vendedora",
"n": "der Verkäufer / die Verkäuferin (m / f)",
"ex": "El vendedor fue muy amable.",
"exN": "Der Verkäufer war sehr freundlich.",
"pos": "n"
},
{
"t": "la cartera",
"n": "die Brieftasche; die Aktentasche",
"ex": "Perdí la cartera.",
"exN": "Ich habe meine Brieftasche verloren.",
"pos": "n",
"g": "f"
},
{
"t": "solitario / solitaria",
"n": "einsam; einzelgängerisch (m / f)",
"ex": "Es un hombre solitario.",
"exN": "Er ist ein Einzelgänger.",
"pos": "adj"
},
{
"t": "prácticamente",
"n": "praktisch; fast (so gut wie)",
"ex": "Prácticamente terminamos.",
"exN": "Wir sind praktisch fertig.",
"pos": "other"
},
{
"t": "tender",
"n": "aufhängen (Wäsche); neigen (zu)",
"ex": "Tiende la ropa.",
"exN": "Häng die Wäsche auf.",
"pos": "v"
},
{
"t": "lidiar",
"n": "sich herumschlagen (mit)",
"ex": "Tengo que lidiar con muchos problemas.",
"exN": "Ich muss mich mit vielen Problemen herumschlagen.",
"pos": "v"
},
{
"t": "el golf",
"n": "das Golf (Sport)",
"ex": "Juega al golf.",
"exN": "Er spielt Golf.",
"pos": "n",
"g": "m"
},
{
"t": "la imaginación",
"n": "die Fantasie; die Vorstellungskraft",
"ex": "Tiene mucha imaginación.",
"exN": "Sie hat viel Fantasie.",
"pos": "n",
"g": "f"
},
{
"t": "el diseño",
"n": "das Design; der Entwurf",
"ex": "Me gusta el diseño.",
"exN": "Mir gefällt das Design.",
"pos": "n",
"g": "m"
},
{
"t": "la alternativa",
"n": "die Alternative",
"ex": "No hay alternativa.",
"exN": "Es gibt keine Alternative.",
"pos": "n",
"g": "f"
},
{
"t": "la tradición",
"n": "die Tradition",
"ex": "Es una tradición familiar.",
"exN": "Es ist eine Familientradition.",
"pos": "n",
"g": "f"
},
{
"t": "complejo / compleja",
"n": "komplex; kompliziert (m / f)",
"ex": "Es un tema complejo.",
"exN": "Es ist ein komplexes Thema.",
"pos": "adj"
},
{
"t": "el tubo",
"n": "das Rohr; die Tube",
"ex": "Un tubo de pasta de dientes.",
"exN": "Eine Tube Zahnpasta.",
"pos": "n",
"g": "m"
},
{
"t": "treinta",
"n": "dreißig",
"ex": "Tiene treinta años.",
"exN": "Er ist dreißig.",
"pos": "other"
},
{
"t": "la tensión",
"n": "die Spannung; der Blutdruck",
"ex": "Tengo la tensión alta.",
"exN": "Ich habe hohen Blutdruck.",
"pos": "n",
"g": "f"
},
{
"t": "la novela",
"n": "der Roman",
"ex": "Estoy leyendo una novela.",
"exN": "Ich lese einen Roman.",
"pos": "n",
"g": "f"
},
{
"t": "el pulso",
"n": "der Puls",
"ex": "Tómale el pulso.",
"exN": "Fühl ihm den Puls.",
"pos": "n",
"g": "m"
},
{
"t": "el temporal",
"n": "das Unwetter; der Sturm (tagelang)",
"ex": "Se acerca un temporal.",
"exN": "Ein Unwetter zieht auf.",
"pos": "n",
"g": "m"
},
{
"t": "derrotar",
"n": "besiegen",
"ex": "Derrotaron al enemigo.",
"exN": "Sie besiegten den Feind.",
"pos": "v"
},
{
"t": "hambriento / hambrienta",
"n": "hungrig (m / f)",
"ex": "Llegué hambriento.",
"exN": "Ich kam hungrig an.",
"pos": "adj"
},
{
"t": "la gallina",
"n": "das Huhn; die Henne",
"ex": "Las gallinas ponen huevos.",
"exN": "Die Hühner legen Eier.",
"pos": "n",
"g": "f"
},
{
"t": "la unión",
"n": "die Vereinigung (Zusammenschluss); die Union",
"ex": "La Unión Europea.",
"exN": "Die Europäische Union.",
"pos": "n",
"g": "f"
},
{
"t": "el borde",
"n": "der Rand (Kante)",
"ex": "Está al borde del abismo.",
"exN": "Er steht am Rand des Abgrunds.",
"pos": "n",
"g": "m"
},
{
"t": "delicado / delicada",
"n": "zart (empfindlich); heikel (m / f)",
"ex": "Es un tema delicado.",
"exN": "Es ist ein heikles Thema.",
"pos": "adj"
},
{
"t": "librarse",
"n": "loswerden; davonkommen",
"ex": "Me libré de la multa.",
"exN": "Ich bin um das Bußgeld herumgekommen.",
"pos": "v"
},
{
"t": "el combustible",
"n": "der Kraftstoff; der Brennstoff",
"ex": "Se acabó el combustible.",
"exN": "Der Treibstoff ist alle.",
"pos": "n",
"g": "m"
},
{
"t": "la caída",
"n": "der Sturz; der Fall (Hinfallen)",
"ex": "Tuvo una caída.",
"exN": "Er ist gestürzt.",
"pos": "n",
"g": "f"
},
{
"t": "cerebral",
"n": "Gehirn-; zerebral",
"ex": "Un derrame cerebral.",
"exN": "Ein Schlaganfall.",
"pos": "other"
},
{
"t": "igualmente",
"n": "gleichfalls; ebenso",
"ex": "—Buen fin de semana. —Igualmente.",
"exN": "— Schönes Wochenende. — Gleichfalls.",
"pos": "other"
},
{
"t": "el escape",
"n": "die Flucht; das Entweichen; der Auspuff",
"ex": "Una fuga de gas.",
"exN": "Ein Gasleck.",
"pos": "n",
"g": "m"
},
{
"t": "anotar",
"n": "notieren; ein Tor/Punkt erzielen",
"ex": "Anota la dirección.",
"exN": "Notier die Adresse.",
"pos": "v"
},
{
"t": "razonable",
"n": "vernünftig; angemessen (Preis)",
"ex": "Es un precio razonable.",
"exN": "Das ist ein angemessener Preis.",
"pos": "other"
},
{
"t": "la niñera",
"n": "das Kindermädchen; die Babysitterin",
"ex": "Buscamos niñera.",
"exN": "Wir suchen einen Babysitter.",
"pos": "n",
"g": "f"
},
{
"t": "posiblemente",
"n": "möglicherweise",
"ex": "Posiblemente llegue tarde.",
"exN": "Möglicherweise komme ich zu spät.",
"pos": "other"
},
{
"t": "el aliento",
"n": "der Atem (Hauch, Mundgeruch)",
"ex": "Me quedé sin aliento.",
"exN": "Mir blieb die Luft weg.",
"pos": "n",
"g": "m"
},
{
"t": "el imperio",
"n": "das Imperium; das Reich (eines Kaisers)",
"ex": "El imperio azteca.",
"exN": "Das Aztekenreich.",
"pos": "n",
"g": "m"
},
{
"t": "musical",
"n": "musikalisch",
"ex": "Tiene mucho talento musical.",
"exN": "Sie hat viel musikalisches Talent.",
"pos": "adj"
},
{
"t": "el musical",
"n": "das Musical",
"ex": "Vimos un musical.",
"exN": "Wir haben ein Musical gesehen.",
"pos": "n",
"g": "m"
},
{
"t": "el productor / la productora",
"n": "der Produzent / die Produzentin (m / f)",
"ex": "Es productor de cine.",
"exN": "Er ist Filmproduzent.",
"pos": "n"
},
{
"t": "sano / sana",
"n": "gesund (nicht krank) (m / f)",
"ex": "Come sano.",
"exN": "Iss gesund.",
"pos": "adj"
},
{
"t": "la construcción",
"n": "der Bau; die Baustelle",
"ex": "Trabaja en la construcción.",
"exN": "Er arbeitet auf dem Bau.",
"pos": "n",
"g": "f"
},
{
"t": "ideal",
"n": "ideal",
"ex": "Es el lugar ideal.",
"exN": "Es ist der ideale Ort.",
"pos": "adj"
},
{
"t": "el ideal",
"n": "das Ideal",
"ex": "Luchó por sus ideales.",
"exN": "Er kämpfte für seine Ideale.",
"pos": "n",
"g": "m"
},
{
"t": "honrar",
"n": "ehren",
"ex": "Es un honor.",
"exN": "Es ist eine Ehre.",
"pos": "v"
},
{
"t": "el ánimo",
"n": "die Stimmung (Gemüt); der Mut (Zuversicht)",
"ex": "¡Ánimo!",
"exN": "Kopf hoch!",
"pos": "n",
"g": "m"
},
{
"t": "activar",
"n": "aktivieren; einschalten (Funktion)",
"ex": "Activa la alarma.",
"exN": "Schalte die Alarmanlage ein.",
"pos": "v"
},
{
"t": "la lectura",
"n": "das Lesen; die Lektüre",
"ex": "Me encanta la lectura.",
"exN": "Ich lese sehr gern.",
"pos": "n",
"g": "f"
},
{
"t": "pendiente",
"n": "ausstehend; offen (noch zu erledigen)",
"ex": "Tengo una cuenta pendiente.",
"exN": "Ich habe noch eine offene Rechnung.",
"pos": "other"
},
{
"t": "la petición",
"n": "die Bitte; der Antrag (Gesuch)",
"ex": "Tengo una petición.",
"exN": "Ich habe eine Bitte.",
"pos": "n",
"g": "f"
},
{
"t": "la cabaña",
"n": "die Hütte (Holzhaus)",
"ex": "Una cabaña en la montaña.",
"exN": "Eine Hütte in den Bergen.",
"pos": "n",
"g": "f"
},
{
"t": "detectar",
"n": "entdecken (Fehler, Krankheit); aufspüren (messen, bemerken)",
"ex": "Detectaron un error.",
"exN": "Sie haben einen Fehler entdeckt.",
"pos": "v"
},
{
"t": "naturalmente",
"n": "natürlich (Adverb); selbstverständlich (langes Wort)",
"ex": "Naturalmente, te ayudo.",
"exN": "Natürlich helfe ich dir.",
"pos": "other"
},
{
"t": "el perfil",
"n": "das Profil",
"ex": "Mira su perfil.",
"exN": "Sieh dir sein Profil an.",
"pos": "n",
"g": "m"
},
{
"t": "rubio / rubia",
"n": "blond (m / f)",
"ex": "Tiene el pelo rubio.",
"exN": "Sie hat blonde Haare.",
"pos": "adj"
},
{
"t": "similar",
"n": "ähnlich (Fremdwort)",
"ex": "Algo similar.",
"exN": "Etwas Ähnliches.",
"pos": "v"
},
{
"t": "reportar",
"n": "berichten; melden",
"ex": "Reportaron el robo.",
"exN": "Sie haben den Diebstahl gemeldet.",
"pos": "v"
},
{
"t": "el cantante / la cantante",
"n": "der Sänger / die Sängerin (m / f)",
"ex": "Es una cantante famosa.",
"exN": "Sie ist eine berühmte Sängerin.",
"pos": "n"
},
{
"t": "el cartel",
"n": "das Plakat; das Kartell",
"ex": "Un cartel de la película.",
"exN": "Ein Filmplakat.",
"pos": "n",
"g": "m"
},
{
"t": "la estrategia",
"n": "die Strategie",
"ex": "Necesitamos una estrategia.",
"exN": "Wir brauchen eine Strategie.",
"pos": "n",
"g": "f"
},
{
"t": "la calidad",
"n": "die Qualität",
"ex": "Buena calidad.",
"exN": "Gute Qualität.",
"pos": "n",
"g": "f"
},
{
"t": "la molestia",
"n": "die Unannehmlichkeit; die Mühe (Umstände)",
"ex": "Perdone la molestia.",
"exN": "Entschuldigen Sie die Störung.",
"pos": "n",
"g": "f"
},
{
"t": "la frecuencia",
"n": "die Häufigkeit; die Frequenz",
"ex": "¿Con qué frecuencia vienes?",
"exN": "Wie oft kommst du?",
"pos": "n",
"g": "f"
},
{
"t": "egoísta",
"n": "egoistisch",
"ex": "No seas egoísta.",
"exN": "Sei nicht egoistisch.",
"pos": "other"
},
{
"t": "la célula",
"n": "die Zelle (Biologie)",
"ex": "Las células del cuerpo.",
"exN": "Die Körperzellen.",
"pos": "n",
"g": "f"
},
{
"t": "sinceramente",
"n": "ehrlich (Adverb); aufrichtig (Adverb)",
"ex": "Sinceramente, no me gusta.",
"exN": "Ehrlich gesagt gefällt es mir nicht.",
"pos": "other"
},
{
"t": "la raíz",
"n": "die Wurzel",
"ex": "Las raíces del árbol.",
"exN": "Die Wurzeln des Baumes.",
"pos": "n",
"g": "f"
},
{
"t": "borrar",
"n": "löschen; ausradieren",
"ex": "Borra la pizarra.",
"exN": "Wisch die Tafel ab.",
"pos": "v"
},
{
"t": "la religión",
"n": "die Religion",
"ex": "¿Qué religión tiene?",
"exN": "Welcher Religion gehört er an?",
"pos": "n",
"g": "f"
},
{
"t": "la campana",
"n": "die Glocke",
"ex": "Suenan las campanas.",
"exN": "Die Glocken läuten.",
"pos": "n",
"g": "f"
},
{
"t": "acceder",
"n": "zugreifen; zustimmen",
"ex": "No puedo acceder a mi cuenta.",
"exN": "Ich kann nicht auf mein Konto zugreifen.",
"pos": "v"
},
{
"t": "el propietario / la propietaria",
"n": "der Eigentümer / die Eigentümerin (m / f)",
"ex": "El propietario del piso.",
"exN": "Der Wohnungseigentümer.",
"pos": "n"
},
{
"t": "la cueva",
"n": "die Höhle",
"ex": "Entramos en una cueva.",
"exN": "Wir gingen in eine Höhle.",
"pos": "n",
"g": "f"
},
{
"t": "analizar",
"n": "analysieren",
"ex": "Analizamos los datos.",
"exN": "Wir analysieren die Daten.",
"pos": "v"
},
{
"t": "la presentación",
"n": "die Präsentation; die Vorstellung (von Personen, Produkten)",
"ex": "Hago una presentación mañana.",
"exN": "Ich halte morgen eine Präsentation.",
"pos": "n",
"g": "f"
},
{
"t": "timar",
"n": "betrügen (um Geld); übers Ohr hauen",
"ex": "Nos timaron en la tienda.",
"exN": "Wir wurden im Laden übers Ohr gehauen.",
"pos": "v"
},
{
"t": "la falla",
"n": "der Fehler; die Störung (Lateinamerika)",
"ex": "Hay una falla en el sistema.",
"exN": "Es gibt eine Störung im System.",
"pos": "n",
"g": "f"
},
{
"t": "la influencia",
"n": "der Einfluss",
"ex": "Tiene mucha influencia.",
"exN": "Er hat viel Einfluss.",
"pos": "n",
"g": "f"
},
{
"t": "la liga",
"n": "die Liga",
"ex": "La liga española.",
"exN": "Die spanische Liga.",
"pos": "n",
"g": "f"
},
{
"t": "sorprendente",
"n": "überraschend; erstaunlich",
"ex": "Un resultado sorprendente.",
"exN": "Ein überraschendes Ergebnis.",
"pos": "other"
},
{
"t": "la expresión",
"n": "der Ausdruck (Redewendung, Gesicht)",
"ex": "Es una expresión muy común.",
"exN": "Das ist ein sehr gängiger Ausdruck.",
"pos": "n",
"g": "f"
},
{
"t": "burlarse",
"n": "sich lustig machen (über)",
"ex": "No te burles de mí.",
"exN": "Mach dich nicht über mich lustig.",
"pos": "v"
},
{
"t": "el gusano",
"n": "der Wurm",
"ex": "Hay un gusano en la manzana.",
"exN": "Im Apfel ist ein Wurm.",
"pos": "n",
"g": "m"
},
{
"t": "el texto",
"n": "der Text",
"ex": "Lee el texto en voz alta.",
"exN": "Lies den Text laut vor.",
"pos": "n",
"g": "m"
},
{
"t": "la sed",
"n": "der Durst",
"ex": "Tengo sed.",
"exN": "Ich habe Durst.",
"pos": "n",
"g": "f"
},
{
"t": "la uña",
"n": "der Fingernagel",
"ex": "Se pinta las uñas.",
"exN": "Sie lackiert sich die Nägel.",
"pos": "n",
"g": "f"
},
{
"t": "la lealtad",
"n": "die Treue; die Loyalität",
"ex": "Valoro tu lealtad.",
"exN": "Ich schätze deine Treue.",
"pos": "n",
"g": "f"
},
{
"t": "el tiburón",
"n": "der Hai",
"ex": "Vimos un tiburón.",
"exN": "Wir haben einen Hai gesehen.",
"pos": "n",
"g": "m"
},
{
"t": "el vaquero / la vaquera",
"n": "der Cowboy / das Cowgirl (m / f)",
"ex": "Una película de vaqueros.",
"exN": "Ein Western.",
"pos": "n"
},
{
"t": "los vaqueros",
"n": "die Jeans (Spanien)",
"ex": "Llevo unos vaqueros.",
"exN": "Ich trage Jeans.",
"pos": "n",
"g": "m"
},
{
"t": "la resistencia",
"n": "der Widerstand; die Ausdauer",
"ex": "No opuso resistencia.",
"exN": "Er leistete keinen Widerstand.",
"pos": "n",
"g": "f"
},
{
"t": "la alianza",
"n": "das Bündnis; der Ehering",
"ex": "Una alianza de oro.",
"exN": "Ein goldener Ehering.",
"pos": "n",
"g": "f"
},
{
"t": "reciente",
"n": "jüngst; vor kurzem geschehen",
"ex": "Una foto reciente.",
"exN": "Ein neues Foto.",
"pos": "other"
},
{
"t": "el valle",
"n": "das Tal",
"ex": "Un valle verde.",
"exN": "Ein grünes Tal.",
"pos": "n",
"g": "m"
},
{
"t": "reaccionar",
"n": "reagieren",
"ex": "No supe cómo reaccionar.",
"exN": "Ich wusste nicht, wie ich reagieren sollte.",
"pos": "v"
},
{
"t": "policial",
"n": "polizeilich; Polizei-",
"ex": "Una investigación policial.",
"exN": "Eine polizeiliche Ermittlung.",
"pos": "other"
},
{
"t": "explosivo / explosiva",
"n": "explosiv (m / f)",
"ex": "Es una mezcla explosiva.",
"exN": "Es ist eine explosive Mischung.",
"pos": "adj"
},
{
"t": "el explosivo",
"n": "der Sprengstoff",
"ex": "Encontraron explosivos.",
"exN": "Sie fanden Sprengstoff.",
"pos": "n",
"g": "m"
},
{
"t": "empeorar",
"n": "schlechter werden; verschlimmern",
"ex": "El tiempo empeora.",
"exN": "Das Wetter wird schlechter.",
"pos": "v"
},
{
"t": "el reto",
"n": "die Herausforderung (kurz)",
"ex": "Acepto el reto.",
"exN": "Ich nehme die Herausforderung an.",
"pos": "n",
"g": "m"
},
{
"t": "el gimnasio",
"n": "das Fitnessstudio; die Turnhalle",
"ex": "Voy al gimnasio.",
"exN": "Ich gehe ins Fitnessstudio.",
"pos": "n",
"g": "m"
},
{
"t": "verificar",
"n": "überprüfen; verifizieren (förmlich)",
"ex": "Verifique sus datos.",
"exN": "Überprüfen Sie Ihre Daten.",
"pos": "v"
},
{
"t": "el progreso",
"n": "der Fortschritt",
"ex": "Haces progresos.",
"exN": "Du machst Fortschritte.",
"pos": "n",
"g": "m"
},
{
"t": "guiar",
"n": "führen (den Weg zeigen); leiten (anleiten)",
"ex": "Te guiaré.",
"exN": "Ich führe dich.",
"pos": "v"
},
{
"t": "envolver",
"n": "einwickeln; einpacken",
"ex": "¿Se lo envuelvo para regalo?",
"exN": "Soll ich es als Geschenk einpacken?",
"pos": "v"
},
{
"t": "el cumplido",
"n": "das Kompliment",
"ex": "Gracias por el cumplido.",
"exN": "Danke für das Kompliment.",
"pos": "n",
"g": "m"
},
{
"t": "el corredor / la corredora",
"n": "der Läufer / die Läuferin (m / f)",
"ex": "Es corredora de maratón.",
"exN": "Sie ist Marathonläuferin.",
"pos": "n"
},
{
"t": "digno / digna",
"n": "würdig (m / f)",
"ex": "Una vida digna.",
"exN": "Ein würdiges Leben.",
"pos": "adj"
},
{
"t": "religioso / religiosa",
"n": "religiös (m / f)",
"ex": "Una fiesta religiosa.",
"exN": "Ein religiöses Fest.",
"pos": "adj"
},
{
"t": "el garaje",
"n": "die Garage",
"ex": "El coche está en el garaje.",
"exN": "Das Auto steht in der Garage.",
"pos": "n",
"g": "m"
},
{
"t": "el antecedente",
"n": "die Vorgeschichte (früheres Ereignis); (Plural) die Vorstrafen",
"ex": "No tiene antecedentes.",
"exN": "Er ist nicht vorbestraft.",
"pos": "n",
"g": "m"
},
{
"t": "enloquecer",
"n": "verrückt werden",
"ex": "Vas a enloquecer.",
"exN": "Du wirst noch verrückt.",
"pos": "v"
},
{
"t": "la capa",
"n": "die Schicht (Lage); der Umhang (ohne Ärmel)",
"ex": "Una capa de nieve.",
"exN": "Eine Schneeschicht.",
"pos": "n",
"g": "f"
},
{
"t": "la pasa",
"n": "die Rosine",
"ex": "Un pastel con pasas.",
"exN": "Ein Kuchen mit Rosinen.",
"pos": "n",
"g": "f"
},
{
"t": "la guitarra",
"n": "die Gitarre",
"ex": "Toca la guitarra.",
"exN": "Er spielt Gitarre.",
"pos": "n",
"g": "f"
},
{
"t": "la toalla",
"n": "das Handtuch",
"ex": "Pásame una toalla.",
"exN": "Gib mir ein Handtuch.",
"pos": "n",
"g": "f"
},
{
"t": "el lujo",
"n": "der Luxus",
"ex": "Un hotel de lujo.",
"exN": "Ein Luxushotel.",
"pos": "n",
"g": "m"
},
{
"t": "la propuesta",
"n": "der Vorschlag; das Angebot (Idee)",
"ex": "Tengo una propuesta.",
"exN": "Ich habe einen Vorschlag.",
"pos": "n",
"g": "f"
},
{
"t": "el ingeniero / la ingeniera",
"n": "der Ingenieur / die Ingenieurin (m / f)",
"ex": "Mi madre es ingeniera.",
"exN": "Meine Mutter ist Ingenieurin.",
"pos": "n"
},
{
"t": "las matemáticas",
"n": "die Mathematik",
"ex": "Se me dan mal las matemáticas.",
"exN": "Ich bin schlecht in Mathe.",
"pos": "n",
"g": "f"
},
{
"t": "la confesión",
"n": "das Geständnis; die Beichte",
"ex": "Firmó una confesión.",
"exN": "Er unterschrieb ein Geständnis.",
"pos": "n",
"g": "f"
},
{
"t": "financiero / financiera",
"n": "finanziell; Finanz- (m / f)",
"ex": "Una crisis financiera.",
"exN": "Eine Finanzkrise.",
"pos": "adj"
},
{
"t": "la limpieza",
"n": "die Reinigung; das Putzen",
"ex": "Hago la limpieza los sábados.",
"exN": "Samstags putze ich.",
"pos": "n",
"g": "f"
},
{
"t": "el encargado / la encargada",
"n": "der Verantwortliche / die Verantwortliche (m / f)",
"ex": "¿Quién es el encargado?",
"exN": "Wer ist hier zuständig?",
"pos": "n"
},
{
"t": "la porquería",
"n": "der Mist; der Dreck",
"ex": "Esta comida es una porquería.",
"exN": "Dieses Essen ist Mist.",
"pos": "n",
"g": "f"
},
{
"t": "obedecer",
"n": "gehorchen",
"ex": "El perro obedece.",
"exN": "Der Hund gehorcht.",
"pos": "v"
},
{
"t": "el vecindario",
"n": "die Nachbarschaft; das Viertel (Wohngegend)",
"ex": "Un vecindario tranquilo.",
"exN": "Eine ruhige Gegend.",
"pos": "n",
"g": "m"
},
{
"t": "la producción",
"n": "die Produktion; die Herstellung",
"ex": "La producción de vino.",
"exN": "Die Weinherstellung.",
"pos": "n",
"g": "f"
},
{
"t": "el gerente / la gerente",
"n": "der Geschäftsführer / die Geschäftsführerin (m / f)",
"ex": "Quiero hablar con el gerente.",
"exN": "Ich möchte den Geschäftsführer sprechen.",
"pos": "n"
},
{
"t": "esforzarse",
"n": "sich anstrengen; sich bemühen",
"ex": "Tienes que esforzarte más.",
"exN": "Du musst dich mehr anstrengen.",
"pos": "v"
},
{
"t": "el pulmón",
"n": "die Lunge",
"ex": "Los pulmones.",
"exN": "Die Lunge.",
"pos": "n",
"g": "m"
},
{
"t": "potencial",
"n": "potenziell",
"ex": "Es un cliente potencial.",
"exN": "Er ist ein potenzieller Kunde.",
"pos": "adj"
},
{
"t": "el potencial",
"n": "das Potenzial",
"ex": "Tiene mucho potencial.",
"exN": "Er hat viel Potenzial.",
"pos": "n",
"g": "m"
},
{
"t": "la patada",
"n": "der Tritt",
"ex": "Le dio una patada a la puerta.",
"exN": "Er trat gegen die Tür.",
"pos": "n",
"g": "f"
},
{
"t": "educar",
"n": "erziehen",
"ex": "Educar a los hijos no es fácil.",
"exN": "Kinder zu erziehen ist nicht leicht.",
"pos": "v"
},
{
"t": "el bombero / la bombera",
"n": "der Feuerwehrmann / die Feuerwehrfrau (m / f)",
"ex": "Los bomberos apagaron el fuego.",
"exN": "Die Feuerwehr löschte das Feuer.",
"pos": "n"
},
{
"t": "desayunar",
"n": "frühstücken",
"ex": "¿Ya desayunaste?",
"exN": "Hast du schon gefrühstückt?",
"pos": "v"
},
{
"t": "la ilusión",
"n": "die Vorfreude; die Illusion",
"ex": "Me hace mucha ilusión.",
"exN": "Ich freue mich sehr darauf.",
"pos": "n",
"g": "f"
},
{
"t": "dibujar",
"n": "zeichnen",
"ex": "Dibuja muy bien.",
"exN": "Er zeichnet sehr gut.",
"pos": "v"
},
{
"t": "el aniversario",
"n": "der Jahrestag",
"ex": "Nuestro aniversario de boda.",
"exN": "Unser Hochzeitstag.",
"pos": "n",
"g": "m"
},
{
"t": "el hada",
"n": "die Fee",
"ex": "Un hada madrina.",
"exN": "Eine gute Fee.",
"pos": "n",
"g": "f"
},
{
"t": "desmayarse",
"n": "ohnmächtig werden",
"ex": "Casi me desmayo.",
"exN": "Ich wäre fast ohnmächtig geworden.",
"pos": "v"
},
{
"t": "el tigre",
"n": "der Tiger",
"ex": "Un tigre de Bengala.",
"exN": "Ein Bengalischer Tiger.",
"pos": "n",
"g": "m"
},
{
"t": "el paraíso",
"n": "das Paradies",
"ex": "Esta playa es un paraíso.",
"exN": "Dieser Strand ist ein Paradies.",
"pos": "n",
"g": "m"
},
{
"t": "pleno / plena",
"n": "voll (völlig, z. B. volles Vertrauen); mitten in (m / f)",
"ex": "En pleno centro.",
"exN": "Mitten im Zentrum.",
"pos": "adj"
},
{
"t": "el cocinero / la cocinera",
"n": "der Koch / die Köchin (m / f)",
"ex": "Es un gran cocinero.",
"exN": "Er ist ein toller Koch.",
"pos": "n"
},
{
"t": "lentamente",
"n": "langsam (Adverb, langes Wort)",
"ex": "Camina lentamente.",
"exN": "Er geht langsam.",
"pos": "other"
},
{
"t": "breve",
"n": "kurz (zeitlich)",
"ex": "Seré breve.",
"exN": "Ich fasse mich kurz.",
"pos": "other"
},
{
"t": "infantil",
"n": "Kinder-; kindisch",
"ex": "Un libro infantil.",
"exN": "Ein Kinderbuch.",
"pos": "other"
},
{
"t": "el carácter",
"n": "der Charakter",
"ex": "Tiene mal carácter.",
"exN": "Er hat ein schwieriges Temperament.",
"pos": "n",
"g": "m"
},
{
"t": "fiel",
"n": "treu",
"ex": "Un amigo fiel.",
"exN": "Ein treuer Freund.",
"pos": "other"
},
{
"t": "el casco",
"n": "der Helm",
"ex": "Ponte el casco.",
"exN": "Setz den Helm auf.",
"pos": "n",
"g": "m"
},
{
"t": "la apuesta",
"n": "die Wette",
"ex": "Gané la apuesta.",
"exN": "Ich habe die Wette gewonnen.",
"pos": "n",
"g": "f"
},
{
"t": "el candidato / la candidata",
"n": "der Kandidat / die Kandidatin (m / f)",
"ex": "Es el mejor candidato.",
"exN": "Er ist der beste Kandidat.",
"pos": "n"
},
{
"t": "el secuestro",
"n": "die Entführung",
"ex": "Un secuestro en el aeropuerto.",
"exN": "Eine Entführung am Flughafen.",
"pos": "n",
"g": "m"
},
{
"t": "rebelde",
"n": "rebellisch",
"ex": "Un adolescente rebelde.",
"exN": "Ein rebellischer Teenager.",
"pos": "adj"
},
{
"t": "el rebelde / la rebelde",
"n": "der Rebell / die Rebellin",
"ex": "Los rebeldes tomaron la ciudad.",
"exN": "Die Rebellen nahmen die Stadt ein.",
"pos": "n"
},
{
"t": "medir",
"n": "messen",
"ex": "¿Cuánto mides?",
"exN": "Wie groß bist du?",
"pos": "v"
},
{
"t": "la pandilla",
"n": "die Clique; die Bande (Jugendliche)",
"ex": "Salgo con mi pandilla.",
"exN": "Ich gehe mit meiner Clique aus.",
"pos": "n",
"g": "f"
},
{
"t": "plantar",
"n": "pflanzen",
"ex": "Plantamos un árbol.",
"exN": "Wir haben einen Baum gepflanzt.",
"pos": "v"
},
{
"t": "negociar",
"n": "verhandeln",
"ex": "Hay que negociar el precio.",
"exN": "Man muss über den Preis verhandeln.",
"pos": "v"
},
{
"t": "la gota",
"n": "der Tropfen",
"ex": "Ni una gota de agua.",
"exN": "Kein Tropfen Wasser.",
"pos": "n",
"g": "f"
},
{
"t": "reparar",
"n": "reparieren (förmlich)",
"ex": "Repararon el puente.",
"exN": "Sie haben die Brücke repariert.",
"pos": "v"
},
{
"t": "la aldea",
"n": "der Weiler; das kleine Dorf",
"ex": "Una aldea en la montaña.",
"exN": "Ein Dorf in den Bergen.",
"pos": "n",
"g": "f"
},
{
"t": "autorizar",
"n": "genehmigen (Erlaubnis geben); erlauben (offiziell)",
"ex": "No estoy autorizado.",
"exN": "Ich bin nicht befugt.",
"pos": "v"
},
{
"t": "reemplazar",
"n": "ersetzen",
"ex": "Nadie puede reemplazarte.",
"exN": "Niemand kann dich ersetzen.",
"pos": "v"
},
{
"t": "el miércoles",
"n": "der Mittwoch",
"ex": "El miércoles es festivo.",
"exN": "Mittwoch ist Feiertag.",
"pos": "n",
"g": "m"
},
{
"t": "elevar",
"n": "erhöhen (nach oben bringen); anheben (hochheben)",
"ex": "Elevar el nivel.",
"exN": "Das Niveau anheben.",
"pos": "v"
},
{
"t": "la publicidad",
"n": "die Werbung (allgemein)",
"ex": "Hay demasiada publicidad.",
"exN": "Es gibt zu viel Werbung.",
"pos": "n",
"g": "f"
},
{
"t": "el aliado / la aliada",
"n": "der Verbündete / die Verbündete (m / f)",
"ex": "Somos aliados.",
"exN": "Wir sind Verbündete.",
"pos": "n"
},
{
"t": "básico / básica",
"n": "grundlegend; Grund- (Kenntnisse) (m / f)",
"ex": "Un curso básico.",
"exN": "Ein Grundkurs.",
"pos": "adj"
},
{
"t": "el pirata / la pirata",
"n": "der Pirat / die Piratin (m / f)",
"ex": "Un barco pirata.",
"exN": "Ein Piratenschiff.",
"pos": "n"
},
{
"t": "quince",
"n": "fünfzehn",
"ex": "Tiene quince años.",
"exN": "Sie ist fünfzehn.",
"pos": "other"
},
{
"t": "la coartada",
"n": "das Alibi",
"ex": "Tiene una coartada.",
"exN": "Er hat ein Alibi.",
"pos": "n",
"g": "f"
},
{
"t": "delgado / delgada",
"n": "dünn; schlank (m / f)",
"ex": "Está muy delgada.",
"exN": "Sie ist sehr dünn.",
"pos": "adj"
},
{
"t": "la tragedia",
"n": "die Tragödie",
"ex": "Fue una tragedia.",
"exN": "Es war eine Tragödie.",
"pos": "n",
"g": "f"
},
{
"t": "envenenar",
"n": "vergiften",
"ex": "Lo envenenaron.",
"exN": "Er wurde vergiftet.",
"pos": "v"
},
{
"t": "el rollo",
"n": "die Rolle (Papier, Film); die öde Sache",
"ex": "¡Qué rollo!",
"exN": "Wie öde!",
"pos": "n",
"g": "m"
}
]
},
{
"id": "freq11",
"name": "Häufigste 2001–2200",
"words": [
{
"t": "el sufrimiento",
"n": "das Leiden",
"ex": "Mucho sufrimiento.",
"exN": "Viel Leid.",
"pos": "n",
"g": "m"
},
{
"t": "el medicamento",
"n": "das Medikament",
"ex": "Toma este medicamento.",
"exN": "Nimm dieses Medikament.",
"pos": "n",
"g": "m"
},
{
"t": "ansioso / ansiosa",
"n": "ungeduldig; ängstlich (m / f)",
"ex": "Estoy ansioso por verte.",
"exN": "Ich kann es kaum erwarten, dich zu sehen.",
"pos": "adj"
},
{
"t": "el testimonio",
"n": "die Zeugenaussage",
"ex": "Su testimonio fue clave.",
"exN": "Seine Aussage war entscheidend.",
"pos": "n",
"g": "m"
},
{
"t": "el escudo",
"n": "der Schild; das Wappen",
"ex": "Un escudo y una espada.",
"exN": "Ein Schild und ein Schwert.",
"pos": "n",
"g": "m"
},
{
"t": "la oración",
"n": "das Gebet; der Satz (Grammatik)",
"ex": "Rezó una oración.",
"exN": "Er sprach ein Gebet.",
"pos": "n",
"g": "f"
},
{
"t": "sanar",
"n": "heilen; gesund werden",
"ex": "La herida sanó rápido.",
"exN": "Die Wunde heilte schnell.",
"pos": "v"
},
{
"t": "la juventud",
"n": "die Jugend",
"ex": "En mi juventud viajé mucho.",
"exN": "In meiner Jugend bin ich viel gereist.",
"pos": "n",
"g": "f"
},
{
"t": "el cirujano / la cirujana",
"n": "der Chirurg / die Chirurgin (m / f)",
"ex": "Es cirujana.",
"exN": "Sie ist Chirurgin.",
"pos": "n"
},
{
"t": "la conclusión",
"n": "die Schlussfolgerung",
"ex": "Llegamos a una conclusión.",
"exN": "Wir kamen zu einem Schluss.",
"pos": "n",
"g": "f"
},
{
"t": "fatal",
"n": "furchtbar; tödlich (verhängnisvoll)",
"ex": "Me siento fatal.",
"exN": "Ich fühle mich furchtbar.",
"pos": "other"
},
{
"t": "brindar",
"n": "anstoßen (mit Gläsern)",
"ex": "¡Brindemos por los novios!",
"exN": "Lasst uns auf das Brautpaar anstoßen!",
"pos": "v"
},
{
"t": "la probabilidad",
"n": "die Wahrscheinlichkeit",
"ex": "Hay pocas probabilidades.",
"exN": "Die Chancen sind gering.",
"pos": "n",
"g": "f"
},
{
"t": "derribar",
"n": "niederreißen; abschießen",
"ex": "Derribaron el edificio.",
"exN": "Sie rissen das Gebäude ab.",
"pos": "v"
},
{
"t": "suspender",
"n": "durchfallen (Prüfung); aussetzen",
"ex": "Suspendí el examen.",
"exN": "Ich bin durch die Prüfung gefallen.",
"pos": "v"
},
{
"t": "profundamente",
"n": "zutiefst; tief (Adverb)",
"ex": "Duerme profundamente.",
"exN": "Er schläft tief.",
"pos": "other"
},
{
"t": "armado / armada",
"n": "bewaffnet (m / f)",
"ex": "Un hombre armado.",
"exN": "Ein bewaffneter Mann.",
"pos": "adj"
},
{
"t": "el auxilio",
"n": "die Hilfe (Erste …); der Beistand",
"ex": "Primeros auxilios.",
"exN": "Erste Hilfe.",
"pos": "n",
"g": "m"
},
{
"t": "la debilidad",
"n": "die Schwäche (mangelnde Kraft)",
"ex": "El chocolate es mi debilidad.",
"exN": "Schokolade ist meine Schwäche.",
"pos": "n",
"g": "f"
},
{
"t": "gris",
"n": "grau",
"ex": "Un día gris.",
"exN": "Ein grauer Tag.",
"pos": "other"
},
{
"t": "la existencia",
"n": "die Existenz; das Dasein",
"ex": "Ni sabía de su existencia.",
"exN": "Ich wusste nicht einmal, dass es ihn gibt.",
"pos": "n",
"g": "f"
},
{
"t": "la piedad",
"n": "das Erbarmen; die Gnade",
"ex": "¡Ten piedad!",
"exN": "Hab Erbarmen!",
"pos": "n",
"g": "f"
},
{
"t": "la heroína",
"n": "die Heldin; das Heroin",
"ex": "Es la heroína de la historia.",
"exN": "Sie ist die Heldin der Geschichte.",
"pos": "n",
"g": "f"
},
{
"t": "vaciar",
"n": "leeren; ausleeren",
"ex": "Vacía la basura.",
"exN": "Bring den Müll raus.",
"pos": "v"
},
{
"t": "el impacto",
"n": "die Auswirkung; der Einschlag",
"ex": "Tuvo un gran impacto.",
"exN": "Es hatte große Auswirkungen.",
"pos": "n",
"g": "m"
},
{
"t": "la alfombra",
"n": "der Teppich",
"ex": "Una alfombra roja.",
"exN": "Ein roter Teppich.",
"pos": "n",
"g": "f"
},
{
"t": "el preso / la presa",
"n": "der Häftling (m / f)",
"ex": "Los presos se escaparon.",
"exN": "Die Häftlinge entkamen.",
"pos": "n"
},
{
"t": "protegido / protegida",
"n": "geschützt (m / f)",
"ex": "Una zona protegida.",
"exN": "Ein Schutzgebiet.",
"pos": "adj"
},
{
"t": "el muelle",
"n": "der Kai; die Feder (Sprungfeder)",
"ex": "El barco está en el muelle.",
"exN": "Das Schiff liegt am Kai.",
"pos": "n",
"g": "m"
},
{
"t": "el hierro",
"n": "das Eisen",
"ex": "Una puerta de hierro.",
"exN": "Eine Eisentür.",
"pos": "n",
"g": "m"
},
{
"t": "rogar",
"n": "anflehen; inständig bitten",
"ex": "Te lo ruego.",
"exN": "Ich flehe dich an.",
"pos": "v"
},
{
"t": "el clima",
"n": "das Klima",
"ex": "Un clima tropical.",
"exN": "Ein tropisches Klima.",
"pos": "n",
"g": "m"
},
{
"t": "el préstamo",
"n": "das Darlehen; der Kredit",
"ex": "Pedí un préstamo.",
"exN": "Ich habe ein Darlehen beantragt.",
"pos": "n",
"g": "m"
},
{
"t": "la aguja",
"n": "die Nadel",
"ex": "Una aguja e hilo.",
"exN": "Nadel und Faden.",
"pos": "n",
"g": "f"
},
{
"t": "la dificultad",
"n": "die Schwierigkeit",
"ex": "Tengo dificultades para dormir.",
"exN": "Ich habe Schlafprobleme.",
"pos": "n",
"g": "f"
},
{
"t": "la urgencia",
"n": "die Dringlichkeit; (Plural) die Notaufnahme",
"ex": "Lo llevaron a urgencias.",
"exN": "Er wurde in die Notaufnahme gebracht.",
"pos": "n",
"g": "f"
},
{
"t": "inspirar",
"n": "inspirieren; einatmen",
"ex": "Me inspira mucho.",
"exN": "Sie inspiriert mich sehr.",
"pos": "v"
},
{
"t": "oficialmente",
"n": "offiziell (Adverb)",
"ex": "Ya es oficialmente verano.",
"exN": "Es ist jetzt offiziell Sommer.",
"pos": "other"
},
{
"t": "aguardar",
"n": "abwarten (gehoben)",
"ex": "Aguardamos noticias.",
"exN": "Wir warten auf Nachrichten.",
"pos": "v"
},
{
"t": "la llegada",
"n": "die Ankunft",
"ex": "La hora de llegada.",
"exN": "Die Ankunftszeit.",
"pos": "n",
"g": "f"
},
{
"t": "el equipaje",
"n": "das Gepäck",
"ex": "Recoge tu equipaje.",
"exN": "Hol dein Gepäck.",
"pos": "n",
"g": "m"
},
{
"t": "el novato / la novata",
"n": "der Neuling (m / f)",
"ex": "Soy novato en esto.",
"exN": "Ich bin neu darin.",
"pos": "n"
},
{
"t": "la multitud",
"n": "die Menge (Menschen)",
"ex": "Una multitud de gente.",
"exN": "Eine Menschenmenge.",
"pos": "n",
"g": "f"
},
{
"t": "el pico",
"n": "der Schnabel; der Gipfel (Bergspitze); die Spitzhacke",
"ex": "El pájaro abrió el pico.",
"exN": "Der Vogel öffnete den Schnabel.",
"pos": "n",
"g": "m"
},
{
"t": "el huésped / la huésped",
"n": "der Gast (Hotel, Zuhause) (m / f)",
"ex": "La habitación de huéspedes.",
"exN": "Das Gästezimmer.",
"pos": "n"
},
{
"t": "mayo",
"n": "Mai",
"ex": "En mayo hace calor.",
"exN": "Im Mai ist es warm.",
"pos": "other"
},
{
"t": "el pato",
"n": "die Ente",
"ex": "Los patos del lago.",
"exN": "Die Enten am See.",
"pos": "n",
"g": "m"
},
{
"t": "adicto / adicta",
"n": "süchtig (m / f)",
"ex": "Es adicto al café.",
"exN": "Er ist kaffeesüchtig.",
"pos": "adj"
},
{
"t": "el caos",
"n": "das Chaos",
"ex": "La casa es un caos.",
"exN": "Im Haus herrscht Chaos.",
"pos": "n",
"g": "m"
},
{
"t": "verdaderamente",
"n": "wahrhaftig; wirklich (Adverb)",
"ex": "Es verdaderamente bello.",
"exN": "Es ist wirklich schön.",
"pos": "other"
},
{
"t": "apuñalar",
"n": "erstechen",
"ex": "Lo apuñalaron en la calle.",
"exN": "Er wurde auf der Straße niedergestochen.",
"pos": "v"
},
{
"t": "ajustar",
"n": "anpassen; einstellen (Gerät)",
"ex": "Ajusta el asiento.",
"exN": "Stell den Sitz ein.",
"pos": "v"
},
{
"t": "el embajador / la embajadora",
"n": "der Botschafter / die Botschafterin (m / f)",
"ex": "El embajador de México.",
"exN": "Der Botschafter Mexikos.",
"pos": "n"
},
{
"t": "tímido / tímida",
"n": "schüchtern (zurückhaltend) (m / f)",
"ex": "Es muy tímido.",
"exN": "Er ist sehr schüchtern.",
"pos": "adj"
},
{
"t": "el fracaso",
"n": "der Misserfolg; das Scheitern (Fehlschlag)",
"ex": "Fue un fracaso total.",
"exN": "Es war ein totaler Misserfolg.",
"pos": "n",
"g": "m"
},
{
"t": "proceder",
"n": "vorgehen (handeln); stammen (aus)",
"ex": "¿Cómo procedemos?",
"exN": "Wie gehen wir vor?",
"pos": "v"
},
{
"t": "la inmunidad",
"n": "die Immunität",
"ex": "Inmunidad diplomática.",
"exN": "Diplomatische Immunität.",
"pos": "n",
"g": "f"
},
{
"t": "la fase",
"n": "die Phase",
"ex": "Es solo una fase.",
"exN": "Das ist nur eine Phase.",
"pos": "n",
"g": "f"
},
{
"t": "insultar",
"n": "beleidigen (mit Schimpfwörtern); beschimpfen",
"ex": "Me insultó.",
"exN": "Er hat mich beschimpft.",
"pos": "v"
},
{
"t": "vital",
"n": "lebenswichtig; vital",
"ex": "Es de vital importancia.",
"exN": "Es ist von entscheidender Bedeutung.",
"pos": "other"
},
{
"t": "la bendición",
"n": "der Segen",
"ex": "Es una bendición.",
"exN": "Es ist ein Segen.",
"pos": "n",
"g": "f"
},
{
"t": "instalar",
"n": "installieren; einrichten",
"ex": "Instalé la aplicación.",
"exN": "Ich habe die App installiert.",
"pos": "v"
},
{
"t": "divino / divina",
"n": "göttlich (m / f)",
"ex": "¡Estás divina!",
"exN": "Du siehst göttlich aus!",
"pos": "adj"
},
{
"t": "la factura",
"n": "die Rechnung (schriftlich)",
"ex": "La factura de la luz.",
"exN": "Die Stromrechnung.",
"pos": "n",
"g": "f"
},
{
"t": "estallar",
"n": "platzen; ausbrechen",
"ex": "Estalló la guerra.",
"exN": "Der Krieg brach aus.",
"pos": "v"
},
{
"t": "el rifle",
"n": "das Gewehr",
"ex": "Un rifle de caza.",
"exN": "Ein Jagdgewehr.",
"pos": "n",
"g": "m"
},
{
"t": "acudir",
"n": "hingehen; kommen (zu)",
"ex": "Acudió a la cita.",
"exN": "Sie kam zum Termin.",
"pos": "v"
},
{
"t": "emocional",
"n": "emotional",
"ex": "Un momento emocional.",
"exN": "Ein emotionaler Moment.",
"pos": "other"
},
{
"t": "desafortunadamente",
"n": "leider; unglücklicherweise",
"ex": "Desafortunadamente, no hay entradas.",
"exN": "Leider gibt es keine Karten.",
"pos": "other"
},
{
"t": "el representante / la representante",
"n": "der Vertreter / die Vertreterin (m / f)",
"ex": "Un representante de la empresa.",
"exN": "Ein Vertreter der Firma.",
"pos": "n"
},
{
"t": "el plástico",
"n": "das Plastik",
"ex": "Una bolsa de plástico.",
"exN": "Eine Plastiktüte.",
"pos": "n",
"g": "m"
},
{
"t": "apresurarse",
"n": "sich beeilen (gehoben)",
"ex": "No hay que apresurarse.",
"exN": "Man muss sich nicht beeilen.",
"pos": "v"
},
{
"t": "el poli / la poli",
"n": "der Bulle (Polizist, umgangssprachlich) (m / f)",
"ex": "¡Viene la poli!",
"exN": "Die Bullen kommen!",
"pos": "n"
},
{
"t": "fascinante",
"n": "faszinierend",
"ex": "Un libro fascinante.",
"exN": "Ein faszinierendes Buch.",
"pos": "other"
},
{
"t": "grosero / grosera",
"n": "unhöflich; grob (unverschämt) (m / f)",
"ex": "No seas grosero.",
"exN": "Sei nicht unhöflich.",
"pos": "adj"
},
{
"t": "¡caray!",
"n": "Mensch!; Donnerwetter!",
"ex": "¡Caray, qué tarde es!",
"exN": "Mensch, ist das spät!",
"pos": "other"
},
{
"t": "el significado",
"n": "die Bedeutung (eines Wortes)",
"ex": "¿Cuál es el significado de esta palabra?",
"exN": "Was bedeutet dieses Wort?",
"pos": "n",
"g": "m"
},
{
"t": "el rito",
"n": "der Ritus; das Ritual",
"ex": "Un rito antiguo.",
"exN": "Ein altes Ritual.",
"pos": "n",
"g": "m"
},
{
"t": "la colección",
"n": "die Sammlung",
"ex": "Tiene una colección de sellos.",
"exN": "Er hat eine Briefmarkensammlung.",
"pos": "n",
"g": "f"
},
{
"t": "rodar",
"n": "rollen; drehen (Film)",
"ex": "Están rodando una película.",
"exN": "Sie drehen einen Film.",
"pos": "v"
},
{
"t": "la barba",
"n": "der Bart",
"ex": "Se dejó barba.",
"exN": "Er hat sich einen Bart wachsen lassen.",
"pos": "n",
"g": "f"
},
{
"t": "el logro",
"n": "die Errungenschaft; der Erfolg (etwas Erreichtes)",
"ex": "Es un gran logro.",
"exN": "Das ist ein großer Erfolg.",
"pos": "n",
"g": "m"
},
{
"t": "el origen",
"n": "der Ursprung; die Herkunft",
"ex": "¿Cuál es su origen?",
"exN": "Woher stammt er?",
"pos": "n",
"g": "m"
},
{
"t": "el coraje",
"n": "der Mut (Tapferkeit); die Wut (vor allem Mexiko)",
"ex": "Hace falta coraje.",
"exN": "Dazu braucht man Mut.",
"pos": "n",
"g": "m"
},
{
"t": "el refuerzo",
"n": "die Verstärkung",
"ex": "Llegaron refuerzos.",
"exN": "Verstärkung ist eingetroffen.",
"pos": "n",
"g": "m"
},
{
"t": "la caridad",
"n": "die Nächstenliebe; die Wohltätigkeit",
"ex": "Lo hace por caridad.",
"exN": "Er tut es aus Nächstenliebe.",
"pos": "n",
"g": "f"
},
{
"t": "sudar",
"n": "schwitzen",
"ex": "Estoy sudando.",
"exN": "Ich schwitze.",
"pos": "v"
},
{
"t": "leal",
"n": "treu; loyal",
"ex": "Es leal a su jefe.",
"exN": "Er ist seinem Chef gegenüber loyal.",
"pos": "other"
},
{
"t": "simpático / simpática",
"n": "sympathisch; nett (m / f)",
"ex": "Tu hermano es muy simpático.",
"exN": "Dein Bruder ist sehr nett.",
"pos": "adj"
},
{
"t": "electrónico / electrónica",
"n": "elektronisch (m / f)",
"ex": "Correo electrónico.",
"exN": "E-Mail.",
"pos": "adj"
},
{
"t": "el jersey",
"n": "der Pullover (Spanien)",
"ex": "Ponte un jersey.",
"exN": "Zieh einen Pullover an.",
"pos": "n",
"g": "m"
},
{
"t": "el macho",
"n": "das Männchen (Tier); der Macho",
"ex": "Es un macho.",
"exN": "Es ist ein Männchen.",
"pos": "n",
"g": "m"
},
{
"t": "portarse",
"n": "sich benehmen (bien / mal)",
"ex": "Pórtate bien.",
"exN": "Benimm dich.",
"pos": "v"
},
{
"t": "la comisión",
"n": "die Provision; die Kommission",
"ex": "Cobra una comisión.",
"exN": "Er bekommt eine Provision.",
"pos": "n",
"g": "f"
},
{
"t": "el monte",
"n": "der Berg (kurzes Wort); der Wald (Gebirge)",
"ex": "Subimos al monte.",
"exN": "Wir stiegen auf den Berg.",
"pos": "n",
"g": "m"
},
{
"t": "el acero",
"n": "der Stahl",
"ex": "Un cuchillo de acero.",
"exN": "Ein Stahlmesser.",
"pos": "n",
"g": "m"
},
{
"t": "retirarse",
"n": "in Rente gehen; sich zurückziehen",
"ex": "Se retiró a los sesenta.",
"exN": "Er ging mit sechzig in Rente.",
"pos": "v"
},
{
"t": "el comunista / la comunista",
"n": "der Kommunist / die Kommunistin (m / f)",
"ex": "El partido comunista.",
"exN": "Die kommunistische Partei.",
"pos": "n"
},
{
"t": "la advertencia",
"n": "die Warnung (vor einer Gefahr)",
"ex": "Es la última advertencia.",
"exN": "Das ist die letzte Warnung.",
"pos": "n",
"g": "f"
},
{
"t": "el terror",
"n": "der Schrecken; der Horror (Filmgenre)",
"ex": "Una película de terror.",
"exN": "Ein Horrorfilm.",
"pos": "n",
"g": "m"
},
{
"t": "el globo",
"n": "der Luftballon; der Globus",
"ex": "Inflamos globos.",
"exN": "Wir haben Luftballons aufgeblasen.",
"pos": "n",
"g": "m"
},
{
"t": "la apariencia",
"n": "das Aussehen (Äußeres); der Schein",
"ex": "Las apariencias engañan.",
"exN": "Der Schein trügt.",
"pos": "n",
"g": "f"
},
{
"t": "guay",
"n": "toll; cool (Spanien)",
"ex": "¡Qué guay!",
"exN": "Wie cool!",
"pos": "other"
},
{
"t": "la sentencia",
"n": "das Urteil (des Richters)",
"ex": "El juez dictó sentencia.",
"exN": "Der Richter fällte das Urteil.",
"pos": "n",
"g": "f"
},
{
"t": "el costado",
"n": "die Seite (Körper)",
"ex": "Me duele el costado.",
"exN": "Ich habe Seitenstechen.",
"pos": "n",
"g": "m"
},
{
"t": "la corbata",
"n": "die Krawatte",
"ex": "Lleva corbata.",
"exN": "Er trägt Krawatte.",
"pos": "n",
"g": "f"
},
{
"t": "el drama",
"n": "das Drama",
"ex": "No hagas un drama.",
"exN": "Mach kein Drama daraus.",
"pos": "n",
"g": "m"
},
{
"t": "la cima",
"n": "der Gipfel (höchster Punkt)",
"ex": "Llegamos a la cima.",
"exN": "Wir erreichten den Gipfel.",
"pos": "n",
"g": "f"
},
{
"t": "el aplauso",
"n": "der Applaus",
"ex": "Un fuerte aplauso.",
"exN": "Ein kräftiger Applaus.",
"pos": "n",
"g": "m"
},
{
"t": "la mascota",
"n": "das Haustier",
"ex": "¿Tienes mascota?",
"exN": "Hast du ein Haustier?",
"pos": "n",
"g": "f"
},
{
"t": "el chaval / la chavala",
"n": "der Junge / das Mädchen (Spanien, umgangssprachlich) (m / f)",
"ex": "Es un buen chaval.",
"exN": "Er ist ein guter Junge.",
"pos": "n"
},
{
"t": "el juzgado",
"n": "das Gericht (Gebäude)",
"ex": "Fuimos al juzgado.",
"exN": "Wir gingen zum Gericht.",
"pos": "n",
"g": "m"
},
{
"t": "el investigador / la investigadora",
"n": "der Forscher / die Forscherin; der Ermittler (m / f)",
"ex": "Es investigadora científica.",
"exN": "Sie ist Wissenschaftlerin.",
"pos": "n"
},
{
"t": "desperdiciar",
"n": "verschwenden",
"ex": "No desperdicies comida.",
"exN": "Verschwende kein Essen.",
"pos": "v"
},
{
"t": "el oxígeno",
"n": "der Sauerstoff",
"ex": "Le falta oxígeno.",
"exN": "Ihm fehlt Sauerstoff.",
"pos": "n",
"g": "m"
},
{
"t": "la jaula",
"n": "der Käfig",
"ex": "El pájaro está en la jaula.",
"exN": "Der Vogel ist im Käfig.",
"pos": "n",
"g": "f"
},
{
"t": "la prioridad",
"n": "die Priorität",
"ex": "Tu salud es la prioridad.",
"exN": "Deine Gesundheit hat Vorrang.",
"pos": "n",
"g": "f"
},
{
"t": "el misil",
"n": "die Rakete (Waffe)",
"ex": "Lanzaron un misil.",
"exN": "Sie feuerten eine Rakete ab.",
"pos": "n",
"g": "m"
},
{
"t": "el reverendo",
"n": "der Hochwürden; der Pfarrer (Anrede)",
"ex": "El reverendo habló.",
"exN": "Der Pfarrer sprach.",
"pos": "n",
"g": "m"
},
{
"t": "la fuga",
"n": "die Flucht; das Leck",
"ex": "La fuga de la cárcel.",
"exN": "Der Gefängnisausbruch.",
"pos": "n",
"g": "f"
},
{
"t": "confuso / confusa",
"n": "verwirrt; unklar (m / f)",
"ex": "Estoy un poco confuso.",
"exN": "Ich bin etwas verwirrt.",
"pos": "adj"
},
{
"t": "obsesionarse",
"n": "besessen sein (von)",
"ex": "Se obsesiona con el orden.",
"exN": "Er ist besessen von Ordnung.",
"pos": "v"
},
{
"t": "la traición",
"n": "der Verrat",
"ex": "Fue una traición.",
"exN": "Es war Verrat.",
"pos": "n",
"g": "f"
},
{
"t": "la rutina",
"n": "die Routine",
"ex": "Necesito salir de la rutina.",
"exN": "Ich muss aus dem Alltagstrott heraus.",
"pos": "n",
"g": "f"
},
{
"t": "sordo / sorda",
"n": "taub (m / f)",
"ex": "Mi abuelo está un poco sordo.",
"exN": "Mein Opa ist etwas schwerhörig.",
"pos": "adj"
},
{
"t": "el toro",
"n": "der Stier",
"ex": "Una corrida de toros.",
"exN": "Ein Stierkampf.",
"pos": "n",
"g": "m"
},
{
"t": "la residencia",
"n": "der Wohnsitz; das Wohnheim",
"ex": "Una residencia de estudiantes.",
"exN": "Ein Studentenwohnheim.",
"pos": "n",
"g": "f"
},
{
"t": "el giro",
"n": "die Drehung; die Wendung",
"ex": "Un giro inesperado.",
"exN": "Eine unerwartete Wendung.",
"pos": "n",
"g": "m"
},
{
"t": "específico / específica",
"n": "spezifisch; bestimmt (m / f)",
"ex": "Un caso específico.",
"exN": "Ein bestimmter Fall.",
"pos": "adj"
},
{
"t": "el lanzamiento",
"n": "der Start (Rakete, Produkt); der Wurf",
"ex": "El lanzamiento del nuevo disco.",
"exN": "Die Veröffentlichung des neuen Albums.",
"pos": "n",
"g": "m"
},
{
"t": "preciso / precisa",
"n": "präzise; nötig (unbedingt) (m / f)",
"ex": "Es preciso actuar ya.",
"exN": "Man muss jetzt handeln.",
"pos": "adj"
},
{
"t": "el béisbol",
"n": "der Baseball",
"ex": "Juegan al béisbol.",
"exN": "Sie spielen Baseball.",
"pos": "n",
"g": "m"
},
{
"t": "la mezcla",
"n": "die Mischung",
"ex": "Una mezcla de culturas.",
"exN": "Eine Mischung von Kulturen.",
"pos": "n",
"g": "f"
},
{
"t": "la medalla",
"n": "die Medaille",
"ex": "Ganó la medalla de oro.",
"exN": "Sie gewann die Goldmedaille.",
"pos": "n",
"g": "f"
},
{
"t": "el consejero / la consejera",
"n": "der Berater / die Beraterin (m / f)",
"ex": "Mi consejero me ayudó.",
"exN": "Mein Berater hat mir geholfen.",
"pos": "n"
},
{
"t": "cincuenta",
"n": "fünfzig",
"ex": "Cincuenta euros.",
"exN": "Fünfzig Euro.",
"pos": "other"
},
{
"t": "inconsciente",
"n": "bewusstlos; unbewusst",
"ex": "Estaba inconsciente.",
"exN": "Er war bewusstlos.",
"pos": "other"
},
{
"t": "el reportero / la reportera",
"n": "der Reporter / die Reporterin (m / f)",
"ex": "Una reportera de la tele.",
"exN": "Eine Fernsehreporterin.",
"pos": "n"
},
{
"t": "apropiado / apropiada",
"n": "angemessen; passend (geeignet) (m / f)",
"ex": "No es apropiado.",
"exN": "Das ist nicht angemessen.",
"pos": "adj"
},
{
"t": "la columna",
"n": "die Säule; die Wirbelsäule; die Kolumne",
"ex": "Me duele la columna.",
"exN": "Mir tut der Rücken weh.",
"pos": "n",
"g": "f"
},
{
"t": "la continuación",
"n": "die Fortsetzung",
"ex": "A continuación…",
"exN": "Im Folgenden …",
"pos": "n",
"g": "f"
},
{
"t": "la materia",
"n": "der Stoff (Material, Lernstoff); das Schulfach",
"ex": "¿Cuál es tu materia favorita?",
"exN": "Was ist dein Lieblingsfach?",
"pos": "n",
"g": "f"
},
{
"t": "la electricidad",
"n": "der Strom (aus der Steckdose); die Elektrizität",
"ex": "No hay electricidad.",
"exN": "Es gibt keinen Strom.",
"pos": "n",
"g": "f"
},
{
"t": "la estructura",
"n": "die Struktur",
"ex": "La estructura del edificio.",
"exN": "Die Gebäudestruktur.",
"pos": "n",
"g": "f"
},
{
"t": "habitual",
"n": "gewöhnlich; üblich (aus Gewohnheit)",
"ex": "Es lo habitual.",
"exN": "Das ist das Übliche.",
"pos": "other"
},
{
"t": "la etapa",
"n": "die Etappe; der Abschnitt (Zeit)",
"ex": "Una nueva etapa de mi vida.",
"exN": "Ein neuer Lebensabschnitt.",
"pos": "n",
"g": "f"
},
{
"t": "la cabra",
"n": "die Ziege",
"ex": "Leche de cabra.",
"exN": "Ziegenmilch.",
"pos": "n",
"g": "f"
},
{
"t": "el plazo",
"n": "die Frist; die Rate",
"ex": "El plazo termina hoy.",
"exN": "Die Frist endet heute.",
"pos": "n",
"g": "m"
},
{
"t": "atascarse",
"n": "stecken bleiben; verstopfen",
"ex": "El coche se atascó en el barro.",
"exN": "Das Auto blieb im Schlamm stecken.",
"pos": "v"
},
{
"t": "fastidiar",
"n": "ärgern; nerven (jemanden)",
"ex": "Deja de fastidiar.",
"exN": "Hör auf zu nerven.",
"pos": "v"
},
{
"t": "once",
"n": "elf",
"ex": "Son las once.",
"exN": "Es ist elf Uhr.",
"pos": "other"
},
{
"t": "la condena",
"n": "die Haftstrafe; die Verurteilung",
"ex": "Cumple una condena de dos años.",
"exN": "Er verbüßt eine zweijährige Strafe.",
"pos": "n",
"g": "f"
},
{
"t": "destinar",
"n": "versetzen (Arbeit); bestimmen (für)",
"ex": "Lo destinaron a Sevilla.",
"exN": "Er wurde nach Sevilla versetzt.",
"pos": "v"
},
{
"t": "disfrazarse",
"n": "sich verkleiden",
"ex": "Me disfracé de pirata.",
"exN": "Ich habe mich als Pirat verkleidet.",
"pos": "v"
},
{
"t": "el aparato",
"n": "das Gerät; der Apparat",
"ex": "Un aparato eléctrico.",
"exN": "Ein Elektrogerät.",
"pos": "n",
"g": "m"
},
{
"t": "pudrirse",
"n": "verfaulen",
"ex": "La fruta se pudrió.",
"exN": "Das Obst ist verfault.",
"pos": "v"
},
{
"t": "al revés",
"n": "umgekehrt; verkehrt herum",
"ex": "Lo entendiste al revés.",
"exN": "Du hast es genau umgekehrt verstanden.",
"pos": "other"
},
{
"t": "acelerar",
"n": "beschleunigen; Gas geben",
"ex": "No aceleres tanto.",
"exN": "Gib nicht so viel Gas.",
"pos": "v"
},
{
"t": "el circo",
"n": "der Zirkus",
"ex": "Fuimos al circo.",
"exN": "Wir waren im Zirkus.",
"pos": "n",
"g": "m"
},
{
"t": "donar",
"n": "spenden",
"ex": "Donó sangre.",
"exN": "Er hat Blut gespendet.",
"pos": "v"
},
{
"t": "el romance",
"n": "die Romanze",
"ex": "Un romance de verano.",
"exN": "Eine Sommerromanze.",
"pos": "n",
"g": "m"
},
{
"t": "el guardián / la guardiana",
"n": "der Wächter / die Wächterin (m / f)",
"ex": "El guardián del faro.",
"exN": "Der Leuchtturmwärter.",
"pos": "n"
},
{
"t": "el extraterrestre",
"n": "der Außerirdische",
"ex": "¿Crees en extraterrestres?",
"exN": "Glaubst du an Außerirdische?",
"pos": "n",
"g": "m"
},
{
"t": "septiembre",
"n": "September",
"ex": "Volvemos en septiembre.",
"exN": "Wir kommen im September zurück.",
"pos": "other"
},
{
"t": "la cabina",
"n": "die Kabine; die Telefonzelle",
"ex": "La cabina del piloto.",
"exN": "Das Cockpit.",
"pos": "n",
"g": "f"
},
{
"t": "el festival",
"n": "das Festival",
"ex": "Un festival de cine.",
"exN": "Ein Filmfestival.",
"pos": "n",
"g": "m"
},
{
"t": "la destrucción",
"n": "die Zerstörung",
"ex": "Una destrucción total.",
"exN": "Eine totale Zerstörung.",
"pos": "n",
"g": "f"
},
{
"t": "el bicho",
"n": "das Krabbeltier; das Viech",
"ex": "Hay un bicho en mi sopa.",
"exN": "In meiner Suppe ist ein Insekt.",
"pos": "n",
"g": "m"
},
{
"t": "el olvido",
"n": "das Vergessen; die Vergesslichkeit",
"ex": "Fue un olvido.",
"exN": "Ich habe es vergessen.",
"pos": "n",
"g": "m"
},
{
"t": "el conflicto",
"n": "der Konflikt",
"ex": "Un conflicto armado.",
"exN": "Ein bewaffneter Konflikt.",
"pos": "n",
"g": "m"
},
{
"t": "el historial",
"n": "der Verlauf (Browser, Krankheit); die Vorgeschichte",
"ex": "El historial médico.",
"exN": "Die Krankengeschichte.",
"pos": "n",
"g": "m"
},
{
"t": "quemado / quemada",
"n": "verbrannt (m / f)",
"ex": "La comida está quemada.",
"exN": "Das Essen ist angebrannt.",
"pos": "adj"
},
{
"t": "satisfacer",
"n": "befriedigen; zufriedenstellen (Bedarf)",
"ex": "Es difícil satisfacer a todos.",
"exN": "Es ist schwer, alle zufriedenzustellen.",
"pos": "v"
},
{
"t": "la década",
"n": "das Jahrzehnt",
"ex": "En la década de los ochenta.",
"exN": "In den Achtzigerjahren.",
"pos": "n",
"g": "f"
},
{
"t": "el gatito",
"n": "das Kätzchen",
"ex": "Un gatito negro.",
"exN": "Ein schwarzes Kätzchen.",
"pos": "n",
"g": "m"
},
{
"t": "fabricar",
"n": "herstellen (in einer Fabrik)",
"ex": "Fabrican muebles.",
"exN": "Sie stellen Möbel her.",
"pos": "v"
},
{
"t": "el cuñado / la cuñada",
"n": "der Schwager / die Schwägerin (m / f)",
"ex": "Mi cuñada es profesora.",
"exN": "Meine Schwägerin ist Lehrerin.",
"pos": "n"
},
{
"t": "el autor / la autora",
"n": "der Autor / die Autorin (m / f)",
"ex": "¿Quién es el autor?",
"exN": "Wer ist der Autor?",
"pos": "n"
},
{
"t": "la mosca",
"n": "die Fliege (Insekt)",
"ex": "Hay una mosca en la sopa.",
"exN": "In der Suppe ist eine Fliege.",
"pos": "n",
"g": "f"
},
{
"t": "el instrumento",
"n": "das Instrument",
"ex": "¿Tocas algún instrumento?",
"exN": "Spielst du ein Instrument?",
"pos": "n",
"g": "m"
},
{
"t": "el elefante",
"n": "der Elefant",
"ex": "Los elefantes tienen buena memoria.",
"exN": "Elefanten haben ein gutes Gedächtnis.",
"pos": "n",
"g": "m"
},
{
"t": "el maquillaje",
"n": "das Make-up",
"ex": "Se quitó el maquillaje.",
"exN": "Sie schminkte sich ab.",
"pos": "n",
"g": "m"
},
{
"t": "sólido / sólida",
"n": "solide; fest (Materie) (m / f)",
"ex": "Una base sólida.",
"exN": "Eine solide Grundlage.",
"pos": "adj"
},
{
"t": "el conjunto",
"n": "die Gesamtheit; das Outfit; die Band (Musikgruppe)",
"ex": "Un conjunto de rock.",
"exN": "Eine Rockband.",
"pos": "n",
"g": "m"
},
{
"t": "tremendo / tremenda",
"n": "gewaltig; enorm (m / f)",
"ex": "Un susto tremendo.",
"exN": "Ein gewaltiger Schreck.",
"pos": "adj"
},
{
"t": "la colonia",
"n": "die Kolonie; das Kölnischwasser; (Mex.) das Viertel",
"ex": "Vive en otra colonia.",
"exN": "Er wohnt in einem anderen Viertel.",
"pos": "n",
"g": "f"
},
{
"t": "la escala",
"n": "der Maßstab; die Zwischenlandung",
"ex": "Un vuelo con escala.",
"exN": "Ein Flug mit Zwischenlandung.",
"pos": "n",
"g": "f"
},
{
"t": "la inversión",
"n": "die Investition",
"ex": "Es una buena inversión.",
"exN": "Das ist eine gute Investition.",
"pos": "n",
"g": "f"
},
{
"t": "torturar",
"n": "foltern; quälen",
"ex": "Lo torturaron.",
"exN": "Er wurde gefoltert.",
"pos": "v"
},
{
"t": "excitar",
"n": "erregen; aufregen (reizen)",
"ex": "No excites al perro.",
"exN": "Reg den Hund nicht auf.",
"pos": "v"
},
{
"t": "trasladar",
"n": "verlegen (an einen anderen Ort); umziehen lassen",
"ex": "Lo trasladaron a otro hospital.",
"exN": "Er wurde in ein anderes Krankenhaus verlegt.",
"pos": "v"
},
{
"t": "competir",
"n": "konkurrieren; antreten",
"ex": "Compiten por el título.",
"exN": "Sie kämpfen um den Titel.",
"pos": "v"
},
{
"t": "el mecánico / la mecánica",
"n": "der Mechaniker / die Mechanikerin (m / f)",
"ex": "Llevé el coche al mecánico.",
"exN": "Ich habe das Auto zum Mechaniker gebracht.",
"pos": "n"
},
{
"t": "la respiración",
"n": "die Atmung; der Atem (Atmen)",
"ex": "Contén la respiración.",
"exN": "Halt die Luft an.",
"pos": "n",
"g": "f"
},
{
"t": "químico / química",
"n": "chemisch (m / f)",
"ex": "Un producto químico.",
"exN": "Eine Chemikalie.",
"pos": "adj"
},
{
"t": "la galaxia",
"n": "die Galaxie",
"ex": "Una galaxia lejana.",
"exN": "Eine ferne Galaxie.",
"pos": "n",
"g": "f"
},
{
"t": "el delincuente / la delincuente",
"n": "der Kriminelle / die Kriminelle (m / f)",
"ex": "Detuvieron al delincuente.",
"exN": "Der Kriminelle wurde festgenommen.",
"pos": "n"
},
{
"t": "el estacionamiento",
"n": "der Parkplatz (Lateinamerika)",
"ex": "No hay estacionamiento.",
"exN": "Es gibt keinen Parkplatz.",
"pos": "n",
"g": "m"
},
{
"t": "mojar",
"n": "nass machen; eintunken",
"ex": "Me mojé con la lluvia.",
"exN": "Ich bin im Regen nass geworden.",
"pos": "v"
},
{
"t": "la jugada",
"n": "der Spielzug",
"ex": "¡Qué buena jugada!",
"exN": "Was für ein toller Spielzug!",
"pos": "n",
"g": "f"
}
]
},
{
"id": "freq12",
"name": "Häufigste 2201–2400",
"words": [
{
"t": "el protocolo",
"n": "das Protokoll (Verfahren)",
"ex": "Seguimos el protocolo.",
"exN": "Wir halten uns an das Protokoll.",
"pos": "n",
"g": "m"
},
{
"t": "la posesión",
"n": "der Besitz",
"ex": "Está en posesión de drogas.",
"exN": "Er ist im Besitz von Drogen.",
"pos": "n",
"g": "f"
},
{
"t": "la infancia",
"n": "die Kindheit",
"ex": "Pasé mi infancia en el campo.",
"exN": "Ich verbrachte meine Kindheit auf dem Land.",
"pos": "n",
"g": "f"
},
{
"t": "la araña",
"n": "die Spinne",
"ex": "Me dan miedo las arañas.",
"exN": "Ich habe Angst vor Spinnen.",
"pos": "n",
"g": "f"
},
{
"t": "el mediodía",
"n": "der Mittag",
"ex": "Comemos al mediodía.",
"exN": "Wir essen mittags.",
"pos": "n",
"g": "m"
},
{
"t": "la instalación",
"n": "die Anlage; die Installation",
"ex": "Las instalaciones deportivas.",
"exN": "Die Sportanlagen.",
"pos": "n",
"g": "f"
},
{
"t": "constante",
"n": "ständig (Adjektiv); konstant",
"ex": "Un ruido constante.",
"exN": "Ein ständiges Geräusch.",
"pos": "other"
},
{
"t": "infeliz",
"n": "unglücklich",
"ex": "Es infeliz en su trabajo.",
"exN": "Er ist in seinem Job unglücklich.",
"pos": "other"
},
{
"t": "francamente",
"n": "offen gesagt",
"ex": "Francamente, no me importa.",
"exN": "Offen gesagt ist es mir egal.",
"pos": "other"
},
{
"t": "la ganancia",
"n": "der Gewinn (Geld)",
"ex": "Las ganancias del año.",
"exN": "Die Jahresgewinne.",
"pos": "n",
"g": "f"
},
{
"t": "el canto",
"n": "der Gesang",
"ex": "Clases de canto.",
"exN": "Gesangsunterricht.",
"pos": "n",
"g": "m"
},
{
"t": "la ceniza",
"n": "die Asche",
"ex": "Un cenicero lleno de ceniza.",
"exN": "Ein Aschenbecher voller Asche.",
"pos": "n",
"g": "f"
},
{
"t": "la agenda",
"n": "der Terminkalender",
"ex": "Lo apunto en mi agenda.",
"exN": "Ich trage es in meinen Kalender ein.",
"pos": "n",
"g": "f"
},
{
"t": "la recepción",
"n": "die Rezeption; der Empfang",
"ex": "Pregunta en recepción.",
"exN": "Frag an der Rezeption.",
"pos": "n",
"g": "f"
},
{
"t": "la fianza",
"n": "die Kaution (Haft, Miete)",
"ex": "Pagó la fianza.",
"exN": "Er hat die Kaution bezahlt.",
"pos": "n",
"g": "f"
},
{
"t": "transmitir",
"n": "übertragen (Signal, Krankheit); senden (weitergeben)",
"ex": "Transmiten el partido en directo.",
"exN": "Sie übertragen das Spiel live.",
"pos": "v"
},
{
"t": "la píldora",
"n": "die Pille",
"ex": "La píldora anticonceptiva.",
"exN": "Die Antibabypille.",
"pos": "n",
"g": "f"
},
{
"t": "la solicitud",
"n": "der Antrag (Formular); die Bewerbung",
"ex": "Envié mi solicitud.",
"exN": "Ich habe meine Bewerbung geschickt.",
"pos": "n",
"g": "f"
},
{
"t": "distraer",
"n": "ablenken (jemanden)",
"ex": "No me distraigas.",
"exN": "Lenk mich nicht ab.",
"pos": "v"
},
{
"t": "transferir",
"n": "überweisen (Geld); übertragen (Rechte, Daten)",
"ex": "Te transfiero el dinero.",
"exN": "Ich überweise dir das Geld.",
"pos": "v"
},
{
"t": "técnicamente",
"n": "technisch gesehen",
"ex": "Técnicamente es posible.",
"exN": "Technisch gesehen ist es möglich.",
"pos": "other"
},
{
"t": "el testamento",
"n": "das Testament",
"ex": "Dejó un testamento.",
"exN": "Er hat ein Testament hinterlassen.",
"pos": "n",
"g": "m"
},
{
"t": "complacer",
"n": "erfreuen; zufriedenstellen (jemandem den Gefallen tun)",
"ex": "Me complace anunciar…",
"exN": "Ich freue mich, bekanntzugeben …",
"pos": "v"
},
{
"t": "demandar",
"n": "verklagen",
"ex": "Te voy a demandar.",
"exN": "Ich werde dich verklagen.",
"pos": "v"
},
{
"t": "el remedio",
"n": "das Heilmittel; die Abhilfe",
"ex": "No hay remedio.",
"exN": "Da ist nichts zu machen.",
"pos": "n",
"g": "m"
},
{
"t": "la crítica",
"n": "die Kritik",
"ex": "Acepta bien las críticas.",
"exN": "Er kann gut mit Kritik umgehen.",
"pos": "n",
"g": "f"
},
{
"t": "el sello",
"n": "die Briefmarke; der Stempel",
"ex": "Necesito un sello para la carta.",
"exN": "Ich brauche eine Briefmarke für den Brief.",
"pos": "n",
"g": "m"
},
{
"t": "el taller",
"n": "die Werkstatt; der Workshop",
"ex": "El coche está en el taller.",
"exN": "Das Auto ist in der Werkstatt.",
"pos": "n",
"g": "m"
},
{
"t": "católico / católica",
"n": "katholisch (m / f)",
"ex": "Un país católico.",
"exN": "Ein katholisches Land.",
"pos": "adj"
},
{
"t": "la tabla",
"n": "das Brett; die Tabelle",
"ex": "Una tabla de surf.",
"exN": "Ein Surfbrett.",
"pos": "n",
"g": "f"
},
{
"t": "estable",
"n": "stabil",
"ex": "La situación es estable.",
"exN": "Die Lage ist stabil.",
"pos": "other"
},
{
"t": "el mueble",
"n": "das Möbelstück",
"ex": "Compramos muebles nuevos.",
"exN": "Wir haben neue Möbel gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "deprimirse",
"n": "deprimiert werden",
"ex": "Se deprime en invierno.",
"exN": "Im Winter wird er depressiv.",
"pos": "v"
},
{
"t": "pervertido / pervertida",
"n": "pervers (m / f)",
"ex": "Es un pervertido.",
"exN": "Er ist ein Perversling.",
"pos": "adj"
},
{
"t": "la referencia",
"n": "der Bezug; die Referenz",
"ex": "Hago referencia a tu carta.",
"exN": "Ich beziehe mich auf deinen Brief.",
"pos": "n",
"g": "f"
},
{
"t": "la obligación",
"n": "die Pflicht",
"ex": "Es tu obligación.",
"exN": "Es ist deine Pflicht.",
"pos": "n",
"g": "f"
},
{
"t": "intenso / intensa",
"n": "intensiv; heftig (m / f)",
"ex": "Un dolor intenso.",
"exN": "Ein heftiger Schmerz.",
"pos": "adj"
},
{
"t": "el período",
"n": "der Zeitraum; die Periode",
"ex": "Un período de prueba.",
"exN": "Eine Probezeit.",
"pos": "n",
"g": "m"
},
{
"t": "el sector",
"n": "der Sektor; der Bereich (Branche)",
"ex": "El sector turístico.",
"exN": "Der Tourismussektor.",
"pos": "n",
"g": "m"
},
{
"t": "la semilla",
"n": "der Samen",
"ex": "Plantamos semillas.",
"exN": "Wir säen Samen.",
"pos": "n",
"g": "f"
},
{
"t": "el suministro",
"n": "die Versorgung; die Lieferung (von Strom, Wasser, Waren)",
"ex": "El suministro de agua.",
"exN": "Die Wasserversorgung.",
"pos": "n",
"g": "m"
},
{
"t": "escolar",
"n": "Schul-",
"ex": "El año escolar.",
"exN": "Das Schuljahr.",
"pos": "v"
},
{
"t": "la región",
"n": "die Region",
"ex": "Una región montañosa.",
"exN": "Eine Bergregion.",
"pos": "n",
"g": "f"
},
{
"t": "la conducta",
"n": "das Verhalten (förmlich)",
"ex": "Buena conducta.",
"exN": "Gute Führung.",
"pos": "n",
"g": "f"
},
{
"t": "el rango",
"n": "der Rang; der Bereich (Spanne: von … bis)",
"ex": "Un oficial de alto rango.",
"exN": "Ein hochrangiger Offizier.",
"pos": "n",
"g": "m"
},
{
"t": "el psiquiatra / la psiquiatra",
"n": "der Psychiater / die Psychiaterin (m / f)",
"ex": "Va al psiquiatra.",
"exN": "Er geht zum Psychiater.",
"pos": "n"
},
{
"t": "el viudo / la viuda",
"n": "der Witwer / die Witwe (m / f)",
"ex": "Se quedó viuda joven.",
"exN": "Sie wurde jung Witwe.",
"pos": "n"
},
{
"t": "el arco",
"n": "der Bogen (Waffe, Bauwerk)",
"ex": "Un arco y flechas.",
"exN": "Pfeil und Bogen.",
"pos": "n",
"g": "m"
},
{
"t": "el satélite",
"n": "der Satellit",
"ex": "Un satélite de comunicaciones.",
"exN": "Ein Kommunikationssatellit.",
"pos": "n",
"g": "m"
},
{
"t": "el as",
"n": "das Ass",
"ex": "Un as de corazones.",
"exN": "Ein Herz-Ass.",
"pos": "n",
"g": "m"
},
{
"t": "saludable",
"n": "gesund (förderlich)",
"ex": "Comida saludable.",
"exN": "Gesundes Essen.",
"pos": "other"
},
{
"t": "el casino",
"n": "das Kasino",
"ex": "Perdió todo en el casino.",
"exN": "Er hat alles im Kasino verloren.",
"pos": "n",
"g": "m"
},
{
"t": "el retiro",
"n": "der Ruhestand; der Rückzugsort",
"ex": "Disfruta de su retiro.",
"exN": "Er genießt seinen Ruhestand.",
"pos": "n",
"g": "m"
},
{
"t": "abril",
"n": "April",
"ex": "En abril, aguas mil.",
"exN": "Der April macht, was er will.",
"pos": "other"
},
{
"t": "la excepción",
"n": "die Ausnahme",
"ex": "Es una excepción.",
"exN": "Das ist eine Ausnahme.",
"pos": "n",
"g": "f"
},
{
"t": "el engaño",
"n": "der Betrug (Irreführung); die Täuschung",
"ex": "Todo fue un engaño.",
"exN": "Alles war ein Betrug.",
"pos": "n",
"g": "m"
},
{
"t": "bárbaro / bárbara",
"n": "barbarisch; (Argentinien) super (m / f)",
"ex": "¡Bárbaro!",
"exN": "Klasse!",
"pos": "adj"
},
{
"t": "la población",
"n": "die Bevölkerung",
"ex": "La población de la ciudad.",
"exN": "Die Bevölkerung der Stadt.",
"pos": "n",
"g": "f"
},
{
"t": "el champán",
"n": "der Sekt; der Champagner",
"ex": "Abrimos una botella de champán.",
"exN": "Wir öffneten eine Flasche Sekt.",
"pos": "n",
"g": "m"
},
{
"t": "el marinero / la marinera",
"n": "der Seemann (m / f)",
"ex": "Un viejo marinero.",
"exN": "Ein alter Seemann.",
"pos": "n"
},
{
"t": "la cortina",
"n": "der Vorhang",
"ex": "Cierra las cortinas.",
"exN": "Zieh die Vorhänge zu.",
"pos": "n",
"g": "f"
},
{
"t": "oculto / oculta",
"n": "verborgen (m / f)",
"ex": "Un tesoro oculto.",
"exN": "Ein verborgener Schatz.",
"pos": "adj"
},
{
"t": "el músculo",
"n": "der Muskel",
"ex": "Me duelen los músculos.",
"exN": "Mir tun die Muskeln weh.",
"pos": "n",
"g": "m"
},
{
"t": "el tiroteo",
"n": "die Schießerei",
"ex": "Hubo un tiroteo en el centro.",
"exN": "Im Zentrum gab es eine Schießerei.",
"pos": "n",
"g": "m"
},
{
"t": "el hoyo",
"n": "das Loch (im Boden)",
"ex": "Cavaron un hoyo.",
"exN": "Sie gruben ein Loch.",
"pos": "n",
"g": "m"
},
{
"t": "extremadamente",
"n": "äußerst (Adverb); extrem (Adverb)",
"ex": "Es extremadamente peligroso.",
"exN": "Es ist äußerst gefährlich.",
"pos": "other"
},
{
"t": "artificial",
"n": "künstlich",
"ex": "Flores artificiales.",
"exN": "Künstliche Blumen.",
"pos": "other"
},
{
"t": "el insecto",
"n": "das Insekt",
"ex": "Me picó un insecto.",
"exN": "Mich hat ein Insekt gestochen.",
"pos": "n",
"g": "m"
},
{
"t": "el editor / la editora",
"n": "der Herausgeber / die Herausgeberin; der Lektor (m / f)",
"ex": "Trabaja como editora.",
"exN": "Sie arbeitet als Lektorin.",
"pos": "n"
},
{
"t": "junio",
"n": "Juni",
"ex": "Las vacaciones empiezan en junio.",
"exN": "Die Ferien beginnen im Juni.",
"pos": "other"
},
{
"t": "el cráneo",
"n": "der Schädel",
"ex": "Una fractura de cráneo.",
"exN": "Ein Schädelbruch.",
"pos": "n",
"g": "m"
},
{
"t": "el trono",
"n": "der Thron",
"ex": "El rey se sentó en el trono.",
"exN": "Der König setzte sich auf den Thron.",
"pos": "n",
"g": "m"
},
{
"t": "el temor",
"n": "die Furcht (gehoben)",
"ex": "Por temor a perderla.",
"exN": "Aus Furcht, sie zu verlieren.",
"pos": "n",
"g": "m"
},
{
"t": "la novedad",
"n": "die Neuigkeit; die Neuheit",
"ex": "¿Alguna novedad?",
"exN": "Gibt es etwas Neues?",
"pos": "n",
"g": "f"
},
{
"t": "el enano / la enana",
"n": "der Zwerg (m / f)",
"ex": "Blancanieves y los siete enanos.",
"exN": "Schneewittchen und die sieben Zwerge.",
"pos": "n"
},
{
"t": "aplicar",
"n": "anwenden; auftragen",
"ex": "Aplica la crema dos veces al día.",
"exN": "Trag die Creme zweimal am Tag auf.",
"pos": "v"
},
{
"t": "la potencia",
"n": "die Leistung; die Macht (Staat)",
"ex": "Una potencia mundial.",
"exN": "Eine Weltmacht.",
"pos": "n",
"g": "f"
},
{
"t": "el micrófono",
"n": "das Mikrofon",
"ex": "Habla al micrófono.",
"exN": "Sprich ins Mikrofon.",
"pos": "n",
"g": "m"
},
{
"t": "aconsejar",
"n": "beraten; einen Rat geben",
"ex": "Te aconsejo descansar.",
"exN": "Ich rate dir, dich auszuruhen.",
"pos": "v"
},
{
"t": "el tirador / la tiradora",
"n": "der Schütze / die Schützin (m / f)",
"ex": "Un tirador experto.",
"exN": "Ein geübter Schütze.",
"pos": "n"
},
{
"t": "el fraude",
"n": "der Betrug (Delikt)",
"ex": "Es un caso de fraude.",
"exN": "Es ist ein Betrugsfall.",
"pos": "n",
"g": "m"
},
{
"t": "el individuo",
"n": "das Individuum; der Typ (einzelne Person)",
"ex": "Un individuo sospechoso.",
"exN": "Ein verdächtiges Individuum.",
"pos": "n",
"g": "m"
},
{
"t": "increíblemente",
"n": "unglaublich (Adverb)",
"ex": "Es increíblemente rápido.",
"exN": "Es ist unglaublich schnell.",
"pos": "other"
},
{
"t": "astuto / astuta",
"n": "schlau; gerissen (m / f)",
"ex": "El zorro es astuto.",
"exN": "Der Fuchs ist gerissen.",
"pos": "adj"
},
{
"t": "la rama",
"n": "der Ast; der Zweig",
"ex": "Un pájaro en la rama.",
"exN": "Ein Vogel auf dem Ast.",
"pos": "n",
"g": "f"
},
{
"t": "inicial",
"n": "anfänglich; Anfangs-",
"ex": "La idea inicial.",
"exN": "Die ursprüngliche Idee.",
"pos": "other"
},
{
"t": "el duque / la duquesa",
"n": "der Herzog / die Herzogin (m / f)",
"ex": "El duque de Alba.",
"exN": "Der Herzog von Alba.",
"pos": "n"
},
{
"t": "la estatua",
"n": "die Statue",
"ex": "La Estatua de la Libertad.",
"exN": "Die Freiheitsstatue.",
"pos": "n",
"g": "f"
},
{
"t": "la tortura",
"n": "die Folter; die Qual",
"ex": "Esperar es una tortura.",
"exN": "Warten ist eine Qual.",
"pos": "n",
"g": "f"
},
{
"t": "afirmar",
"n": "behaupten; bestätigen (bejahen)",
"ex": "Afirma que es inocente.",
"exN": "Er behauptet, unschuldig zu sein.",
"pos": "v"
},
{
"t": "estatal",
"n": "staatlich",
"ex": "Una empresa estatal.",
"exN": "Ein staatliches Unternehmen.",
"pos": "other"
},
{
"t": "la manta",
"n": "die Decke (zum Zudecken)",
"ex": "Tápate con la manta.",
"exN": "Deck dich mit der Decke zu.",
"pos": "n",
"g": "f"
},
{
"t": "el órgano",
"n": "das Organ; die Orgel",
"ex": "Donante de órganos.",
"exN": "Organspender.",
"pos": "n",
"g": "m"
},
{
"t": "independiente",
"n": "unabhängig",
"ex": "Es muy independiente.",
"exN": "Sie ist sehr unabhängig.",
"pos": "other"
},
{
"t": "el presupuesto",
"n": "das Budget; der Kostenvoranschlag",
"ex": "No tenemos presupuesto.",
"exN": "Wir haben kein Budget.",
"pos": "n",
"g": "m"
},
{
"t": "dispuesto / dispuesta",
"n": "bereit (willens) (m / f)",
"ex": "Estoy dispuesto a ayudar.",
"exN": "Ich bin bereit zu helfen.",
"pos": "adj"
},
{
"t": "la autopsia",
"n": "die Autopsie",
"ex": "Hicieron la autopsia.",
"exN": "Sie haben die Autopsie durchgeführt.",
"pos": "n",
"g": "f"
},
{
"t": "el cuartel",
"n": "die Kaserne; das Hauptquartier",
"ex": "Volvieron al cuartel.",
"exN": "Sie kehrten in die Kaserne zurück.",
"pos": "n",
"g": "m"
},
{
"t": "el aumento",
"n": "die Erhöhung; der Anstieg",
"ex": "Pedí un aumento de sueldo.",
"exN": "Ich habe um eine Gehaltserhöhung gebeten.",
"pos": "n",
"g": "m"
},
{
"t": "la villa",
"n": "die Villa (Landhaus); die Kleinstadt",
"ex": "Una villa con piscina.",
"exN": "Eine Villa mit Pool.",
"pos": "n",
"g": "f"
},
{
"t": "casero / casera",
"n": "hausgemacht (m / f)",
"ex": "Comida casera.",
"exN": "Hausmannskost.",
"pos": "adj"
},
{
"t": "el casero / la casera",
"n": "der Vermieter / die Vermieterin (der Wohnung)",
"ex": "El casero subió el alquiler.",
"exN": "Der Vermieter hat die Miete erhöht.",
"pos": "n"
},
{
"t": "adoptar",
"n": "adoptieren; annehmen (Haltung)",
"ex": "Adoptaron a una niña.",
"exN": "Sie haben ein Mädchen adoptiert.",
"pos": "v"
},
{
"t": "infectar",
"n": "infizieren; anstecken",
"ex": "La herida se infectó.",
"exN": "Die Wunde hat sich entzündet.",
"pos": "v"
},
{
"t": "cuidadoso / cuidadosa",
"n": "sorgfältig; vorsichtig (m / f)",
"ex": "Es muy cuidadosa.",
"exN": "Sie ist sehr sorgfältig.",
"pos": "adj"
},
{
"t": "la ruina",
"n": "die Ruine; der Ruin",
"ex": "Las ruinas mayas.",
"exN": "Die Maya-Ruinen.",
"pos": "n",
"g": "f"
},
{
"t": "la lesión",
"n": "die Verletzung (Sport, Körper)",
"ex": "Una lesión de rodilla.",
"exN": "Eine Knieverletzung.",
"pos": "n",
"g": "f"
},
{
"t": "el concepto",
"n": "das Konzept; der Begriff",
"ex": "No entiendo el concepto.",
"exN": "Ich verstehe das Konzept nicht.",
"pos": "n",
"g": "m"
},
{
"t": "la gravedad",
"n": "die Schwerkraft; der Ernst (Lage)",
"ex": "La ley de la gravedad.",
"exN": "Das Gravitationsgesetz.",
"pos": "n",
"g": "f"
},
{
"t": "el importe",
"n": "der Betrag",
"ex": "El importe total.",
"exN": "Der Gesamtbetrag.",
"pos": "n",
"g": "m"
},
{
"t": "el cajón",
"n": "die Schublade",
"ex": "Está en el primer cajón.",
"exN": "Es ist in der obersten Schublade.",
"pos": "n",
"g": "m"
},
{
"t": "el reconocimiento",
"n": "die Anerkennung; die Untersuchung (ärztlich)",
"ex": "Un reconocimiento médico.",
"exN": "Eine ärztliche Untersuchung.",
"pos": "n",
"g": "m"
},
{
"t": "pegado / pegada",
"n": "angeklebt; dicht dran (m / f)",
"ex": "Siempre está pegado al móvil.",
"exN": "Er klebt immer am Handy.",
"pos": "adj"
},
{
"t": "el gesto",
"n": "die Geste; der Gesichtsausdruck",
"ex": "Un gesto amable.",
"exN": "Eine freundliche Geste.",
"pos": "n",
"g": "m"
},
{
"t": "la cafetería",
"n": "das Café; die Cafeteria",
"ex": "Nos vemos en la cafetería.",
"exN": "Wir sehen uns im Café.",
"pos": "n",
"g": "f"
},
{
"t": "anónimo / anónima",
"n": "anonym (m / f)",
"ex": "Una carta anónima.",
"exN": "Ein anonymer Brief.",
"pos": "adj"
},
{
"t": "el avance",
"n": "der Fortschritt; die Vorschau",
"ex": "Un gran avance científico.",
"exN": "Ein großer wissenschaftlicher Fortschritt.",
"pos": "n",
"g": "m"
},
{
"t": "espantoso / espantosa",
"n": "grauenhaft; scheußlich (m / f)",
"ex": "Un tiempo espantoso.",
"exN": "Ein scheußliches Wetter.",
"pos": "adj"
},
{
"t": "el estrés",
"n": "der Stress",
"ex": "Tengo mucho estrés.",
"exN": "Ich habe viel Stress.",
"pos": "n",
"g": "m"
},
{
"t": "copiar",
"n": "kopieren; abschreiben",
"ex": "No copies en el examen.",
"exN": "Schreib in der Prüfung nicht ab.",
"pos": "v"
},
{
"t": "el motel",
"n": "das Motel",
"ex": "Dormimos en un motel.",
"exN": "Wir haben in einem Motel geschlafen.",
"pos": "n",
"g": "m"
},
{
"t": "la descripción",
"n": "die Beschreibung",
"ex": "Una descripción detallada.",
"exN": "Eine ausführliche Beschreibung.",
"pos": "n",
"g": "f"
},
{
"t": "el hilo",
"n": "der Faden; der Thread",
"ex": "Perdí el hilo.",
"exN": "Ich habe den Faden verloren.",
"pos": "n",
"g": "m"
},
{
"t": "la furgoneta",
"n": "der Transporter; der Kleinbus",
"ex": "Alquilamos una furgoneta.",
"exN": "Wir haben einen Transporter gemietet.",
"pos": "n",
"g": "f"
},
{
"t": "el salario",
"n": "der Lohn; das Gehalt",
"ex": "Un salario bajo.",
"exN": "Ein niedriger Lohn.",
"pos": "n",
"g": "m"
},
{
"t": "reservar",
"n": "reservieren; buchen (Zimmer, Tisch)",
"ex": "Reservé una mesa para dos.",
"exN": "Ich habe einen Tisch für zwei reserviert.",
"pos": "v"
},
{
"t": "programar",
"n": "programmieren; planen (Termine festlegen)",
"ex": "Programé el despertador.",
"exN": "Ich habe den Wecker gestellt.",
"pos": "v"
},
{
"t": "la transmisión",
"n": "die Übertragung",
"ex": "La transmisión en directo.",
"exN": "Die Live-Übertragung.",
"pos": "n",
"g": "f"
},
{
"t": "el Pacífico",
"n": "der Pazifik",
"ex": "El océano Pacífico.",
"exN": "Der Pazifische Ozean.",
"pos": "n",
"g": "m"
},
{
"t": "la ubicación",
"n": "der Standort; die Lage",
"ex": "Envíame tu ubicación.",
"exN": "Schick mir deinen Standort.",
"pos": "n",
"g": "f"
},
{
"t": "adelantar",
"n": "überholen; vorverlegen; vorgehen (Uhr)",
"ex": "No adelantes en la curva.",
"exN": "Überhol nicht in der Kurve.",
"pos": "v"
},
{
"t": "el petróleo",
"n": "das Erdöl",
"ex": "El precio del petróleo.",
"exN": "Der Ölpreis.",
"pos": "n",
"g": "m"
},
{
"t": "el impulso",
"n": "der Impuls; der Schwung",
"ex": "Lo hice por impulso.",
"exN": "Ich habe es spontan getan.",
"pos": "n",
"g": "m"
},
{
"t": "injusto / injusta",
"n": "ungerecht (m / f)",
"ex": "¡Es injusto!",
"exN": "Das ist ungerecht!",
"pos": "adj"
},
{
"t": "corresponder",
"n": "entsprechen; zustehen",
"ex": "Te corresponde a ti decidir.",
"exN": "Es ist an dir zu entscheiden.",
"pos": "v"
},
{
"t": "el comando",
"n": "die Spezialeinheit; der Befehl (Computer)",
"ex": "Un comando especial.",
"exN": "Ein Sonderkommando.",
"pos": "n",
"g": "m"
},
{
"t": "el fallo",
"n": "der Fehler (Panne); das Urteil (Richterspruch)",
"ex": "Fue un fallo técnico.",
"exN": "Es war ein technischer Fehler.",
"pos": "n",
"g": "m"
},
{
"t": "la civilización",
"n": "die Zivilisation",
"ex": "Las antiguas civilizaciones.",
"exN": "Die alten Zivilisationen.",
"pos": "n",
"g": "f"
},
{
"t": "escupir",
"n": "spucken",
"ex": "Prohibido escupir.",
"exN": "Spucken verboten.",
"pos": "v"
},
{
"t": "la dosis",
"n": "die Dosis",
"ex": "Una dosis diaria.",
"exN": "Eine Tagesdosis.",
"pos": "n",
"g": "f"
},
{
"t": "el fenómeno",
"n": "das Phänomen",
"ex": "¡Eres un fenómeno!",
"exN": "Du bist der Hammer!",
"pos": "n",
"g": "m"
},
{
"t": "aproximadamente",
"n": "ungefähr; annähernd",
"ex": "Aproximadamente cien personas.",
"exN": "Ungefähr hundert Leute.",
"pos": "other"
},
{
"t": "convenir",
"n": "sich lohnen (ratsam sein); ratsam sein",
"ex": "No te conviene.",
"exN": "Das ist nicht gut für dich.",
"pos": "v"
},
{
"t": "testificar",
"n": "aussagen (als Zeuge vor Gericht)",
"ex": "Va a testificar mañana.",
"exN": "Er wird morgen aussagen.",
"pos": "v"
},
{
"t": "lejano / lejana",
"n": "fern; entfernt (m / f)",
"ex": "Un país lejano.",
"exN": "Ein fernes Land.",
"pos": "adj"
},
{
"t": "dominar",
"n": "beherrschen; dominieren",
"ex": "Domina cuatro idiomas.",
"exN": "Er beherrscht vier Sprachen.",
"pos": "v"
},
{
"t": "el masaje",
"n": "die Massage",
"ex": "Me hizo un masaje.",
"exN": "Sie hat mich massiert.",
"pos": "n",
"g": "m"
},
{
"t": "soviético / soviética",
"n": "sowjetisch (m / f)",
"ex": "La Unión Soviética.",
"exN": "Die Sowjetunion.",
"pos": "adj"
},
{
"t": "el vagabundo / la vagabunda",
"n": "der Landstreicher; der Obdachlose (m / f)",
"ex": "Un vagabundo dormía en el banco.",
"exN": "Ein Obdachloser schlief auf der Bank.",
"pos": "n"
},
{
"t": "el horror",
"n": "der Horror (Entsetzen); das Grauen",
"ex": "¡Qué horror!",
"exN": "Wie schrecklich!",
"pos": "n",
"g": "m"
},
{
"t": "el retraso",
"n": "die Verspätung",
"ex": "El tren lleva retraso.",
"exN": "Der Zug hat Verspätung.",
"pos": "n",
"g": "m"
},
{
"t": "el acento",
"n": "der Akzent",
"ex": "Tiene acento andaluz.",
"exN": "Er hat einen andalusischen Akzent.",
"pos": "n",
"g": "m"
},
{
"t": "la perspectiva",
"n": "die Perspektive; die Aussicht (Zukunft)",
"ex": "Desde otra perspectiva.",
"exN": "Aus einer anderen Perspektive.",
"pos": "n",
"g": "f"
},
{
"t": "la combinación",
"n": "die Kombination",
"ex": "La combinación de la caja fuerte.",
"exN": "Die Kombination des Tresors.",
"pos": "n",
"g": "f"
},
{
"t": "la almohada",
"n": "das Kopfkissen",
"ex": "Una almohada blanda.",
"exN": "Ein weiches Kopfkissen.",
"pos": "n",
"g": "f"
},
{
"t": "el hígado",
"n": "die Leber",
"ex": "El hígado es un órgano vital.",
"exN": "Die Leber ist ein lebenswichtiges Organ.",
"pos": "n",
"g": "m"
},
{
"t": "remoto / remota",
"n": "abgelegen; fern (weit entlegen) (m / f)",
"ex": "Un lugar remoto.",
"exN": "Ein abgelegener Ort.",
"pos": "adj"
},
{
"t": "el heredero / la heredera",
"n": "der Erbe / die Erbin (m / f)",
"ex": "Es el heredero del trono.",
"exN": "Er ist der Thronerbe.",
"pos": "n"
},
{
"t": "inusual",
"n": "ungewöhnlich",
"ex": "Es algo inusual.",
"exN": "Das ist etwas Ungewöhnliches.",
"pos": "other"
},
{
"t": "el chip",
"n": "der Chip (Computer)",
"ex": "Un chip de memoria.",
"exN": "Ein Speicherchip.",
"pos": "n",
"g": "m"
},
{
"t": "felicitar",
"n": "gratulieren",
"ex": "Te felicito por tu cumpleaños.",
"exN": "Ich gratuliere dir zum Geburtstag.",
"pos": "v"
},
{
"t": "tierno / tierna",
"n": "zart (Fleisch); liebevoll (zärtlich) (m / f)",
"ex": "La carne está tierna.",
"exN": "Das Fleisch ist zart.",
"pos": "adj"
},
{
"t": "aislar",
"n": "isolieren",
"ex": "Lo aislaron de los demás.",
"exN": "Sie isolierten ihn von den anderen.",
"pos": "v"
},
{
"t": "el interrogatorio",
"n": "das Verhör",
"ex": "Duró horas el interrogatorio.",
"exN": "Das Verhör dauerte Stunden.",
"pos": "n",
"g": "m"
},
{
"t": "la profesión",
"n": "der Beruf (Berufsbezeichnung)",
"ex": "¿Cuál es tu profesión?",
"exN": "Was ist dein Beruf?",
"pos": "n",
"g": "f"
},
{
"t": "la pila",
"n": "die Batterie (klein); der Stapel",
"ex": "Se acabaron las pilas.",
"exN": "Die Batterien sind leer.",
"pos": "n",
"g": "f"
},
{
"t": "estacionar",
"n": "parken (Lateinamerika)",
"ex": "No se puede estacionar aquí.",
"exN": "Hier darf man nicht parken.",
"pos": "v"
},
{
"t": "octubre",
"n": "Oktober",
"ex": "En octubre empieza el curso.",
"exN": "Im Oktober beginnt das Semester.",
"pos": "other"
},
{
"t": "estimar",
"n": "schätzen (Wert, Person)",
"ex": "Se estima que…",
"exN": "Man schätzt, dass …",
"pos": "v"
},
{
"t": "el ingreso",
"n": "das Einkommen; die Einzahlung; die Aufnahme (Klinik, Verein)",
"ex": "Ingresos mensuales.",
"exN": "Monatliches Einkommen.",
"pos": "n",
"g": "m"
},
{
"t": "interferir",
"n": "sich einmischen; stören (Ablauf)",
"ex": "No interfieras.",
"exN": "Misch dich nicht ein.",
"pos": "v"
},
{
"t": "el bate",
"n": "der Schläger (Baseball)",
"ex": "Un bate de béisbol.",
"exN": "Ein Baseballschläger.",
"pos": "n",
"g": "m"
},
{
"t": "el cómplice / la cómplice",
"n": "der Komplize / die Komplizin (m / f)",
"ex": "Su cómplice huyó.",
"exN": "Sein Komplize floh.",
"pos": "n"
},
{
"t": "la pesca",
"n": "das Angeln; die Fischerei",
"ex": "Vamos de pesca.",
"exN": "Wir gehen angeln.",
"pos": "n",
"g": "f"
},
{
"t": "la exposición",
"n": "die Ausstellung",
"ex": "Una exposición de arte.",
"exN": "Eine Kunstausstellung.",
"pos": "n",
"g": "f"
},
{
"t": "el cohete",
"n": "die Rakete (Raumfahrt, Silvester)",
"ex": "Lanzaron un cohete al espacio.",
"exN": "Sie schossen eine Rakete ins All.",
"pos": "n",
"g": "m"
},
{
"t": "el desarrollo",
"n": "die Entwicklung",
"ex": "El desarrollo del niño.",
"exN": "Die Entwicklung des Kindes.",
"pos": "n",
"g": "m"
},
{
"t": "universitario / universitaria",
"n": "Universitäts- (m / f)",
"ex": "Un estudiante universitario.",
"exN": "Ein Studierender.",
"pos": "adj"
},
{
"t": "el universitario / la universitaria",
"n": "der Student / die Studentin (Wort mit „Uni“)",
"ex": "Los universitarios protestaron en la plaza.",
"exN": "Die Studenten protestierten auf dem Platz.",
"pos": "n"
},
{
"t": "el tejido",
"n": "der Stoff (gewebt); das Gewebe",
"ex": "Un tejido suave.",
"exN": "Ein weicher Stoff.",
"pos": "n",
"g": "m"
},
{
"t": "el lápiz",
"n": "der Bleistift",
"ex": "Escribe con lápiz.",
"exN": "Schreib mit Bleistift.",
"pos": "n",
"g": "m"
},
{
"t": "el cigarro",
"n": "die Zigarre; die Zigarette",
"ex": "Fuma un cigarro.",
"exN": "Er raucht eine Zigarre.",
"pos": "n",
"g": "m"
},
{
"t": "el luchador / la luchadora",
"n": "der Kämpfer / die Kämpferin (m / f)",
"ex": "Es una luchadora.",
"exN": "Sie ist eine Kämpferin.",
"pos": "n"
},
{
"t": "la cocaína",
"n": "das Kokain",
"ex": "Tráfico de cocaína.",
"exN": "Kokainhandel.",
"pos": "n",
"g": "f"
},
{
"t": "el ritual",
"n": "das Ritual",
"ex": "Un ritual antiguo.",
"exN": "Ein altes Ritual.",
"pos": "n",
"g": "m"
},
{
"t": "la multa",
"n": "das Bußgeld; der Strafzettel",
"ex": "Me pusieron una multa.",
"exN": "Ich habe einen Strafzettel bekommen.",
"pos": "n",
"g": "f"
},
{
"t": "la profundidad",
"n": "die Tiefe",
"ex": "La profundidad del lago.",
"exN": "Die Tiefe des Sees.",
"pos": "n",
"g": "f"
},
{
"t": "el puño",
"n": "die Faust",
"ex": "Golpeó la mesa con el puño.",
"exN": "Er schlug mit der Faust auf den Tisch.",
"pos": "n",
"g": "m"
},
{
"t": "la marihuana",
"n": "das Marihuana",
"ex": "Fumaba marihuana.",
"exN": "Er rauchte Marihuana.",
"pos": "n",
"g": "f"
},
{
"t": "caber",
"n": "hineinpassen; Platz haben",
"ex": "No cabe en la maleta.",
"exN": "Es passt nicht in den Koffer.",
"pos": "v"
},
{
"t": "el congreso",
"n": "der Kongress (Tagung); das Parlament",
"ex": "El Congreso de los Diputados.",
"exN": "Das spanische Parlament.",
"pos": "n",
"g": "m"
},
{
"t": "aliviar",
"n": "lindern; erleichtern",
"ex": "Esto alivia el dolor.",
"exN": "Das lindert den Schmerz.",
"pos": "v"
},
{
"t": "la cuadra",
"n": "der Häuserblock (Lateinamerika); der Stall",
"ex": "Está a dos cuadras.",
"exN": "Es ist zwei Blocks weiter.",
"pos": "n",
"g": "f"
},
{
"t": "conversar",
"n": "sich unterhalten",
"ex": "Conversamos toda la tarde.",
"exN": "Wir haben uns den ganzen Nachmittag unterhalten.",
"pos": "v"
},
{
"t": "espiritual",
"n": "spirituell; geistlich",
"ex": "Un viaje espiritual.",
"exN": "Eine spirituelle Reise.",
"pos": "other"
},
{
"t": "la abeja",
"n": "die Biene",
"ex": "Me picó una abeja.",
"exN": "Mich hat eine Biene gestochen.",
"pos": "n",
"g": "f"
},
{
"t": "el granjero / la granjera",
"n": "der Bauer / die Bäuerin (Hof) (m / f)",
"ex": "El granjero ordeña las vacas.",
"exN": "Der Bauer melkt die Kühe.",
"pos": "n"
},
{
"t": "el alguacil",
"n": "der Gerichtsdiener; der Sheriff",
"ex": "El alguacil del pueblo.",
"exN": "Der Dorfsheriff.",
"pos": "n",
"g": "m"
},
{
"t": "Marte",
"n": "der Mars",
"ex": "Una misión a Marte.",
"exN": "Eine Mission zum Mars.",
"pos": "other"
},
{
"t": "líquido / líquida",
"n": "flüssig (m / f)",
"ex": "Prefiero el jabón líquido.",
"exN": "Ich mag lieber flüssige Seife.",
"pos": "adj"
},
{
"t": "el líquido",
"n": "die Flüssigkeit",
"ex": "Bebe mucho líquido.",
"exN": "Trink viel Flüssigkeit.",
"pos": "n",
"g": "m"
},
{
"t": "la pensión",
"n": "die Rente; die Pension (Unterkunft)",
"ex": "Cobra una pensión.",
"exN": "Er bezieht eine Rente.",
"pos": "n",
"g": "f"
},
{
"t": "la infección",
"n": "die Infektion; die Entzündung",
"ex": "Tengo una infección de oído.",
"exN": "Ich habe eine Ohrenentzündung.",
"pos": "n",
"g": "f"
}
]
},
{
"id": "freq13",
"name": "Häufigste 2401–2600",
"words": [
{
"t": "el lazo",
"n": "die Schleife; die Bindung (Freundschaft, Familie)",
"ex": "Un lazo rojo.",
"exN": "Eine rote Schleife.",
"pos": "n",
"g": "m"
},
{
"t": "el envío",
"n": "der Versand; die Sendung (Paket)",
"ex": "Envío gratis.",
"exN": "Kostenloser Versand.",
"pos": "n",
"g": "m"
},
{
"t": "el matón",
"n": "der Schläger (Person)",
"ex": "Un matón del barrio.",
"exN": "Ein Schläger aus dem Viertel.",
"pos": "n",
"g": "m"
},
{
"t": "clavar",
"n": "(ein)nageln; hineinstechen",
"ex": "Clava el cuadro en la pared.",
"exN": "Nagle das Bild an die Wand.",
"pos": "v"
},
{
"t": "la ejecución",
"n": "die Hinrichtung; die Ausführung",
"ex": "La ejecución del plan.",
"exN": "Die Durchführung des Plans.",
"pos": "n",
"g": "f"
},
{
"t": "el pañuelo",
"n": "das Taschentuch; das Halstuch",
"ex": "¿Tienes un pañuelo?",
"exN": "Hast du ein Taschentuch?",
"pos": "n",
"g": "m"
},
{
"t": "fanático / fanática",
"n": "fanatisch (m / f)",
"ex": "Tiene ideas fanáticas.",
"exN": "Er hat fanatische Ideen.",
"pos": "adj"
},
{
"t": "el fanático / la fanática",
"n": "der Fanatiker / die Fanatikerin; der Fan (glühend)",
"ex": "Los fanáticos llenaron el estadio.",
"exN": "Die Fans füllten das Stadion.",
"pos": "n"
},
{
"t": "el padrino / la madrina",
"n": "der Pate / die Patin (m / f)",
"ex": "Mi padrino me regaló un reloj.",
"exN": "Mein Pate hat mir eine Uhr geschenkt.",
"pos": "n"
},
{
"t": "la tortuga",
"n": "die Schildkröte",
"ex": "Lento como una tortuga.",
"exN": "Langsam wie eine Schnecke.",
"pos": "n",
"g": "f"
},
{
"t": "manipular",
"n": "manipulieren; handhaben (mit den Händen)",
"ex": "No me manipules.",
"exN": "Manipulier mich nicht.",
"pos": "v"
},
{
"t": "afectado / afectada",
"n": "betroffen (m / f)",
"ex": "Las zonas afectadas.",
"exN": "Die betroffenen Gebiete.",
"pos": "adj"
},
{
"t": "la tonelada",
"n": "die Tonne (Gewicht)",
"ex": "Pesa una tonelada.",
"exN": "Es wiegt eine Tonne.",
"pos": "n",
"g": "f"
},
{
"t": "el parto",
"n": "die Geburt (Entbindung)",
"ex": "El parto fue largo.",
"exN": "Die Geburt dauerte lange.",
"pos": "n",
"g": "m"
},
{
"t": "el submarino",
"n": "das U-Boot",
"ex": "Un submarino nuclear.",
"exN": "Ein Atom-U-Boot.",
"pos": "n",
"g": "m"
},
{
"t": "inferior",
"n": "untere; minderwertig",
"ex": "El piso inferior.",
"exN": "Das untere Stockwerk.",
"pos": "other"
},
{
"t": "el privilegio",
"n": "das Privileg",
"ex": "Es un privilegio conocerte.",
"exN": "Es ist ein Privileg, dich kennenzulernen.",
"pos": "n",
"g": "m"
},
{
"t": "permanente",
"n": "dauerhaft; ständig (für immer)",
"ex": "Un contrato permanente.",
"exN": "Ein unbefristeter Vertrag.",
"pos": "other"
},
{
"t": "la flecha",
"n": "der Pfeil",
"ex": "Sigue las flechas.",
"exN": "Folge den Pfeilen.",
"pos": "n",
"g": "f"
},
{
"t": "ceder",
"n": "nachgeben; abtreten; überlassen",
"ex": "Cede el asiento a los mayores.",
"exN": "Überlass Älteren den Sitzplatz.",
"pos": "v"
},
{
"t": "el argumento",
"n": "das Argument; die Handlung (Film)",
"ex": "El argumento de la película.",
"exN": "Die Handlung des Films.",
"pos": "n",
"g": "m"
},
{
"t": "la compasión",
"n": "das Mitgefühl",
"ex": "Siente compasión por ellos.",
"exN": "Er empfindet Mitgefühl für sie.",
"pos": "n",
"g": "f"
},
{
"t": "el cuerno",
"n": "das Horn (Tier)",
"ex": "Los cuernos del toro.",
"exN": "Die Hörner des Stiers.",
"pos": "n",
"g": "m"
},
{
"t": "exitoso / exitosa",
"n": "erfolgreich (m / f)",
"ex": "Un negocio exitoso.",
"exN": "Ein erfolgreiches Geschäft.",
"pos": "adj"
},
{
"t": "masculino / masculina",
"n": "männlich (m / f)",
"ex": "El equipo masculino.",
"exN": "Die Männermannschaft.",
"pos": "adj"
},
{
"t": "sincerarse",
"n": "sich aussprechen; ehrlich sein",
"ex": "Necesito sincerarme contigo.",
"exN": "Ich muss ehrlich zu dir sein.",
"pos": "v"
},
{
"t": "el vidrio",
"n": "das Glas (Material)",
"ex": "Una botella de vidrio.",
"exN": "Eine Glasflasche.",
"pos": "n",
"g": "m"
},
{
"t": "el hábito",
"n": "die Gewohnheit; die Kutte",
"ex": "Es un mal hábito.",
"exN": "Das ist eine schlechte Angewohnheit.",
"pos": "n",
"g": "m"
},
{
"t": "agitar",
"n": "schütteln",
"ex": "Agítese antes de usar.",
"exN": "Vor Gebrauch schütteln.",
"pos": "v"
},
{
"t": "la fama",
"n": "der Ruhm (Bekanntheit); der Ruf (Bekanntheit)",
"ex": "Tiene fama de mentiroso.",
"exN": "Er gilt als Lügner.",
"pos": "n",
"g": "f"
},
{
"t": "la conspiración",
"n": "die Verschwörung",
"ex": "Una teoría de la conspiración.",
"exN": "Eine Verschwörungstheorie.",
"pos": "n",
"g": "f"
},
{
"t": "el campesino / la campesina",
"n": "der Bauer / die Bäuerin (Landbevölkerung) (m / f)",
"ex": "Los campesinos trabajan la tierra.",
"exN": "Die Bauern bestellen das Land.",
"pos": "n"
},
{
"t": "el ángulo",
"n": "der Winkel",
"ex": "Desde este ángulo.",
"exN": "Aus diesem Blickwinkel.",
"pos": "n",
"g": "m"
},
{
"t": "agresivo / agresiva",
"n": "aggressiv (m / f)",
"ex": "Un perro agresivo.",
"exN": "Ein aggressiver Hund.",
"pos": "adj"
},
{
"t": "el residente / la residente",
"n": "der Bewohner / die Bewohnerin (m / f)",
"ex": "Solo para residentes.",
"exN": "Nur für Anwohner.",
"pos": "n"
},
{
"t": "el mensajero / la mensajera",
"n": "der Bote / die Botin (m / f)",
"ex": "No mates al mensajero.",
"exN": "Töte nicht den Boten.",
"pos": "n"
},
{
"t": "empacar",
"n": "packen (Lateinamerika)",
"ex": "Tengo que empacar.",
"exN": "Ich muss packen.",
"pos": "v"
},
{
"t": "el disfraz",
"n": "das Kostüm (Karneval); die Verkleidung",
"ex": "Un disfraz de bruja.",
"exN": "Ein Hexenkostüm.",
"pos": "n",
"g": "m"
},
{
"t": "cruzado / cruzada",
"n": "gekreuzt; verschränkt (m / f)",
"ex": "Con los brazos cruzados.",
"exN": "Mit verschränkten Armen.",
"pos": "adj"
},
{
"t": "la huelga",
"n": "der Streik (allgemein)",
"ex": "Los trabajadores están en huelga.",
"exN": "Die Arbeiter streiken.",
"pos": "n",
"g": "f"
},
{
"t": "espiar",
"n": "ausspionieren",
"ex": "¿Me estás espiando?",
"exN": "Spionierst du mir nach?",
"pos": "v"
},
{
"t": "la feria",
"n": "die Messe (Ausstellung); der Jahrmarkt",
"ex": "La Feria de Abril.",
"exN": "Die Aprilmesse.",
"pos": "n",
"g": "f"
},
{
"t": "doloroso / dolorosa",
"n": "schmerzhaft (m / f)",
"ex": "Una experiencia dolorosa.",
"exN": "Eine schmerzhafte Erfahrung.",
"pos": "adj"
},
{
"t": "la lógica",
"n": "die Logik",
"ex": "No tiene lógica.",
"exN": "Das ist unlogisch.",
"pos": "n",
"g": "f"
},
{
"t": "la lámpara",
"n": "die Lampe",
"ex": "Enciende la lámpara.",
"exN": "Mach die Lampe an.",
"pos": "n",
"g": "f"
},
{
"t": "la grasa",
"n": "das Fett",
"ex": "Tiene mucha grasa.",
"exN": "Es ist sehr fettig.",
"pos": "n",
"g": "f"
},
{
"t": "el poeta / la poeta",
"n": "der Dichter / die Dichterin (m / f)",
"ex": "Un poeta chileno.",
"exN": "Ein chilenischer Dichter.",
"pos": "n"
},
{
"t": "la asociación",
"n": "die Vereinigung (Verein); der Verband",
"ex": "Una asociación de vecinos.",
"exN": "Ein Nachbarschaftsverein.",
"pos": "n",
"g": "f"
},
{
"t": "el descubrimiento",
"n": "die Entdeckung",
"ex": "Un gran descubrimiento.",
"exN": "Eine große Entdeckung.",
"pos": "n",
"g": "m"
},
{
"t": "compensar",
"n": "ausgleichen; sich lohnen (die Mühe)",
"ex": "No compensa el esfuerzo.",
"exN": "Die Mühe lohnt sich nicht.",
"pos": "v"
},
{
"t": "orinar",
"n": "urinieren",
"ex": "Necesito orinar.",
"exN": "Ich muss auf die Toilette.",
"pos": "v"
},
{
"t": "soplar",
"n": "blasen; pusten",
"ex": "Sopla las velas.",
"exN": "Blas die Kerzen aus.",
"pos": "v"
},
{
"t": "el chance",
"n": "die Chance (Lateinamerika)",
"ex": "Dame un chance.",
"exN": "Gib mir eine Chance.",
"pos": "n",
"g": "m"
},
{
"t": "el cubo",
"n": "der Eimer; der Würfel (Geometrie)",
"ex": "Un cubo de agua.",
"exN": "Ein Eimer Wasser.",
"pos": "n",
"g": "m"
},
{
"t": "el desfile",
"n": "die Parade; der Festumzug",
"ex": "Un desfile militar.",
"exN": "Eine Militärparade.",
"pos": "n",
"g": "m"
},
{
"t": "el pasaje",
"n": "die Fahrkarte (Flug, Bus); die Passage",
"ex": "Compré el pasaje.",
"exN": "Ich habe das Ticket gekauft.",
"pos": "n",
"g": "m"
},
{
"t": "la economía",
"n": "die Wirtschaft",
"ex": "La economía crece.",
"exN": "Die Wirtschaft wächst.",
"pos": "n",
"g": "f"
},
{
"t": "el circuito",
"n": "der Stromkreis; die Rennstrecke",
"ex": "Un circuito de carreras.",
"exN": "Eine Rennstrecke.",
"pos": "n",
"g": "m"
},
{
"t": "la facultad",
"n": "die Fakultät (Uni); die Fähigkeit (geistig)",
"ex": "La Facultad de Medicina.",
"exN": "Die medizinische Fakultät.",
"pos": "n",
"g": "f"
},
{
"t": "semejante",
"n": "solch (vor dem Nomen); ähnlich (vergleichbar)",
"ex": "Nunca vi algo semejante.",
"exN": "So etwas habe ich noch nie gesehen.",
"pos": "other"
},
{
"t": "la etiqueta",
"n": "das Etikett; die Etikette",
"ex": "Quita la etiqueta.",
"exN": "Mach das Preisschild ab.",
"pos": "n",
"g": "f"
},
{
"t": "la selva",
"n": "der Dschungel; der Urwald",
"ex": "La selva amazónica.",
"exN": "Der Amazonas-Regenwald.",
"pos": "n",
"g": "f"
},
{
"t": "el intercambio",
"n": "der Austausch",
"ex": "Un intercambio de estudiantes.",
"exN": "Ein Schüleraustausch.",
"pos": "n",
"g": "m"
},
{
"t": "cuarenta",
"n": "vierzig",
"ex": "Cuarenta grados.",
"exN": "Vierzig Grad.",
"pos": "other"
},
{
"t": "la ballena",
"n": "der Wal",
"ex": "Vimos ballenas en el mar.",
"exN": "Wir sahen Wale im Meer.",
"pos": "n",
"g": "f"
},
{
"t": "aterrador / aterradora",
"n": "erschreckend; furchterregend (m / f)",
"ex": "Un ruido aterrador.",
"exN": "Ein furchterregendes Geräusch.",
"pos": "adj"
},
{
"t": "los lentes",
"n": "die Brille (Lateinamerika)",
"ex": "¿Dónde están mis lentes?",
"exN": "Wo ist meine Brille?",
"pos": "n",
"g": "m"
},
{
"t": "divorciarse",
"n": "sich scheiden lassen",
"ex": "Se divorciaron el año pasado.",
"exN": "Sie haben sich letztes Jahr scheiden lassen.",
"pos": "v"
},
{
"t": "agosto",
"n": "August",
"ex": "En agosto todo cierra.",
"exN": "Im August hat alles zu.",
"pos": "other"
},
{
"t": "el juramento",
"n": "der Eid; der Schwur",
"ex": "Hizo un juramento.",
"exN": "Er leistete einen Eid.",
"pos": "n",
"g": "m"
},
{
"t": "corregir",
"n": "korrigieren; verbessern (Fehler)",
"ex": "Corrígeme si me equivoco.",
"exN": "Korrigier mich, wenn ich mich irre.",
"pos": "v"
},
{
"t": "el ministerio",
"n": "das Ministerium",
"ex": "El Ministerio de Sanidad.",
"exN": "Das Gesundheitsministerium.",
"pos": "n",
"g": "m"
},
{
"t": "el vodka",
"n": "der Wodka",
"ex": "Un vodka con naranja.",
"exN": "Ein Wodka-Orange.",
"pos": "n",
"g": "m"
},
{
"t": "el perfume",
"n": "das Parfüm",
"ex": "Huele a tu perfume.",
"exN": "Es riecht nach deinem Parfüm.",
"pos": "n",
"g": "m"
},
{
"t": "pisar",
"n": "treten (auf)",
"ex": "Me pisaste el pie.",
"exN": "Du bist mir auf den Fuß getreten.",
"pos": "v"
},
{
"t": "el brindis",
"n": "der Trinkspruch",
"ex": "Hagamos un brindis.",
"exN": "Lasst uns einen Toast ausbringen.",
"pos": "n",
"g": "m"
},
{
"t": "la autopista",
"n": "die Autobahn",
"ex": "Tomamos la autopista.",
"exN": "Wir nahmen die Autobahn.",
"pos": "n",
"g": "f"
},
{
"t": "la dieta",
"n": "die Diät; die Ernährung",
"ex": "Estoy a dieta.",
"exN": "Ich mache eine Diät.",
"pos": "n",
"g": "f"
},
{
"t": "el sindicato",
"n": "die Gewerkschaft",
"ex": "Es miembro del sindicato.",
"exN": "Er ist Gewerkschaftsmitglied.",
"pos": "n",
"g": "m"
},
{
"t": "la fortaleza",
"n": "die Festung; die Stärke",
"ex": "Una fortaleza medieval.",
"exN": "Eine mittelalterliche Festung.",
"pos": "n",
"g": "f"
},
{
"t": "actualmente",
"n": "zurzeit; derzeit (nicht: eigentlich)",
"ex": "Actualmente vivo en Berlín.",
"exN": "Zurzeit wohne ich in Berlin.",
"pos": "other"
},
{
"t": "el escuadrón",
"n": "die Staffel (Militär); die Schwadron",
"ex": "Un escuadrón de aviones.",
"exN": "Eine Fliegerstaffel.",
"pos": "n",
"g": "m"
},
{
"t": "la riqueza",
"n": "der Reichtum",
"ex": "La riqueza del país.",
"exN": "Der Reichtum des Landes.",
"pos": "n",
"g": "f"
},
{
"t": "el visitante / la visitante",
"n": "der Besucher / die Besucherin (m / f)",
"ex": "El museo recibe muchos visitantes.",
"exN": "Das Museum hat viele Besucher.",
"pos": "n"
},
{
"t": "bobo / boba",
"n": "doof; albern (kindisch) (m / f)",
"ex": "No seas bobo.",
"exN": "Sei nicht doof.",
"pos": "adj"
},
{
"t": "la radiación",
"n": "die Strahlung",
"ex": "Radiación solar.",
"exN": "Sonnenstrahlung.",
"pos": "n",
"g": "f"
},
{
"t": "múltiple",
"n": "mehrfach; vielfältig",
"ex": "Respuesta múltiple.",
"exN": "Multiple Choice.",
"pos": "other"
},
{
"t": "navegar",
"n": "segeln; (im Internet) surfen",
"ex": "Navegar por internet.",
"exN": "Im Internet surfen.",
"pos": "v"
},
{
"t": "fiarse",
"n": "vertrauen (auf)",
"ex": "No me fío de él.",
"exN": "Ich traue ihm nicht.",
"pos": "v"
},
{
"t": "la objeción",
"n": "der Einwand",
"ex": "¿Alguna objeción?",
"exN": "Irgendwelche Einwände?",
"pos": "n",
"g": "f"
},
{
"t": "invertir",
"n": "investieren",
"ex": "Invirtió en bolsa.",
"exN": "Er hat an der Börse investiert.",
"pos": "v"
},
{
"t": "el abuso",
"n": "der Missbrauch",
"ex": "Es un abuso.",
"exN": "Das ist eine Unverschämtheit.",
"pos": "n",
"g": "m"
},
{
"t": "constantemente",
"n": "ständig (Adverb)",
"ex": "Me interrumpe constantemente.",
"exN": "Er unterbricht mich ständig.",
"pos": "other"
},
{
"t": "el alivio",
"n": "die Erleichterung",
"ex": "¡Qué alivio!",
"exN": "Was für eine Erleichterung!",
"pos": "n",
"g": "m"
},
{
"t": "la poesía",
"n": "die Poesie; das Gedicht",
"ex": "Escribe poesía.",
"exN": "Sie schreibt Gedichte.",
"pos": "n",
"g": "f"
},
{
"t": "el trauma",
"n": "das Trauma",
"ex": "Superó el trauma.",
"exN": "Er hat das Trauma überwunden.",
"pos": "n",
"g": "m"
},
{
"t": "calcular",
"n": "berechnen; schätzen (überschlagen)",
"ex": "Calcula el total.",
"exN": "Rechne die Summe aus.",
"pos": "v"
},
{
"t": "agregar",
"n": "hinzufügen (Lateinamerika)",
"ex": "Agrega sal.",
"exN": "Füg Salz hinzu.",
"pos": "v"
},
{
"t": "económico / económica",
"n": "wirtschaftlich; günstig (sparsam) (m / f)",
"ex": "Un hotel económico.",
"exN": "Ein günstiges Hotel.",
"pos": "adj"
},
{
"t": "la costilla",
"n": "die Rippe",
"ex": "Se rompió una costilla.",
"exN": "Er hat sich eine Rippe gebrochen.",
"pos": "n",
"g": "f"
},
{
"t": "digital",
"n": "digital",
"ex": "Una cámara digital.",
"exN": "Eine Digitalkamera.",
"pos": "other"
},
{
"t": "el bigote",
"n": "der Schnurrbart",
"ex": "Lleva bigote.",
"exN": "Er trägt Schnurrbart.",
"pos": "n",
"g": "m"
},
{
"t": "la autorización",
"n": "die Genehmigung",
"ex": "Necesitas autorización.",
"exN": "Du brauchst eine Genehmigung.",
"pos": "n",
"g": "f"
},
{
"t": "el freno",
"n": "die Bremse",
"ex": "Pisa el freno.",
"exN": "Tritt auf die Bremse.",
"pos": "n",
"g": "m"
},
{
"t": "emborracharse",
"n": "sich betrinken",
"ex": "Se emborrachó en la fiesta.",
"exN": "Er hat sich auf der Party betrunken.",
"pos": "v"
},
{
"t": "la atmósfera",
"n": "die Atmosphäre (der Erde)",
"ex": "La atmósfera de la Tierra.",
"exN": "Die Erdatmosphäre.",
"pos": "n",
"g": "f"
},
{
"t": "deportivo / deportiva",
"n": "sportlich; Sport- (m / f)",
"ex": "Ropa deportiva.",
"exN": "Sportkleidung.",
"pos": "adj"
},
{
"t": "centrarse",
"n": "sich konzentrieren (auf)",
"ex": "Céntrate en lo importante.",
"exN": "Konzentrier dich auf das Wichtige.",
"pos": "v"
},
{
"t": "invadir",
"n": "einmarschieren; überfallen (ein Land)",
"ex": "Invadieron el país.",
"exN": "Sie marschierten in das Land ein.",
"pos": "v"
},
{
"t": "captar",
"n": "erfassen; kapieren",
"ex": "¿Captas la idea?",
"exN": "Kapierst du?",
"pos": "v"
},
{
"t": "la desaparición",
"n": "das Verschwinden",
"ex": "La desaparición del niño.",
"exN": "Das Verschwinden des Kindes.",
"pos": "n",
"g": "f"
},
{
"t": "protector / protectora",
"n": "schützend (m / f)",
"ex": "Es muy protectora con sus hijos.",
"exN": "Sie beschützt ihre Kinder sehr.",
"pos": "adj"
},
{
"t": "el protector / la protectora",
"n": "der Beschützer / die Beschützerin",
"ex": "Su hermano mayor era su protector.",
"exN": "Ihr großer Bruder war ihr Beschützer.",
"pos": "n"
},
{
"t": "sexto / sexta",
"n": "sechste (m / f)",
"ex": "El sexto piso.",
"exN": "Der sechste Stock.",
"pos": "adj"
},
{
"t": "incapaz",
"n": "unfähig",
"ex": "Es incapaz de mentir.",
"exN": "Er kann nicht lügen.",
"pos": "other"
},
{
"t": "el ataúd",
"n": "der Sarg",
"ex": "Llevaron el ataúd.",
"exN": "Sie trugen den Sarg.",
"pos": "n",
"g": "m"
},
{
"t": "el cachorro / la cachorra",
"n": "der Welpe (m / f)",
"ex": "Un cachorro de labrador.",
"exN": "Ein Labradorwelpe.",
"pos": "n"
},
{
"t": "cálido / cálida",
"n": "warm (Klima, Empfang) (m / f)",
"ex": "Un clima cálido.",
"exN": "Ein warmes Klima.",
"pos": "adj"
},
{
"t": "la creación",
"n": "die Schöpfung; die Schaffung",
"ex": "La creación de empleo.",
"exN": "Die Schaffung von Arbeitsplätzen.",
"pos": "n",
"g": "f"
},
{
"t": "el presentimiento",
"n": "die Vorahnung",
"ex": "Tengo un mal presentimiento.",
"exN": "Ich habe eine schlechte Vorahnung.",
"pos": "n",
"g": "m"
},
{
"t": "el almirante",
"n": "der Admiral",
"ex": "El almirante dio la orden.",
"exN": "Der Admiral gab den Befehl.",
"pos": "n",
"g": "m"
},
{
"t": "la comedia",
"n": "die Komödie",
"ex": "Una comedia romántica.",
"exN": "Eine romantische Komödie.",
"pos": "n",
"g": "f"
},
{
"t": "ebrio / ebria",
"n": "betrunken (förmlich) (m / f)",
"ex": "Conducía ebrio.",
"exN": "Er fuhr betrunken.",
"pos": "adj"
},
{
"t": "evidente",
"n": "offensichtlich (Adjektiv)",
"ex": "Es evidente que miente.",
"exN": "Es ist offensichtlich, dass er lügt.",
"pos": "other"
},
{
"t": "el calcetín",
"n": "die Socke",
"ex": "Un par de calcetines.",
"exN": "Ein Paar Socken.",
"pos": "n",
"g": "m"
},
{
"t": "noviembre",
"n": "November",
"ex": "En noviembre llueve mucho.",
"exN": "Im November regnet es viel.",
"pos": "other"
},
{
"t": "atento / atenta",
"n": "aufmerksam (m / f)",
"ex": "Estad atentos.",
"exN": "Passt auf.",
"pos": "adj"
},
{
"t": "la escritura",
"n": "die Schrift; das Schreiben",
"ex": "La escritura china.",
"exN": "Die chinesische Schrift.",
"pos": "n",
"g": "f"
},
{
"t": "ingresar",
"n": "einzahlen; eingeliefert werden",
"ex": "Lo ingresaron en el hospital.",
"exN": "Er wurde ins Krankenhaus eingeliefert.",
"pos": "v"
},
{
"t": "el admirador / la admiradora",
"n": "der Verehrer / die Verehrerin (m / f)",
"ex": "Tienes un admirador secreto.",
"exN": "Du hast einen heimlichen Verehrer.",
"pos": "n"
},
{
"t": "la mochila",
"n": "der Rucksack",
"ex": "Lleva una mochila.",
"exN": "Er trägt einen Rucksack.",
"pos": "n",
"g": "f"
},
{
"t": "implicar",
"n": "bedeuten (zur Folge haben); mit sich bringen; verwickeln (in etwas)",
"ex": "Esto implica más trabajo.",
"exN": "Das bedeutet mehr Arbeit.",
"pos": "v"
},
{
"t": "repugnante",
"n": "widerlich",
"ex": "Un olor repugnante.",
"exN": "Ein widerlicher Geruch.",
"pos": "other"
},
{
"t": "el licor",
"n": "der Likör; die Spirituose",
"ex": "Un licor de hierbas.",
"exN": "Ein Kräuterlikör.",
"pos": "n",
"g": "m"
},
{
"t": "tolerar",
"n": "tolerieren; vertragen",
"ex": "No tolero la lactosa.",
"exN": "Ich vertrage keine Laktose.",
"pos": "v"
},
{
"t": "la eternidad",
"n": "die Ewigkeit",
"ex": "Tardaste una eternidad.",
"exN": "Du hast eine Ewigkeit gebraucht.",
"pos": "n",
"g": "f"
},
{
"t": "el rancho",
"n": "die Ranch",
"ex": "Un rancho en Texas.",
"exN": "Eine Ranch in Texas.",
"pos": "n",
"g": "m"
},
{
"t": "provenir",
"n": "stammen (aus; Herkunft)",
"ex": "¿De dónde proviene?",
"exN": "Woher stammt es?",
"pos": "v"
},
{
"t": "marrón",
"n": "braun",
"ex": "Zapatos marrones.",
"exN": "Braune Schuhe.",
"pos": "other"
},
{
"t": "el rival / la rival",
"n": "der Rivale / die Rivalin; der Gegner (m / f)",
"ex": "Su eterno rival.",
"exN": "Sein ewiger Rivale.",
"pos": "n"
},
{
"t": "biológico / biológica",
"n": "biologisch; Bio- (m / f)",
"ex": "Productos biológicos.",
"exN": "Bioprodukte.",
"pos": "adj"
},
{
"t": "el ratón",
"n": "die Maus",
"ex": "El gato persigue al ratón.",
"exN": "Die Katze jagt die Maus.",
"pos": "n",
"g": "m"
},
{
"t": "el especialista / la especialista",
"n": "der Spezialist / die Spezialistin; der Facharzt (m / f)",
"ex": "Ve a un especialista.",
"exN": "Geh zu einem Facharzt.",
"pos": "n"
},
{
"t": "global",
"n": "global; Gesamt-",
"ex": "El calentamiento global.",
"exN": "Die globale Erwärmung.",
"pos": "other"
},
{
"t": "manual",
"n": "manuell",
"ex": "Es un trabajo manual.",
"exN": "Es ist eine manuelle Arbeit.",
"pos": "adj"
},
{
"t": "el manual",
"n": "das Handbuch",
"ex": "Lee el manual.",
"exN": "Lies die Anleitung.",
"pos": "n",
"g": "m"
},
{
"t": "ejecutivo / ejecutiva",
"n": "leitend (m / f)",
"ex": "Ocupa un puesto ejecutivo.",
"exN": "Sie hat eine leitende Position.",
"pos": "adj"
},
{
"t": "el ejecutivo / la ejecutiva",
"n": "der Manager / die Managerin",
"ex": "Es ejecutiva de una empresa.",
"exN": "Sie ist Managerin in einer Firma.",
"pos": "n"
},
{
"t": "el águila",
"n": "der Adler",
"ex": "Un águila en el cielo.",
"exN": "Ein Adler am Himmel.",
"pos": "n",
"g": "f"
},
{
"t": "el cuero",
"n": "das Leder",
"ex": "Una chaqueta de cuero.",
"exN": "Eine Lederjacke.",
"pos": "n",
"g": "m"
},
{
"t": "denunciar",
"n": "anzeigen (bei der Polizei)",
"ex": "Denuncié el robo.",
"exN": "Ich habe den Diebstahl angezeigt.",
"pos": "v"
},
{
"t": "el costo",
"n": "die Kosten (Lateinamerika)",
"ex": "El costo de la vida.",
"exN": "Die Lebenshaltungskosten.",
"pos": "n",
"g": "m"
},
{
"t": "marzo",
"n": "März",
"ex": "En marzo llega la primavera.",
"exN": "Im März kommt der Frühling.",
"pos": "other"
},
{
"t": "doblar",
"n": "falten; abbiegen (um die Ecke); synchronisieren (Film)",
"ex": "Dobla la ropa.",
"exN": "Falte die Wäsche.",
"pos": "v"
},
{
"t": "la formación",
"n": "die Ausbildung (Schule, Beruf)",
"ex": "Formación profesional.",
"exN": "Berufsausbildung.",
"pos": "n",
"g": "f"
},
{
"t": "el gatillo",
"n": "der Abzug (Waffe)",
"ex": "Apretó el gatillo.",
"exN": "Er drückte ab.",
"pos": "n",
"g": "m"
},
{
"t": "el azar",
"n": "der Zufall (Glücksspiel); das Schicksal (blinder Zufall)",
"ex": "Al azar.",
"exN": "Zufällig; nach dem Zufallsprinzip.",
"pos": "n",
"g": "m"
},
{
"t": "la soledad",
"n": "die Einsamkeit",
"ex": "Cien años de soledad.",
"exN": "Hundert Jahre Einsamkeit.",
"pos": "n",
"g": "f"
},
{
"t": "la curva",
"n": "die Kurve",
"ex": "Una curva peligrosa.",
"exN": "Eine gefährliche Kurve.",
"pos": "n",
"g": "f"
},
{
"t": "la dignidad",
"n": "die Würde",
"ex": "Con dignidad.",
"exN": "Mit Würde.",
"pos": "n",
"g": "f"
},
{
"t": "el volante",
"n": "das Lenkrad",
"ex": "Agarra el volante.",
"exN": "Halt das Lenkrad fest.",
"pos": "n",
"g": "m"
},
{
"t": "bañarse",
"n": "baden; ein Bad nehmen",
"ex": "Me baño en el mar.",
"exN": "Ich bade im Meer.",
"pos": "v"
},
{
"t": "el certificado",
"n": "die Bescheinigung; das Zertifikat",
"ex": "Un certificado médico.",
"exN": "Ein ärztliches Attest.",
"pos": "n",
"g": "m"
},
{
"t": "chiflado / chiflada",
"n": "verrückt; durchgeknallt (m / f)",
"ex": "Está chiflado.",
"exN": "Er ist durchgeknallt.",
"pos": "adj"
},
{
"t": "generalmente",
"n": "im Allgemeinen; meistens",
"ex": "Generalmente llego a las nueve.",
"exN": "Meistens komme ich um neun.",
"pos": "other"
},
{
"t": "el comercio",
"n": "der Handel; das Geschäft (Laden)",
"ex": "El comercio internacional.",
"exN": "Der internationale Handel.",
"pos": "n",
"g": "m"
},
{
"t": "humilde",
"n": "bescheiden; arm (Herkunft)",
"ex": "Una familia humilde.",
"exN": "Eine einfache Familie.",
"pos": "other"
},
{
"t": "homosexual",
"n": "homosexuell",
"ex": "Una pareja homosexual.",
"exN": "Ein homosexuelles Paar.",
"pos": "other"
},
{
"t": "la administración",
"n": "die Verwaltung",
"ex": "La administración pública.",
"exN": "Die öffentliche Verwaltung.",
"pos": "n",
"g": "f"
},
{
"t": "el margen",
"n": "der Rand (Seite); der Spielraum",
"ex": "Escribe en el margen.",
"exN": "Schreib an den Rand.",
"pos": "n",
"g": "m"
},
{
"t": "inesperado / inesperada",
"n": "unerwartet (m / f)",
"ex": "Una visita inesperada.",
"exN": "Ein unerwarteter Besuch.",
"pos": "adj"
},
{
"t": "el riñón",
"n": "die Niere",
"ex": "Le operaron del riñón.",
"exN": "Er wurde an der Niere operiert.",
"pos": "n",
"g": "m"
},
{
"t": "vulnerable",
"n": "verletzlich; anfällig",
"ex": "Me siento vulnerable.",
"exN": "Ich fühle mich verletzlich.",
"pos": "other"
},
{
"t": "el ídolo",
"n": "das Idol",
"ex": "Es mi ídolo.",
"exN": "Er ist mein Idol.",
"pos": "n",
"g": "m"
},
{
"t": "el centímetro",
"n": "der Zentimeter",
"ex": "Mide dos centímetros.",
"exN": "Es ist zwei Zentimeter lang.",
"pos": "n",
"g": "m"
},
{
"t": "retrasar",
"n": "verzögern; verschieben",
"ex": "Retrasaron el vuelo.",
"exN": "Der Flug wurde verschoben.",
"pos": "v"
},
{
"t": "cooperar",
"n": "zusammenarbeiten; kooperieren",
"ex": "Tienes que cooperar.",
"exN": "Du musst kooperieren.",
"pos": "v"
},
{
"t": "el duelo",
"n": "die Trauer; das Duell",
"ex": "Está de duelo.",
"exN": "Er ist in Trauer.",
"pos": "n",
"g": "m"
},
{
"t": "la plataforma",
"n": "die Plattform; der Bahnsteig (Argentinien)",
"ex": "Una plataforma digital.",
"exN": "Eine digitale Plattform.",
"pos": "n",
"g": "f"
},
{
"t": "el nido",
"n": "das Nest",
"ex": "Un nido de pájaros.",
"exN": "Ein Vogelnest.",
"pos": "n",
"g": "m"
},
{
"t": "la rana",
"n": "der Frosch",
"ex": "Una rana verde.",
"exN": "Ein grüner Frosch.",
"pos": "n",
"g": "f"
},
{
"t": "sobrio / sobria",
"n": "nüchtern (m / f)",
"ex": "Está sobrio.",
"exN": "Er ist nüchtern.",
"pos": "adj"
},
{
"t": "el clan",
"n": "der Clan",
"ex": "El clan familiar.",
"exN": "Der Familienclan.",
"pos": "n",
"g": "m"
},
{
"t": "la mafia",
"n": "die Mafia",
"ex": "La mafia italiana.",
"exN": "Die italienische Mafia.",
"pos": "n",
"g": "f"
},
{
"t": "el radar",
"n": "das Radar",
"ex": "Un radar de velocidad.",
"exN": "Ein Blitzer.",
"pos": "n",
"g": "m"
},
{
"t": "trágico / trágica",
"n": "tragisch (m / f)",
"ex": "Un final trágico.",
"exN": "Ein tragisches Ende.",
"pos": "adj"
},
{
"t": "el bandido / la bandida",
"n": "der Bandit / die Banditin (m / f)",
"ex": "Un bandido famoso.",
"exN": "Ein berühmter Bandit.",
"pos": "n"
},
{
"t": "recorrer",
"n": "durchqueren (ganz bereisen); bereisen; zurücklegen (Strecke)",
"ex": "Recorrimos todo el país.",
"exN": "Wir haben das ganze Land bereist.",
"pos": "v"
},
{
"t": "el pop",
"n": "der Pop",
"ex": "Música pop.",
"exN": "Popmusik.",
"pos": "n",
"g": "m"
},
{
"t": "la siesta",
"n": "der Mittagsschlaf",
"ex": "Me echo la siesta.",
"exN": "Ich mache einen Mittagsschlaf.",
"pos": "n",
"g": "f"
},
{
"t": "el inicio",
"n": "der Anfang; der Start (förmlich)",
"ex": "Pantalla de inicio.",
"exN": "Startbildschirm.",
"pos": "n",
"g": "m"
},
{
"t": "desafiar",
"n": "herausfordern",
"ex": "Me desafió a una carrera.",
"exN": "Er forderte mich zu einem Rennen heraus.",
"pos": "v"
},
{
"t": "vago / vaga",
"n": "faul; vage (m / f)",
"ex": "No seas vago.",
"exN": "Sei nicht so faul.",
"pos": "adj"
},
{
"t": "quinto / quinta",
"n": "fünfte (m / f)",
"ex": "La quinta vez.",
"exN": "Das fünfte Mal.",
"pos": "adj"
},
{
"t": "abusar",
"n": "missbrauchen; ausnutzen (jemanden)",
"ex": "No abuses de su confianza.",
"exN": "Nutz sein Vertrauen nicht aus.",
"pos": "v"
},
{
"t": "la mercancía",
"n": "die Ware",
"ex": "Llegó la mercancía.",
"exN": "Die Ware ist angekommen.",
"pos": "n",
"g": "f"
},
{
"t": "visual",
"n": "visuell",
"ex": "Contacto visual.",
"exN": "Blickkontakt.",
"pos": "other"
},
{
"t": "el tumor",
"n": "der Tumor",
"ex": "Un tumor benigno.",
"exN": "Ein gutartiger Tumor.",
"pos": "n",
"g": "m"
},
{
"t": "la embajada",
"n": "die Botschaft (Gebäude)",
"ex": "La embajada alemana.",
"exN": "Die deutsche Botschaft.",
"pos": "n",
"g": "f"
},
{
"t": "el malentendido",
"n": "das Missverständnis",
"ex": "Fue un malentendido.",
"exN": "Es war ein Missverständnis.",
"pos": "n",
"g": "m"
},
{
"t": "creativo / creativa",
"n": "kreativ (m / f)",
"ex": "Es muy creativa.",
"exN": "Sie ist sehr kreativ.",
"pos": "adj"
},
{
"t": "silencioso / silenciosa",
"n": "leise; schweigsam (m / f)",
"ex": "Un barrio silencioso.",
"exN": "Ein ruhiges Viertel.",
"pos": "adj"
},
{
"t": "la observación",
"n": "die Beobachtung; die Bemerkung (Anmerkung)",
"ex": "Una observación interesante.",
"exN": "Eine interessante Bemerkung.",
"pos": "n",
"g": "f"
},
{
"t": "el coro",
"n": "der Chor",
"ex": "Canta en un coro.",
"exN": "Sie singt in einem Chor.",
"pos": "n",
"g": "m"
}
]
},
{
"id": "freq14",
"name": "Häufigste 2601–2800",
"words": [
{
"t": "el embarazo",
"n": "die Schwangerschaft",
"ex": "Un embarazo sin problemas.",
"exN": "Eine problemlose Schwangerschaft.",
"pos": "n",
"g": "m"
},
{
"t": "la rabia",
"n": "die Wut (Ärger); die Tollwut",
"ex": "¡Qué rabia!",
"exN": "Wie ärgerlich!",
"pos": "n",
"g": "f"
},
{
"t": "el martillo",
"n": "der Hammer",
"ex": "Un martillo y clavos.",
"exN": "Hammer und Nägel.",
"pos": "n",
"g": "m"
},
{
"t": "el desorden",
"n": "die Unordnung",
"ex": "¡Qué desorden!",
"exN": "Was für eine Unordnung!",
"pos": "n",
"g": "m"
},
{
"t": "la galería",
"n": "die Galerie",
"ex": "Una galería de arte.",
"exN": "Eine Kunstgalerie.",
"pos": "n",
"g": "f"
},
{
"t": "el debate",
"n": "die Debatte",
"ex": "Un debate político.",
"exN": "Eine politische Debatte.",
"pos": "n",
"g": "m"
},
{
"t": "el cruce",
"n": "die Kreuzung",
"ex": "Gira en el próximo cruce.",
"exN": "Bieg an der nächsten Kreuzung ab.",
"pos": "n",
"g": "m"
},
{
"t": "dorado / dorada",
"n": "golden (m / f)",
"ex": "Un marco dorado.",
"exN": "Ein goldener Rahmen.",
"pos": "adj"
},
{
"t": "el maletín",
"n": "die Aktentasche",
"ex": "Un maletín de cuero.",
"exN": "Eine Lederaktentasche.",
"pos": "n",
"g": "m"
},
{
"t": "la falda",
"n": "der Rock (Kleidung)",
"ex": "Una falda larga.",
"exN": "Ein langer Rock.",
"pos": "n",
"g": "f"
},
{
"t": "adaptarse",
"n": "sich anpassen",
"ex": "Me adapté rápido.",
"exN": "Ich habe mich schnell angepasst.",
"pos": "v"
},
{
"t": "el fotógrafo / la fotógrafa",
"n": "der Fotograf / die Fotografin (m / f)",
"ex": "Es fotógrafa de bodas.",
"exN": "Sie ist Hochzeitsfotografin.",
"pos": "n"
},
{
"t": "encendido / encendida",
"n": "eingeschaltet; angezündet (m / f)",
"ex": "La luz está encendida.",
"exN": "Das Licht ist an.",
"pos": "adj"
},
{
"t": "la creencia",
"n": "die Überzeugung; der Glaube (an etwas)",
"ex": "Creencias religiosas.",
"exN": "Religiöse Überzeugungen.",
"pos": "n",
"g": "f"
},
{
"t": "la dimensión",
"n": "die Dimension; das Ausmaß",
"ex": "Otra dimensión.",
"exN": "Eine andere Dimension.",
"pos": "n",
"g": "f"
},
{
"t": "correctamente",
"n": "richtig (Adverb); korrekt",
"ex": "Escríbelo correctamente.",
"exN": "Schreib es richtig.",
"pos": "other"
},
{
"t": "detestar",
"n": "verabscheuen",
"ex": "Detesto la mentira.",
"exN": "Ich verabscheue Lügen.",
"pos": "v"
},
{
"t": "atropellar",
"n": "überfahren",
"ex": "Lo atropelló un coche.",
"exN": "Er wurde von einem Auto überfahren.",
"pos": "v"
},
{
"t": "la postal",
"n": "die Postkarte",
"ex": "Te mando una postal.",
"exN": "Ich schicke dir eine Postkarte.",
"pos": "n",
"g": "f"
},
{
"t": "tradicional",
"n": "traditionell",
"ex": "Comida tradicional.",
"exN": "Traditionelles Essen.",
"pos": "other"
},
{
"t": "europeo / europea",
"n": "europäisch (m / f)",
"ex": "La Unión Europea.",
"exN": "Die Europäische Union.",
"pos": "adj"
},
{
"t": "la tapa",
"n": "der Deckel; die Tapa (Häppchen)",
"ex": "Vamos de tapas.",
"exN": "Wir gehen Tapas essen.",
"pos": "n",
"g": "f"
},
{
"t": "masivo / masiva",
"n": "massenhaft; Massen- (m / f)",
"ex": "Una protesta masiva.",
"exN": "Ein Massenprotest.",
"pos": "adj"
},
{
"t": "el apuro",
"n": "die Notlage; die Eile (Lateinamerika)",
"ex": "Estoy en un apuro.",
"exN": "Ich stecke in der Klemme.",
"pos": "n",
"g": "m"
},
{
"t": "la sugerencia",
"n": "der Vorschlag; die Anregung",
"ex": "¿Alguna sugerencia?",
"exN": "Irgendwelche Vorschläge?",
"pos": "n",
"g": "f"
},
{
"t": "la ausencia",
"n": "die Abwesenheit",
"ex": "Durante mi ausencia.",
"exN": "Während meiner Abwesenheit.",
"pos": "n",
"g": "f"
},
{
"t": "transportar",
"n": "transportieren; befördern (Waren, Personen)",
"ex": "Transportan mercancías.",
"exN": "Sie transportieren Waren.",
"pos": "v"
},
{
"t": "diciembre",
"n": "Dezember",
"ex": "Navidad es en diciembre.",
"exN": "Weihnachten ist im Dezember.",
"pos": "other"
},
{
"t": "el barón / la baronesa",
"n": "der Baron / die Baronin (m / f)",
"ex": "El barón vivía en un castillo.",
"exN": "Der Baron lebte in einem Schloss.",
"pos": "n"
},
{
"t": "el bloque",
"n": "der Block",
"ex": "Un bloque de pisos.",
"exN": "Ein Wohnblock.",
"pos": "n",
"g": "m"
},
{
"t": "húmedo / húmeda",
"n": "feucht (m / f)",
"ex": "Un clima húmedo.",
"exN": "Ein feuchtes Klima.",
"pos": "adj"
},
{
"t": "el euro",
"n": "der Euro",
"ex": "Cuesta cinco euros.",
"exN": "Es kostet fünf Euro.",
"pos": "n",
"g": "m"
},
{
"t": "la cerradura",
"n": "das Schloss (Tür)",
"ex": "Cambié la cerradura.",
"exN": "Ich habe das Schloss ausgetauscht.",
"pos": "n",
"g": "f"
},
{
"t": "satisfecho / satisfecha",
"n": "zufrieden; satt (nach dem Essen) (m / f)",
"ex": "Estoy satisfecho con el resultado.",
"exN": "Ich bin mit dem Ergebnis zufrieden.",
"pos": "adj"
},
{
"t": "el susto",
"n": "der Schreck",
"ex": "¡Qué susto!",
"exN": "Was für ein Schreck!",
"pos": "n",
"g": "m"
},
{
"t": "la garantía",
"n": "die Garantie",
"ex": "Tiene dos años de garantía.",
"exN": "Es hat zwei Jahre Garantie.",
"pos": "n",
"g": "f"
},
{
"t": "la paloma",
"n": "die Taube",
"ex": "Una paloma blanca.",
"exN": "Eine weiße Taube.",
"pos": "n",
"g": "f"
},
{
"t": "el tobillo",
"n": "der Knöchel (Fuß)",
"ex": "Me torcí el tobillo.",
"exN": "Ich habe mir den Knöchel verstaucht.",
"pos": "n",
"g": "m"
},
{
"t": "el lavado",
"n": "die Wäsche; das Waschen",
"ex": "Lavado de coches.",
"exN": "Autowäsche.",
"pos": "n",
"g": "m"
},
{
"t": "circular",
"n": "kreisförmig; zirkulieren",
"ex": "Una mesa circular.",
"exN": "Ein runder Tisch.",
"pos": "v"
},
{
"t": "la sirena",
"n": "die Sirene; die Meerjungfrau",
"ex": "Se oyen sirenas.",
"exN": "Man hört Sirenen.",
"pos": "n",
"g": "f"
},
{
"t": "la beca",
"n": "das Stipendium",
"ex": "Consiguió una beca.",
"exN": "Sie hat ein Stipendium bekommen.",
"pos": "n",
"g": "f"
},
{
"t": "humillar",
"n": "demütigen",
"ex": "Me humilló delante de todos.",
"exN": "Er hat mich vor allen gedemütigt.",
"pos": "v"
},
{
"t": "la sábana",
"n": "das Bettlaken",
"ex": "Cambia las sábanas.",
"exN": "Bezieh das Bett neu.",
"pos": "n",
"g": "f"
},
{
"t": "el burro / la burra",
"n": "der Esel (m / f)",
"ex": "Un burro en el campo.",
"exN": "Ein Esel auf dem Feld.",
"pos": "n"
},
{
"t": "el timbre",
"n": "die Klingel",
"ex": "Suena el timbre.",
"exN": "Es klingelt.",
"pos": "n",
"g": "m"
},
{
"t": "explorar",
"n": "erkunden; erforschen",
"ex": "Exploramos la isla.",
"exN": "Wir haben die Insel erkundet.",
"pos": "v"
},
{
"t": "el servidor",
"n": "der Server",
"ex": "El servidor no responde.",
"exN": "Der Server antwortet nicht.",
"pos": "n",
"g": "m"
},
{
"t": "la vena",
"n": "die Vene; die Ader",
"ex": "Le pusieron suero en la vena.",
"exN": "Er bekam eine Infusion.",
"pos": "n",
"g": "f"
},
{
"t": "la hemorragia",
"n": "die Blutung",
"ex": "Una hemorragia interna.",
"exN": "Eine innere Blutung.",
"pos": "n",
"g": "f"
},
{
"t": "histórico / histórica",
"n": "historisch (m / f)",
"ex": "Un momento histórico.",
"exN": "Ein historischer Moment.",
"pos": "adj"
},
{
"t": "la inyección",
"n": "die Spritze; die Injektion",
"ex": "Me pusieron una inyección.",
"exN": "Ich habe eine Spritze bekommen.",
"pos": "n",
"g": "f"
},
{
"t": "la confusión",
"n": "die Verwirrung; die Verwechslung",
"ex": "Hubo una confusión.",
"exN": "Es gab eine Verwechslung.",
"pos": "n",
"g": "f"
},
{
"t": "primario / primaria",
"n": "primär; Grund- (Schule, Farben) (m / f)",
"ex": "La escuela primaria.",
"exN": "Die Grundschule.",
"pos": "adj"
},
{
"t": "vergonzoso / vergonzosa",
"n": "beschämend; schüchtern (schämt sich leicht) (m / f)",
"ex": "Es vergonzoso.",
"exN": "Das ist beschämend.",
"pos": "adj"
},
{
"t": "occidental",
"n": "westlich",
"ex": "Europa occidental.",
"exN": "Westeuropa.",
"pos": "other"
},
{
"t": "la celebración",
"n": "die Feier",
"ex": "Una celebración familiar.",
"exN": "Eine Familienfeier.",
"pos": "n",
"g": "f"
},
{
"t": "el campeonato",
"n": "die Meisterschaft",
"ex": "Ganaron el campeonato.",
"exN": "Sie haben die Meisterschaft gewonnen.",
"pos": "n",
"g": "m"
},
{
"t": "proporcionar",
"n": "bereitstellen; liefern (Daten, Mittel)",
"ex": "Nos proporcionaron comida.",
"exN": "Sie haben uns mit Essen versorgt.",
"pos": "v"
},
{
"t": "amoroso / amorosa",
"n": "liebevoll (Person); Liebes- (Leben, Beziehung) (m / f)",
"ex": "Una carta amorosa.",
"exN": "Ein Liebesbrief.",
"pos": "adj"
},
{
"t": "apagado / apagada",
"n": "ausgeschaltet; matt (m / f)",
"ex": "El móvil está apagado.",
"exN": "Das Handy ist aus.",
"pos": "adj"
},
{
"t": "el hueco",
"n": "die Lücke; das Loch (hohle Stelle); der Hohlraum",
"ex": "Hay un hueco en la pared.",
"exN": "In der Wand ist ein Loch.",
"pos": "n",
"g": "m"
},
{
"t": "la goma",
"n": "das Gummi; der Radiergummi",
"ex": "Una goma de borrar.",
"exN": "Ein Radiergummi.",
"pos": "n",
"g": "f"
},
{
"t": "la propina",
"n": "das Trinkgeld",
"ex": "Deja una propina.",
"exN": "Gib Trinkgeld.",
"pos": "n",
"g": "f"
},
{
"t": "gobernar",
"n": "regieren",
"ex": "Gobierna el país desde hace años.",
"exN": "Er regiert das Land seit Jahren.",
"pos": "v"
},
{
"t": "la república",
"n": "die Republik",
"ex": "La República Dominicana.",
"exN": "Die Dominikanische Republik.",
"pos": "n",
"g": "f"
},
{
"t": "el menú",
"n": "das Menü; die Speisekarte",
"ex": "El menú del día.",
"exN": "Das Tagesmenü.",
"pos": "n",
"g": "m"
},
{
"t": "la matrícula",
"n": "das Kennzeichen; die Einschreibung",
"ex": "Apunta la matrícula.",
"exN": "Notier das Kennzeichen.",
"pos": "n",
"g": "f"
},
{
"t": "ácido / ácida",
"n": "sauer (chemisch) (m / f)",
"ex": "Lluvia ácida.",
"exN": "Saurer Regen.",
"pos": "adj"
},
{
"t": "el ácido",
"n": "die Säure",
"ex": "El ácido quema la piel.",
"exN": "Die Säure verätzt die Haut.",
"pos": "n",
"g": "m"
},
{
"t": "combatir",
"n": "bekämpfen",
"ex": "Combatir el cambio climático.",
"exN": "Den Klimawandel bekämpfen.",
"pos": "v"
},
{
"t": "el tenis",
"n": "das Tennis",
"ex": "Juega al tenis.",
"exN": "Er spielt Tennis.",
"pos": "n",
"g": "m"
},
{
"t": "la cifra",
"n": "die Zahl (Statistik, Betrag); die Ziffer",
"ex": "Cifras oficiales.",
"exN": "Offizielle Zahlen.",
"pos": "n",
"g": "f"
},
{
"t": "el cálculo",
"n": "die Berechnung",
"ex": "Hice mal el cálculo.",
"exN": "Ich habe mich verrechnet.",
"pos": "n",
"g": "m"
},
{
"t": "acosar",
"n": "belästigen; bedrängen",
"ex": "La acosaba en el trabajo.",
"exN": "Er belästigte sie bei der Arbeit.",
"pos": "v"
},
{
"t": "la burbuja",
"n": "die Blase (Seife, Luft)",
"ex": "Burbujas de jabón.",
"exN": "Seifenblasen.",
"pos": "n",
"g": "f"
},
{
"t": "los modales",
"n": "die Manieren",
"ex": "¡Qué malos modales!",
"exN": "Was für schlechte Manieren!",
"pos": "n",
"g": "m"
},
{
"t": "la edición",
"n": "die Ausgabe (Buch); die Bearbeitung",
"ex": "La primera edición.",
"exN": "Die Erstausgabe.",
"pos": "n",
"g": "f"
},
{
"t": "el fugitivo / la fugitiva",
"n": "der Flüchtige / die Flüchtige (m / f)",
"ex": "Buscan al fugitivo.",
"exN": "Sie suchen den Flüchtigen.",
"pos": "n"
},
{
"t": "la consulta",
"n": "die Sprechstunde; die Anfrage",
"ex": "Tengo consulta con el médico.",
"exN": "Ich habe einen Arzttermin.",
"pos": "n",
"g": "f"
},
{
"t": "la orilla",
"n": "das Ufer",
"ex": "En la orilla del río.",
"exN": "Am Flussufer.",
"pos": "n",
"g": "f"
},
{
"t": "el telegrama",
"n": "das Telegramm",
"ex": "Recibió un telegrama.",
"exN": "Er erhielt ein Telegramm.",
"pos": "n",
"g": "m"
},
{
"t": "norteamericano / norteamericana",
"n": "nordamerikanisch; US-amerikanisch (m / f)",
"ex": "Un turista norteamericano.",
"exN": "Ein US-amerikanischer Tourist.",
"pos": "adj"
},
{
"t": "la cosecha",
"n": "die Ernte",
"ex": "La cosecha de uva.",
"exN": "Die Weinlese.",
"pos": "n",
"g": "f"
},
{
"t": "reclamar",
"n": "reklamieren; fordern (Anspruch erheben)",
"ex": "Reclamé el dinero.",
"exN": "Ich habe das Geld zurückgefordert.",
"pos": "v"
},
{
"t": "graduarse",
"n": "einen Abschluss machen",
"ex": "Se graduó en junio.",
"exN": "Er hat im Juni seinen Abschluss gemacht.",
"pos": "v"
},
{
"t": "consultar",
"n": "nachschlagen; um Rat fragen",
"ex": "Consulta el diccionario.",
"exN": "Schlag im Wörterbuch nach.",
"pos": "v"
},
{
"t": "seriamente",
"n": "ernsthaft",
"ex": "Hablemos seriamente.",
"exN": "Lass uns ernsthaft reden.",
"pos": "other"
},
{
"t": "la avenida",
"n": "die Allee; die breite Straße",
"ex": "Vivo en la avenida principal.",
"exN": "Ich wohne an der Hauptstraße.",
"pos": "n",
"g": "f"
},
{
"t": "el dentista / la dentista",
"n": "der Zahnarzt / die Zahnärztin (m / f)",
"ex": "Tengo cita con el dentista.",
"exN": "Ich habe einen Zahnarzttermin.",
"pos": "n"
},
{
"t": "generar",
"n": "erzeugen",
"ex": "Genera mucha energía.",
"exN": "Es erzeugt viel Energie.",
"pos": "v"
},
{
"t": "despegar",
"n": "abheben (Flugzeug); starten (Flugzeug)",
"ex": "El avión despega a las diez.",
"exN": "Das Flugzeug startet um zehn.",
"pos": "v"
},
{
"t": "infinito / infinita",
"n": "unendlich (m / f)",
"ex": "Un amor infinito.",
"exN": "Eine unendliche Liebe.",
"pos": "adj"
},
{
"t": "constar",
"n": "feststehen; bestehen (aus)",
"ex": "Que conste que te avisé.",
"exN": "Nur damit es klar ist: Ich habe dich gewarnt.",
"pos": "v"
},
{
"t": "condenar",
"n": "verurteilen",
"ex": "Lo condenaron a prisión.",
"exN": "Er wurde zu einer Haftstrafe verurteilt.",
"pos": "v"
},
{
"t": "prever",
"n": "vorhersehen",
"ex": "No lo podíamos prever.",
"exN": "Das konnten wir nicht vorhersehen.",
"pos": "v"
},
{
"t": "el consuelo",
"n": "der Trost",
"ex": "Es un consuelo.",
"exN": "Das ist ein Trost.",
"pos": "n",
"g": "m"
},
{
"t": "repartir",
"n": "verteilen; austragen",
"ex": "Reparte las cartas.",
"exN": "Teil die Karten aus.",
"pos": "v"
},
{
"t": "inclinarse",
"n": "sich neigen; sich bücken (vorbeugen)",
"ex": "Se inclinó hacia adelante.",
"exN": "Er beugte sich vor.",
"pos": "v"
},
{
"t": "dramático / dramática",
"n": "dramatisch (m / f)",
"ex": "No seas tan dramático.",
"exN": "Sei nicht so dramatisch.",
"pos": "adj"
},
{
"t": "terriblemente",
"n": "schrecklich (Adverb)",
"ex": "Lo siento terriblemente.",
"exN": "Es tut mir schrecklich leid.",
"pos": "other"
},
{
"t": "el barril",
"n": "das Fass",
"ex": "Un barril de cerveza.",
"exN": "Ein Bierfass.",
"pos": "n",
"g": "m"
},
{
"t": "el volumen",
"n": "die Lautstärke; der Band (Buch)",
"ex": "Baja el volumen.",
"exN": "Mach leiser.",
"pos": "n",
"g": "m"
},
{
"t": "el contenido",
"n": "der Inhalt",
"ex": "El contenido de la caja.",
"exN": "Der Inhalt der Kiste.",
"pos": "n",
"g": "m"
},
{
"t": "el obstáculo",
"n": "das Hindernis",
"ex": "Superó todos los obstáculos.",
"exN": "Er überwand alle Hindernisse.",
"pos": "n",
"g": "m"
},
{
"t": "el aficionado / la aficionada",
"n": "der Fan (Anhänger); der Amateur (Hobby) (m / f)",
"ex": "Es aficionado al teatro.",
"exN": "Er ist Theaterliebhaber.",
"pos": "n"
},
{
"t": "cuestionar",
"n": "infrage stellen",
"ex": "No cuestiones mis decisiones.",
"exN": "Stell meine Entscheidungen nicht infrage.",
"pos": "v"
},
{
"t": "judicial",
"n": "gerichtlich; Justiz-",
"ex": "Una orden judicial.",
"exN": "Ein richterlicher Beschluss.",
"pos": "other"
},
{
"t": "enero",
"n": "Januar",
"ex": "El uno de enero.",
"exN": "Der erste Januar.",
"pos": "other"
},
{
"t": "retirado / retirada",
"n": "im Ruhestand; abgelegen (Ort) (m / f)",
"ex": "Un profesor retirado.",
"exN": "Ein pensionierter Lehrer.",
"pos": "adj"
},
{
"t": "el sensor",
"n": "der Sensor",
"ex": "Un sensor de movimiento.",
"exN": "Ein Bewegungsmelder.",
"pos": "n",
"g": "m"
},
{
"t": "espectacular",
"n": "spektakulär",
"ex": "Una vista espectacular.",
"exN": "Eine spektakuläre Aussicht.",
"pos": "v"
},
{
"t": "estrellarse",
"n": "zerschellen; abstürzen; gegen etw. prallen",
"ex": "El avión se estrelló.",
"exN": "Das Flugzeug ist abgestürzt.",
"pos": "v"
},
{
"t": "el defecto",
"n": "der Defekt; die Schwäche (Eigenschaft)",
"ex": "Todos tenemos defectos.",
"exN": "Wir alle haben Fehler.",
"pos": "n",
"g": "m"
},
{
"t": "el choque",
"n": "der Zusammenstoß; der Schock",
"ex": "Un choque frontal.",
"exN": "Ein Frontalzusammenstoß.",
"pos": "n",
"g": "m"
},
{
"t": "el obrero / la obrera",
"n": "der Arbeiter / die Arbeiterin (Fabrik, Bau) (m / f)",
"ex": "Los obreros construyen el puente.",
"exN": "Die Arbeiter bauen die Brücke.",
"pos": "n"
},
{
"t": "comentar",
"n": "kommentieren; erwähnen (eine Bemerkung machen)",
"ex": "Me comentó que se mudaba.",
"exN": "Er erwähnte, dass er umzieht.",
"pos": "v"
},
{
"t": "la cadera",
"n": "die Hüfte",
"ex": "Me duele la cadera.",
"exN": "Mir tut die Hüfte weh.",
"pos": "n",
"g": "f"
},
{
"t": "la sierra",
"n": "die Säge; das Gebirge (Bergkette)",
"ex": "La Sierra Nevada.",
"exN": "Die Sierra Nevada.",
"pos": "n",
"g": "f"
},
{
"t": "la hembra",
"n": "das Weibchen",
"ex": "Es una hembra.",
"exN": "Es ist ein Weibchen.",
"pos": "n",
"g": "f"
},
{
"t": "justificar",
"n": "rechtfertigen",
"ex": "Nada justifica la violencia.",
"exN": "Nichts rechtfertigt Gewalt.",
"pos": "v"
},
{
"t": "regular",
"n": "regulieren; normal (gleichmäßig); mittelmäßig",
"ex": "¿Qué tal? —Regular.",
"exN": "Wie geht's? — Geht so.",
"pos": "v"
},
{
"t": "alcohólico / alcohólica",
"n": "alkoholisch (m / f)",
"ex": "Bebidas alcohólicas.",
"exN": "Alkoholische Getränke.",
"pos": "adj"
},
{
"t": "el alcohólico / la alcohólica",
"n": "der Alkoholiker / die Alkoholikerin",
"ex": "Su padre era un alcohólico.",
"exN": "Sein Vater war Alkoholiker.",
"pos": "n"
},
{
"t": "la vaca",
"n": "die Kuh",
"ex": "Leche de vaca.",
"exN": "Kuhmilch.",
"pos": "n",
"g": "f"
},
{
"t": "conquistar",
"n": "erobern",
"ex": "Conquistó su corazón.",
"exN": "Er eroberte ihr Herz.",
"pos": "v"
},
{
"t": "el respiro",
"n": "die Atempause; die Verschnaufpause",
"ex": "Necesito un respiro.",
"exN": "Ich brauche eine Verschnaufpause.",
"pos": "n",
"g": "m"
},
{
"t": "la bañera",
"n": "die Badewanne",
"ex": "Llena la bañera.",
"exN": "Lass die Badewanne volllaufen.",
"pos": "n",
"g": "f"
},
{
"t": "aterrorizar",
"n": "in Angst versetzen; terrorisieren",
"ex": "Aterroriza al barrio.",
"exN": "Er terrorisiert das Viertel.",
"pos": "v"
},
{
"t": "sacudir",
"n": "schütteln; ausschütteln",
"ex": "Sacude la alfombra.",
"exN": "Schüttel den Teppich aus.",
"pos": "v"
},
{
"t": "la táctica",
"n": "die Taktik",
"ex": "Cambiamos de táctica.",
"exN": "Wir ändern die Taktik.",
"pos": "n",
"g": "f"
},
{
"t": "la seda",
"n": "die Seide",
"ex": "Una blusa de seda.",
"exN": "Eine Seidenbluse.",
"pos": "n",
"g": "f"
},
{
"t": "el taco",
"n": "der Taco; (Spanien) das Schimpfwort",
"ex": "Tacos de pollo.",
"exN": "Hähnchen-Tacos.",
"pos": "n",
"g": "m"
},
{
"t": "el canalla",
"n": "der Schuft",
"ex": "¡Eres un canalla!",
"exN": "Du bist ein Schuft!",
"pos": "n",
"g": "m"
},
{
"t": "legítimo / legítima",
"n": "rechtmäßig; echt (kein Nachgemachtes) (m / f)",
"ex": "El dueño legítimo.",
"exN": "Der rechtmäßige Besitzer.",
"pos": "adj"
},
{
"t": "incorrecto / incorrecta",
"n": "falsch (fehlerhaft); inkorrekt (m / f)",
"ex": "La respuesta es incorrecta.",
"exN": "Die Antwort ist falsch.",
"pos": "adj"
},
{
"t": "la danza",
"n": "der Tanz (Kunst)",
"ex": "Danza contemporánea.",
"exN": "Zeitgenössischer Tanz.",
"pos": "n",
"g": "f"
},
{
"t": "confidencial",
"n": "vertraulich",
"ex": "Información confidencial.",
"exN": "Vertrauliche Informationen.",
"pos": "other"
},
{
"t": "flotar",
"n": "schwimmen (auf dem Wasser); schweben",
"ex": "La madera flota.",
"exN": "Holz schwimmt.",
"pos": "v"
},
{
"t": "precisar",
"n": "präzisieren; benötigen",
"ex": "Precisamos más ayuda.",
"exN": "Wir benötigen mehr Hilfe.",
"pos": "v"
},
{
"t": "citar",
"n": "zitieren; vorladen",
"ex": "Citó a Cervantes.",
"exN": "Er zitierte Cervantes.",
"pos": "v"
},
{
"t": "musulmán / musulmana",
"n": "muslimisch (m / f)",
"ex": "Una familia musulmana.",
"exN": "Eine muslimische Familie.",
"pos": "adj"
},
{
"t": "el musulmán / la musulmana",
"n": "der Muslim / die Muslimin",
"ex": "Los musulmanes rezan en la mezquita.",
"exN": "Die Muslime beten in der Moschee.",
"pos": "n"
},
{
"t": "la agresión",
"n": "die Aggression; der tätliche Angriff",
"ex": "Sufrió una agresión.",
"exN": "Er wurde angegriffen.",
"pos": "n",
"g": "f"
},
{
"t": "la secuencia",
"n": "die Abfolge; die Sequenz",
"ex": "Una secuencia de números.",
"exN": "Eine Zahlenfolge.",
"pos": "n",
"g": "f"
},
{
"t": "la disposición",
"n": "die Verfügung; die Anordnung",
"ex": "Estoy a tu disposición.",
"exN": "Ich stehe dir zur Verfügung.",
"pos": "n",
"g": "f"
},
{
"t": "la distracción",
"n": "die Ablenkung; die Unachtsamkeit",
"ex": "Fue una distracción.",
"exN": "Es war ein Moment der Unachtsamkeit.",
"pos": "n",
"g": "f"
},
{
"t": "la privacidad",
"n": "die Privatsphäre",
"ex": "Respeta mi privacidad.",
"exN": "Respektiere meine Privatsphäre.",
"pos": "n",
"g": "f"
},
{
"t": "el balón",
"n": "der Ball (Sport)",
"ex": "Pasa el balón.",
"exN": "Gib den Ball ab.",
"pos": "n",
"g": "m"
},
{
"t": "el apetito",
"n": "der Appetit",
"ex": "¡Buen apetito!",
"exN": "Guten Appetit!",
"pos": "n",
"g": "m"
},
{
"t": "la partícula",
"n": "das Teilchen",
"ex": "Partículas de polvo.",
"exN": "Staubteilchen.",
"pos": "n",
"g": "f"
},
{
"t": "la tela",
"n": "der Stoff (Textil)",
"ex": "Una tela de algodón.",
"exN": "Ein Baumwollstoff.",
"pos": "n",
"g": "f"
},
{
"t": "la recuperación",
"n": "die Erholung (nach Krankheit, Krise); die Genesung",
"ex": "Una recuperación rápida.",
"exN": "Eine schnelle Genesung.",
"pos": "n",
"g": "f"
},
{
"t": "el paro",
"n": "die Arbeitslosigkeit (Spanien); der Streik (Arbeitsniederlegung)",
"ex": "Estoy en el paro.",
"exN": "Ich bin arbeitslos.",
"pos": "n",
"g": "m"
},
{
"t": "arrogante",
"n": "arrogant",
"ex": "Es muy arrogante.",
"exN": "Er ist sehr arrogant.",
"pos": "other"
},
{
"t": "la perla",
"n": "die Perle",
"ex": "Un collar de perlas.",
"exN": "Eine Perlenkette.",
"pos": "n",
"g": "f"
},
{
"t": "afortunadamente",
"n": "glücklicherweise",
"ex": "Afortunadamente, nadie se hizo daño.",
"exN": "Glücklicherweise hat sich niemand verletzt.",
"pos": "other"
},
{
"t": "la linterna",
"n": "die Taschenlampe",
"ex": "Trae una linterna.",
"exN": "Bring eine Taschenlampe mit.",
"pos": "n",
"g": "f"
},
{
"t": "la miseria",
"n": "das Elend; der Hungerlohn",
"ex": "Viven en la miseria.",
"exN": "Sie leben im Elend.",
"pos": "n",
"g": "f"
},
{
"t": "honorable",
"n": "ehrenwert",
"ex": "Un hombre honorable.",
"exN": "Ein ehrenwerter Mann.",
"pos": "other"
},
{
"t": "el litro",
"n": "der Liter",
"ex": "Un litro de leche.",
"exN": "Ein Liter Milch.",
"pos": "n",
"g": "m"
},
{
"t": "la talla",
"n": "die Größe (Kleidung)",
"ex": "¿Qué talla usas?",
"exN": "Welche Größe hast du?",
"pos": "n",
"g": "f"
},
{
"t": "el pañal",
"n": "die Windel",
"ex": "Cambia el pañal al bebé.",
"exN": "Wickel das Baby.",
"pos": "n",
"g": "m"
},
{
"t": "la mejora",
"n": "die Verbesserung",
"ex": "Hay una mejora.",
"exN": "Es gibt eine Verbesserung.",
"pos": "n",
"g": "f"
},
{
"t": "estricto / estricta",
"n": "streng (mit Regeln) (m / f)",
"ex": "Una profesora estricta.",
"exN": "Eine strenge Lehrerin.",
"pos": "adj"
},
{
"t": "la audición",
"n": "das Vorsingen; das Casting; das Gehör (Fachwort)",
"ex": "Tengo una audición mañana.",
"exN": "Ich habe morgen ein Vorsprechen.",
"pos": "n",
"g": "f"
},
{
"t": "latir",
"n": "schlagen (Herz)",
"ex": "Me late el corazón muy fuerte.",
"exN": "Mein Herz schlägt sehr stark.",
"pos": "v"
},
{
"t": "la renuncia",
"n": "der Rücktritt; die Kündigung",
"ex": "Presentó su renuncia.",
"exN": "Er reichte seinen Rücktritt ein.",
"pos": "n",
"g": "f"
},
{
"t": "la rehabilitación",
"n": "die Reha; die Sanierung",
"ex": "Está en rehabilitación.",
"exN": "Er ist in der Reha.",
"pos": "n",
"g": "f"
},
{
"t": "el polo",
"n": "der Pol; das Poloshirt",
"ex": "El Polo Norte.",
"exN": "Der Nordpol.",
"pos": "n",
"g": "m"
},
{
"t": "el fracasado / la fracasada",
"n": "der Versager / die Versagerin (m / f)",
"ex": "No eres un fracasado.",
"exN": "Du bist kein Versager.",
"pos": "n"
},
{
"t": "el ascenso",
"n": "die Beförderung; der Aufstieg",
"ex": "Le dieron un ascenso.",
"exN": "Er wurde befördert.",
"pos": "n",
"g": "m"
},
{
"t": "la ficha",
"n": "die Spielmarke; die Karteikarte",
"ex": "Rellena la ficha.",
"exN": "Füll das Formular aus.",
"pos": "n",
"g": "f"
},
{
"t": "el neumático",
"n": "der Reifen",
"ex": "Un neumático pinchado.",
"exN": "Ein platter Reifen.",
"pos": "n",
"g": "m"
},
{
"t": "el explorador / la exploradora",
"n": "der Entdecker; der Pfadfinder (m / f)",
"ex": "Un explorador famoso.",
"exN": "Ein berühmter Entdecker.",
"pos": "n"
},
{
"t": "la chimenea",
"n": "der Kamin; der Schornstein",
"ex": "Encendimos la chimenea.",
"exN": "Wir haben den Kamin angezündet.",
"pos": "n",
"g": "f"
},
{
"t": "asegurado / asegurada",
"n": "versichert; gesichert (m / f)",
"ex": "El coche está asegurado.",
"exN": "Das Auto ist versichert.",
"pos": "adj"
},
{
"t": "el portero / la portera",
"n": "der Torwart; der Pförtner (m / f)",
"ex": "El portero paró el penalti.",
"exN": "Der Torwart hielt den Elfmeter.",
"pos": "n"
},
{
"t": "la brigada",
"n": "die Brigade; der Trupp",
"ex": "La brigada antidroga.",
"exN": "Die Drogenfahndung.",
"pos": "n",
"g": "f"
},
{
"t": "la asistencia",
"n": "die Teilnahme; die Hilfe (Unterstützung)",
"ex": "Asistencia técnica.",
"exN": "Technischer Support.",
"pos": "n",
"g": "f"
},
{
"t": "definitivo / definitiva",
"n": "endgültig (Adjektiv) (m / f)",
"ex": "Es la versión definitiva.",
"exN": "Es ist die endgültige Version.",
"pos": "adj"
},
{
"t": "el nudo",
"n": "der Knoten",
"ex": "Hazle un nudo.",
"exN": "Mach einen Knoten hinein.",
"pos": "n",
"g": "m"
},
{
"t": "la fractura",
"n": "der Bruch (Knochen)",
"ex": "Una fractura de brazo.",
"exN": "Ein Armbruch.",
"pos": "n",
"g": "f"
},
{
"t": "reservado / reservada",
"n": "zurückhaltend; reserviert (m / f)",
"ex": "Esta mesa está reservada.",
"exN": "Dieser Tisch ist reserviert.",
"pos": "adj"
},
{
"t": "previo / previa",
"n": "vorherig (m / f)",
"ex": "Sin aviso previo.",
"exN": "Ohne Vorankündigung.",
"pos": "adj"
},
{
"t": "ingenuo / ingenua",
"n": "naiv (m / f)",
"ex": "No seas ingenuo.",
"exN": "Sei nicht naiv.",
"pos": "adj"
},
{
"t": "la lotería",
"n": "die Lotterie; das Lotto",
"ex": "Le tocó la lotería.",
"exN": "Er hat im Lotto gewonnen.",
"pos": "n",
"g": "f"
},
{
"t": "la bondad",
"n": "die Güte; die Freundlichkeit",
"ex": "Gracias por su bondad.",
"exN": "Danke für Ihre Freundlichkeit.",
"pos": "n",
"g": "f"
},
{
"t": "chupar",
"n": "lutschen; saugen",
"ex": "El bebé se chupa el dedo.",
"exN": "Das Baby lutscht am Daumen.",
"pos": "v"
},
{
"t": "el pantano",
"n": "der Sumpf; der Stausee",
"ex": "Un pantano lleno de mosquitos.",
"exN": "Ein Sumpf voller Mücken.",
"pos": "n",
"g": "m"
},
{
"t": "la herencia",
"n": "das Erbe; die Erbschaft",
"ex": "Recibió una herencia.",
"exN": "Er hat eine Erbschaft gemacht.",
"pos": "n",
"g": "f"
},
{
"t": "cuadrado / cuadrada",
"n": "quadratisch (m / f)",
"ex": "Una mesa cuadrada.",
"exN": "Ein quadratischer Tisch.",
"pos": "adj"
},
{
"t": "el cuadrado",
"n": "das Quadrat",
"ex": "Dibuja un cuadrado en el papel.",
"exN": "Zeichne ein Quadrat auf das Papier.",
"pos": "n",
"g": "m"
},
{
"t": "en vano",
"n": "vergeblich",
"ex": "Todo fue en vano.",
"exN": "Alles war vergeblich.",
"pos": "other"
},
{
"t": "la patria",
"n": "das Vaterland; die Heimat",
"ex": "Volvió a su patria.",
"exN": "Er kehrte in seine Heimat zurück.",
"pos": "n",
"g": "f"
},
{
"t": "la negociación",
"n": "die Verhandlung",
"ex": "Las negociaciones siguen.",
"exN": "Die Verhandlungen gehen weiter.",
"pos": "n",
"g": "f"
},
{
"t": "esencial",
"n": "wesentlich; unentbehrlich",
"ex": "Es esencial.",
"exN": "Es ist unerlässlich.",
"pos": "other"
},
{
"t": "criticar",
"n": "kritisieren",
"ex": "Siempre me critica.",
"exN": "Er kritisiert mich immer.",
"pos": "v"
},
{
"t": "excitante",
"n": "aufregend; erregend",
"ex": "Una aventura excitante.",
"exN": "Ein aufregendes Abenteuer.",
"pos": "other"
},
{
"t": "la liberación",
"n": "die Befreiung",
"ex": "La liberación de los presos.",
"exN": "Die Freilassung der Gefangenen.",
"pos": "n",
"g": "f"
},
{
"t": "rayar",
"n": "zerkratzen",
"ex": "Rayaste el coche.",
"exN": "Du hast das Auto zerkratzt.",
"pos": "v"
},
{
"t": "bancario / bancaria",
"n": "Bank- (m / f)",
"ex": "Una cuenta bancaria.",
"exN": "Ein Bankkonto.",
"pos": "adj"
},
{
"t": "ascender",
"n": "aufsteigen; befördern (im Beruf)",
"ex": "Lo ascendieron a jefe.",
"exN": "Er wurde zum Chef befördert.",
"pos": "v"
},
{
"t": "pararse",
"n": "stehen bleiben (kurzes Wort); (Lateinamerika) aufstehen",
"ex": "Párate derecho.",
"exN": "Steh gerade.",
"pos": "v"
}
]
},
{
"id": "freq15",
"name": "Häufigste 2801–3000",
"words": [
{
"t": "la derrota",
"n": "die Niederlage",
"ex": "Una derrota dolorosa.",
"exN": "Eine schmerzhafte Niederlage.",
"pos": "n",
"g": "f"
},
{
"t": "necesariamente",
"n": "zwangsläufig; unbedingt",
"ex": "No necesariamente.",
"exN": "Nicht unbedingt.",
"pos": "other"
},
{
"t": "el torneo",
"n": "das Turnier",
"ex": "Un torneo de tenis.",
"exN": "Ein Tennisturnier.",
"pos": "n",
"g": "m"
},
{
"t": "torpe",
"n": "ungeschickt; tollpatschig",
"ex": "¡Qué torpe soy!",
"exN": "Bin ich ungeschickt!",
"pos": "other"
},
{
"t": "el hacha",
"n": "die Axt",
"ex": "Cortó la leña con un hacha.",
"exN": "Er hackte das Holz mit einer Axt.",
"pos": "n",
"g": "f"
},
{
"t": "sereno / serena",
"n": "gelassen; ruhig (innerlich) (m / f)",
"ex": "Mantente sereno.",
"exN": "Bleib gelassen.",
"pos": "adj"
},
{
"t": "amplio / amplia",
"n": "weit; geräumig (m / f)",
"ex": "Una habitación amplia.",
"exN": "Ein geräumiges Zimmer.",
"pos": "adj"
},
{
"t": "estándar",
"n": "Standard-; üblich (genormt)",
"ex": "Un tamaño estándar.",
"exN": "Eine Standardgröße.",
"pos": "v"
},
{
"t": "el anfitrión / la anfitriona",
"n": "der Gastgeber / die Gastgeberin (m / f)",
"ex": "Una anfitriona perfecta.",
"exN": "Eine perfekte Gastgeberin.",
"pos": "n"
},
{
"t": "entusiasmar",
"n": "begeistern (jemanden)",
"ex": "La idea me entusiasma.",
"exN": "Die Idee begeistert mich.",
"pos": "v"
},
{
"t": "cómico / cómica",
"n": "komisch; lustig (zum Lachen) (m / f)",
"ex": "Una situación cómica.",
"exN": "Eine komische Situation.",
"pos": "adj"
},
{
"t": "la misa",
"n": "die Messe (Gottesdienst)",
"ex": "Van a misa los domingos.",
"exN": "Sie gehen sonntags in die Messe.",
"pos": "n",
"g": "f"
},
{
"t": "el gen",
"n": "das Gen",
"ex": "Está en los genes.",
"exN": "Das liegt in den Genen.",
"pos": "n",
"g": "m"
},
{
"t": "la manga",
"n": "der Ärmel",
"ex": "Una camisa de manga corta.",
"exN": "Ein kurzärmeliges Hemd.",
"pos": "n",
"g": "f"
},
{
"t": "prender",
"n": "anzünden; (Lateinamerika) einschalten",
"ex": "Prende la luz.",
"exN": "Mach das Licht an.",
"pos": "v"
},
{
"t": "el rincón",
"n": "die Ecke (innen)",
"ex": "En un rincón de la sala.",
"exN": "In einer Ecke des Raumes.",
"pos": "n",
"g": "m"
},
{
"t": "la ópera",
"n": "die Oper",
"ex": "Fuimos a la ópera.",
"exN": "Wir gingen in die Oper.",
"pos": "n",
"g": "f"
},
{
"t": "la mejilla",
"n": "die Wange",
"ex": "Un beso en la mejilla.",
"exN": "Ein Kuss auf die Wange.",
"pos": "n",
"g": "f"
},
{
"t": "pálido / pálida",
"n": "blass (m / f)",
"ex": "Estás muy pálido.",
"exN": "Du bist sehr blass.",
"pos": "adj"
},
{
"t": "paranoico / paranoica",
"n": "paranoid (m / f)",
"ex": "No seas paranoico.",
"exN": "Sei nicht paranoid.",
"pos": "adj"
},
{
"t": "el equilibrio",
"n": "das Gleichgewicht",
"ex": "Perdió el equilibrio.",
"exN": "Er verlor das Gleichgewicht.",
"pos": "n",
"g": "m"
},
{
"t": "el afecto",
"n": "die Zuneigung (Gefühl für jemanden)",
"ex": "Con mucho afecto.",
"exN": "Mit viel Zuneigung.",
"pos": "n",
"g": "m"
},
{
"t": "la certeza",
"n": "die Gewissheit",
"ex": "Lo sé con certeza.",
"exN": "Ich weiß es mit Gewissheit.",
"pos": "n",
"g": "f"
},
{
"t": "ardiente",
"n": "brennend; glühend",
"ex": "Un deseo ardiente.",
"exN": "Ein brennender Wunsch.",
"pos": "other"
},
{
"t": "la barrera",
"n": "die Schranke; die Barriere",
"ex": "La barrera del idioma.",
"exN": "Die Sprachbarriere.",
"pos": "n",
"g": "f"
},
{
"t": "la bodega",
"n": "der Weinkeller; das Weingut; (Lateinamerika) das Lager",
"ex": "Visitamos una bodega.",
"exN": "Wir besuchten ein Weingut.",
"pos": "n",
"g": "f"
},
{
"t": "la protesta",
"n": "der Protest",
"ex": "Una protesta pacífica.",
"exN": "Ein friedlicher Protest.",
"pos": "n",
"g": "f"
},
{
"t": "el aterrizaje",
"n": "die Landung",
"ex": "Un aterrizaje de emergencia.",
"exN": "Eine Notlandung.",
"pos": "n",
"g": "m"
},
{
"t": "introducir",
"n": "einführen; eingeben",
"ex": "Introduce tu contraseña.",
"exN": "Gib dein Passwort ein.",
"pos": "v"
},
{
"t": "acertar",
"n": "richtig raten; treffen",
"ex": "¡Acertaste!",
"exN": "Richtig geraten!",
"pos": "v"
},
{
"t": "insinuar",
"n": "andeuten; unterstellen",
"ex": "¿Qué insinúas?",
"exN": "Was willst du damit andeuten?",
"pos": "v"
},
{
"t": "el tabaco",
"n": "der Tabak",
"ex": "El tabaco mata.",
"exN": "Rauchen tötet.",
"pos": "n",
"g": "m"
},
{
"t": "el reflejo",
"n": "das Spiegelbild; der Reflex",
"ex": "Vio su reflejo en el agua.",
"exN": "Er sah sein Spiegelbild im Wasser.",
"pos": "n",
"g": "m"
},
{
"t": "el fruto",
"n": "die Frucht (Ergebnis); das Früchte (Baum)",
"ex": "Es fruto del esfuerzo.",
"exN": "Es ist das Ergebnis harter Arbeit.",
"pos": "n",
"g": "m"
},
{
"t": "desviar",
"n": "umleiten; ablenken (vom Weg)",
"ex": "Desviaron el tráfico.",
"exN": "Der Verkehr wurde umgeleitet.",
"pos": "v"
},
{
"t": "la coordenada",
"n": "die Koordinate",
"ex": "Las coordenadas del lugar.",
"exN": "Die Koordinaten des Ortes.",
"pos": "n",
"g": "f"
},
{
"t": "el automóvil",
"n": "das Automobil (förmlich)",
"ex": "El salón del automóvil.",
"exN": "Die Automesse.",
"pos": "n",
"g": "m"
},
{
"t": "el oficio",
"n": "das Handwerk; der Beruf (handwerklich)",
"ex": "Aprendió el oficio de su padre.",
"exN": "Er lernte das Handwerk seines Vaters.",
"pos": "n",
"g": "m"
},
{
"t": "el contenedor",
"n": "der Container; die Mülltonne",
"ex": "Tíralo al contenedor.",
"exN": "Wirf es in die Tonne.",
"pos": "n",
"g": "m"
},
{
"t": "la cortesía",
"n": "die Höflichkeit",
"ex": "Por cortesía.",
"exN": "Aus Höflichkeit.",
"pos": "n",
"g": "f"
},
{
"t": "el campus",
"n": "der Campus",
"ex": "Vive en el campus.",
"exN": "Er wohnt auf dem Campus.",
"pos": "n",
"g": "m"
},
{
"t": "el crucero",
"n": "die Kreuzfahrt",
"ex": "Hicimos un crucero.",
"exN": "Wir haben eine Kreuzfahrt gemacht.",
"pos": "n",
"g": "m"
},
{
"t": "afeitarse",
"n": "sich rasieren",
"ex": "Me afeito cada mañana.",
"exN": "Ich rasiere mich jeden Morgen.",
"pos": "v"
},
{
"t": "la detención",
"n": "die Festnahme",
"ex": "La detención del sospechoso.",
"exN": "Die Festnahme des Verdächtigen.",
"pos": "n",
"g": "f"
},
{
"t": "la concentración",
"n": "die Konzentration; die Kundgebung",
"ex": "Me falta concentración.",
"exN": "Mir fehlt die Konzentration.",
"pos": "n",
"g": "f"
},
{
"t": "derramar",
"n": "verschütten; vergießen",
"ex": "Derramé el café.",
"exN": "Ich habe den Kaffee verschüttet.",
"pos": "v"
},
{
"t": "severo / severa",
"n": "streng; schwer (Strafe, Schaden) (m / f)",
"ex": "Un castigo severo.",
"exN": "Eine strenge Strafe.",
"pos": "adj"
},
{
"t": "cabrearse",
"n": "sauer werden (umgangssprachlich)",
"ex": "No te cabrees.",
"exN": "Werd nicht sauer.",
"pos": "v"
},
{
"t": "mocoso / mocosa",
"n": "rotznäsig (m / f)",
"ex": "Un niño mocoso lloraba en la calle.",
"exN": "Ein rotznäsiges Kind weinte auf der Straße.",
"pos": "adj"
},
{
"t": "el mocoso / la mocosa",
"n": "die Rotznase (freches Kind)",
"ex": "Ese mocoso me sacó la lengua.",
"exN": "Diese Rotznase hat mir die Zunge herausgestreckt.",
"pos": "n"
},
{
"t": "el bono",
"n": "der Gutschein; die Monatskarte; die Anleihe",
"ex": "Un bono de transporte.",
"exN": "Eine Monatskarte.",
"pos": "n",
"g": "m"
},
{
"t": "la transferencia",
"n": "die Überweisung",
"ex": "Hice una transferencia.",
"exN": "Ich habe eine Überweisung gemacht.",
"pos": "n",
"g": "f"
},
{
"t": "la votación",
"n": "die Abstimmung",
"ex": "La votación es secreta.",
"exN": "Die Abstimmung ist geheim.",
"pos": "n",
"g": "f"
},
{
"t": "el estadio",
"n": "das Stadion",
"ex": "El estadio estaba lleno.",
"exN": "Das Stadion war voll.",
"pos": "n",
"g": "m"
},
{
"t": "la democracia",
"n": "die Demokratie",
"ex": "Vivimos en una democracia.",
"exN": "Wir leben in einer Demokratie.",
"pos": "n",
"g": "f"
},
{
"t": "el ahorro",
"n": "die Ersparnisse; das Sparen",
"ex": "Gasté todos mis ahorros.",
"exN": "Ich habe all meine Ersparnisse ausgegeben.",
"pos": "n",
"g": "m"
},
{
"t": "divorciado / divorciada",
"n": "geschieden (m / f)",
"ex": "Está divorciada.",
"exN": "Sie ist geschieden.",
"pos": "adj"
},
{
"t": "el supervisor / la supervisora",
"n": "der Vorgesetzte; die Aufsicht (m / f)",
"ex": "Habla con tu supervisor.",
"exN": "Sprich mit deinem Vorgesetzten.",
"pos": "n"
},
{
"t": "el varón",
"n": "der Mann (männlich, förmlich); der Junge (Geschlecht)",
"ex": "Tienen dos hijos varones.",
"exN": "Sie haben zwei Söhne.",
"pos": "n",
"g": "m"
},
{
"t": "el comprador / la compradora",
"n": "der Käufer / die Käuferin (m / f)",
"ex": "Encontramos un comprador.",
"exN": "Wir haben einen Käufer gefunden.",
"pos": "n"
},
{
"t": "enfriar",
"n": "abkühlen",
"ex": "Deja enfriar la sopa.",
"exN": "Lass die Suppe abkühlen.",
"pos": "v"
},
{
"t": "la invasión",
"n": "die Invasion",
"ex": "La invasión de Normandía.",
"exN": "Die Invasion in der Normandie.",
"pos": "n",
"g": "f"
},
{
"t": "la maldad",
"n": "die Bosheit; das Böse",
"ex": "No hay maldad en él.",
"exN": "In ihm ist nichts Böses.",
"pos": "n",
"g": "f"
},
{
"t": "el núcleo",
"n": "der Kern",
"ex": "El núcleo del problema.",
"exN": "Der Kern des Problems.",
"pos": "n",
"g": "m"
},
{
"t": "el portal",
"n": "das Portal; der Hauseingang",
"ex": "Te espero en el portal.",
"exN": "Ich warte im Hauseingang auf dich.",
"pos": "n",
"g": "m"
},
{
"t": "la orina",
"n": "der Urin",
"ex": "Un análisis de orina.",
"exN": "Eine Urinprobe.",
"pos": "n",
"g": "f"
},
{
"t": "secar",
"n": "trocknen; abtrocknen",
"ex": "Seca los platos.",
"exN": "Trockne das Geschirr ab.",
"pos": "v"
},
{
"t": "el insulto",
"n": "die Beleidigung",
"ex": "Es un insulto.",
"exN": "Das ist eine Beleidigung.",
"pos": "n",
"g": "m"
},
{
"t": "el veterano / la veterana",
"n": "der Veteran / die Veteranin (m / f)",
"ex": "Un veterano de guerra.",
"exN": "Ein Kriegsveteran.",
"pos": "n"
},
{
"t": "reventar",
"n": "platzen; zerplatzen",
"ex": "Reventó el globo.",
"exN": "Der Luftballon platzte.",
"pos": "v"
},
{
"t": "asaltar",
"n": "überfallen (ausrauben)",
"ex": "Asaltaron una tienda.",
"exN": "Sie haben einen Laden überfallen.",
"pos": "v"
},
{
"t": "corrupto / corrupta",
"n": "korrupt (m / f)",
"ex": "Un político corrupto.",
"exN": "Ein korrupter Politiker.",
"pos": "adj"
},
{
"t": "brutal",
"n": "brutal; (umgangssprachlich) krass",
"ex": "Fue un golpe brutal.",
"exN": "Es war ein brutaler Schlag.",
"pos": "other"
},
{
"t": "la suite",
"n": "die Suite",
"ex": "La suite presidencial.",
"exN": "Die Präsidentensuite.",
"pos": "n",
"g": "f"
},
{
"t": "el chaleco",
"n": "die Weste",
"ex": "Un chaleco salvavidas.",
"exN": "Eine Rettungsweste.",
"pos": "n",
"g": "m"
},
{
"t": "racista",
"n": "rassistisch",
"ex": "Un comentario racista.",
"exN": "Ein rassistischer Kommentar.",
"pos": "other"
},
{
"t": "el portátil",
"n": "der Laptop",
"ex": "Trabajo con el portátil.",
"exN": "Ich arbeite am Laptop.",
"pos": "n",
"g": "m"
},
{
"t": "el difunto / la difunta",
"n": "der Verstorbene / die Verstorbene (m / f)",
"ex": "Su difunto marido.",
"exN": "Ihr verstorbener Mann.",
"pos": "n"
},
{
"t": "el ciclo",
"n": "der Zyklus; der Kreislauf",
"ex": "El ciclo del agua.",
"exN": "Der Wasserkreislauf.",
"pos": "n",
"g": "m"
},
{
"t": "la gorra",
"n": "die Mütze (mit Schirm); die Kappe",
"ex": "Una gorra de béisbol.",
"exN": "Eine Baseballkappe.",
"pos": "n",
"g": "f"
},
{
"t": "agacharse",
"n": "sich bücken (in die Knie); sich ducken",
"ex": "¡Agáchate!",
"exN": "Duck dich!",
"pos": "v"
},
{
"t": "el carbón",
"n": "die Kohle",
"ex": "Una mina de carbón.",
"exN": "Ein Kohlebergwerk.",
"pos": "n",
"g": "m"
},
{
"t": "la atracción",
"n": "die Anziehung; die Attraktion",
"ex": "Un parque de atracciones.",
"exN": "Ein Freizeitpark.",
"pos": "n",
"g": "f"
},
{
"t": "la medicación",
"n": "die Medikamente; die Medikation",
"ex": "Toma su medicación.",
"exN": "Er nimmt seine Medikamente.",
"pos": "n",
"g": "f"
},
{
"t": "heredar",
"n": "erben",
"ex": "Heredó la casa de su abuela.",
"exN": "Sie hat das Haus ihrer Großmutter geerbt.",
"pos": "v"
},
{
"t": "entrevistar",
"n": "interviewen",
"ex": "Entrevistaron al ministro.",
"exN": "Sie haben den Minister interviewt.",
"pos": "v"
},
{
"t": "el seguidor / la seguidora",
"n": "der Anhänger; der Follower (m / f)",
"ex": "Tiene muchos seguidores.",
"exN": "Sie hat viele Follower.",
"pos": "n"
},
{
"t": "el flash",
"n": "der Blitz (Kamera)",
"ex": "Sin flash, por favor.",
"exN": "Bitte ohne Blitz.",
"pos": "n",
"g": "m"
},
{
"t": "el barro",
"n": "der Schlamm; der Ton (Töpfern)",
"ex": "Los zapatos llenos de barro.",
"exN": "Die Schuhe voller Schlamm.",
"pos": "n",
"g": "m"
},
{
"t": "el jazz",
"n": "der Jazz",
"ex": "Me gusta el jazz.",
"exN": "Ich mag Jazz.",
"pos": "n",
"g": "m"
},
{
"t": "el pijama",
"n": "der Schlafanzug",
"ex": "Ponte el pijama.",
"exN": "Zieh den Schlafanzug an.",
"pos": "n",
"g": "m"
},
{
"t": "séptimo / séptima",
"n": "siebte (m / f)",
"ex": "El séptimo arte.",
"exN": "Die siebte Kunst (Film).",
"pos": "adj"
},
{
"t": "bruto / bruta",
"n": "brutto; grob (roh) (m / f)",
"ex": "El sueldo bruto.",
"exN": "Das Bruttogehalt.",
"pos": "adj"
},
{
"t": "el formulario",
"n": "das Formular",
"ex": "Rellena el formulario.",
"exN": "Füll das Formular aus.",
"pos": "n",
"g": "m"
},
{
"t": "el quirófano",
"n": "der OP-Saal",
"ex": "Está en el quirófano.",
"exN": "Er ist im OP.",
"pos": "n",
"g": "m"
},
{
"t": "la margarita",
"n": "das Gänseblümchen; die Margarita",
"ex": "Un ramo de margaritas.",
"exN": "Ein Strauß Margeriten.",
"pos": "n",
"g": "f"
},
{
"t": "el recorrido",
"n": "die Strecke (zurückgelegt); der Rundgang",
"ex": "Un recorrido por la ciudad.",
"exN": "Ein Stadtrundgang.",
"pos": "n",
"g": "m"
},
{
"t": "el dinosaurio",
"n": "der Dinosaurier",
"ex": "Los dinosaurios se extinguieron.",
"exN": "Die Dinosaurier sind ausgestorben.",
"pos": "n",
"g": "m"
},
{
"t": "el puñado",
"n": "die Handvoll",
"ex": "Un puñado de arroz.",
"exN": "Eine Handvoll Reis.",
"pos": "n",
"g": "m"
},
{
"t": "el factor",
"n": "der Faktor",
"ex": "Un factor importante.",
"exN": "Ein wichtiger Faktor.",
"pos": "n",
"g": "m"
},
{
"t": "el bloqueo",
"n": "die Blockade; die Sperre",
"ex": "Bloqueo mental.",
"exN": "Denkblockade.",
"pos": "n",
"g": "m"
},
{
"t": "el terremoto",
"n": "das Erdbeben",
"ex": "Hubo un terremoto.",
"exN": "Es gab ein Erdbeben.",
"pos": "n",
"g": "m"
},
{
"t": "el vínculo",
"n": "die Bindung (enge Beziehung); die Verbindung (Beziehung); der Link (im Internet)",
"ex": "Un vínculo fuerte.",
"exN": "Eine starke Bindung.",
"pos": "n",
"g": "m"
},
{
"t": "el bus",
"n": "der Bus (kurz)",
"ex": "Tomamos el bus.",
"exN": "Wir nehmen den Bus.",
"pos": "n",
"g": "m"
},
{
"t": "el escondite",
"n": "das Versteck; das Versteckspiel",
"ex": "Jugamos al escondite.",
"exN": "Wir spielen Verstecken.",
"pos": "n",
"g": "m"
},
{
"t": "sentimental",
"n": "sentimental; Liebes- (gefühlsmäßig)",
"ex": "Una vida sentimental complicada.",
"exN": "Ein kompliziertes Liebesleben.",
"pos": "other"
},
{
"t": "descartar",
"n": "ausschließen; verwerfen",
"ex": "No lo descarto.",
"exN": "Ich schließe es nicht aus.",
"pos": "v"
},
{
"t": "intacto / intacta",
"n": "unversehrt (m / f)",
"ex": "La casa quedó intacta.",
"exN": "Das Haus blieb unversehrt.",
"pos": "adj"
},
{
"t": "la depresión",
"n": "die Depression",
"ex": "Sufre de depresión.",
"exN": "Er leidet an Depressionen.",
"pos": "n",
"g": "f"
},
{
"t": "adelantado / adelantada",
"n": "fortgeschritten; vorgehend (Uhr) (m / f)",
"ex": "Mi reloj va adelantado.",
"exN": "Meine Uhr geht vor.",
"pos": "adj"
},
{
"t": "las afueras",
"n": "der Stadtrand",
"ex": "Vivimos en las afueras.",
"exN": "Wir wohnen am Stadtrand.",
"pos": "n",
"g": "f"
},
{
"t": "la bahía",
"n": "die Bucht",
"ex": "La bahía de Cádiz.",
"exN": "Die Bucht von Cádiz.",
"pos": "n",
"g": "f"
},
{
"t": "el mito",
"n": "der Mythos",
"ex": "Es solo un mito.",
"exN": "Das ist nur ein Mythos.",
"pos": "n",
"g": "m"
},
{
"t": "el récord",
"n": "der Rekord",
"ex": "Batió el récord.",
"exN": "Er hat den Rekord gebrochen.",
"pos": "n",
"g": "m"
},
{
"t": "el ayuntamiento",
"n": "das Rathaus; die Stadtverwaltung",
"ex": "La boda es en el ayuntamiento.",
"exN": "Die Hochzeit ist im Rathaus.",
"pos": "n",
"g": "m"
},
{
"t": "la furia",
"n": "die Wut (rasend); der Zorn",
"ex": "Con furia.",
"exN": "Voller Wut.",
"pos": "n",
"g": "f"
},
{
"t": "la virtud",
"n": "die Tugend",
"ex": "La paciencia es una virtud.",
"exN": "Geduld ist eine Tugend.",
"pos": "n",
"g": "f"
},
{
"t": "frágil",
"n": "zerbrechlich",
"ex": "Cuidado, es frágil.",
"exN": "Vorsicht, zerbrechlich.",
"pos": "other"
},
{
"t": "el fragmento",
"n": "das Bruchstück; der Ausschnitt",
"ex": "Un fragmento del libro.",
"exN": "Ein Auszug aus dem Buch.",
"pos": "n",
"g": "m"
},
{
"t": "inmortal",
"n": "unsterblich",
"ex": "Nadie es inmortal.",
"exN": "Niemand ist unsterblich.",
"pos": "other"
},
{
"t": "la sustancia",
"n": "die Substanz; der Stoff (chemisch)",
"ex": "Una sustancia tóxica.",
"exN": "Ein giftiger Stoff.",
"pos": "n",
"g": "f"
},
{
"t": "espléndido / espléndida",
"n": "prächtig; großzügig (glanzvoll) (m / f)",
"ex": "Un día espléndido.",
"exN": "Ein prächtiger Tag.",
"pos": "adj"
},
{
"t": "la bandeja",
"n": "das Tablett (allgemein)",
"ex": "Trae la bandeja.",
"exN": "Bring das Tablett.",
"pos": "n",
"g": "f"
},
{
"t": "descuidar",
"n": "vernachlässigen",
"ex": "No descuides tu salud.",
"exN": "Vernachlässige deine Gesundheit nicht.",
"pos": "v"
},
{
"t": "el astronauta / la astronauta",
"n": "der Astronaut / die Astronautin (m / f)",
"ex": "Quiere ser astronauta.",
"exN": "Er will Astronaut werden.",
"pos": "n"
},
{
"t": "estrangular",
"n": "erwürgen",
"ex": "Intentó estrangularlo.",
"exN": "Er versuchte, ihn zu erwürgen.",
"pos": "v"
},
{
"t": "la filosofía",
"n": "die Philosophie",
"ex": "Estudia filosofía.",
"exN": "Sie studiert Philosophie.",
"pos": "n",
"g": "f"
},
{
"t": "descender",
"n": "absteigen; sinken",
"ex": "La temperatura desciende.",
"exN": "Die Temperatur sinkt.",
"pos": "v"
},
{
"t": "inevitable",
"n": "unvermeidlich",
"ex": "Era inevitable.",
"exN": "Es war unvermeidlich.",
"pos": "other"
},
{
"t": "supuestamente",
"n": "angeblich",
"ex": "Supuestamente, llega mañana.",
"exN": "Angeblich kommt er morgen.",
"pos": "other"
},
{
"t": "el veredicto",
"n": "das Urteil (Geschworene)",
"ex": "El jurado dio su veredicto.",
"exN": "Die Jury verkündete ihr Urteil.",
"pos": "n",
"g": "m"
},
{
"t": "el marqués / la marquesa",
"n": "der Marquis / die Marquise (m / f)",
"ex": "La marquesa vivía en un palacio.",
"exN": "Die Marquise lebte in einem Palast.",
"pos": "n"
},
{
"t": "el jabón",
"n": "die Seife",
"ex": "Lávate con jabón.",
"exN": "Wasch dich mit Seife.",
"pos": "n",
"g": "m"
},
{
"t": "rehacer",
"n": "noch einmal machen",
"ex": "Tengo que rehacer el trabajo.",
"exN": "Ich muss die Arbeit noch einmal machen.",
"pos": "v"
},
{
"t": "el millonario / la millonaria",
"n": "der Millionär / die Millionärin (m / f)",
"ex": "Se hizo millonario.",
"exN": "Er wurde Millionär.",
"pos": "n"
},
{
"t": "el granero",
"n": "die Scheune",
"ex": "El heno está en el granero.",
"exN": "Das Heu ist in der Scheune.",
"pos": "n",
"g": "m"
},
{
"t": "atrasado / atrasada",
"n": "verspätet; rückständig; nachgehend (Uhr) (m / f)",
"ex": "Voy atrasado con el trabajo.",
"exN": "Ich bin mit der Arbeit im Rückstand.",
"pos": "adj"
},
{
"t": "concreto / concreta",
"n": "konkret (m / f)",
"ex": "Un ejemplo concreto.",
"exN": "Ein konkretes Beispiel.",
"pos": "adj"
},
{
"t": "amistoso / amistosa",
"n": "freundschaftlich (m / f)",
"ex": "Un partido amistoso.",
"exN": "Ein Freundschaftsspiel.",
"pos": "adj"
},
{
"t": "la garra",
"n": "die Kralle; der Biss (Kampfgeist)",
"ex": "Las garras del gato.",
"exN": "Die Krallen der Katze.",
"pos": "n",
"g": "f"
},
{
"t": "descargar",
"n": "herunterladen; entladen",
"ex": "Descarga la aplicación.",
"exN": "Lade die App herunter.",
"pos": "v"
},
{
"t": "dirigirse",
"n": "sich wenden (an); sich begeben (nach)",
"ex": "Diríjase a la recepción.",
"exN": "Wenden Sie sich an die Rezeption.",
"pos": "v"
},
{
"t": "el supermercado",
"n": "der Supermarkt",
"ex": "Voy al supermercado.",
"exN": "Ich gehe in den Supermarkt.",
"pos": "n",
"g": "m"
},
{
"t": "el oriente",
"n": "der Osten; der Orient",
"ex": "Oriente Medio.",
"exN": "Naher Osten.",
"pos": "n",
"g": "m"
},
{
"t": "consumir",
"n": "verbrauchen; konsumieren",
"ex": "Este coche consume poco.",
"exN": "Dieses Auto verbraucht wenig.",
"pos": "v"
},
{
"t": "psicológico / psicológica",
"n": "psychologisch (m / f)",
"ex": "Un problema psicológico.",
"exN": "Ein psychisches Problem.",
"pos": "adj"
},
{
"t": "la manada",
"n": "das Rudel; die Herde (wilde Tiere)",
"ex": "Una manada de lobos.",
"exN": "Ein Wolfsrudel.",
"pos": "n",
"g": "f"
},
{
"t": "fluir",
"n": "fließen",
"ex": "El agua fluye.",
"exN": "Das Wasser fließt.",
"pos": "v"
},
{
"t": "intelectual",
"n": "intellektuell; geistig (Arbeit, Leistung)",
"ex": "Un trabajo intelectual.",
"exN": "Eine geistige Arbeit.",
"pos": "other"
},
{
"t": "el yate",
"n": "die Jacht",
"ex": "Un yate de lujo.",
"exN": "Eine Luxusjacht.",
"pos": "n",
"g": "m"
},
{
"t": "vagar",
"n": "umherstreifen",
"ex": "Vagaba por las calles.",
"exN": "Er streifte durch die Straßen.",
"pos": "v"
},
{
"t": "el brillo",
"n": "der Glanz",
"ex": "El brillo de sus ojos.",
"exN": "Der Glanz in seinen Augen.",
"pos": "n",
"g": "m"
},
{
"t": "la institución",
"n": "die Einrichtung; die Institution",
"ex": "Una institución pública.",
"exN": "Eine öffentliche Einrichtung.",
"pos": "n",
"g": "f"
},
{
"t": "la subasta",
"n": "die Versteigerung",
"ex": "Lo compró en una subasta.",
"exN": "Er hat es bei einer Versteigerung gekauft.",
"pos": "n",
"g": "f"
},
{
"t": "la cualidad",
"n": "die Eigenschaft (Charakter)",
"ex": "Tiene muchas cualidades.",
"exN": "Sie hat viele gute Eigenschaften.",
"pos": "n",
"g": "f"
},
{
"t": "la convención",
"n": "die Konvention; der Kongress (z. B. einer Partei)",
"ex": "La Convención de Ginebra.",
"exN": "Die Genfer Konvention.",
"pos": "n",
"g": "f"
},
{
"t": "valorar",
"n": "schätzen (Wert erkennen); bewerten",
"ex": "Valoro tu opinión.",
"exN": "Ich schätze deine Meinung.",
"pos": "v"
},
{
"t": "lunar",
"n": "Mond-",
"ex": "Un eclipse lunar.",
"exN": "Eine Mondfinsternis.",
"pos": "adj"
},
{
"t": "el lunar",
"n": "das Muttermal",
"ex": "Tiene un lunar en la mejilla.",
"exN": "Sie hat ein Muttermal auf der Wange.",
"pos": "n",
"g": "m"
},
{
"t": "envejecer",
"n": "altern; älter werden",
"ex": "Todos envejecemos.",
"exN": "Wir alle werden älter.",
"pos": "v"
},
{
"t": "la categoría",
"n": "die Kategorie; das Niveau (Rang)",
"ex": "Un hotel de primera categoría.",
"exN": "Ein erstklassiges Hotel.",
"pos": "n",
"g": "f"
},
{
"t": "la marea",
"n": "die Gezeiten; die Flut",
"ex": "Sube la marea.",
"exN": "Die Flut kommt.",
"pos": "n",
"g": "f"
},
{
"t": "la armadura",
"n": "die Rüstung",
"ex": "Un caballero con armadura.",
"exN": "Ein Ritter in Rüstung.",
"pos": "n",
"g": "f"
},
{
"t": "rudo / ruda",
"n": "grob; rau (unsanft) (m / f)",
"ex": "Un hombre rudo.",
"exN": "Ein rauer Mann.",
"pos": "adj"
},
{
"t": "el operador / la operadora",
"n": "der Betreiber; die Telefonistin (m / f)",
"ex": "Un operador de telefonía.",
"exN": "Ein Mobilfunkanbieter.",
"pos": "n"
},
{
"t": "la fórmula",
"n": "die Formel",
"ex": "La fórmula del éxito.",
"exN": "Die Erfolgsformel.",
"pos": "n",
"g": "f"
},
{
"t": "artístico / artística",
"n": "künstlerisch (m / f)",
"ex": "Talento artístico.",
"exN": "Künstlerisches Talent.",
"pos": "adj"
},
{
"t": "la corrección",
"n": "die Korrektur",
"ex": "Hice algunas correcciones.",
"exN": "Ich habe einige Korrekturen vorgenommen.",
"pos": "n",
"g": "f"
},
{
"t": "glorioso / gloriosa",
"n": "glorreich (m / f)",
"ex": "Un día glorioso.",
"exN": "Ein glorreicher Tag.",
"pos": "adj"
},
{
"t": "complicado / complicada",
"n": "kompliziert (m / f)",
"ex": "Es complicado.",
"exN": "Es ist kompliziert.",
"pos": "adj"
},
{
"t": "derretir",
"n": "schmelzen",
"ex": "El hielo se derrite.",
"exN": "Das Eis schmilzt.",
"pos": "v"
},
{
"t": "la especialidad",
"n": "die Spezialität; das Fachgebiet",
"ex": "La especialidad de la casa.",
"exN": "Die Spezialität des Hauses.",
"pos": "n",
"g": "f"
},
{
"t": "el gallo",
"n": "der Hahn (Tier)",
"ex": "Canta el gallo.",
"exN": "Der Hahn kräht.",
"pos": "n",
"g": "m"
},
{
"t": "cesar",
"n": "aufhören (gehoben)",
"ex": "Sin cesar.",
"exN": "Unaufhörlich.",
"pos": "v"
},
{
"t": "inmenso / inmensa",
"n": "riesig; unermesslich (m / f)",
"ex": "Un placer inmenso.",
"exN": "Ein riesiges Vergnügen.",
"pos": "adj"
},
{
"t": "la órbita",
"n": "die Umlaufbahn",
"ex": "En órbita alrededor de la Tierra.",
"exN": "In der Erdumlaufbahn.",
"pos": "n",
"g": "f"
},
{
"t": "el drogadicto / la drogadicta",
"n": "der Drogensüchtige / die Drogensüchtige (m / f)",
"ex": "Ayuda a drogadictos.",
"exN": "Er hilft Drogensüchtigen.",
"pos": "n"
},
{
"t": "discreto / discreta",
"n": "diskret; unauffällig (m / f)",
"ex": "Sé discreto.",
"exN": "Sei diskret.",
"pos": "adj"
},
{
"t": "frito / frita",
"n": "frittiert; gebraten (in Öl) (m / f)",
"ex": "Huevos fritos.",
"exN": "Spiegeleier.",
"pos": "adj"
},
{
"t": "seducir",
"n": "verführen",
"ex": "Intentó seducirla.",
"exN": "Er versuchte, sie zu verführen.",
"pos": "v"
},
{
"t": "restaurar",
"n": "restaurieren",
"ex": "Restauraron la iglesia.",
"exN": "Die Kirche wurde restauriert.",
"pos": "v"
},
{
"t": "el tambor",
"n": "die Trommel",
"ex": "Toca el tambor.",
"exN": "Er spielt Trommel.",
"pos": "n",
"g": "m"
},
{
"t": "el habitante / la habitante",
"n": "der Einwohner / die Einwohnerin (m / f)",
"ex": "Una ciudad de un millón de habitantes.",
"exN": "Eine Stadt mit einer Million Einwohnern.",
"pos": "n"
},
{
"t": "el secuestrador / la secuestradora",
"n": "der Entführer / die Entführerin (m / f)",
"ex": "Los secuestradores pidieron dinero.",
"exN": "Die Entführer forderten Geld.",
"pos": "n"
},
{
"t": "gentil",
"n": "freundlich; liebenswürdig",
"ex": "Muy gentil de su parte.",
"exN": "Sehr freundlich von Ihnen.",
"pos": "other"
},
{
"t": "el pacto",
"n": "der Pakt; die Abmachung (Bündnis)",
"ex": "Hicimos un pacto.",
"exN": "Wir haben einen Pakt geschlossen.",
"pos": "n",
"g": "m"
},
{
"t": "el funcionario / la funcionaria",
"n": "der Beamte / die Beamtin (Verwaltung) (m / f)",
"ex": "Es funcionario del Estado.",
"exN": "Er ist Staatsbeamter.",
"pos": "n"
},
{
"t": "conveniente",
"n": "günstig (passend); ratsam",
"ex": "Es conveniente reservar.",
"exN": "Es ist ratsam zu reservieren.",
"pos": "other"
},
{
"t": "la inocencia",
"n": "die Unschuld",
"ex": "Probó su inocencia.",
"exN": "Er bewies seine Unschuld.",
"pos": "n",
"g": "f"
},
{
"t": "ingenioso / ingeniosa",
"n": "einfallsreich; geistreich (m / f)",
"ex": "Una solución ingeniosa.",
"exN": "Eine geniale Lösung.",
"pos": "adj"
},
{
"t": "sanguíneo / sanguínea",
"n": "Blut- (m / f)",
"ex": "El grupo sanguíneo.",
"exN": "Die Blutgruppe.",
"pos": "adj"
},
{
"t": "enfocar",
"n": "scharf stellen; fokussieren",
"ex": "Enfoca la cámara.",
"exN": "Stell die Kamera scharf.",
"pos": "v"
},
{
"t": "el enlace",
"n": "der Link (Internet); die Verbindung (Verkehr, Chemie); die Trauung",
"ex": "Mándame el enlace.",
"exN": "Schick mir den Link.",
"pos": "n",
"g": "m"
},
{
"t": "afrontar",
"n": "sich stellen (einer Schwierigkeit); bewältigen",
"ex": "Hay que afrontar los problemas.",
"exN": "Man muss sich den Problemen stellen.",
"pos": "v"
},
{
"t": "repentino / repentina",
"n": "plötzlich (m / f)",
"ex": "Un cambio repentino.",
"exN": "Eine plötzliche Veränderung.",
"pos": "adj"
},
{
"t": "disgustar",
"n": "missfallen; verärgern",
"ex": "Me disgusta su actitud.",
"exN": "Seine Einstellung missfällt mir.",
"pos": "v"
},
{
"t": "concordar",
"n": "übereinstimmen",
"ex": "Las fechas no concuerdan.",
"exN": "Die Daten stimmen nicht überein.",
"pos": "v"
},
{
"t": "definir",
"n": "definieren; festlegen (genau beschreiben)",
"ex": "¿Cómo lo definirías?",
"exN": "Wie würdest du es definieren?",
"pos": "v"
},
{
"t": "el cóctel",
"n": "der Cocktail",
"ex": "Un cóctel de frutas.",
"exN": "Ein Fruchtcocktail.",
"pos": "n",
"g": "m"
},
{
"t": "febrero",
"n": "Februar",
"ex": "Febrero tiene veintiocho días.",
"exN": "Der Februar hat achtundzwanzig Tage.",
"pos": "other"
},
{
"t": "diplomático / diplomática",
"n": "diplomatisch (m / f)",
"ex": "Sé más diplomático.",
"exN": "Sei diplomatischer.",
"pos": "adj"
},
{
"t": "el diplomático / la diplomática",
"n": "der Diplomat / die Diplomatin",
"ex": "El diplomático trabaja en la embajada.",
"exN": "Der Diplomat arbeitet in der Botschaft.",
"pos": "n"
},
{
"t": "la plaga",
"n": "die Plage; der Schädlingsbefall",
"ex": "Una plaga de langostas.",
"exN": "Eine Heuschreckenplage.",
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
"n": "das Internat (allgemein)",
"pos": "n",
"ex": "Óscar vive en un internado en Sarriá.",
"exN": "Óscar lebt in einem Internat in Sarrià.",
"g": "m"
},
{
"t": "escaparse",
"n": "sich davonschleichen; abhauen (ausbüxen)",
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
"n": "die Villa (sehr groß); das Herrenhaus",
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
"n": "das Gemälde (Bild an der Wand)",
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
"n": "folgen; weitermachen",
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
"n": "die Puppe (männliche Figur)",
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
"n": "die Fotografie; das Foto (langes Wort)",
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
"n": "das Unternehmen (Firma)",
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
"n": "das Dach (außen, mit Ziegeln)",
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
"n": "seltsam (befremdlich); fremd (m / f)",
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
"n": "das Rätsel; das Geheimnis (Unerklärliches)",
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
"n": "das Geheimnis (nicht weitersagen)",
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
"n": "das Schicksal (Vorherbestimmung)",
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
"n": "umziehen (in eine andere Wohnung)",
"pos": "v",
"ex": "Se mudaron muchas veces antes de Mango Street.",
"exN": "Vor der Mango Street sind sie oft umgezogen."
},
{
"t": "el barrio",
"n": "das Viertel (Stadtteil)",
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
"n": "das Dach; die Decke (im Zimmer)",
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
"n": "bedeuten (Wort, Zeichen)",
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
"n": "der Absatz (am Schuh)",
"pos": "n",
"ex": "Caminaron por la calle con tacones altos.",
"exN": "Sie liefen mit hohen Absätzen die Straße entlang.",
"g": "m"
},
{
"t": "la tienda",
"n": "der Laden (Geschäft)",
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
"n": "verdienen (Geld)",
"pos": "v",
"ex": "Gana poco dinero, pero ayuda en casa.",
"exN": "Sie verdient wenig, hilft aber zu Hause."
},
{
"t": "pobre",
"n": "arm (ohne Geld)",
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
"n": "der Junge (kurzes Wort)",
"pos": "n",
"ex": "Marin espera a que un chico la saque de allí.",
"exN": "Marin wartet darauf, dass ein Junge sie dort herausholt.",
"g": "m"
},
{
"t": "la esquina",
"n": "die Ecke (außen, Straßenecke)",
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
"n": "der Schlüssel (für die Tür)",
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
"n": "der Stock (Etage); der Fußboden",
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
"n": "der Besitzer; der Vermieter (Eigentümer)",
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
"n": "der Umzug (Wohnungswechsel)",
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
"n": "die Abstellkammer; der Schrank (für Vorräte)",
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
"n": "der Kuchen (Spanien); die Torte",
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
"n": "der Umschlag (für Briefe)",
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
"n": "der Blitz (Gewitter)",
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
"n": "die Schlange (Tier)",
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
"n": "der Umhang (langes Gewand); die Robe",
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
"n": "die Bank (Geld)",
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
"n": "das Verlies; die Kammer (gleiches Wort wie „die Kamera“)",
"pos": "n",
"ex": "Hagrid sacó un paquete de la cámara 713.",
"exN": "Hagrid holte ein Päckchen aus Verlies 713.",
"g": "f"
},
{
"t": "el andén",
"n": "der Bahnsteig (allgemein)",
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
"n": "die Schule; das Internat (Hogwarts)",
"pos": "n",
"ex": "Hogwarts es un colegio de magia.",
"exN": "Hogwarts ist eine Zauberschule.",
"g": "m"
},
{
"t": "el castillo",
"n": "das Schloss (Burg)",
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
"n": "der Lehrer (weiterführende Schule); der Professor",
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
"n": "die Verzauberung; der Zauber (das Verzaubern)",
"pos": "n",
"ex": "Practicaron un encantamiento para hacer volar plumas.",
"exN": "Sie übten einen Zauber, um Federn fliegen zu lassen.",
"g": "m"
},
{
"t": "la pluma",
"n": "die Feder (Vogel, zum Schreiben)",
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
"n": "die Strafarbeit; die Strafe (für Fehlverhalten)",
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
"n": "das Passwort (zum Einloggen)",
"pos": "n",
"ex": "Sin contraseña no puedes entrar.",
"exN": "Ohne Passwort kommst du nicht hinein.",
"g": "f"
},
{
"t": "el retrato",
"n": "das Porträt; das Bild (von einer Person)",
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
"n": "der Wald (Bäume)",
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
"n": "der Schlüssel (für die Tür)",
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
"n": "der Mut (Tapferkeit)",
"pos": "n",
"ex": "Neville demostró mucho valor.",
"exN": "Neville bewies viel Mut.",
"g": "m"
},
{
"t": "valiente",
"n": "mutig (tapfer)",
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
"n": "die Herde (Schafe)",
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
"n": "die Weide; das Gras (Viehfutter)",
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
"n": "die Wahrsagerin (im Buch); die Roma-Frau",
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
"n": "das Schiff (auf dem Wasser)",
"pos": "n",
"ex": "Tomó un barco para cruzar el estrecho.",
"exN": "Er nahm ein Schiff, um die Meerenge zu überqueren.",
"g": "m"
},
{
"t": "cruzar",
"n": "überqueren (Straße, Fluss)",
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
"n": "die Richtung (Kurs); der Kurs (Schiff, Reise)",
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
"n": "das Ziel (das man erreichen will; Ziellinie)",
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
"n": "der Sturm (Gewitter)",
"pos": "n",
"ex": "Una tormenta de arena se acercaba.",
"exN": "Ein Sandsturm zog auf.",
"g": "f"
},
{
"t": "el pozo",
"n": "der Brunnen (zum Wasserholen)",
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
"n": "das Zelt; der Laden (Geschäft)",
"pos": "n",
"ex": "Pasaron la noche en una tienda.",
"exN": "Sie verbrachten die Nacht in einem Zelt.",
"g": "f"
},
{
"t": "el mercader",
"n": "der Händler (früher)",
"pos": "n",
"ex": "El mercader de cristales le dio trabajo a Santiago.",
"exN": "Der Kristallwarenhändler gab Santiago Arbeit.",
"g": "m"
},
{
"t": "el comerciante",
"n": "der Kaufmann (heute)",
"pos": "n",
"ex": "El comerciante soñaba con ir a La Meca, pero tenía miedo.",
"exN": "Der Kaufmann träumte von Mekka, hatte aber Angst.",
"g": "m"
},
{
"t": "el cristal",
"n": "das Kristall; das Glas (Scheibe)",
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
"n": "verdienen (Geld); gewinnen",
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
"n": "die Sprache (eines Landes)",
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
"n": "das Schicksal (Vorherbestimmung); das Ziel (einer Reise)",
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
"n": "das Zeichen (Signal, Hinweis)",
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
"n": "zuhören; hören auf (jemanden)",
"pos": "v",
"ex": "Aprendió a escuchar al desierto.",
"exN": "Er lernte, der Wüste zuzuhören."
},
{
"t": "el valor",
"n": "der Mut (Tapferkeit); der Wert",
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
"n": "scheitern (keinen Erfolg haben)",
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
"n": "der Glaube (Religion)",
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
"n": "lernen (etwas Neues, neu können)",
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
"n": "entdecken (etwas Neues)",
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
"n": "das Training; die Ausbildung (praktisch, körperlich)",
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
"n": "festnehmen; anhalten (jemanden, etwas)",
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
"n": "überwachen; aufpassen (bewachen)",
"pos": "v",
"ex": "Alguien vigila la casa.",
"exN": "Jemand beobachtet das Haus."
},
{
"t": "la orden",
"n": "der Befehl (Anweisung)",
"pos": "n",
"ex": "Es una orden, no una pregunta.",
"exN": "Das ist ein Befehl, keine Frage.",
"g": "f"
},
{
"t": "el oficial",
"n": "der Beamte (Polizei); der Offizier",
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
"n": "das Opfer (Person)",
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
"n": "der Hinweis; die Spur (bei Ermittlungen)",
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
"n": "der Fall (Kriminalfall, Angelegenheit)",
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
"n": "die Schuld (Verantwortung)",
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
"n": "das Geheimnis (nicht weitersagen)",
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
"n": "sich kümmern (pflegen); aufpassen (auf jemanden)",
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
"n": "das Viertel (Stadtteil)",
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
"n": "die Erlaubnis (allgemein)",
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
"n": "mutig (tapfer)",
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
"n": "beweisen; zeigen (unter Beweis stellen)",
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
"n": "das Kind (Mex.); der Junge (Mex.)",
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
"n": "Wie bitte? (höflich, Mex.); Ja? (Mex., höflich)",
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
"id": "phrasen",
"name": "Wichtige Phrasen",
"words": [
{
"t": "Buenos días",
"n": "Guten Morgen; Guten Tag (vormittags)",
"pos": "phr",
"note": "Bis etwa zum Mittagessen.",
"ex": "Buenos días, ¿tiene mesa para dos?",
"exN": "Guten Tag, haben Sie einen Tisch für zwei?"
},
{
"t": "Buenas tardes",
"n": "Guten Tag (nachmittags); Guten Abend (früher Abend)",
"pos": "phr",
"note": "Nach dem Mittagessen, bis es dunkel wird.",
"ex": "Buenas tardes, quería información sobre el curso.",
"exN": "Guten Tag, ich hätte gern Infos zu dem Kurs."
},
{
"t": "Buenas noches",
"n": "Guten Abend (spät, im Dunkeln); Gute Nacht",
"pos": "phr",
"note": "Zur Begrüßung am Abend und zum Abschied vor dem Schlafen.",
"ex": "Buenas noches, hasta mañana.",
"exN": "Gute Nacht, bis morgen."
},
{
"t": "¿Qué tal?",
"n": "Wie geht's? (locker, 2 Wörter)",
"pos": "phr",
"note": "Locker, oft direkt nach hola.",
"ex": "¡Hola, Marta! ¿Qué tal?",
"exN": "Hallo Marta! Wie geht's?"
},
{
"t": "¿Cómo estás?",
"n": "Wie geht es dir?",
"pos": "phr",
"ex": "—¿Cómo estás? —Muy bien, gracias.",
"exN": "„Wie geht es dir?“ – „Sehr gut, danke.“"
},
{
"t": "¿Cómo está usted?",
"n": "Wie geht es Ihnen?",
"pos": "phr",
"note": "Höfliche Form mit usted.",
"ex": "Buenos días, señora López. ¿Cómo está usted?",
"exN": "Guten Tag, Frau López. Wie geht es Ihnen?"
},
{
"t": "¿Y tú?",
"n": "Und du?; Und dir?",
"pos": "phr",
"note": "Mit usted: ¿Y usted?",
"ex": "Estoy bien. ¿Y tú?",
"exN": "Mir geht's gut. Und dir?"
},
{
"t": "Mucho gusto",
"n": "Freut mich (beim Kennenlernen, 2 Wörter)",
"pos": "phr",
"note": "Beim Kennenlernen. Antwort: Igualmente.",
"ex": "—Soy Marta. —Mucho gusto, yo soy Lucía.",
"exN": "„Ich bin Marta.“ – „Freut mich, ich bin Lucía.“"
},
{
"t": "Encantado / Encantada",
"n": "Sehr erfreut; Freut mich (beim Kennenlernen, 1 Wort)",
"pos": "phr",
"note": "Männer sagen encantado, Frauen encantada.",
"ex": "Encantada de conocerte.",
"exN": "Freut mich, dich kennenzulernen."
},
{
"t": "¿Cómo te llamas?",
"n": "Wie heißt du?",
"pos": "phr",
"note": "Mit usted: ¿Cómo se llama?",
"ex": "Hola, ¿cómo te llamas?",
"exN": "Hallo, wie heißt du?"
},
{
"t": "Me llamo (…)",
"n": "Ich heiße …",
"pos": "phr",
"ex": "Me llamo Marta y soy de Alemania.",
"exN": "Ich heiße Marta und komme aus Deutschland."
},
{
"t": "¿Cuántos años tienes?",
"n": "Wie alt bist du?",
"pos": "phr",
"note": "Wörtlich: Wie viele Jahre hast du?",
"ex": "¿Cuántos años tiene tu hermano?",
"exN": "Wie alt ist dein Bruder?"
},
{
"t": "Tengo (…) años",
"n": "Ich bin … Jahre alt",
"pos": "phr",
"note": "Alter mit tener, nicht mit ser.",
"ex": "Tengo cuarenta y cuatro años.",
"exN": "Ich bin vierundvierzig Jahre alt."
},
{
"t": "¿A qué te dedicas?",
"n": "Was machst du beruflich?",
"pos": "phr",
"ex": "—¿A qué te dedicas? —Soy periodista.",
"exN": "„Was machst du beruflich?“ – „Ich bin Journalist.“"
},
{
"t": "Hasta luego",
"n": "Bis später; Tschüss",
"pos": "phr",
"note": "In Spanien das übliche Tschüss, auch wenn man sich nicht wiedersieht.",
"ex": "Gracias por todo. ¡Hasta luego!",
"exN": "Danke für alles. Tschüss!"
},
{
"t": "Hasta mañana",
"n": "Bis morgen",
"pos": "phr",
"ex": "Me voy a casa. ¡Hasta mañana!",
"exN": "Ich gehe nach Hause. Bis morgen!"
},
{
"t": "Hasta pronto",
"n": "Bis bald",
"pos": "phr",
"ex": "Ha sido un placer. ¡Hasta pronto!",
"exN": "Es war mir eine Freude. Bis bald!"
},
{
"t": "Nos vemos",
"n": "Wir sehen uns; Bis dann",
"pos": "phr",
"ex": "Nos vemos el lunes en la oficina.",
"exN": "Wir sehen uns am Montag im Büro."
},
{
"t": "¡Que te vaya bien!",
"n": "Mach's gut!; Alles Gute!",
"pos": "phr",
"note": "Mit usted: ¡Que le vaya bien!",
"ex": "Adiós, Carlos. ¡Que te vaya bien!",
"exN": "Tschüss, Carlos. Mach's gut!"
},
{
"t": "De nada",
"n": "Gern geschehen; Bitte (Antwort auf „Danke“)",
"pos": "phr",
"note": "Die Antwort auf gracias.",
"ex": "—Muchas gracias. —De nada.",
"exN": "„Vielen Dank.“ – „Gern geschehen.“"
},
{
"t": "Muchas gracias",
"n": "Vielen Dank",
"pos": "phr",
"ex": "Muchas gracias por la ayuda.",
"exN": "Vielen Dank für die Hilfe."
},
{
"t": "Perdón",
"n": "Entschuldigung; Verzeihung (1 Wort, zu jedem)",
"pos": "phr",
"note": "Auch zum Nachfragen: ¿Perdón?",
"ex": "Perdón, no te he visto.",
"exN": "Entschuldigung, ich habe dich nicht gesehen."
},
{
"t": "Disculpe",
"n": "Entschuldigen Sie",
"pos": "phr",
"note": "Um jemanden anzusprechen. Spanien auch: perdone. Mit tú: disculpa.",
"ex": "Disculpe, ¿dónde está la estación?",
"exN": "Entschuldigen Sie, wo ist der Bahnhof?"
},
{
"t": "Lo siento",
"n": "Es tut mir leid",
"pos": "phr",
"note": "Lo siento mucho = Es tut mir sehr leid.",
"ex": "Lo siento, no tengo cambio.",
"exN": "Tut mir leid, ich habe kein Kleingeld."
},
{
"t": "Con permiso",
"n": "Darf ich mal vorbei?; Mit Verlaub",
"pos": "phr",
"note": "Beim Vorbeigehen oder Hereinkommen.",
"ex": "Con permiso, tengo que bajar aquí.",
"exN": "Darf ich mal vorbei, ich muss hier aussteigen."
},
{
"t": "No pasa nada",
"n": "Macht nichts; Kein Problem",
"pos": "phr",
"ex": "—Perdona, llego tarde. —No pasa nada.",
"exN": "„Entschuldige, ich bin spät dran.“ – „Macht nichts.“"
},
{
"t": "Vale",
"n": "Okay; In Ordnung (Spanien)",
"pos": "phr",
"note": "Typisch Spanien. Lateinamerika: está bien, dale (Arg.), órale (Méx.).",
"ex": "—¿Quedamos a las ocho? —Vale.",
"exN": "„Treffen wir uns um acht?“ – „Okay.“"
},
{
"t": "Claro",
"n": "Klar; Natürlich (Ausruf)",
"pos": "phr",
"ex": "—¿Me ayudas? —¡Claro!",
"exN": "„Hilfst du mir?“ – „Klar!“"
},
{
"t": "¡Qué amable!",
"n": "Wie nett!",
"pos": "phr",
"ex": "¡Qué amable! Muchas gracias.",
"exN": "Wie nett! Vielen Dank."
},
{
"t": "Un momento",
"n": "Einen Moment",
"pos": "phr",
"ex": "Un momento, por favor, ahora vuelvo.",
"exN": "Einen Moment bitte, ich bin gleich zurück."
},
{
"t": "¡Salud!",
"n": "Prost!; Gesundheit!",
"pos": "phr",
"note": "Beim Anstoßen und nach dem Niesen.",
"ex": "¡Salud! Por los amigos.",
"exN": "Prost! Auf die Freunde."
},
{
"t": "¡Que aproveche!",
"n": "Guten Appetit!",
"pos": "phr",
"note": "Lateinamerika eher: ¡Buen provecho!",
"ex": "La comida está servida. ¡Que aproveche!",
"exN": "Das Essen ist fertig. Guten Appetit!"
},
{
"t": "¡Buen viaje!",
"n": "Gute Reise!",
"pos": "phr",
"ex": "¡Buen viaje y escríbeme cuando llegues!",
"exN": "Gute Reise und schreib mir, wenn du ankommst!"
},
{
"t": "¡Felicidades!",
"n": "Herzlichen Glückwunsch!",
"pos": "phr",
"ex": "¡Felicidades por el nuevo trabajo!",
"exN": "Herzlichen Glückwunsch zur neuen Arbeit!"
},
{
"t": "¡Feliz cumpleaños!",
"n": "Alles Gute zum Geburtstag!",
"pos": "phr",
"ex": "¡Feliz cumpleaños, abuela!",
"exN": "Alles Gute zum Geburtstag, Oma!"
},
{
"t": "¡Mucha suerte!",
"n": "Viel Glück!",
"pos": "phr",
"ex": "Mañana tienes el examen. ¡Mucha suerte!",
"exN": "Morgen hast du die Prüfung. Viel Glück!"
},
{
"t": "¡Buen fin de semana!",
"n": "Schönes Wochenende!",
"pos": "phr",
"ex": "Nos vemos el lunes. ¡Buen fin de semana!",
"exN": "Bis Montag. Schönes Wochenende!"
},
{
"t": "¡Feliz Navidad!",
"n": "Frohe Weihnachten!",
"pos": "phr",
"ex": "¡Feliz Navidad y próspero Año Nuevo!",
"exN": "Frohe Weihnachten und ein gutes neues Jahr!"
},
{
"t": "No entiendo",
"n": "Ich verstehe nicht",
"pos": "phr",
"ex": "Lo siento, no entiendo.",
"exN": "Tut mir leid, ich verstehe nicht."
},
{
"t": "No lo sé",
"n": "Ich weiß es nicht",
"pos": "phr",
"note": "Locker auch: ni idea (keine Ahnung).",
"ex": "—¿Dónde está Pedro? —No lo sé.",
"exN": "„Wo ist Pedro?“ – „Ich weiß es nicht.“"
},
{
"t": "¿Cómo?",
"n": "Wie bitte? (nicht verstanden)",
"pos": "phr",
"note": "Zum Nachfragen. Mexiko: ¿Mande?",
"ex": "¿Cómo? No te he oído bien.",
"exN": "Wie bitte? Ich habe dich nicht gut gehört."
},
{
"t": "¿Hablas inglés?",
"n": "Sprichst du Englisch?",
"pos": "phr",
"note": "Mit usted: ¿Habla inglés?",
"ex": "Perdona, ¿hablas inglés?",
"exN": "Entschuldige, sprichst du Englisch?"
},
{
"t": "Hablo un poco de español",
"n": "Ich spreche ein bisschen Spanisch",
"pos": "phr",
"ex": "Hablo un poco de español, pero todavía no mucho.",
"exN": "Ich spreche ein bisschen Spanisch, aber noch nicht viel."
},
{
"t": "Estoy aprendiendo español",
"n": "Ich lerne Spanisch; Ich lerne gerade Spanisch",
"pos": "phr",
"note": "estar + Gerundium = gerade dabei sein.",
"ex": "Estoy aprendiendo español para viajar.",
"exN": "Ich lerne Spanisch, um zu reisen."
},
{
"t": "¿Puedes repetirlo?",
"n": "Kannst du das wiederholen?",
"pos": "phr",
"note": "Mit usted: ¿Puede repetirlo?",
"ex": "Perdona, ¿puedes repetirlo más despacio?",
"exN": "Entschuldige, kannst du das langsamer wiederholen?"
},
{
"t": "¿Puede hablar más despacio?",
"n": "Können Sie langsamer sprechen?",
"pos": "phr",
"ex": "¿Puede hablar más despacio, por favor?",
"exN": "Können Sie bitte langsamer sprechen?"
},
{
"t": "¿Qué significa (…)?",
"n": "Was bedeutet …?",
"pos": "phr",
"ex": "¿Qué significa «madrugada»?",
"exN": "Was bedeutet „madrugada“?"
},
{
"t": "¿Cómo se dice (…) en español?",
"n": "Wie sagt man … auf Spanisch?",
"pos": "phr",
"ex": "¿Cómo se dice «Feierabend» en español?",
"exN": "Wie sagt man „Feierabend“ auf Spanisch?"
},
{
"t": "¿Cómo se escribe?",
"n": "Wie schreibt man das?",
"pos": "phr",
"ex": "Tu apellido, ¿cómo se escribe?",
"exN": "Wie schreibt man deinen Nachnamen?"
},
{
"t": "¿Dónde está (…)?",
"n": "Wo ist …?",
"pos": "phr",
"ex": "¿Dónde está la parada del autobús?",
"exN": "Wo ist die Bushaltestelle?"
},
{
"t": "¿Dónde está el baño?",
"n": "Wo ist die Toilette?",
"pos": "phr",
"note": "Spanien im Lokal auch: ¿Dónde están los servicios?",
"ex": "Perdone, ¿dónde está el baño?",
"exN": "Entschuldigung, wo ist die Toilette?"
},
{
"t": "¿Cuánto cuesta?",
"n": "Wie viel kostet das?",
"pos": "phr",
"note": "Mehrere Dinge: ¿Cuánto cuestan?",
"ex": "¿Cuánto cuesta esta camiseta?",
"exN": "Wie viel kostet dieses T-Shirt?"
},
{
"t": "¿Qué hora es?",
"n": "Wie spät ist es?",
"pos": "phr",
"ex": "—¿Qué hora es? —Son las tres y media.",
"exN": "„Wie spät ist es?“ – „Halb vier.“"
},
{
"t": "¿A qué hora (…)?",
"n": "Um wie viel Uhr …?",
"pos": "phr",
"ex": "¿A qué hora sale el tren?",
"exN": "Um wie viel Uhr fährt der Zug ab?"
},
{
"t": "¿Hay (…)?",
"n": "Gibt es …?",
"pos": "phr",
"ex": "¿Hay una farmacia por aquí?",
"exN": "Gibt es hier eine Apotheke?"
},
{
"t": "¿Me puede ayudar?",
"n": "Können Sie mir helfen?",
"pos": "phr",
"note": "Mit tú: ¿Me puedes ayudar?",
"ex": "Perdone, ¿me puede ayudar con la maleta?",
"exN": "Entschuldigung, können Sie mir mit dem Koffer helfen?"
},
{
"t": "Necesito ayuda",
"n": "Ich brauche Hilfe",
"pos": "phr",
"ex": "Necesito ayuda con este formulario.",
"exN": "Ich brauche Hilfe mit diesem Formular."
},
{
"t": "Quisiera (…)",
"n": "Ich hätte gern …; Ich möchte …",
"pos": "phr",
"note": "Höflicher als quiero.",
"ex": "Quisiera un café con leche.",
"exN": "Ich hätte gern einen Milchkaffee."
},
{
"t": "¿Se puede (…)?",
"n": "Darf man …?; Kann man …?",
"pos": "phr",
"ex": "¿Se puede fumar aquí?",
"exN": "Darf man hier rauchen?"
},
{
"t": "¿Puedo pagar con tarjeta?",
"n": "Kann ich mit Karte zahlen?",
"pos": "phr",
"ex": "¿Puedo pagar con tarjeta o solo en efectivo?",
"exN": "Kann ich mit Karte zahlen oder nur bar?"
},
{
"t": "Una mesa para dos",
"n": "Ein Tisch für zwei",
"pos": "phr",
"ex": "Buenas noches, una mesa para dos, por favor.",
"exN": "Guten Abend, einen Tisch für zwei bitte."
},
{
"t": "¿Qué me recomienda?",
"n": "Was empfehlen Sie mir?",
"pos": "phr",
"ex": "Es la primera vez que vengo. ¿Qué me recomienda?",
"exN": "Ich bin zum ersten Mal hier. Was empfehlen Sie mir?"
},
{
"t": "Para mí (…)",
"n": "Für mich … (beim Bestellen)",
"pos": "phr",
"note": "Beim Bestellen.",
"ex": "Para mí, la paella.",
"exN": "Für mich die Paella."
},
{
"t": "¿Me pone (…)?",
"n": "Bekomme ich …? (an der Theke, Spanien)",
"pos": "phr",
"note": "Spanien, an der Theke. Lateinamerika: ¿Me da …?",
"ex": "¿Me pone una caña, por favor?",
"exN": "Bekomme ich ein kleines Bier, bitte?"
},
{
"t": "¿Me trae la cuenta?",
"n": "Bringen Sie mir die Rechnung?",
"pos": "phr",
"note": "Kurz: La cuenta, por favor.",
"ex": "Perdone, ¿me trae la cuenta?",
"exN": "Entschuldigung, bringen Sie mir die Rechnung?"
},
{
"t": "Está riquísimo",
"n": "Das ist superlecker",
"pos": "phr",
"ex": "¡Esta tortilla está riquísima!",
"exN": "Diese Tortilla ist superlecker!"
},
{
"t": "Soy vegetariano / Soy vegetariana",
"n": "Ich bin Vegetarier / Ich bin Vegetarierin",
"pos": "phr",
"ex": "Soy vegetariana. ¿Este plato lleva carne?",
"exN": "Ich bin Vegetarierin. Ist in diesem Gericht Fleisch?"
},
{
"t": "Para llevar",
"n": "Zum Mitnehmen",
"pos": "phr",
"ex": "Dos cafés para llevar, por favor.",
"exN": "Zwei Kaffee zum Mitnehmen, bitte."
},
{
"t": "Solo estoy mirando",
"n": "Ich schaue nur",
"pos": "phr",
"ex": "Gracias, solo estoy mirando.",
"exN": "Danke, ich schaue nur."
},
{
"t": "Me lo llevo",
"n": "Ich nehme es",
"pos": "phr",
"note": "Beim Einkaufen. Weiblich: me la llevo.",
"ex": "Me gusta mucho. Me lo llevo.",
"exN": "Gefällt mir sehr. Ich nehme es."
},
{
"t": "¿Tiene otra talla?",
"n": "Haben Sie eine andere Größe?",
"pos": "phr",
"ex": "Me queda pequeño. ¿Tiene otra talla?",
"exN": "Das ist mir zu klein. Haben Sie eine andere Größe?"
},
{
"t": "¿Cómo llego a (…)?",
"n": "Wie komme ich zu …?",
"pos": "phr",
"ex": "¿Cómo llego al museo?",
"exN": "Wie komme ich zum Museum?"
},
{
"t": "¿Está lejos?",
"n": "Ist es weit?",
"pos": "phr",
"ex": "¿Está lejos la playa?",
"exN": "Ist der Strand weit weg?"
},
{
"t": "Está cerca",
"n": "Es ist in der Nähe",
"pos": "phr",
"ex": "El hotel está cerca de la estación.",
"exN": "Das Hotel ist in der Nähe des Bahnhofs."
},
{
"t": "Tengo una reserva",
"n": "Ich habe eine Reservierung",
"pos": "phr",
"ex": "Tengo una reserva a nombre de Marta.",
"exN": "Ich habe eine Reservierung auf den Namen Marta."
},
{
"t": "Estoy perdido / Estoy perdida",
"n": "Ich habe mich verlaufen",
"pos": "phr",
"note": "Männer: perdido, Frauen: perdida.",
"ex": "Perdone, estoy perdido. ¿Dónde estamos?",
"exN": "Entschuldigung, ich habe mich verlaufen. Wo sind wir?"
},
{
"t": "¡Cuidado!",
"n": "Vorsicht!",
"pos": "phr",
"ex": "¡Cuidado, que viene un coche!",
"exN": "Vorsicht, da kommt ein Auto!"
},
{
"t": "¡Llame a una ambulancia!",
"n": "Rufen Sie einen Krankenwagen!",
"pos": "phr",
"ex": "¡Rápido, llame a una ambulancia!",
"exN": "Schnell, rufen Sie einen Krankenwagen!"
},
{
"t": "Me duele (…)",
"n": "Mir tut … weh",
"pos": "phr",
"note": "Bei mehreren Dingen: me duelen.",
"ex": "Me duele la cabeza.",
"exN": "Mir tut der Kopf weh."
},
{
"t": "Me siento mal",
"n": "Mir geht es schlecht; Ich fühle mich nicht gut",
"pos": "phr",
"ex": "Me siento mal, creo que tengo fiebre.",
"exN": "Mir geht es schlecht, ich glaube, ich habe Fieber."
},
{
"t": "He perdido (…)",
"n": "Ich habe … verloren",
"pos": "phr",
"note": "Lateinamerika eher: perdí.",
"ex": "He perdido mi pasaporte.",
"exN": "Ich habe meinen Pass verloren."
},
{
"t": "Creo que sí",
"n": "Ich glaube schon",
"pos": "phr",
"ex": "—¿Viene Ana? —Creo que sí.",
"exN": "„Kommt Ana?“ – „Ich glaube schon.“"
},
{
"t": "Creo que no",
"n": "Ich glaube nicht",
"pos": "phr",
"ex": "—¿Está abierto hoy? —Creo que no.",
"exN": "„Ist heute geöffnet?“ – „Ich glaube nicht.“"
},
{
"t": "Tienes razón",
"n": "Du hast recht",
"pos": "phr",
"note": "Mit usted: tiene razón.",
"ex": "Tienes razón, es demasiado caro.",
"exN": "Du hast recht, das ist zu teuer."
},
{
"t": "Estoy de acuerdo",
"n": "Ich bin einverstanden; Ich stimme zu",
"pos": "phr",
"ex": "Estoy de acuerdo contigo.",
"exN": "Da stimme ich dir zu."
},
{
"t": "Me gusta (…)",
"n": "Ich mag …; … gefällt mir",
"pos": "phr",
"note": "Bei mehreren Dingen: me gustan.",
"ex": "Me gusta mucho esta ciudad.",
"exN": "Diese Stadt gefällt mir sehr."
},
{
"t": "No me gusta",
"n": "Das gefällt mir nicht; Ich mag das nicht",
"pos": "phr",
"ex": "No me gusta el café sin azúcar.",
"exN": "Ich mag Kaffee ohne Zucker nicht."
},
{
"t": "Me encanta",
"n": "Ich liebe es; Das gefällt mir sehr",
"pos": "phr",
"ex": "¡Me encanta la comida mexicana!",
"exN": "Ich liebe mexikanisches Essen!"
},
{
"t": "Depende",
"n": "Kommt drauf an",
"pos": "phr",
"ex": "—¿Vienes mañana? —Depende del tiempo.",
"exN": "„Kommst du morgen?“ – „Kommt aufs Wetter an.“"
},
{
"t": "Da igual",
"n": "Egal; Ist doch egal",
"pos": "phr",
"ex": "—¿Vino o cerveza? —Me da igual.",
"exN": "„Wein oder Bier?“ – „Ist mir egal.“"
},
{
"t": "¡Qué bien!",
"n": "Wie schön!; Super!",
"pos": "phr",
"ex": "¿Te han dado el trabajo? ¡Qué bien!",
"exN": "Du hast die Stelle bekommen? Wie schön!"
},
{
"t": "¡Qué pena!",
"n": "Wie schade!",
"pos": "phr",
"note": "Auch: ¡Qué lástima!",
"ex": "¿No puedes venir? ¡Qué pena!",
"exN": "Du kannst nicht kommen? Wie schade!"
},
{
"t": "¿En serio?",
"n": "Im Ernst?; Wirklich?",
"pos": "phr",
"ex": "¿En serio? ¡No me lo creo!",
"exN": "Im Ernst? Das glaube ich nicht!"
},
{
"t": "¡No me digas!",
"n": "Was du nicht sagst!; Echt?",
"pos": "phr",
"note": "Ausdruck der Überraschung.",
"ex": "—Me caso en junio. —¡No me digas!",
"exN": "„Ich heirate im Juni.“ – „Echt jetzt?“"
},
{
"t": "¿Qué pasa?",
"n": "Was ist los?",
"pos": "phr",
"ex": "¿Qué pasa? Pareces preocupado.",
"exN": "Was ist los? Du siehst besorgt aus."
},
{
"t": "No te preocupes",
"n": "Mach dir keine Sorgen",
"pos": "phr",
"note": "Mit usted: no se preocupe.",
"ex": "No te preocupes, todo va a salir bien.",
"exN": "Mach dir keine Sorgen, alles wird gut."
},
{
"t": "Me alegro",
"n": "Das freut mich (über eine gute Nachricht)",
"pos": "phr",
"ex": "Me alegro de verte.",
"exN": "Schön, dich zu sehen."
},
{
"t": "Tengo prisa",
"n": "Ich habe es eilig",
"pos": "phr",
"note": "Lateinamerika eher: estoy apurado / estoy apurada.",
"ex": "Lo siento, tengo prisa.",
"exN": "Tut mir leid, ich habe es eilig."
},
{
"t": "¿Quedamos?",
"n": "Treffen wir uns?",
"pos": "phr",
"note": "quedar = sich verabreden (Spanien).",
"ex": "¿Quedamos el sábado para tomar algo?",
"exN": "Treffen wir uns am Samstag auf einen Drink?"
},
{
"t": "¡Vamos!",
"n": "Los geht's!; Komm schon!",
"pos": "phr",
"ex": "¡Vamos, que llegamos tarde!",
"exN": "Los, wir kommen zu spät!"
},
{
"t": "Hace calor",
"n": "Es ist heiß; Es ist warm",
"pos": "phr",
"note": "Wetter mit hacer.",
"ex": "Hoy hace mucho calor.",
"exN": "Heute ist es sehr heiß."
},
{
"t": "Hace frío",
"n": "Es ist kalt",
"pos": "phr",
"ex": "En invierno hace frío en Madrid.",
"exN": "Im Winter ist es kalt in Madrid."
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
"n": "das Ausland (z. B. Urlaub im …); der Ausländer",
"pos": "n",
"ex": "Trabajé dos años en el extranjero.",
"exN": "Ich habe zwei Jahre im Ausland gearbeitet.",
"g": "m"
},
{
"t": "la frontera",
"n": "die Grenze (zwischen Ländern)",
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
"n": "die Fahrkarte; das Ticket (Spanien)",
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
"n": "der Koffer (für die Reise)",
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
"n": "der Zug (Eisenbahn)",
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
"ex": "Tengo una reserva a nombre de Marta.",
"exN": "Ich habe eine Reservierung auf den Namen Marta.",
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
"n": "die (Land-)Karte; der Stadtplan",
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
"n": "die Rechnung (im Restaurant)",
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
"n": "die Speisekarte (gleiches Wort wie „der Brief“)",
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
"n": "lecker (gleiches Wort wie „reich“) (m / f)",
"pos": "adj",
"ex": "¡Qué rico está!",
"exN": "Wie lecker!"
},
{
"t": "picante",
"n": "scharf (Essen)",
"pos": "adj",
"ex": "¿Es picante?",
"exN": "Ist es scharf?"
},
{
"t": "cocinar",
"n": "kochen (Essen zubereiten)",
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
"n": "die Paprika (Gemüse)",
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
"n": "frisch (Lebensmittel, kühl) (m / f)",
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
"n": "gebraten (Ofen, Grill); gegrillt (m / f)",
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
"n": "das belegte Brötchen (Mex.); der Kuchen (Südamerika)",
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
"n": "das Weinglas; der Drink (in der Bar)",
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
"n": "der Kuchen (Gebäck)",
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
"n": "süß (Geschmack)",
"pos": "adj",
"ex": "Este postre es demasiado dulce.",
"exN": "Diese Nachspeise ist zu süß."
},
{
"t": "freír",
"n": "frittieren; braten (in Öl)",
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
"n": "braten (im Ofen); grillen",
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
"n": "der Teller; das Gericht (Essen)",
"pos": "n",
"g": "m",
"ex": "Un plato de sopa caliente.",
"exN": "Ein Teller heiße Suppe."
},
{
"t": "la receta",
"n": "das Rezept (zum Kochen)",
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
"n": "das Stück (Kuchen, Brot)",
"pos": "n",
"g": "m",
"ex": "Un trozo de pastel.",
"exN": "Ein Stück Kuchen."
},
{
"t": "la lata",
"n": "die Dose (Konserve, Getränk)",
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
"n": "die Partei; das Spiel (Sport)",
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
"n": "die Gesellschaft (alle Menschen)",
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
"n": "fordern (nachdrücklich); verlangen (nachdrücklich)",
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
"n": "die Quelle; der Brunnen (Springbrunnen)",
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
"n": "die Bühne (Theater)",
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
"n": "senden (TV, Radio); ausstrahlen",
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
"n": "von (Besitz, Herkunft); aus",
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
"n": "zu; nach (Richtung); an (jemanden)",
"pos": "prep",
"ex": "Mañana voy a Madrid.",
"exN": "Morgen fahre ich nach Madrid."
},
{
"t": "en",
"n": "in; auf (Ort)",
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
"n": "dieser (m) / diese (f) (hier bei mir)",
"pos": "pron",
"ex": "Esta casa es muy bonita.",
"exN": "Dieses Haus ist sehr schön."
},
{
"t": "ir",
"n": "gehen (irgendwohin); fahren (hin)",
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
"n": "über (Thema, Lage)",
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
"ex": "Yo me llamo Marta.",
"exN": "Ich heiße Marta."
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
"n": "wollen; lieben (gernhaben)",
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
"n": "seit; von (Startpunkt: von … an)",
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
"n": "passieren (geschehen); verbringen (Zeit)",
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
"n": "müssen; sollen (Pflicht)",
"pos": "v",
"ex": "Debes descansar.",
"exN": "Du solltest dich ausruhen."
},
{
"t": "entonces",
"n": "dann (in dem Fall); also (Folge)",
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
"n": "tragen; (mit)bringen (dorthin)",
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
"n": "denken (nachdenken)",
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
"n": "bitten (um etwas); bestellen (im Restaurant)",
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
"n": "hören (mit den Ohren wahrnehmen)",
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
"n": "spielen (Spiel, Sport)",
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
"n": "die Geschichte (Vergangenheit, allgemein)",
"pos": "n",
"g": "f",
"ex": "Me encanta la historia de España.",
"exN": "Ich liebe die Geschichte Spaniens."
},
{
"t": "el camino",
"n": "der Weg (den man geht)",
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
"n": "das Geld (allgemein)",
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
"n": "der Grund (für etwas); die Vernunft",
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
"n": "das Auto (Spanien)",
"pos": "n",
"g": "m",
"ex": "Vamos en coche.",
"exN": "Wir fahren mit dem Auto."
},
{
"t": "la comida",
"n": "das Essen (Mahlzeit)",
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
"n": "klein (Größe) (m / f)",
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
"n": "leicht (nicht schwierig); einfach (nicht schwierig)",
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
"n": "schlecht (Adjektiv) (m / f)",
"pos": "adj",
"ex": "Hace mal tiempo.",
"exN": "Es ist schlechtes Wetter."
},
{
"t": "claro / clara",
"n": "klar; hell (Farbe) (m / f)",
"pos": "adj",
"note": "¡Claro! = Natürlich!",
"ex": "¿Vienes? ¡Claro!",
"exN": "Kommst du? Klar!"
},
{
"t": "viejo / vieja",
"n": "alt (nicht jung, nicht neu) (m / f)",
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
"n": "dort (weg von uns beiden)",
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
"n": "fast (beinahe)",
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
"n": "gegen (jemanden, etwas)",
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
"n": "außerdem (Satzanfang)",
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
"n": "hundert (genau 100)",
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
"n": "bitte (wenn man um etwas bittet)",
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
