// Gap sentences for the verb trainer (Spanish with German translation).
// One line per sentence: infinitive|person (0 = yo … 5 = ellos/ustedes)|Spanish sentence|German sentence
//   {}      the gap
//   [ayer]  signal words that point to the tense; highlighted after answering
//   ~       at the start of the sentence: the Indefinido is also fine here (usual in Latin America)
//   =dime   optional 5th field: the word for the gap when it is not the plain verb form
(function (root) {
  const RAW = {
    presente: `
ser|3|Mis hermanos y yo {} muy diferentes.|Meine Geschwister und ich sind sehr verschieden.
ser|0|{} de Alemania, pero vivo en Madrid.|Ich bin aus Deutschland, aber ich wohne in Madrid.
estar|1|¿Dónde {} [ahora]?|Wo bist du jetzt?
estar|5|Las llaves {} en la mesa.|Die Schlüssel sind auf dem Tisch.
ir|0|[Todos los lunes] {} al mercado.|Jeden Montag gehe ich auf den Markt.
haber|2|{} mucha gente en la calle [ahora mismo].|Es sind gerade viele Leute auf der Straße.|=hay
tener|0|No {} tiempo [ahora].|Ich habe jetzt keine Zeit.
tener|1|¿Cuántos años {}?|Wie alt bist du?
hacer|1|¿Qué {} [los fines de semana]?|Was machst du an den Wochenenden?
poder|3|¿{} pagar con tarjeta?|Können wir mit Karte zahlen?
decir|2|Mi abuela [siempre] {} la verdad.|Meine Oma sagt immer die Wahrheit.
querer|0|{} un café con leche, por favor.|Ich will einen Milchkaffee, bitte.
saber|0|No {} dónde está mi teléfono.|Ich weiß nicht, wo mein Telefon ist.
poner|0|[Siempre] {} las llaves aquí.|Ich lege die Schlüssel immer hierhin.
venir|5|Mis padres {} a cenar [todos los domingos].|Meine Eltern kommen jeden Sonntag zum Abendessen.
dar|0|[Cada mañana] le {} agua al perro.|Jeden Morgen gebe ich dem Hund Wasser.
ver|3|[Casi nunca] {} la televisión.|Wir sehen fast nie fern.
salir|2|El tren {} [todos los días] a las ocho.|Der Zug fährt jeden Tag um acht ab.
traer|0|Hoy {} yo la ensalada, ¿vale?|Heute bringe ich den Salat mit, okay?
conocer|0|No {} a tu hermana.|Ich kenne deine Schwester nicht.
oír|0|Perdona, no te {} bien.|Entschuldige, ich höre dich nicht gut.
pedir|2|Marta [siempre] {} pescado en este restaurante.|Marta bestellt in diesem Restaurant immer Fisch.
dormir|5|Los niños {} [normalmente] diez horas.|Die Kinder schlafen normalerweise zehn Stunden.
sentir|0|Lo {} mucho.|Es tut mir sehr leid.
seguir|1|¿{} enfadado conmigo?|Bist du immer noch sauer auf mich?
jugar|5|Mis hijos {} al fútbol [los sábados].|Meine Kinder spielen samstags Fußball.
volver|2|Mi padre {} del trabajo [cada día] a las seis.|Mein Vater kommt jeden Tag um sechs von der Arbeit zurück.
pensar|1|¿Qué {} de esta idea?|Was denkst du über diese Idee?
empezar|2|La clase {} [siempre] a las nueve.|Der Unterricht fängt immer um neun an.
encontrar|0|No {} mis gafas.|Ich finde meine Brille nicht.
entender|0|No {} la pregunta.|Ich verstehe die Frage nicht.
leer|1|¿Cuántos libros {} [al mes]?|Wie viele Bücher liest du im Monat?
creer|0|{} que tienes razón.|Ich glaube, dass du recht hast.
vivir|4|¿Vosotros {} cerca de aquí?|Wohnt ihr hier in der Nähe?
hablar|2|Mi vecina {} cuatro idiomas.|Meine Nachbarin spricht vier Sprachen.
necesitar|3|{} más tiempo.|Wir brauchen mehr Zeit.
necesitar|1|¿{} ayuda con las maletas?|Brauchst du Hilfe mit den Koffern?
llevar|2|Mi hermana [siempre] {} gafas de sol.|Meine Schwester trägt immer eine Sonnenbrille.
entrar|2|[Normalmente] el sol {} por esta ventana.|Normalerweise scheint die Sonne durch dieses Fenster herein.
recordar|0|No {} su nombre.|Ich erinnere mich nicht an seinen Namen.
levantarse|0|[Todos los días] {} a las siete.|Ich stehe jeden Tag um sieben auf.
llamarse|1|¿Cómo {}?|Wie heißt du?
acostarse|5|Los niños {} [siempre] a las ocho.|Die Kinder gehen immer um acht ins Bett.
vestirse|2|Pablo [siempre] {} de negro.|Pablo kleidet sich immer schwarz.
sentirse|0|[Hoy] {} mucho mejor.|Heute fühle ich mich viel besser.
irse|3|Ya es tarde, {} a casa.|Es ist schon spät, wir gehen nach Hause.
despertarse|0|[Normalmente] {} sin despertador.|Normalerweise wache ich ohne Wecker auf.
acordarse|1|¿{} de mí?|Erinnerst du dich an mich?
preocuparse|2|Mi madre {} por todo.|Meine Mutter macht sich um alles Sorgen.
ducharse|0|[Siempre] {} por la mañana.|Ich dusche immer morgens.
deber|0|Le {} 5000 euros al banco.|Ich schulde der Bank 5000 Euro.
deber|2|¿Cuánto te {} Claudia?|Wie viel schuldet dir Claudia?
acabar|2|Pedro {} de desayunar.|Pedro hat gerade gefrühstückt.
acabar|0|{} de terminar todas mis tareas.|Ich habe gerade alle meine Aufgaben erledigt.
seguir|0|{} sin pagar el recibo del teléfono.|Ich habe die Telefonrechnung immer noch nicht bezahlt.
conducir|0|[Normalmente] {} yo, pero hoy no.|Normalerweise fahre ich, aber heute nicht.
ayudar|1|¿Me {} con la cena?|Hilfst du mir beim Abendessen?`,
    indefinido: `
tener|0|[Ayer] {} que trabajar [hasta las diez].|Gestern musste ich bis zehn Uhr arbeiten.
ser|2|La fiesta [del sábado pasado] {} un éxito.|Die Party letzten Samstag war ein Erfolg.
ir|3|[El verano pasado] {} a México.|Letzten Sommer sind wir nach Mexiko gefahren.
estar|0|[Anoche] {} en casa de Ana hasta las once.|Gestern Abend war ich bis elf bei Ana.
haber|2|[Ayer] {} un accidente en la autopista.|Gestern gab es einen Unfall auf der Autobahn.
hacer|1|¿Qué {} [anoche]?|Was hast du gestern Abend gemacht?
hacer|2|[De repente] {} un ruido extraño.|Plötzlich machte er ein seltsames Geräusch.
poder|0|[Anoche] no {} dormir ni un minuto.|Letzte Nacht konnte ich keine Minute schlafen.
decir|5|Mis padres me {} que no [el lunes pasado].|Meine Eltern haben mir letzten Montag Nein gesagt.
querer|2|[Ayer] le ofrecí mi ayuda a Luis, pero no {} aceptarla.|Gestern bot ich Luis meine Hilfe an, aber er weigerte sich, sie anzunehmen.
saber|0|[Ayer] {} la respuesta por casualidad.|Gestern erfuhr ich zufällig die Antwort.
poner|2|¿Quién {} mi abrigo aquí [ayer]?|Wer hat gestern meinen Mantel hierhin gelegt?
venir|5|Mis primos {} a verme [en 2019].|Meine Cousins kamen mich 2019 besuchen.
dar|2|Mi jefe me {} una buena noticia [ayer].|Mein Chef hat mir gestern eine gute Nachricht überbracht.
ver|0|[Hace dos días] {} una película muy buena.|Vor zwei Tagen habe ich einen sehr guten Film gesehen.
salir|3|[El viernes pasado] {} a bailar.|Letzten Freitag sind wir tanzen gegangen.
traer|1|¿{} algo de tu viaje [el mes pasado]?|Hast du letzten Monat etwas von deiner Reise mitgebracht?
conocer|0|{} a mi mejor amiga [en 2015].|Ich habe meine beste Freundin 2015 kennengelernt.
oír|2|[De repente], Juan {} un grito.|Plötzlich hörte Juan einen Schrei.
pedir|2|[Anoche] Marta {} una pizza.|Gestern Abend hat Marta eine Pizza bestellt.
dormir|5|Los niños {} doce horas [anoche].|Die Kinder haben letzte Nacht zwölf Stunden geschlafen.
seguir|2|El perro me {} hasta casa [ayer].|Der Hund ist mir gestern bis nach Hause gefolgt.
jugar|0|[Ayer] {} al tenis con mi hermano.|Gestern habe ich mit meinem Bruder Tennis gespielt.
volver|1|¿A qué hora {} [anoche]?|Um wie viel Uhr bist du gestern Abend zurückgekommen?
empezar|0|{} a estudiar español [en enero].|Ich habe im Januar angefangen, Spanisch zu lernen.
encontrar|3|[Ayer] {} un gato en el jardín.|Gestern haben wir eine Katze im Garten gefunden.
perder|0|{} mi cartera [la semana pasada].|Ich habe letzte Woche mein Portemonnaie verloren.
leer|2|Carmen {} todo el libro [en un día].|Carmen las das ganze Buch an einem Tag.
creer|5|[Aquel día] nadie me ayudó y no me {}.|An jenem Tag half mir niemand, und sie glaubten mir nicht.
escribir|2|Mi abuelo me {} esta carta [en 1995].|Mein Opa schrieb mir diesen Brief 1995.
abrir|5|{} esta tienda [hace diez años].|Sie haben diesen Laden vor zehn Jahren eröffnet.
llegar|0|[Ayer] {} tarde al trabajo.|Gestern bin ich zu spät zur Arbeit gekommen.
buscar|0|{} las llaves [durante una hora].|Ich habe die Schlüssel eine Stunde lang gesucht.
vivir|3|{} en Chile [de 2010 a 2014].|Wir haben von 2010 bis 2014 in Chile gelebt.
comer|1|¿Qué {} [ayer]?|Was hast du gestern gegessen?
beber|5|[Anoche] mis amigos {} demasiado.|Gestern Abend haben meine Freunde zu viel getrunken.
comprar|4|¿Dónde {} este sofá [el año pasado]?|Wo habt ihr letztes Jahr dieses Sofa gekauft?
entrar|2|[Anoche] {} un ladrón en la casa.|Gestern Nacht ist ein Dieb ins Haus eingebrochen.
necesitar|3|[Ayer] {} tres horas para llegar.|Gestern haben wir drei Stunden gebraucht, um hinzukommen.
terminar|2|La guerra {} [en 1945].|Der Krieg endete 1945.
levantarse|0|[Ayer] {} a las cinco.|Gestern bin ich um fünf aufgestanden.
acostarse|3|[Anoche] {} muy tarde.|Gestern Abend sind wir sehr spät ins Bett gegangen.
irse|2|Pedro {} [hace una hora].|Pedro ist vor einer Stunde gegangen.
divertirse|5|Los niños {} mucho [ayer].|Die Kinder hatten gestern viel Spaß.
quedarse|0|[El domingo pasado] {} en casa.|Letzten Sonntag bin ich zu Hause geblieben.
ponerse|2|Lucía {} muy contenta [cuando recibió la carta].|Lucía wurde sehr froh, als sie den Brief bekam.
despertarse|1|¿A qué hora {} [ayer]?|Um wie viel Uhr bist du gestern aufgewacht?
vestirse|2|Ana {} [en dos minutos] y salió corriendo.|Ana zog sich in zwei Minuten an und rannte hinaus.
sentarse|2|El hombre entró, {} [y] empezó a hablar.|Der Mann kam herein, setzte sich und fing an zu reden.
acabar|2|La crisis {} con la carrera de muchos banqueros [en 2008].|Die Krise beendete 2008 die Karriere vieler Banker.
conducir|0|[Anoche] {} yo a casa.|Gestern Abend bin ich nach Hause gefahren.
ayudar|5|[Ayer] mis amigos me {} con la mudanza.|Gestern haben mir meine Freunde beim Umzug geholfen.`,
    imperfecto: `
ser|2|[Antes] mi barrio {} muy tranquilo.|Früher war mein Viertel sehr ruhig.
ser|5|{} las tres de la mañana cuando sonó el teléfono.|Es war drei Uhr nachts, als das Telefon klingelte.
estar|0|{} en la ducha [cuando] llamaste.|Ich war gerade unter der Dusche, als du anriefst.
ir|3|[Cada verano] {} a la playa con mis abuelos.|Jeden Sommer fuhren wir mit meinen Großeltern ans Meer.
ir|0|[Antes] {} al colegio a pie [todos los días].|Früher ging ich jeden Tag zu Fuß zur Schule.
haber|2|[Antes] {} un cine en esta plaza.|Früher gab es an diesem Platz ein Kino.
tener|0|[Cuando] {} diez años, quería ser piloto.|Als ich zehn Jahre alt war, wollte ich Pilot werden.
tener|2|Mi abuelo {} [siempre] caramelos en el bolsillo.|Mein Opa hatte immer Bonbons in der Tasche.
hacer|2|{} mucho frío y no había nadie en la calle.|Es war sehr kalt, und niemand war auf der Straße.
poder|3|[Antes] {} fumar en los bares.|Früher durften wir in den Kneipen rauchen.
decir|2|[En aquella época], mi profesora [siempre] {} la misma frase.|Damals sagte meine Lehrerin immer denselben Satz.
querer|1|[De pequeño] {} ser astronauta, ¿verdad?|Als Kind wolltest du Astronaut werden, oder?
saber|0|Perdona, no {} que estabas enfermo.|Entschuldige, ich wusste nicht, dass du krank warst.
venir|5|Mis tíos {} a casa [todas las Navidades].|Meine Onkel und Tanten kamen jedes Jahr zu Weihnachten zu uns.
ver|3|[De niños] {} dibujos animados [cada tarde].|Als Kinder sahen wir jeden Nachmittag Zeichentrickfilme.
salir|0|[Antes] {} [todos los fines de semana].|Früher ging ich jedes Wochenende aus.
conocer|0|[Todavía no] {} a nadie en la ciudad [y] estaba un poco triste.|Ich kannte noch niemanden in der Stadt und war etwas traurig.
pedir|2|[De niña], mi hermana [siempre] {} helado de chocolate.|Als Kind bestellte meine Schwester immer Schokoladeneis.
dormir|2|[Mientras] el bebé {}, yo limpiaba la casa.|Während das Baby schlief, putzte ich das Haus.
jugar|5|Mis hermanos [siempre] {} en la calle [cuando eran pequeños].|Meine Brüder spielten immer auf der Straße, als sie klein waren.
volver|3|[Cada noche] {} a casa a las diez.|Jeden Abend kamen wir um zehn nach Hause.
pensar|2|[Antes] mi madre {} [siempre] en todo.|Früher dachte meine Mutter immer an alles.
entender|0|[Antes] [nunca] {} las bromas de mi abuelo.|Früher verstand ich die Witze meines Opas nie.
leer|2|Mi madre me {} un cuento [cada noche].|Meine Mutter las mir jeden Abend eine Geschichte vor.
creer|5|[Antes] muchos {} que la Tierra era plana.|Früher glaubten viele, die Erde sei flach.
escribir|2|Mi abuela me {} [todos los meses].|Meine Oma schrieb mir jeden Monat.
llegar|1|[Antes] [siempre] {} tarde.|Früher kamst du immer zu spät.
hablar|5|[Mientras] ellos {}, yo preparaba el café.|Während sie redeten, machte ich Kaffee.
trabajar|2|[Antes] mi padre {} en un banco.|Früher arbeitete mein Vater in einer Bank.
vivir|3|[Cuando éramos niños], {} en el campo.|Als wir Kinder waren, lebten wir auf dem Land.
comer|4|[Antes] {} más carne, ¿no?|Früher habt ihr mehr Fleisch gegessen, oder?
beber|0|[Antes] {} tres cafés [al día].|Früher trank ich drei Kaffee am Tag.
llevar|2|El ladrón {} una chaqueta negra.|Der Dieb trug eine schwarze Jacke.
mirar|2|[Mientras] yo cocinaba, Pablo {} por la ventana.|Während ich kochte, schaute Pablo aus dem Fenster.
esperar|3|{} el autobús [cuando] empezó a llover.|Wir warteten gerade auf den Bus, als es anfing zu regnen.
escuchar|0|[De joven] {} mucho rock.|In meiner Jugend hörte ich viel Rock.
levantarse|3|[En vacaciones] [siempre] {} tarde.|In den Ferien standen wir immer spät auf.
llamarse|2|¿Cómo {} aquel actor que tanto te gustaba?|Wie hieß noch der Schauspieler, der dir so gefiel?
acostarse|1|¿A qué hora {} [de niño]?|Um wie viel Uhr gingst du als Kind ins Bett?
sentirse|3|[Cada verano] {} muy libres en el pueblo.|Jeden Sommer fühlten wir uns im Dorf sehr frei.
divertirse|3|[Antes] {} mucho [cada verano].|Früher hatten wir jeden Sommer viel Spaß.
ducharse|0|{} [cuando] sonó el teléfono.|Ich duschte gerade, als das Telefon klingelte.
llevar|3|[A los 16 años] todos {} el pelo largo.|Mit 16 hatten wir alle lange Haare.
ver|3|[De niños] {} dibujos animados juntos.|Als Kinder sahen wir zusammen Zeichentrickfilme.
pensar|0|[Mientras] el profesor hablaba, yo {} solo en Ana.|Während der Lehrer sprach, dachte ich nur an Ana.
estar|2|Cuando apuntó al arco, {} rodeada de jugadoras.|Als sie aufs Tor zielte, war sie von Spielerinnen umgeben.
vivir|3|Mi padre ganaba mucho y {} en una casa grande.|Mein Vater verdiente viel und wir wohnten in einem großen Haus.`,
    perfecto: `
ser|2|~[Hoy] {} un día muy largo.|Heute war ein sehr langer Tag.
estar|1|¿{} [alguna vez] en Perú?|Bist du schon einmal in Peru gewesen?
ir|3|~[Esta semana] {} dos veces al cine.|Diese Woche sind wir zweimal ins Kino gegangen.
haber|2|~[Este mes] {} muchos problemas.|Diesen Monat hat es viele Probleme gegeben.
tener|0|~[Hoy] {} tres reuniones.|Heute habe ich drei Besprechungen gehabt.
hacer|1|~¿[Ya] {} los deberes?|Hast du die Hausaufgaben schon gemacht?
poder|0|[Todavía no] {} hablar con ella.|Ich habe noch nicht mit ihr sprechen können.
decir|0|~[Ya] te lo {} tres veces.|Ich habe es dir schon dreimal gesagt.
poner|5|~¿Dónde {} mis zapatos [esta mañana]?|Wohin haben sie heute Morgen meine Schuhe gestellt?
venir|2|[Todavía no] {} nadie.|Es ist noch niemand gekommen.
dar|2|~[Hoy] mi vecina me {} un regalo.|Heute hat mir meine Nachbarin ein Geschenk gegeben.
ver|0|[Nunca] {} el mar.|Ich habe noch nie das Meer gesehen.
ver|4|~¿{} a Laura [esta mañana]?|Habt ihr heute Morgen Laura gesehen?
salir|2|~El sol [ya] {}.|Die Sonne ist schon aufgegangen.
traer|0|~[Hoy] {} pan para todos.|Heute habe ich Brot für alle mitgebracht.
conocer|3|~[Este año] {} a mucha gente.|Dieses Jahr haben wir viele Leute kennengelernt.
oír|1|¿{} [alguna vez] esta canción?|Hast du dieses Lied schon einmal gehört?
pedir|3|~[Ya] {} la cuenta.|Wir haben schon die Rechnung verlangt.
dormir|0|~[Hoy] {} muy mal.|Heute habe ich sehr schlecht geschlafen.
volver|5|Mis padres [todavía no] {}.|Meine Eltern sind noch nicht zurückgekommen.
empezar|2|~La película [ya] {}.|Der Film hat schon angefangen.
encontrar|0|[Todavía no] {} piso.|Ich habe noch keine Wohnung gefunden.
perder|3|~[Este año] {} todos los partidos.|Dieses Jahr haben wir alle Spiele verloren.
leer|1|¿{} [alguna vez] a Borges?|Hast du schon einmal Borges gelesen?
escribir|0|~[Esta mañana] {} veinte correos.|Heute Morgen habe ich zwanzig E-Mails geschrieben.
abrir|5|[Todavía no] {} la tienda.|Sie haben den Laden noch nicht geöffnet.
llegar|2|~¿[Ya] {} el tren?|Ist der Zug schon angekommen?
trabajar|0|~[Hoy] {} diez horas.|Heute habe ich zehn Stunden gearbeitet.
comer|0|[Nunca] {} paella.|Ich habe noch nie Paella gegessen.
terminar|1|¿[Todavía no] {}?|Bist du noch nicht fertig?
aprender|3|~[Hoy] {} diez palabras nuevas.|Heute haben wir zehn neue Wörter gelernt.
comprar|0|~[Esta tarde] {} fruta.|Heute Nachmittag habe ich Obst gekauft.
levantarse|0|~[Hoy] {} tarde.|Heute bin ich spät aufgestanden.
ducharse|1|~¿[Ya] {}?|Hast du schon geduscht?
irse|5|~Los invitados [ya] {}.|Die Gäste sind schon gegangen.
lavarse|1|~¿[Ya] {} las manos?|Hast du dir schon die Hände gewaschen?
despertarse|2|El bebé [todavía no] {}.|Das Baby ist noch nicht aufgewacht.
ponerse|0|[Nunca] {} esta camisa.|Ich habe dieses Hemd noch nie angezogen.`,
    futuro: `
ser|2|[Algún día] {} médica.|Eines Tages wird sie Ärztin sein.
estar|0|[Mañana a esta hora] {} en la playa.|Morgen um diese Zeit werde ich am Strand sein.
ir|3|[El año que viene] {} a Argentina.|Nächstes Jahr werden wir nach Argentinien fahren.
haber|2|[En el futuro] {} más coches eléctricos.|In der Zukunft wird es mehr Elektroautos geben.
tener|1|[En el futuro] {} más tiempo.|In Zukunft wirst du mehr Zeit haben.
hacer|2|[Mañana] {} sol en todo el país.|Morgen wird im ganzen Land die Sonne scheinen.
poder|3|[Dentro de unos años] {} comprar una casa.|In ein paar Jahren werden wir ein Haus kaufen können.
decir|0|Te lo {} [mañana], lo prometo.|Ich werde es dir morgen sagen, versprochen.
querer|5|[Un día] tus hijos {} saberlo todo.|Eines Tages werden deine Kinder alles wissen wollen.
saber|3|[Mañana] {} el resultado.|Morgen werden wir das Ergebnis wissen.
poner|5|[El mes que viene] {} un ascensor.|Nächsten Monat werden sie einen Aufzug einbauen.
venir|2|Estoy segura de que Carlos {} [mañana].|Ich bin sicher, dass Carlos morgen kommen wird.
dar|0|[Mañana] te {} una respuesta.|Morgen werde ich dir eine Antwort geben.
ver|1|Ya {} que todo sale bien.|Du wirst schon sehen, dass alles gut geht.
salir|2|El libro {} [el próximo otoño].|Das Buch wird nächsten Herbst erscheinen.
traer|5|[Algún día] los robots nos {} la compra.|Eines Tages werden uns Roboter den Einkauf bringen.
conocer|1|[Algún día] {} a la persona ideal.|Eines Tages wirst du den idealen Menschen kennenlernen.
dormir|3|[Esta noche] {} en un hotel.|Heute Nacht werden wir in einem Hotel schlafen.
jugar|5|[El próximo sábado] {} la final.|Nächsten Samstag werden sie das Finale spielen.
volver|0|[Nunca más] {} a este restaurante.|Ich werde nie wieder in dieses Restaurant gehen.
empezar|2|Las obras {} [el año que viene].|Die Bauarbeiten werden nächstes Jahr beginnen.
encontrar|1|Seguro que {} trabajo [pronto].|Du wirst bestimmt bald Arbeit finden.
entender|1|[Algún día] me {}.|Eines Tages wirst du mich verstehen.
perder|4|Si no corréis, {} el tren.|Wenn ihr nicht rennt, werdet ihr den Zug verpassen.
recordar|3|[Siempre] {} este viaje.|Wir werden uns immer an diese Reise erinnern.
escribir|0|Te {} [cuando llegue].|Ich werde dir schreiben, wenn ich ankomme.
llegar|5|Los paquetes {} [la semana que viene].|Die Pakete werden nächste Woche ankommen.
hablar|1|[Dentro de un año] {} muy bien español.|In einem Jahr wirst du sehr gut Spanisch sprechen.
trabajar|0|[A partir de enero] {} desde casa.|Ab Januar werde ich von zu Hause arbeiten.
vivir|5|[Dentro de cien años], las personas {} más tiempo.|In hundert Jahren werden die Menschen länger leben.
esperar|0|Te {} aquí hasta las ocho, lo prometo.|Ich werde hier bis acht auf dich warten, versprochen.
aprender|3|[Este año] {} a bailar salsa.|Dieses Jahr werden wir Salsa tanzen lernen.
quedarse|0|[Mañana] {} en casa todo el día.|Morgen werde ich den ganzen Tag zu Hause bleiben.
acordarse|1|[Algún día] {} de mis palabras.|Eines Tages wirst du dich an meine Worte erinnern.
divertirse|4|Seguro que {} mucho [en la fiesta de mañana].|Ihr werdet auf der Party morgen bestimmt viel Spaß haben.
levantarse|0|[Mañana] {} a las cinco para ver el amanecer.|Morgen werde ich um fünf aufstehen, um den Sonnenaufgang zu sehen.
sentirse|1|Con este té {} mejor [mañana].|Mit diesem Tee wirst du dich morgen besser fühlen.`,
    condicional: `
ser|2|{} mejor esperar un poco.|Es wäre besser, ein bisschen zu warten.
estar|3|[Con más dinero], {} ahora en el Caribe.|Mit mehr Geld wären wir jetzt in der Karibik.
ir|0|[Yo que tú], no {}.|Ich an deiner Stelle würde nicht hingehen.
haber|2|[Sin reglas] {} mucho caos.|Ohne Regeln gäbe es viel Chaos.
tener|1|[Con un perro] {} menos tiempo libre.|Mit einem Hund hättest du weniger Freizeit.
hacer|1|¿Qué {} [en mi lugar]?|Was würdest du an meiner Stelle tun?
poder|1|¿{} ayudarme, [por favor]?|Könntest du mir bitte helfen?
decir|0|[En tu lugar], yo {} la verdad.|An deiner Stelle würde ich die Wahrheit sagen.
querer|5|Seguro que mis amigos {} venir [si pudieran].|Meine Freunde würden sicher gern mitkommen, wenn sie könnten.
saber|1|¿{} decirme dónde está la estación, [por favor]?|Könntest du mir bitte sagen, wo der Bahnhof ist?
poner|0|[Yo que tú], {} la mesa junto a la ventana.|Ich an deiner Stelle würde den Tisch ans Fenster stellen.
venir|4|¿{} con nosotros [si tuvierais tiempo]?|Würdet ihr mitkommen, wenn ihr Zeit hättet?
dar|0|[Por ti] lo {} todo.|Für dich würde ich alles geben.
ver|3|[Con esas gafas] {} mucho mejor.|Mit dieser Brille würden wir viel besser sehen.
salir|0|[En tu lugar], no {} con esta lluvia.|An deiner Stelle würde ich bei diesem Regen nicht rausgehen.
pedir|0|[Yo que tú], {} ayuda.|Ich an deiner Stelle würde um Hilfe bitten.
dormir|1|[Sin tanto café] {} mejor.|Ohne so viel Kaffee würdest du besser schlafen.
volver|0|[Si pudiera], {} mañana mismo a Granada.|Wenn ich könnte, würde ich gleich morgen nach Granada zurückkehren.
empezar|0|[En tu lugar], {} ahora mismo.|An deiner Stelle würde ich jetzt sofort anfangen.
entender|2|[Si se lo explicaras], tu madre lo {}.|Wenn du es ihr erklären würdest, würde deine Mutter es verstehen.
creer|2|[Sin pruebas], nadie te {}.|Ohne Beweise würde dir niemand glauben.
hablar|0|[Yo que tú], {} con el jefe.|Ich an deiner Stelle würde mit dem Chef sprechen.
trabajar|2|[Si ganara la lotería], Pablo no {} más.|Wenn Pablo im Lotto gewinnen würde, würde er nicht mehr arbeiten.
vivir|3|[Si tuviéramos dinero], {} junto al mar.|Wenn wir Geld hätten, würden wir am Meer wohnen.
comer|0|[Con mucho gusto] {} otro trozo, pero no puedo más.|Ich würde sehr gern noch ein Stück essen, aber ich kann nicht mehr.
tomar|0|[En tu lugar], {} un taxi.|An deiner Stelle würde ich ein Taxi nehmen.
comprar|1|¿{} este coche [si fuera más barato]?|Würdest du dieses Auto kaufen, wenn es billiger wäre?
llevar|0|[Yo que tú], {} un paraguas.|Ich an deiner Stelle würde einen Regenschirm mitnehmen.
quedarse|0|[En tu lugar], {} en la cama.|An deiner Stelle würde ich im Bett bleiben.
irse|3|[Si pudiéramos], {} mañana mismo de vacaciones.|Wenn wir könnten, würden wir gleich morgen in den Urlaub fahren.
sentirse|1|[Con más deporte] {} mejor.|Mit mehr Sport würdest du dich besser fühlen.
ponerse|0|[Yo que tú], {} una chaqueta.|Ich an deiner Stelle würde eine Jacke anziehen.
preocuparse|0|[En tu lugar], no {} tanto.|An deiner Stelle würde ich mir nicht so viele Sorgen machen.
deber|1|{} ir al médico.|Du solltest zum Arzt gehen.
ser|2|¿{} usted tan amable de ayudarme?|Wären Sie so nett, mir zu helfen?
dar|2|¿Me {} usted su número, por favor?|Würden Sie mir bitte Ihre Nummer geben?
quedarse|2|Si no tuviera novio, Clara {} en Cancún.|Wenn sie keinen Freund hätte, würde Clara in Cancún bleiben.
vivir|5|Ellas no {} en una casa así.|Sie würden nicht in so einem Haus wohnen.`,
    subjuntivo: `
ser|2|[Ojalá] {} verdad.|Hoffentlich ist es wahr.
estar|1|[Espero que] {} bien.|Ich hoffe, dass es dir gut geht.
ir|3|Mi madre [quiere que] {} al médico.|Meine Mutter will, dass wir zum Arzt gehen.
haber|2|[Espero que] {} sitio en el tren.|Ich hoffe, dass es im Zug Platz gibt.
tener|1|[Espero que] {} un buen viaje.|Ich hoffe, dass du eine gute Reise hast.
hacer|2|[Ojalá] {} buen tiempo mañana.|Hoffentlich ist morgen gutes Wetter.
hacer|1|[Quiero que] {} los deberes ahora.|Ich will, dass du jetzt die Hausaufgaben machst.
poder|3|[Ojalá] {} vernos pronto.|Hoffentlich können wir uns bald sehen.
decir|1|[Necesito que] me {} la verdad.|Ich möchte unbedingt, dass du mir die Wahrheit sagst.
querer|2|[No creo que] Luis {} venir.|Ich glaube nicht, dass Luis kommen will.
saber|5|[No quiero que] mis padres lo {}.|Ich will nicht, dass meine Eltern es wissen.
poner|1|[Te pido que] {} la mesa.|Ich bitte dich, den Tisch zu decken.
venir|4|[Me alegro de que] {} a la fiesta.|Ich freue mich, dass ihr zur Party kommt.
dar|2|[Espero que] el jefe me {} vacaciones.|Ich hoffe, dass der Chef mir Urlaub gibt.
ver|1|[Quiero que] {} esta foto.|Ich will, dass du dieses Foto siehst.
salir|2|[Espero que] todo {} bien.|Ich hoffe, dass alles gut geht.
traer|1|[Quiero que] me {} un recuerdo de Lima.|Ich will, dass du mir ein Andenken aus Lima mitbringst.
conocer|1|[Quiero que] {} a mi familia.|Ich will, dass du meine Familie kennenlernst.
oír|5|Habla bajo [para que] no nos {}.|Sprich leise, damit sie uns nicht hören.
pedir|3|[Es mejor que] {} un taxi.|Es ist besser, dass wir ein Taxi bestellen.
dormir|1|[Es importante que] {} ocho horas.|Es ist wichtig, dass du acht Stunden schläfst.
sentir|1|[No quiero que] {} miedo.|Ich will nicht, dass du Angst hast.
seguir|3|El médico [recomienda que] {} la dieta.|Der Arzt empfiehlt, dass wir die Diät befolgen.
jugar|5|[No quiero que] los niños {} en la calle.|Ich will nicht, dass die Kinder auf der Straße spielen.
volver|1|Te llamaré [cuando] {} de vacaciones.|Ich werde dich anrufen, wenn du aus dem Urlaub zurückkommst.
pensar|5|[No quiero que] mis amigos {} mal de mí.|Ich will nicht, dass meine Freunde schlecht von mir denken.
empezar|2|Tenemos que llegar [antes de que] {} la película.|Wir müssen ankommen, bevor der Film anfängt.
encontrar|1|[Ojalá] {} tus llaves.|Hoffentlich findest du deine Schlüssel.
entender|1|Te lo explico otra vez [para que] lo {}.|Ich erkläre es dir noch einmal, damit du es verstehst.
perder|3|[Es posible que] {} el avión.|Es ist möglich, dass wir den Flug verpassen.
leer|5|[Es bueno que] los niños {} mucho.|Es ist gut, dass die Kinder viel lesen.
creer|1|[No me importa que] no me {}.|Es ist mir egal, dass du mir nicht glaubst.
llegar|3|Cenaremos [cuando] {} a casa.|Wir werden zu Abend essen, wenn wir nach Hause kommen.
buscar|1|[Te recomiendo que] {} otro trabajo.|Ich empfehle dir, dass du dir eine andere Arbeit suchst.
hablar|2|Aquí [no hay nadie que] {} chino.|Hier gibt es niemanden, der Chinesisch spricht.
comer|1|[Es importante que] {} más verdura.|Es ist wichtig, dass du mehr Gemüse isst.
aprender|1|[Me gusta que] {} español.|Es gefällt mir, dass du Spanisch lernst.
levantarse|1|[Es hora de que] {}.|Es ist Zeit, dass du aufstehst.
irse|1|[No quiero que] {} todavía.|Ich will nicht, dass du schon gehst.
divertirse|4|[Espero que] {} en la fiesta.|Ich hoffe, dass ihr auf der Party Spaß habt.
sentirse|1|[Espero que] {} mejor mañana.|Ich hoffe, dass du dich morgen besser fühlst.
acostarse|5|[Quiero que] los niños {} ya.|Ich will, dass die Kinder jetzt ins Bett gehen.
vestirse|1|[Quiero que] {} rápido.|Ich will, dass du dich schnell anziehst.
preocuparse|1|[No quiero que] {} por mí.|Ich will nicht, dass du dir um mich Sorgen machst.
quedarse|3|Mis abuelos [quieren que] {} a comer.|Meine Großeltern wollen, dass wir zum Essen bleiben.
ayudar|1|[Quiero que] me {} con la fiesta.|Ich möchte, dass du mir bei der Party hilfst.
beber|5|[Espero que] todos {} cerveza.|Ich hoffe, dass alle Bier trinken.
llegar|1|¿Me llamas [cuando] {} a casa?|Rufst du mich an, wenn du zu Hause ankommst?
comer|2|[Por mucho que] {}, mi hermano no engorda.|Egal wie viel mein Bruder isst, er nimmt nicht zu.
dormir|2|[Por poco que] {}, nunca está cansado.|Egal wie wenig er schläft, er ist nie müde.
abrir|3|¿Prefieres que no {} el vino?|Ist es dir lieber, dass wir den Wein nicht öffnen?`,
    gerundio: `
hacer|1|¿Qué {} [ahora mismo]?|Was machst du gerade?
decir|1|No entiendo lo que {}.|Ich verstehe nicht, was du da gerade sagst.
poner|0|[En este momento] {} la mesa.|Ich decke gerade den Tisch.
ver|3|No podemos hablar, {} una película.|Wir können nicht reden, wir sehen gerade einen Film.
salir|2|¡Mira! {} el sol.|Schau! Die Sonne kommt gerade heraus.
oír|0|Un momento, {} las noticias.|Einen Moment, ich höre gerade die Nachrichten.
pedir|0|Un momento, {} la comida.|Einen Moment, ich bestelle gerade das Essen.
dormir|2|Silencio, el bebé {}.|Ruhe, das Baby schläft gerade.
seguir|2|¡Corre! Un perro nos {}.|Lauf! Ein Hund verfolgt uns gerade.
jugar|5|Los niños {} en el jardín [ahora].|Die Kinder spielen gerade im Garten.
pensar|1|¿En qué {}?|Woran denkst du gerade?
perder|3|{} el tiempo.|Wir verschwenden gerade Zeit.
leer|0|[Estos días] {} una novela muy buena.|Ich lese zurzeit einen sehr guten Roman.
escribir|2|Ana {} un correo [en este momento].|Ana schreibt gerade eine E-Mail.
llegar|5|Los invitados {} [ahora mismo].|Die Gäste kommen gerade an.
buscar|0|{} mis llaves, ¿las has visto?|Ich suche gerade meine Schlüssel, hast du sie gesehen?
hablar|0|Espera, {} por teléfono.|Warte, ich telefoniere gerade.
trabajar|4|¿{} [en este momento]?|Arbeitet ihr gerade?
comer|3|Te llamo luego, {}.|Ich rufe dich später an, wir essen gerade.
beber|1|¿Qué {}?|Was trinkst du da gerade?
mirar|2|¿Por qué me {} ese hombre?|Warum schaut mich dieser Mann gerade an?
esperar|3|{} el autobús.|Wir warten gerade auf den Bus.
terminar|0|Un momento, {} el informe.|Einen Moment, ich beende gerade den Bericht.
aprender|0|[Este año] {} español.|Dieses Jahr lerne ich gerade Spanisch.
comprar|5|Mis padres {} fruta en el mercado.|Meine Eltern kaufen gerade Obst auf dem Markt.
escuchar|1|¿Me {}?|Hörst du mir gerade zu?
abrir|5|[En este momento] {} las puertas.|Sie öffnen gerade die Türen.
ducharse|2|Pablo no puede hablar, {}.|Pablo kann nicht reden, er duscht gerade.
vestirse|0|Un minuto, {}.|Eine Minute, ich ziehe mich gerade an.
lavarse|2|Lola {} los dientes.|Lola putzt sich gerade die Zähne.
divertirse|4|¿{}?|Habt ihr gerade Spaß?
ponerse|0|{} los zapatos, ya voy.|Ich ziehe gerade die Schuhe an, ich komme schon.
levantarse|5|Los niños {} [ahora].|Die Kinder stehen gerade auf.`,
    imperativo: `
ser|1|¡{} bueno con tu hermana!|Sei lieb zu deiner Schwester!
ir|1|{} a la cocina y trae los vasos.|Geh in die Küche und bring die Gläser.
ir|3|¡{} a la playa!|Gehen wir zum Strand!
tener|1|¡{} cuidado!|Sei vorsichtig!
hacer|1|{} la cama antes de salir.|Mach das Bett, bevor du rausgehst.
decir|1|{} la verdad: ¿has sido tú?|Sag mir die Wahrheit: Warst du es?|=dime
decir|2|{}, ¿en qué puedo ayudarle?|Sagen Sie mir, wie kann ich Ihnen helfen?|=dígame
poner|1|{} la mesa, por favor.|Deck bitte den Tisch.
venir|1|{} aquí, quiero enseñarte algo.|Komm her, ich will dir etwas zeigen.
venir|2|{} conmigo, por favor, señora López.|Kommen Sie bitte mit mir, Frau López.
dar|1|{} la mano, vamos a cruzar.|Gib mir die Hand, wir gehen über die Straße.|=dame
salir|1|¡{} de mi habitación!|Geh aus meinem Zimmer!
traer|1|{} un vaso de agua, por favor.|Bring mir bitte ein Glas Wasser.|=tráeme
oír|1|{}, ¿tienes un momento?|Hör mal, hast du einen Moment?
pedir|1|{} la cuenta, por favor.|Verlang bitte die Rechnung.
dormir|1|{} bien, hasta mañana.|Schlaf gut, bis morgen.
seguir|2|{} todo recto hasta la plaza, señor.|Gehen Sie immer geradeaus bis zum Platz.
jugar|4|Niños, {} fuera.|Kinder, spielt draußen.
volver|1|{} antes de las diez.|Komm vor zehn zurück.
pensar|1|{} bien antes de contestar.|Denk gut nach, bevor du antwortest.
empezar|3|Ya estamos todos, ¡{}!|Wir sind alle da, fangen wir an!
leer|2|{} el texto, por favor, señor Ruiz.|Lesen Sie bitte den Text, Herr Ruiz.
creer|1|{}, es verdad.|Glaub mir, es ist wahr.|=créeme
escribir|1|{} cuando llegues.|Schreib mir, wenn du ankommst.|=escríbeme
abrir|4|Chicos, {} los libros por la página diez.|Leute, schlagt die Bücher auf Seite zehn auf.
hablar|2|{} más despacio, por favor.|Sprechen Sie bitte langsamer.
comer|1|{} más verdura, hijo.|Iss mehr Gemüse, mein Sohn.
tomar|2|{} la segunda calle a la derecha.|Nehmen Sie die zweite Straße rechts.
mirar|1|¡{}, un arcoíris!|Schau, ein Regenbogen!
esperar|5|{} aquí, por favor, señores.|Warten Sie bitte hier, meine Herren.
entrar|5|{}, por favor, señoras y señores.|Treten Sie bitte ein, meine Damen und Herren.
escuchar|1|{}, es importante.|Hör mir zu, es ist wichtig.|=escúchame
levantarse|1|¡{}! Ya son las ocho.|Steh auf! Es ist schon acht.
sentarse|2|{}, por favor, señora.|Setzen Sie sich bitte.
irse|1|¡{} de aquí!|Geh weg von hier!
irse|3|Ya es tarde. ¡{}!|Es ist schon spät. Gehen wir!
ponerse|1|{} el abrigo, hace frío.|Zieh den Mantel an, es ist kalt.
quedarse|1|{} un rato más.|Bleib noch ein Weilchen.
lavarse|1|{} las manos antes de comer.|Wasch dir vor dem Essen die Hände.
acordarse|1|{} de comprar leche.|Denk daran, Milch zu kaufen.
divertirse|5|¡{}, señores!|Amüsieren Sie sich, meine Herren!
vestirse|1|{}, que nos vamos.|Zieh dich an, wir gehen los.
traer|1|{} un postre a mi casa, por favor.|Bring bitte einen Nachtisch zu mir mit.`,
    imperativoNeg: `
ser|1|¡No {} tonto!|Sei nicht dumm!
estar|1|No {} triste.|Sei nicht traurig.
ir|1|No {} solo por la noche.|Geh nachts nicht allein.
tener|1|No {} miedo.|Hab keine Angst.
hacer|4|Niños, no {} ruido.|Kinder, macht keinen Lärm.
hacer|1|¡No {} eso!|Tu das nicht!
decir|1|No {} tonterías.|Red keinen Unsinn.
poner|1|No {} los pies en la mesa.|Leg die Füße nicht auf den Tisch.
venir|1|No {} tarde.|Komm nicht zu spät.
salir|2|No {} sin paraguas, señora.|Gehen Sie nicht ohne Regenschirm raus.
pedir|1|No {} tanta comida.|Bestell nicht so viel Essen.
jugar|5|No {} con fuego, señores.|Spielen Sie nicht mit dem Feuer, meine Herren.
empezar|4|Chicos, no {} sin mí.|Leute, fangt nicht ohne mich an.
perder|3|No {} más tiempo.|Verlieren wir keine Zeit mehr.
creer|1|No {} todo lo que lees.|Glaub nicht alles, was du liest.
abrir|1|No {} la puerta a nadie.|Öffne niemandem die Tür.
llegar|1|Por favor, no {} tarde.|Komm bitte nicht zu spät.
hablar|2|No {} tan rápido, por favor.|Sprechen Sie bitte nicht so schnell.
trabajar|1|No {} tanto.|Arbeite nicht so viel.
comer|1|No {} tan rápido.|Iss nicht so schnell.
beber|1|No {} esa agua.|Trink dieses Wasser nicht.
tomar|2|No {} esta medicina con alcohol.|Nehmen Sie dieses Medikament nicht mit Alkohol.
mirar|1|No {} el móvil en la mesa.|Schau am Tisch nicht aufs Handy.
entrar|5|No {} todavía, por favor, señores.|Treten Sie bitte noch nicht ein, meine Herren.
comprar|1|No {} pan, ya tenemos.|Kauf kein Brot, wir haben schon welches.
preocuparse|1|No {}, todo va bien.|Mach dir keine Sorgen, alles ist gut.
irse|1|No {}, por favor.|Geh bitte nicht weg.
levantarse|2|No {}, por favor, señor.|Stehen Sie bitte nicht auf.
sentarse|1|No {} ahí, está mojado.|Setz dich nicht dahin, es ist nass.
quedarse|4|No {} en la puerta, chicos.|Bleibt nicht in der Tür stehen, Leute.
acostarse|1|No {} tan tarde.|Geh nicht so spät ins Bett.
ponerse|1|No {} nervioso.|Werd nicht nervös.
conducir|1|¡No {} tan rápido!|Fahr nicht so schnell!
estar|4|¡No {} tristes, chicos!|Seid nicht traurig, Leute!
tener|4|¡No {} miedo, niños!|Habt keine Angst, Kinder!`,
    pluscuam: `
hacer|2|Era una sorpresa: mi hermana lo {} todo en secreto.|Es war eine Überraschung: Meine Schwester hatte alles heimlich gemacht.
empezar|2|[Cuando llegamos], la película [ya] {}.|Als wir ankamen, hatte der Film schon angefangen.
comer|0|No tenía hambre porque [ya] {}.|Ich hatte keinen Hunger, weil ich schon gegessen hatte.
ver|0|[Nunca antes] {} el mar.|Ich hatte noch nie zuvor das Meer gesehen.
decir|1|Me {} que venías solo.|Du hattest mir gesagt, dass du allein kommst.
irse|5|[Cuando llamé], mis padres [ya] {}.|Als ich anrief, waren meine Eltern schon weggegangen.
escribir|3|Le {} una carta, pero nunca contestó.|Wir hatten ihm einen Brief geschrieben, aber er antwortete nie.
perder|0|No pude entrar porque {} las llaves.|Ich konnte nicht hinein, weil ich die Schlüssel verloren hatte.
levantarse|1|¿[Ya] {} cuando te llamé?|Warst du schon aufgestanden, als ich dich anrief?
estar|4|¿Vosotros [ya] {} en Sevilla [antes]?|Wart ihr vorher schon einmal in Sevilla gewesen?`,
    condPerf: `
ser|0|Con Paula {} muy feliz.|Mit Paula wäre ich sehr glücklich gewesen.
ir|0|{} a la fiesta [si Felipe me hubiera invitado].|Ich wäre auf die Party gegangen, wenn Felipe mich eingeladen hätte.
vivir|4|Seguramente vosotros {} en el campo.|Sicherlich hättet ihr auf dem Land gewohnt.
hacer|1|¿Tú qué {} en mi lugar?|Was hättest du an meiner Stelle getan?
llegar|3|[Sin tu ayuda], no {} a tiempo.|Ohne deine Hilfe wären wir nicht rechtzeitig angekommen.
comprar|0|Lo {}, pero era demasiado caro.|Ich hätte es gekauft, aber es war zu teuer.
decir|2|Ana te {} la verdad.|Ana hätte dir die Wahrheit gesagt.
quedarse|0|{} más tiempo, pero tenía que trabajar.|Ich wäre länger geblieben, aber ich musste arbeiten.
poder|5|Ellos {} llamar, al menos.|Sie hätten wenigstens anrufen können.
divertirse|1|{} mucho en la playa.|Du hättest am Strand viel Spaß gehabt.`,
    subjPerf: `
terminar|0|[Cuando] {} los exámenes, haré una fiesta.|Wenn ich die Prüfungen hinter mir habe, mache ich eine Party.
decir|2|[Me ralla que] Luis no me {} la verdad.|Es nervt mich, dass Luis mir nicht die Wahrheit gesagt hat.
llegar|5|[Espero que] mis padres {} bien.|Ich hoffe, dass meine Eltern gut angekommen sind.
hacer|1|[No creo que] tú {} eso.|Ich glaube nicht, dass du das getan hast.
venir|4|[Me alegro de que] {} todos.|Ich freue mich, dass ihr alle gekommen seid.
perder|3|[Es una pena que] {} el partido.|Es ist schade, dass wir das Spiel verloren haben.
ver|1|[Es imposible que] {} a mi hermano, está en Perú.|Es ist unmöglich, dass du meinen Bruder gesehen hast, er ist in Peru.
irse|2|[Siento que] Marta {} tan pronto.|Es tut mir leid, dass Marta so früh gegangen ist.
comer|4|[Cuando] {}, podéis jugar.|Wenn ihr gegessen habt, könnt ihr spielen.`,
    subjImp: `
tener|2|[Si] no {} novio, Clara se quedaría en Cancún.|Wenn sie keinen Freund hätte, würde Clara in Cancún bleiben.
tener|0|[Si] {} más tiempo, aprendería otro idioma.|Wenn ich mehr Zeit hätte, würde ich noch eine Sprache lernen.
ser|0|[Si] yo {} rico, viajaría por todo el mundo.|Wenn ich reich wäre, würde ich um die ganze Welt reisen.
poder|3|[Si] {}, iríamos contigo.|Wenn wir könnten, würden wir mit dir gehen.
saber|1|[Si] {} la verdad, no dirías eso.|Wenn du die Wahrheit wüsstest, würdest du das nicht sagen.
hacer|2|[Si] {} buen tiempo, comeríamos fuera.|Wenn das Wetter gut wäre, würden wir draußen essen.
estar|1|[Si] {} aquí, todo sería más fácil.|Wenn du hier wärst, wäre alles einfacher.
vivir|4|[Si] {} más cerca, nos veríamos más.|Wenn ihr näher wohnen würdet, würden wir uns öfter sehen.
venir|1|Quería [que] {} a mi fiesta.|Ich wollte, dass du zu meiner Party kommst.
hablar|3|El profesor quería [que] {} más en clase.|Der Lehrer wollte, dass wir im Unterricht mehr sprechen.
dormir|5|[Si] los niños {} más, no estarían tan cansados.|Wenn die Kinder mehr schlafen würden, wären sie nicht so müde.
irse|1|[Si] {} ahora, llegarías a tiempo.|Wenn du jetzt gehen würdest, kämst du rechtzeitig an.`,
    subjPluscuam: `
ir|0|[Si] {} a tu fiesta temática, me habría disfrazado de ogro.|Wenn ich auf deine Mottoparty gegangen wäre, hätte ich mich als Oger verkleidet.
saber|0|[Si] lo {}, te habría llamado.|Wenn ich es gewusst hätte, hätte ich dich angerufen.
venir|1|[Si] {} ayer, habrías visto a Ana.|Wenn du gestern gekommen wärst, hättest du Ana gesehen.
llegar|3|[Si] {} antes, habríamos cogido el tren.|Wenn wir früher angekommen wären, hätten wir den Zug bekommen.
tener|5|[Si] {} dinero, mis padres habrían comprado la casa.|Wenn sie Geld gehabt hätten, hätten meine Eltern das Haus gekauft.
decir|1|[Si] me lo {}, te habría ayudado.|Wenn du es mir gesagt hättest, hätte ich dir geholfen.
hacer|2|[Si] {} mejor tiempo, habríamos ido a la playa.|Wenn das Wetter besser gewesen wäre, wären wir an den Strand gegangen.
levantarse|0|[Si] {} antes, no habría perdido el autobús.|Wenn ich früher aufgestanden wäre, hätte ich den Bus nicht verpasst.
comer|4|[Si] {} menos, no os dolería la barriga.|Wenn ihr weniger gegessen hättet, täte euch nicht der Bauch weh.`,
  };

  const LIST = [];
  for (const [tense, raw] of Object.entries(RAW)) {
    for (const line of raw.trim().split("\n")) {
      const [inf, person, es, de, own] = line.split("|");
      LIST.push({ inf, tense, person: +person, es: es.replace(/^~/, ""), de, indef: es.startsWith("~"), own: own ? own.slice(1) : "" });
    }
  }

  if (typeof module !== "undefined") module.exports = LIST;
  else root.VERB_SENTENCES = LIST;
})(typeof window !== "undefined" ? window : globalThis);
