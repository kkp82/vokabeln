// Grammar topics from Kai's Babbel lessons and course handouts: a short rule, examples and gap sentences to practise.
// Tasks, one per line: sentence with the [gap]|German|hint shown next to the gap|other correct answers, comma separated
// The hint may be empty where it would give the answer away ("llevar oder traer?").
// Two or more words in the hint, separated by " / ", are the choice; typing the wrong one is a mistake, not a typo.
// Progress is stored by topic id and line number (`gk` in app.js): add new tasks at the end, never in between.
(function () {
  const G = [];
  const topic = (id, title, rules, examples, tasks) => G.push({
    id, title, rules,
    ex: examples.trim().split("\n").map((l) => l.split("|")),
    tasks: tasks.trim().split("\n").map((l) => { const [es, de, hint, alt] = l.split("|"); return { es, de, hint, alt: alt ? alt.split(",") : [] }; }),
  });

  topic("past", "Indefinido, Imperfecto oder Perfecto?", [
    "Indefinido: abgeschlossen, an einem bestimmten Zeitpunkt. Signale: ayer, la semana pasada, en 2008, de repente.",
    "Imperfecto: Hintergrund, Gewohnheit, Beschreibung. Signale: antes, siempre, de niño, mientras.",
    "Perfecto: der Zeitraum läuft noch. Signale: hoy, esta semana, ya. In Lateinamerika steht hier meist das Indefinido.",
  ], `
Cuando apuntó al arco, estaba rodeada de jugadoras.|Als sie aufs Tor zielte, war sie von Spielerinnen umgeben.
Esta semana he ganado tres veces al ajedrez.|Diese Woche habe ich dreimal beim Schach gewonnen.`, `
La semana pasada [gané] tres veces al ajedrez.|Letzte Woche habe ich dreimal beim Schach gewonnen.|ganar, yo
Esta semana [he ganado] tres veces al ajedrez.|Diese Woche habe ich dreimal beim Schach gewonnen.|ganar, yo|gané
De niño [jugaba] al fútbol todos los días.|Als Kind spielte ich jeden Tag Fußball.|jugar, yo
De repente [empezó] a llover.|Plötzlich fing es an zu regnen.|empezar
Mientras la delantera avanzaba, la defensa se [compactaba].|Während die Stürmerin vorrückte, zog sich die Abwehr zusammen.|compactar
Ayer no [pude] dormir.|Gestern konnte ich nicht schlafen.|poder, yo
Antes mi abuela [vivía] en el campo.|Früher wohnte meine Oma auf dem Land.|vivir
Cuando llegué a casa, mi hermano [estaba] en la cocina.|Als ich nach Hause kam, war mein Bruder in der Küche.|estar`);

  topic("meaning", "sabía oder supe? Verben mit zwei Bedeutungen", [
    "Imperfecto = Zustand, Indefinido = Ereignis. Bei diesen Verben ändert sich dadurch die Übersetzung.",
    "saber: sabía = wusste, supe = erfuhr. conocer: conocía = kannte, conocí = lernte kennen.",
    "poder: podía = konnte (war in der Lage), pude = schaffte es, no pude = schaffte es nicht.",
    "querer: quería = wollte, quise = versuchte, no quise = weigerte mich.",
    "tener que: tenía que = sollte eigentlich (offen, ob es passiert ist), tuve que = musste und tat es.",
  ], `
Conocía a muchos españoles. A Luis lo conocí ayer.|Ich kannte viele Spanier. Luis habe ich gestern kennengelernt.
No quería viajar, pero tuve que ir.|Ich wollte nicht verreisen, aber ich musste hin.`, `
No [sabía] que eras de España.|Ich wusste nicht, dass du aus Spanien bist.|sabía / supe
Ayer [supe] que Ana se casa.|Gestern habe ich erfahren, dass Ana heiratet.|sabía / supe
[Conocí] a mi novia en una fiesta el año pasado.|Ich habe meine Freundin letztes Jahr auf einer Party kennengelernt.|conocía / conocí
Cuando llegué a Madrid, ya [conocía] a mucha gente.|Als ich nach Madrid kam, kannte ich schon viele Leute.|conocía / conocí
De niño no [podía] montar en bicicleta.|Als Kind konnte ich nicht Fahrrad fahren.|podía / pude
Después de tres intentos, por fin [pude] abrir la puerta.|Nach drei Versuchen schaffte ich es endlich, die Tür zu öffnen.|podía / pude
De pequeña siempre [quería] ser médica.|Als Kind wollte ich immer Ärztin werden.|quería / quise
Le ofrecí ayuda, pero no [quiso] aceptarla.|Ich bot ihm Hilfe an, aber er weigerte sich, sie anzunehmen.|quería / quiso
[Tenía que] llamar a mi familia, pero se me olvidó.|Ich sollte eigentlich meine Familie anrufen, habe es aber vergessen.|tenía que / tuve que
Perdimos el tren y [tuvimos que] tomar un taxi.|Wir verpassten den Zug und mussten ein Taxi nehmen.|teníamos que / tuvimos que
[Quise] abrir la ventana, pero no se movía.|Ich versuchte, das Fenster zu öffnen, aber es bewegte sich nicht.|quería / quise
Había tanto ruido que no [pude] dormir en toda la noche.|Es war so laut, dass ich es die ganze Nacht nicht schaffte zu schlafen.|podía / pude`);

  topic("si", "Bedingungen mit si", [
    "Möglich: si + Presente, dann Presente oder Futuro.",
    "Unwahrscheinlich: si + Subjuntivo imperfecto (tuviera), dann Condicional (haría).",
    "Vorbei: si + hubiera + Partizip, dann habría + Partizip.",
    "Nach si (wenn) steht nie Futuro oder Condicional.",
  ], `
Si hace mal tiempo, me compro un paraguas.|Wenn das Wetter schlecht ist, kaufe ich mir einen Regenschirm.
Si no tuviera novio, Clara se quedaría en Cancún.|Wenn sie keinen Freund hätte, würde Clara in Cancún bleiben.
Si Felipe me hubiera invitado, habría ido a la fiesta.|Wenn Felipe mich eingeladen hätte, wäre ich auf die Party gegangen.`, `
Si [hace] mal tiempo, me compro un paraguas.|Wenn das Wetter schlecht ist, kaufe ich mir einen Regenschirm.|hacer
Si [tuviera] dinero, compraría una casa.|Wenn ich Geld hätte, würde ich ein Haus kaufen.|tener, yo|tuviese
Si fuera rico, [viajaría] por todo el mundo.|Wenn ich reich wäre, würde ich um die ganze Welt reisen.|viajar, yo
Si [hubiera sabido] eso, te habría llamado.|Wenn ich das gewusst hätte, hätte ich dich angerufen.|saber, yo|hubiese sabido
Si me hubieras invitado, [habría ido] a la fiesta.|Wenn du mich eingeladen hättest, wäre ich auf die Party gegangen.|ir, yo|hubiera ido
Si no [tienes] tiempo, lo hago yo.|Wenn du keine Zeit hast, mache ich es.|tener, tú
Si [pudieras] elegir, ¿dónde vivirías?|Wenn du wählen könntest, wo würdest du wohnen?|poder, tú|pudieses
Si lloviera, nos [quedaríamos] en casa.|Wenn es regnen würde, würden wir zu Hause bleiben.|quedar(se), nosotros`);

  topic("subj", "Wann steht der Subjuntivo?", [
    "Nach Wunsch, Gefühl und Zweifel mit „que“: quiero que, espero que, me alegro de que, no creo que.",
    "Bei creo que und sé que steht der normale Indikativ.",
    "Form: -ar bekommt e (hablar, hable), -er und -ir bekommen a (comer, coma).",
  ], `
Quiero que me ayudes.|Ich möchte, dass du mir hilfst.
Creo que tienes razón. No creo que tengas razón.|Ich glaube, du hast recht. Ich glaube nicht, dass du recht hast.`, `
Quiero que me [ayudes].|Ich möchte, dass du mir hilfst.|ayudar, tú
Espero que [tengas] un buen viaje.|Ich hoffe, dass du eine gute Reise hast.|tener, tú
Creo que Pedro [tiene] razón.|Ich glaube, dass Pedro recht hat.|tiene / tenga
No creo que Pedro [tenga] razón.|Ich glaube nicht, dass Pedro recht hat.|tiene / tenga
Es mejor que [preparemos] algo para picar.|Es ist besser, wenn wir etwas zum Knabbern vorbereiten.|preparar, nosotros
Me alegro de que [estés] aquí.|Ich freue mich, dass du hier bist.|estar, tú
Sé que Ana [vive] en Cancún.|Ich weiß, dass Ana in Cancún wohnt.|vive / viva
Ojalá [haga] buen tiempo mañana.|Hoffentlich ist morgen gutes Wetter.|hacer`);

  topic("neg", "Befehle und Verbote", [
    "Befehl an tú: meist wie die él-Form (corre, come). Kurzformen: di, haz, ve, pon, sal, sé, ten, ven.",
    "Verbot: no + Subjuntivo (no corras).",
    "Pronomen hängen am Befehl (dime), beim Verbot stehen sie davor (no me digas).",
  ], `
¡Corre! ¡No corras durante un terremoto!|Lauf! Lauf nicht während eines Erdbebens!
¡No tengáis miedo!|Habt keine Angst!`, `
¡No [corras] durante un terremoto!|Lauf nicht während eines Erdbebens!|correr, tú
¡No [conduzcas] el coche!|Fahr das Auto nicht!|conducir, tú
¡No [estéis] tristes!|Seid nicht traurig!|estar, vosotros
[Ven] aquí, por favor.|Komm bitte her.|venir, tú
¡No [tengáis] miedo!|Habt keine Angst!|tener, vosotros
[Cierra] la puerta, por favor.|Mach bitte die Tür zu.|cerrar, tú
No me [llames] esta noche.|Ruf mich heute Abend nicht an.|llamar, tú
[Pon] la mesa, por favor.|Deck bitte den Tisch.|poner, tú`);

  topic("when", "cuando, aunque, por mucho que", [
    "Zukunft oder offen: Subjuntivo. ¿Me llamas cuando llegues?",
    "Gewohnheit, Tatsache oder Vergangenheit: Indikativ. Cuando me levanto, …",
    "aunque + Indikativ = obwohl, aunque + Subjuntivo = auch wenn.",
    "por mucho que und por poco que (egal wie viel, wie wenig) hier mit Subjuntivo.",
  ], `
Iré al festival aunque llueva.|Ich gehe aufs Festival, auch wenn es regnet.
Aunque llueve, voy al festival.|Obwohl es regnet, gehe ich aufs Festival.`, `
¿Me llamas cuando [llegues] a casa?|Rufst du mich an, wenn du zu Hause ankommst?|llegas / llegues
Cuando me [levanto], siempre me duele la espalda.|Wenn ich aufstehe, tut mir immer der Rücken weh.|levanto / levante
Mañana iré al festival aunque [llueva].|Morgen gehe ich aufs Festival, auch wenn es regnen sollte.|llueve / llueva
Mira por la ventana: aunque [llueve], hay gente en la calle.|Schau aus dem Fenster: Obwohl es regnet, sind Leute auf der Straße.|llueve / llueva
Por mucho que [pidas], no te daré mi móvil.|Egal wie sehr du bittest, ich gebe dir mein Handy nicht.|pedir, tú
Por poco que [duerma], nunca está cansado.|Egal wie wenig er schläft, er ist nie müde.|dormir, él
Cuando [sea] mayor, quiero ser médico.|Wenn ich groß bin, will ich Arzt werden.|soy / sea
Cuando [era] niña, vivía en Perú.|Als ich ein Kind war, wohnte ich in Peru.|era / sea`);

  topic("acabar", "acabar de, con, en und seguir sin", [
    "acabar de + Infinitiv: gerade etwas getan haben.",
    "acabar con: beenden, Schluss machen mit.",
    "acabar en: in etwas enden (Ergebnis).",
    "seguir sin + Infinitiv: immer noch nicht.",
  ], `
Acabo de terminar todas mis tareas.|Ich habe gerade alle meine Aufgaben erledigt.
Siguen sin resolver el problema.|Sie haben das Problem immer noch nicht gelöst.`, `
Pedro acaba [de] desayunar.|Pedro hat gerade gefrühstückt.|de / con / en
La crisis acabó [con] la carrera de muchos banqueros.|Die Krise beendete die Karriere vieler Banker.|de / con / en
Todos los proyectos de esta empresa acabaron [en] un desastre.|Alle Projekte dieser Firma endeten in einer Katastrophe.|de / con / en
Siguen [sin] resolver el problema.|Sie haben das Problem immer noch nicht gelöst.|una palabra
[Acabo] de llegar a casa.|Ich bin gerade nach Hause gekommen.|acabar, yo
[Sigo] sin entender la pregunta.|Ich verstehe die Frage immer noch nicht.|seguir, yo
La discusión acabó [en] una pelea.|Die Diskussion endete in einem Streit.|de / en
Tenemos que acabar [con] este problema.|Wir müssen mit diesem Problem Schluss machen.|de / con`);

  topic("traer", "llevar oder traer?", [
    "traer: hierher bringen, zu der Person, die spricht.",
    "llevar: woandershin bringen, weg von der Person, die spricht.",
    "llevarse: mitnehmen. Llévate la comida.",
    "Wer eingeladen ist, fragt am Telefon: ¿Llevo algo? Wer einlädt, antwortet: Sí, trae algo de beber.",
  ], `
Nos van a traer la comida a casa.|Sie werden uns das Essen nach Hause bringen.
¿Llevo algo de comida? – No, trae solo algo de beber.|Soll ich etwas zu essen mitbringen? – Nein, bring nur etwas zu trinken mit.`, `
Estoy en casa. ¿Me puedes [traer] un vaso de agua?|Ich bin zu Hause. Kannst du mir ein Glas Wasser bringen?|
Voy a [llevar] a los niños al colegio.|Ich bringe die Kinder zur Schule.|
Voy a tu fiesta. ¿[Llevo] algo de comida?|Ich komme zu deiner Party. Soll ich etwas zu essen mitbringen?|
Ven a mi casa y [trae] algo de beber.|Komm zu mir und bring etwas zu trinken mit.||tráete
Camarero, ¿nos [trae] la cuenta, por favor?|Herr Ober, bringen Sie uns bitte die Rechnung?||puede traer
[Llévate] el paraguas, va a llover.|Nimm den Regenschirm mit, es wird regnen.||lleva
Yo [traigo] pan para todos, ¡aquí está!|Ich bringe Brot für alle mit, hier ist es!|`);

  topic("porpara", "por oder para?", [
    "para: Ziel, Zweck, Empfänger, Frist. Es para ti. Trabajo para vivir.",
    "por: Grund, Weg, Dauer, Tausch, Mittel. Gracias por todo. Lo compré por diez euros.",
    "Faustregel: „um zu“ ist immer para, „wegen“ ist immer por.",
  ], `
Este regalo es para ti.|Dieses Geschenk ist für dich.
Por tu culpa llegamos tarde.|Deinetwegen kommen wir zu spät.`, `
Este regalo es [para] mi madre.|Dieses Geschenk ist für meine Mutter.|por / para
Muchas gracias [por] tu ayuda.|Vielen Dank für deine Hilfe.|por / para
Estudio español [para] viajar a México.|Ich lerne Spanisch, um nach Mexiko zu reisen.|por / para
Paseamos [por] el parque.|Wir spazieren durch den Park.|por / para
Necesito el informe [para] el lunes.|Ich brauche den Bericht bis Montag.|por / para
Compré la bicicleta [por] cien euros.|Ich habe das Fahrrad für hundert Euro gekauft.|por / para
No salimos [por] la lluvia.|Wegen des Regens gehen wir nicht raus.|por / para
Necesitamos algo [para] picar.|Wir brauchen etwas zum Knabbern.|por / para`);

  topic("este", "este, ese, aquel", [
    "este: hier bei mir (aquí).",
    "ese: da, etwas weiter weg oder bei dir (ahí).",
    "aquel: dort drüben, weit weg (allí).",
    "este, esta, estos, estas · ese, esa, esos, esas · aquel, aquella, aquellos, aquellas",
  ], `
No estoy contenta con este peinado.|Ich bin mit dieser Frisur nicht zufrieden.
Aquella casa de allí es muy grande.|Das Haus dort drüben ist sehr groß.`, `
[Estos] zapatos de aquí son míos.|Diese Schuhe hier sind meine.|este
¿Me das [esas] llaves que están ahí?|Gibst du mir die Schlüssel da?|ese
[Aquella] montaña de allí es muy alta.|Der Berg dort drüben ist sehr hoch.|aquel
[Esta] sopa que estoy comiendo está fría.|Diese Suppe, die ich gerade esse, ist kalt.|este
[Aquellos] árboles de allí son castaños.|Die Bäume dort drüben sind Kastanien.|aquel
¿Qué es [ese] libro que tienes ahí?|Was ist das für ein Buch, das du da hast?|ese
[Esta] semana tengo mucho trabajo.|Diese Woche habe ich viel Arbeit.|este`);

  topic("relative", "Relativpronomen: que, quien, donde", [
    "que: der, die, das. Für Personen und Dinge, mit und ohne Komma. Es darf nie wegfallen.",
    "quien, Plural quienes: nur für Personen. Nach Präposition (con quien), nach ser oder nach Komma.",
    "Bei Dingen nach con, de, en: que, oft mit Artikel. La pintura con (la) que pinto.",
    "donde: wo, für Orte. Ohne Akzent.",
    "Mit Komma ist es nur eine Zusatzinformation, ohne Komma sagt der Satz, wer oder was gemeint ist.",
  ], `
Los invitados que estaban cansados se fueron.|Die Gäste, die müde waren, gingen. (nur diese)
Los invitados, que estaban cansados, se fueron.|Die Gäste gingen, sie waren müde. (alle)`, `
El libro [que] terminé ayer es muy interesante.|Das Buch, das ich gestern ausgelesen habe, ist sehr interessant.|que / quien
La mujer para [quien] trabajo es de Bogotá.|Die Frau, für die ich arbeite, ist aus Bogotá.|que / quien|la que,la cual
Ella es [quien] me llamó ayer.|Sie ist diejenige, die mich gestern angerufen hat.|que / quien|la que
Las personas [que] van a la fiesta son de muchos países.|Die Leute, die zur Party gehen, kommen aus vielen Ländern.|que / quienes
Los amigos con [quienes] viajo viven en Boston.|Die Freunde, mit denen ich reise, wohnen in Boston.|que / quien / quienes|los que,los cuales
Ese es el barrio [donde] vivo.|Das ist das Viertel, wo ich wohne.|que / donde|en el que,en que,en el cual
Esta es la pintura con [que] pinto.|Das ist die Farbe, mit der ich male.|que / quien|la que,la cual
Prefiero las fiestas [donde] hay música latina.|Mir sind Partys lieber, auf denen es lateinamerikanische Musik gibt.|que / donde|en las que,en que,en las cuales
Mi hermana, [que] vive en Lima, viene mañana.|Meine Schwester, die in Lima wohnt, kommt morgen.|que / donde|quien,la cual
El chico a [quien] quiero ver no está aquí.|Der Junge, den ich sehen will, ist nicht hier.|que / quien
Me gusta la canción [que] estás escuchando.|Mir gefällt das Lied, das du gerade hörst.|que / quien
¿Cómo se llama el restaurante [donde] cenamos ayer?|Wie heißt das Restaurant, in dem wir gestern zu Abend gegessen haben?|que / donde|en el que,en que,en el cual`);

  topic("loque", "Relativpronomen: lo que, lo cual, cuyo", [
    "lo que: was, das was. Lo que dijiste, es lo que me molesta, a lo que me refiero.",
    "Nach Komma, auf den ganzen Satz bezogen (…, was mich freut): lo que oder, förmlicher, lo cual. Nur que geht hier nicht.",
    "lo cual steht nie am Satzanfang und nie nach ser.",
    "cuyo, cuya, cuyos, cuyas: dessen, deren. Richtet sich nach dem Wort dahinter. Eher schriftlich.",
    "In Fragen nicht cuyo, sondern de quién: ¿De quién es?",
  ], `
Lo que dijiste no es cierto.|Was du gesagt hast, stimmt nicht.
Es un escritor cuyas novelas son famosas.|Er ist ein Schriftsteller, dessen Romane berühmt sind.`, `
[Lo que] más me gustó fue la música.|Was mir am besten gefiel, war die Musik.|lo que / lo cual
Tu actitud es [lo que] me molesta.|Deine Haltung ist das, was mich stört.|lo que / lo cual
Marta llegó tarde, [lo cual] me sorprendió mucho.|Marta kam zu spät, was mich sehr überraschte.|que / lo cual|lo que
El autor [cuyos] libros leo vive en México.|Der Autor, dessen Bücher ich lese, wohnt in Mexiko.|cuyo / cuya / cuyos / cuyas
La vecina [cuya] hija estudia conmigo es médica.|Die Nachbarin, deren Tochter mit mir studiert, ist Ärztin.|cuyo / cuya / cuyos / cuyas
Esto es a [lo que] me refiero.|Das ist es, worauf ich mich beziehe.|lo que / lo cual
¿De [quién] es este libro?|Wem gehört dieses Buch?|quien / quién
Es una ciudad [cuyas] playas son famosas.|Es ist eine Stadt, deren Strände berühmt sind.|cuyo / cuya / cuyos / cuyas
Bajaron la música, [lo que] alegró a los vecinos.|Sie machten die Musik leiser, was die Nachbarn freute.|que / lo que|lo cual
La novela, [cuyo] autor es colombiano, es muy larga.|Der Roman, dessen Autor Kolumbianer ist, ist sehr lang.|cuyo / cuya / cuyos / cuyas
No creo [lo que] dicen.|Ich glaube nicht, was sie sagen.|que / lo que
No sé de [quién] es esa chaqueta.|Ich weiß nicht, wem die Jacke da gehört.|quien / quién`);

  topic("compare", "Vergleichen: más, menos, tan, tanto", [
    "más … que und menos … que: mehr und weniger als.",
    "tan + Adjektiv + como: so … wie.",
    "tanto, tanta, tantos, tantas + Nomen + como: so viel … wie. Nach dem Verb: tanto como.",
    "Unregelmäßig: mejor, peor, mayor, menor. Vor Zahlen: más de.",
  ], `
Yo leo tanto como tú.|Ich lese so viel wie du.
Has bebido tanto vino como yo.|Du hast so viel Wein getrunken wie ich.`, `
Eres [tan] alto como tu padre.|Du bist so groß wie dein Vater.|tan / tanto
Yo leo [tanto] como tú.|Ich lese so viel wie du.|tan / tanto
No tengo [tantas] amigas como Ana.|Ich habe nicht so viele Freundinnen wie Ana.|tanto
Piero tiene más carisma [que] los demás.|Piero hat mehr Charisma als die anderen.|que / como / de
Has bebido tanto vino [como] yo.|Du hast so viel Wein getrunken wie ich.|que / como / de
Este helado es [mejor] que el otro.|Dieses Eis ist besser als das andere.|bueno
Tengo más [de] cien libros.|Ich habe mehr als hundert Bücher.|que / como / de
No hay [tanta] gente como ayer.|Es sind nicht so viele Leute da wie gestern.|tanto`);

  topic("quant", "mucho, otro, ninguno, mismo", [
    "Sie richten sich nach dem Nomen: muchas amigas, otra vez, los mismos televisores.",
    "Vor männlichem Nomen: algún, ningún. Ohne Nomen: alguno, ninguno.",
    "otro steht ohne un: otro café = noch ein Kaffee, ein anderer Kaffee.",
    "Nach einem Pronomen heißt mismo „selbst“: ella misma.",
  ], `
¿No hablas con ninguna vecina?|Sprichst du mit keiner Nachbarin?
El plan lo hicimos nosotros mismos.|Den Plan haben wir selbst gemacht.`, `
Tengo [muchas] amigas en Madrid.|Ich habe viele Freundinnen in Madrid.|mucho
¿Ustedes tienen [algún] libro de cocina?|Haben Sie irgendein Kochbuch?|alguno
No tengo [ningún] problema.|Ich habe kein Problem.|ninguno
¿Libros? No tengo [ninguno].|Bücher? Ich habe keins.|ningún / ninguno
Él necesita [otro] bolígrafo.|Er braucht einen anderen Kugelschreiber.|otro / un otro
Tenemos las [mismas] cucharas.|Wir haben dieselben Löffel.|mismo
Ella [misma] decidió dejar el coche en casa.|Sie selbst hat beschlossen, das Auto zu Hause zu lassen.|mismo
Hay [poca] leche en la nevera.|Es ist wenig Milch im Kühlschrank.|poco`);

  topic("todo", "todo und cada", [
    "todo allein = alles: Eso es todo.",
    "todo el, toda la = der, die, das ganze: todo el día.",
    "todos los, todas las = alle, jeder: todos los años.",
    "cada = jeder, jede, jedes. Bleibt gleich und steht ohne Artikel: cada año.",
  ], `
He entrenado todo el día y toda la noche.|Ich habe den ganzen Tag und die ganze Nacht trainiert.
Todos los jugadores están aquí.|Alle Spieler sind hier.`, `
He trabajado [todo] el día.|Ich habe den ganzen Tag gearbeitet.|todo / toda / todos / todas
Habéis cocinado [toda] la semana.|Ihr habt die ganze Woche gekocht.|todo / toda / todos / todas
[Todos] los jugadores están aquí.|Alle Spieler sind hier.|todo / toda / todos / todas
Eso es [todo], gracias.|Das ist alles, danke.|todo / toda / todos / todas
Vamos a España [cada] año.|Wir fahren jedes Jahr nach Spanien.|cada / todos
[Todas] las noches leo un poco.|Jeden Abend lese ich ein bisschen.|todo / toda / todos / todas
Voy al mercado todos [los] sábados.|Ich gehe jeden Samstag auf den Markt.|Artikel`);

  topic("adj", "Adjektiv davor oder danach?", [
    "Normal steht das Adjektiv nach dem Nomen: una casa antigua.",
    "Einige ändern davor ihre Bedeutung: antiguo (ehemalig / alt), viejo (langjährig / alt), pobre (bedauernswert / arm), único (einzig / einzigartig), grande (großartig / groß).",
    "Davor wird grande zu gran, bueno zu buen, malo zu mal.",
  ], `
mi antiguo piso, una casa antigua|meine ehemalige Wohnung, ein altes Haus
el único hombre, un hombre único|der einzige Mann, ein einzigartiger Mann`, `
Paso a menudo por mi [antiguo piso].|Ich komme oft an meiner ehemaligen Wohnung vorbei.|piso antiguo / antiguo piso
Viven en una [casa antigua] del siglo XV.|Sie wohnen in einem alten Haus aus dem 15. Jahrhundert.|casa antigua / antigua casa
Mi [pobre amigo] está enfermo.|Mein armer Freund (er tut mir leid) ist krank.|amigo pobre / pobre amigo
Era una [familia pobre] y no tenía dinero.|Es war eine arme Familie, und sie hatte kein Geld.|familia pobre / pobre familia
Pedro es el [único hombre] del grupo.|Pedro ist der einzige Mann der Gruppe.|hombre único / único hombre
Nadie es como él, es un [hombre único].|Niemand ist wie er, er ist ein einzigartiger Mann.|hombre único / único hombre
Cervantes fue un [gran] escritor.|Cervantes war ein großartiger Schriftsteller.|grande
Hoy hace [buen] tiempo.|Heute ist das Wetter gut.|bueno`);

  topic("mente", "Adverbien: rápidamente, bien, mal", [
    "Adjektiv auf -o: weibliche Form + mente. rápido, rápidamente.",
    "Adjektiv auf -e oder Konsonant: direkt + mente. fácil, fácilmente.",
    "Der Akzent des Adjektivs bleibt.",
    "bueno wird zu bien, malo zu mal.",
  ], `
Frecuentemente voy a nadar.|Ich gehe häufig schwimmen.
Yo nado lento, tú nadas rápido.|Ich schwimme langsam, du schwimmst schnell.`, `
Me duermo [fácilmente].|Ich schlafe leicht ein.|fácil
Terminó el examen [rápidamente].|Er hat die Prüfung schnell beendet.|rápido + mente
[Seguramente] viene más tarde.|Er kommt sicherlich später.|seguro + mente
[Frecuentemente] voy a nadar.|Ich gehe häufig schwimmen.|frecuente
Vosotros no jugáis [mal].|Ihr spielt nicht schlecht.|malo / mal
Lucía canta muy [bien].|Lucía singt sehr gut.|buena / bien
[Normalmente] desayuno en casa.|Normalerweise frühstücke ich zu Hause.|normal`);

  topic("isimo", "Verstärken: -ísimo und -ón", [
    "-ísimo = sehr, äußerst: guapo, guapísimo. Der letzte Vokal fällt weg.",
    "Schreibweise passt sich an: rico, riquísimo · largo, larguísimo.",
    "-ón macht größer oder heftiger: fiesta, fiestón · resaca, resacón (dann männlich).",
    "Staunen: ¡Vaya helado más rico! ¡Qué helado más rico!",
  ], `
¡Vaya examen más difícil!|Was für eine schwere Prüfung!
La sopa está riquísima.|Die Suppe ist äußerst lecker.`, `
Esta sopa está [riquísima].|Diese Suppe ist äußerst lecker.|rico + ísimo
Tu hermana es [guapísima].|Deine Schwester ist wunderschön.|guapo + ísimo
El examen fue [dificilísimo].|Die Prüfung war extrem schwer.|difícil + ísimo
El viaje fue [larguísimo].|Die Reise war extrem lang.|largo + ísimo
El año pasado hicimos un [fiestón].|Letztes Jahr haben wir eine Riesenparty gemacht.|fiesta + ón
Hoy tengo un [resacón].|Heute habe ich einen Riesenkater.|resaca + ón
¡Vaya helado [más] rico!|Was für ein leckeres Eis!|más / muy|tan`);

  topic("accents", "Kleine Wörter mit und ohne Akzent", [
    "tú = du, tu = dein · él = er, el = der · mí = mir, mich, mi = mein",
    "sí = ja, si = wenn, ob · sé = ich weiß, se = sich · té = Tee, te = dir, dich",
    "más = mehr, mas = aber (selten) · aún = noch, aun = sogar",
    "Fragewörter haben immer einen Akzent: qué, cómo, cuándo, dónde.",
  ], `
Tú tienes tu libro.|Du hast dein Buch.
No sé si viene. – Sí, viene.|Ich weiß nicht, ob er kommt. – Doch, er kommt.`, `
¿[Tú] eres de aquí?|Bist du von hier?|tu / tú
¿Dónde está [tu] hermana?|Wo ist deine Schwester?|tu / tú
No [sé] su nombre.|Ich weiß seinen Namen nicht.|se / sé
¿Este regalo es para [mí]?|Ist dieses Geschenk für mich?|mi / mí
[Si] tienes hambre, come algo.|Wenn du Hunger hast, iss etwas.|si / sí
Está a dieta, pero [aun] así engorda.|Er ist auf Diät, nimmt aber trotzdem zu.|aun / aún
No sé [cuándo] llega el tren.|Ich weiß nicht, wann der Zug ankommt.|cuando / cuándo
[Él] vive en Madrid.|Er wohnt in Madrid.|el / él`);

  topic("numbers", "Große Zahlen", [
    "mil bleibt immer gleich, ohne un: mil, dos mil, cien mil.",
    "Hunderter richten sich nach dem Nomen: doscientos euros, doscientas personas.",
    "Unregelmäßig: quinientos (500), setecientos (700), novecientos (900).",
    "un millón de, dos millones de + Nomen.",
  ], `
cinco mil euros, un millón de euros|fünftausend Euro, eine Million Euro
doscientas personas|zweihundert Personen`, `
Le debo cinco [mil] euros al banco.|Ich schulde der Bank fünftausend Euro.|1000
El coche cuesta [mil] euros.|Das Auto kostet tausend Euro.|mil / un mil
Vinieron [doscientas] personas.|Es kamen zweihundert Personen.|200
La casa cuesta un millón [de] euros.|Das Haus kostet eine Million Euro.|una palabra
El hotel tiene [quinientas] habitaciones.|Das Hotel hat fünfhundert Zimmer.|500
Cuesta [novecientos] euros.|Es kostet neunhundert Euro.|900
La ciudad tiene dos [millones] de habitantes.|Die Stadt hat zwei Millionen Einwohner.|millón`);

  window.LANGS["es-de"].grammar = G;
})();
