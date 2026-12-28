// Words and phrases that no other list has. One line per card:
// Spanish|German|part of speech|gender|note|example with the [gap] marked|example in German
(function () {
  const L = window.LANGS["es-de"], words = [];
  const RAW = `
acabar de|gerade (eben) etwas getan haben (2 Wörter)|v||acabar de + Infinitiv.|Pedro [acaba de] desayunar.|Pedro hat gerade gefrühstückt.
seguir sin|immer noch nicht (2 Wörter)|v||seguir sin + Infinitiv, wörtlich: weiter ohne …|[Siguen sin] resolver el problema.|Sie haben das Problem immer noch nicht gelöst.
acabar con|ein Ende machen mit; Schluss machen mit (2 Wörter)|v||acabar de = gerade getan haben. acabar en = enden in.|La crisis [acabó con] la carrera de muchos banqueros.|Die Krise beendete die Karriere vieler Banker.
acabar en|enden in; enden als (2 Wörter)|v||Beschreibt das Ergebnis.|Todos los proyectos [acabaron en] un desastre.|Alle Projekte endeten in einer Katastrophe.
por mucho que|egal wie viel; so sehr … auch|conj||Mit Subjuntivo. Gegenteil: por poco que.|[Por mucho que] pidas, no te daré mi móvil.|Egal wie sehr du bittest, ich gebe dir mein Handy nicht.
aun así|trotzdem (2 Wörter)|adv||aun ohne Akzent. aún = noch.|Está a dieta, pero [aun así] engorda.|Er ist auf Diät, nimmt aber trotzdem zu.
de pronto|plötzlich (de p…)|adv||Gleiche Bedeutung wie de repente.|[De pronto] Lea marcó un gol.|Plötzlich schoss Lea ein Tor.
de repente|plötzlich (de r…)|adv||Gleiche Bedeutung wie de pronto.|[De repente] empezó a llover.|Plötzlich fing es an zu regnen.
una vez|einmal|adv||dos veces = zweimal.|[Una vez] tuve un problema con mi tarjeta de crédito.|Einmal hatte ich ein Problem mit meiner Kreditkarte.
la semana pasada|letzte Woche|adv||Steht mit dem Indefinido. esta semana = diese Woche, in Spanien mit dem Perfecto.|[La semana pasada] gané tres veces al ajedrez.|Letzte Woche habe ich dreimal beim Schach gewonnen.
el año pasado|letztes Jahr|adv||Steht mit dem Indefinido.|[El año pasado] fue una fiesta enorme.|Letztes Jahr war es eine riesige Party.
los demás|die anderen (alle übrigen)|pron|||Piero tenía más carisma que [los demás].|Piero hatte mehr Charisma als die anderen.
aquel / aquella|jener; jene (dort drüben) (m / f)|pron||este = hier bei mir, ese = da, aquel = weit weg, oft mit allí.|[Aquella] casa de allí es muy grande.|Das Haus dort drüben ist sehr groß.
ese / esa|der da; die da (nicht ganz nah) (m / f)|pron||este = hier bei mir, aquel = weit weg.|¿Me puedes dar [esas] llaves que están ahí?|Kannst du mir die Schlüssel da geben?
tanto / tanta|so viel (m / f)|adj||tanto … como = so viel … wie. Vor Adjektiven: tan.|Yo no tengo [tanto] dinero como tú.|Ich habe nicht so viel Geld wie du.
Eso es todo|Das ist alles|phr|||[Eso es todo], muchas gracias.|Das ist alles, vielen Dank.
¡Vaya!|Na so was!; Was für ein …!|phr||Je nach Lage begeistert oder enttäuscht: ¡Vaya examen más difícil!|¡[Vaya] helado más rico!|Was für ein leckeres Eis!
tener razón|recht haben|v||In Spanien auch: llevar razón.|Creo que [tienes razón].|Ich glaube, du hast recht.
soñar con|träumen von (2 Wörter)|v||Nicht „soñar de“.|[Soñaban con] cambiar el mundo.|Sie träumten davon, die Welt zu verändern.
dormirse|einschlafen|v||dormir = schlafen.|[Me duermo] fácilmente.|Ich schlafe leicht ein.
llevarse|mitnehmen (für sich)|v|||[Llévate] la comida, yo no tengo hambre.|Nimm das Essen mit, ich habe keinen Hunger.
engordar|zunehmen (dicker werden)|v||Gegenteil: adelgazar.|Por mucho que coma, no [engorda].|Egal wie viel er isst, er nimmt nicht zu.
mimar|verwöhnen|v|||Mi abuela me [mima] mucho.|Meine Oma verwöhnt mich sehr.
coquetear|flirten|v|||Rita [coqueteó] con él toda la noche.|Rita flirtete den ganzen Abend mit ihm.
florecer|blühen|v||Yo-Form: florezco.|Los castaños ya [florecen].|Die Kastanien blühen schon.
rallar|nerven (umgangssprachlich); reiben (Käse)|v||Me ralla = es nervt mich. Umgangssprache in Spanien.|Paco, no me [ralles], que tengo muchas cosas que hacer.|Paco, nerv mich nicht, ich habe viel zu tun.
comerse el coco|sich den Kopf zerbrechen (umgangssprachlich)|v||coco = Kokosnuss, hier: Kopf.|No [te comas el coco], todo va a salir bien.|Zerbrich dir nicht den Kopf, alles wird gut.
mogollón|total viel; eine Menge (umgangssprachlich)|adv||Umgangssprache in Spanien. Auch: un mogollón.|Me gusta [mogollón] esta canción.|Dieses Lied gefällt mir total gut.
cabezón / cabezona|dickköpfig; stur (m / f)|adj||Von cabeza. Gleiche Bedeutung: cabezota, für Männer und Frauen gleich.|Ana, ¡qué [cabezona] eres!|Ana, bist du stur!
inolvidable|unvergesslich|adj|||Espero que pase una noche [inolvidable].|Ich hoffe, dass ich eine unvergessliche Nacht habe.
puntual|pünktlich|adj|||Tendrán problemas con el jefe si no son [puntuales].|Sie bekommen Ärger mit dem Chef, wenn sie nicht pünktlich sind.
óptimo / óptima|optimal; bestmöglich (m / f)|adj|||Estamos en un lugar [óptimo].|Wir sind an einem optimalen Ort.
luminoso / luminosa|hell (Raum, viel Licht) (m / f)|adj||claro = hell (Farbe).|Pedro tiene su oficina en un ático [luminoso].|Pedro hat sein Büro in einer hellen Dachwohnung.
acostado / acostada|liegend (m / f)|adj||Mit estar: estar acostado = liegen.|Me gusta ver la televisión [acostado] en el sofá.|Ich sehe gern auf dem Sofa liegend fern.
rodeado / rodeada|umgeben (von: de) (m / f)|adj|||La delantera estaba [rodeada] de jugadoras.|Die Stürmerin war von Spielerinnen umgeben.
mayor de edad|volljährig|adj||Gegenteil: menor de edad.|Si tienes 18 años, ya eres [mayor de edad].|Wenn du 18 bist, bist du schon volljährig.
de manga larga|langärmelig|adj||de manga corta = kurzärmelig.|Necesito una camisa [de manga larga].|Ich brauche ein langärmeliges Hemd.
frecuentemente|häufig (Adverb)|adv||frecuente + mente.|[Frecuentemente] voy a nadar.|Ich gehe häufig schwimmen.
estar a dieta|auf Diät sein|v|||No quiero postre, [estoy a dieta].|Ich möchte keinen Nachtisch, ich bin auf Diät.
marcar un gol|ein Tor schießen|v|||Lea [marcó un gol] en el último minuto.|Lea schoss in der letzten Minute ein Tor.
algo para picar|etwas zum Knabbern; eine Kleinigkeit zu essen|phr|||Es mejor que preparemos [algo para picar].|Es ist besser, wenn wir etwas zum Knabbern vorbereiten.
la presión sanguínea|der Blutdruck (2 Wörter)|n|f|Auch: la tensión.|Generalmente tengo [la presión sanguínea] alta.|Mein Blutdruck ist meistens hoch.
la cápsula|die Kapsel|n|f||Tome [una cápsula] por las mañanas.|Nehmen Sie morgens eine Kapsel.
la resaca|der Kater (nach Alkohol)|n|f|Verstärkt: un resacón. -ón macht vieles größer: un fiestón.|¿Tú no tienes [resaca] después de la fiesta?|Hast du nach der Party keinen Kater?
la tarjeta de crédito|die Kreditkarte|n|f||¿Puedo pagar con [tarjeta de crédito]?|Kann ich mit Kreditkarte zahlen?
el asesor / la asesora|der Berater / die Beraterin|n|m||Ayer hablé con mi [asesora] del banco.|Gestern habe ich mit meiner Beraterin bei der Bank gesprochen.
el banquero / la banquera|der Banker / die Bankerin|n|m||La crisis fue dura para [los banqueros].|Die Krise war hart für die Banker.
los preparativos|die Vorbereitungen|n|m||¿Quieres que te ayude con [los preparativos]?|Möchtest du, dass ich dir bei den Vorbereitungen helfe?
la fiesta temática|die Mottoparty|n|f||Fui a tu [fiesta temática] disfrazado de ogro.|Ich ging als Oger verkleidet auf deine Mottoparty.
el ogro|der Oger|n|m||En el cuento, [el ogro] vive en un castillo.|Im Märchen wohnt der Oger in einer Burg.
los dibujos animados|die Zeichentrickfilme|n|m|dibujo = Zeichnung.|De niña veía [dibujos animados] todos los días.|Als Kind sah sie jeden Tag Zeichentrickfilme.
la telenovela|die Seifenoper; die Telenovela|n|f||Yo veía [telenovelas] con mi abuela.|Ich sah mit meiner Oma Telenovelas.
el televisor|der Fernseher (Gerät)|n|m|la televisión = das Fernsehen.|Tenemos el mismo [televisor].|Wir haben den gleichen Fernseher.
el gol|das Tor (Treffer)|n|m||[El gol] llegó en el último minuto.|Das Tor fiel in der letzten Minute.
el delantero / la delantera|der Stürmer / die Stürmerin|n|m||[La delantera] apuntó al arco.|Die Stürmerin zielte aufs Tor.
la demora|die Verspätung; die Verzögerung|n|f|In Spanien häufiger: el retraso.|Por tu [demora] vamos a llegar tarde.|Wegen deiner Verspätung kommen wir zu spät.
el bolígrafo|der Kugelschreiber|n|m|Kurz: el boli.|Él necesita otro [bolígrafo].|Er braucht einen anderen Kugelschreiber.
el cartón|der Karton (Material); die Pappe|n|m||Las cajas son de [cartón].|Die Kisten sind aus Pappe.
el paraguas|der Regenschirm|n|m|Einzahl und Mehrzahl gleich.|Si hace mal tiempo, me compro [un paraguas].|Wenn das Wetter schlecht ist, kaufe ich mir einen Regenschirm.
el peinado|die Frisur|n|m||No estoy contenta con este [peinado].|Ich bin mit dieser Frisur nicht zufrieden.
la obra de arte|das Kunstwerk|n|f|Mehrzahl: las obras de arte.|Es una casa antigua con muchas [obras de arte].|Es ist ein altes Haus mit vielen Kunstwerken.
el ático|die Dachwohnung|n|m||Vivo en [un ático] de la plaza Mayor.|Ich wohne in einer Dachwohnung an der Plaza Mayor.
el chalé|das Einfamilienhaus|n|m|Auch: el chalet.|[El chalé] viejo necesita muchas reformas.|Das heruntergekommene Einfamilienhaus muss gründlich renoviert werden.
la reforma|die Renovierung; die Reform|n|f||[La reforma] del baño duró dos meses.|Die Renovierung des Bads dauerte zwei Monate.
el castaño|die Kastanie (Baum)|n|m|la castaña = die Kastanie (Frucht).|[Los castaños] florecen en mayo.|Die Kastanien blühen im Mai.
el carisma|das Charisma|n|m|Männlich trotz -a.|Piero tenía mucho [carisma].|Piero hatte viel Charisma.
la psicología|die Psychologie|n|f|Das p am Anfang ist stumm.|Elena estudia [psicología].|Elena studiert Psychologie.`;
  for (const line of RAW.trim().split("\n")) {
    const [t, n, pos, g, note, ex, exN] = line.split("|");
    words.push({ t, n, pos, g, note, ex: ex.replace(/[[\]]/g, ""), exN });
    L.gaps[t] = [ex, exN];
  }
  // The id is part of the saved cards, plans and backups. `renameLessons` in app.js takes over data with the earlier id.
  L.lessons = "lessons";
  L.topics.push({ id: L.lessons, name: "Lektionen", words });
  L.synonyms.push(["de pronto", "de repente"], ["la presión sanguínea", "la tensión"], ["frecuentemente", "a menudo"]);
})();
