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
  topics: [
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
"n": "verlassen (m / f)",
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
"n": "die Geschichte; die Erzählung",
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
"n": "hübsch (m / f)",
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
"n": "Englisch",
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
"n": "die Eule; der Uhu",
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
"n": "der Koffer; die Truhe",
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
"n": "der Gang; der Flur",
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
"n": "das Spiel",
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
"n": "das Land; das Feld",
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
"n": "das Glück",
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
"n": "die Spur; der Hinweis",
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
"n": "die Anzeige",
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
"n": "gleich; jetzt sofort (Mex.)",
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
"id": "essen-obst",
"name": "Lebensmittel · Obst",
"words": [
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
}
]
},
{
"id": "essen-gemuese",
"name": "Lebensmittel · Gemüse",
"words": [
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
}
]
},
{
"id": "essen-gewuerze",
"name": "Lebensmittel · Kräuter & Gewürze",
"words": [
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
}
]
},
{
"id": "essen-fleisch",
"name": "Lebensmittel · Fleisch & Wurst",
"words": [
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
}
]
},
{
"id": "essen-fisch",
"name": "Lebensmittel · Fisch & Meeresfrüchte",
"words": [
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
}
]
},
{
"id": "essen-milch",
"name": "Lebensmittel · Milchprodukte & Eier",
"words": [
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
}
]
},
{
"id": "essen-brot",
"name": "Lebensmittel · Brot, Getreide & Hülsenfrüchte",
"words": [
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
}
]
},
{
"id": "essen-getraenke",
"name": "Lebensmittel · Getränke",
"words": [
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
}
]
},
{
"id": "essen-suess",
"name": "Lebensmittel · Süßes & Nachspeisen",
"words": [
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
}
]
},
{
"id": "essen-kochen",
"name": "Lebensmittel · Kochen & Küche",
"words": [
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
"n": "schlagen; verquirlen",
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
"n": "wählen; abstimmen",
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
"n": "die Nachricht",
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
"n": "vielleicht",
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
