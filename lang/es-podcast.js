// One lesson for each of the first 100 episodes of the Intermediate Spanish Podcast (Spanish Language Coach).
// Each holds the words of that episode that no other list had, without those that are easy to guess.
// "# number|title", then: Spanish|German|part of speech|gender|note. No example sentences yet.
// At the end: ten lessons with the common phrases.
// They are not in the learning plan unless switched on (see "group" in app.js).
(function () {
  "use strict";
  const L = window.LANGS["es-de"];
  const RAW = `
# 1|Tinder y otras formas de encontrar pareja
el aprendizaje|das Lernen; die Lehre|n|m
incrementar|erhöhen; steigern|v
disminuir|abnehmen; verringern|v
el crecimiento|das Wachstum|n|m
el porcentaje|der Prozentsatz; der Anteil|n|m
la comprensión|das Verständnis; das Verstehen|n|f
la aclaración|die Klarstellung; die Erklärung|n|f
el tópico|das Klischee (hier: das Thema)|n|m
la aparición|das Erscheinen; das Auftauchen|n|f
el usuario|der Nutzer|n|m
la aplicación|die App; die Anwendung|n|f
válido / válida|gültig (m / f)|adj
satisfactorio / satisfactoria|zufriedenstellend (m / f)|adj
duradero / duradera|dauerhaft; haltbar (m / f)|adj
la afirmación|die Behauptung; die Aussage|n|f
ampliar|erweitern; vergrößern|v
a través de|durch; über (mittels)|other
vuestro / vuestra|euer (m / f)|adj
el rol|die Rolle (Funktion)|n|m
# 2|La ansiedad
la ansiedad|die Angst; die innere Unruhe|n|f
la agitación|die Unruhe; die Aufregung|n|f
frecuente|häufig (Adjektiv)|adj
diferenciar|unterscheiden|v
el antepasado|der Vorfahre|n|m
la descarga|der Schub; die Entladung; der Download|n|f
preservar|bewahren; schützen|v
innecesario / innecesaria|unnötig (m / f)|adj
la justificación|die Rechtfertigung|n|f
relacionado con|verbunden mit; im Zusammenhang mit|adj
el trastorno|die Störung (Krankheit)|n|m
asociado / asociada|verbunden; zugehörig (m / f)|adj
padecer|leiden an; erleiden|v
la náusea|die Übelkeit|n|f
el hormigueo|das Kribbeln|n|m
el círculo vicioso|der Teufelskreis|n|m
difundir|verbreiten|v
la tendencia|die Neigung; der Trend|n|f
el foco|der Fokus; der Schwerpunkt|n|m
descalificar|abwerten; disqualifizieren|v
excesivo / excesiva|übermäßig (Adjektiv) (m / f)|adj
exagerado / exagerada|übertrieben (Adjektiv) (m / f)|adj
la exageración|die Übertreibung|n|f
anticipar|vorwegnehmen; vorhersehen|v
la comparación|der Vergleich|n|f
la culpabilidad|die Schuld; das Schuldgefühl|n|f
la exigencia|die Anforderung; der Anspruch|n|f
extendido / extendida|verbreitet (m / f)|adj
el hecho|die Tatsache|n|m
impulsar|antreiben; vorantreiben|v
equivocado / equivocada|falsch; im Irrtum (m / f)|adj
# 3|La verdad de la comida española
la recomendación|die Empfehlung|n|f
el oyente|der Zuhörer|n|m
sorprendido / sorprendida|überrascht (m / f)|adj
diverso / diversa|verschieden; vielfältig (m / f)|adj
determinado / determinada|bestimmt (m / f)|adj
asociar|verbinden; assoziieren|v
consistir en|bestehen aus; bestehen in|v
la porción|die Portion; das Stück|n|f
la ración|die Portion (im Lokal)|n|f
tapar|zudecken; abdecken|v
tapear|Tapas essen gehen|v
en torno a|um … herum; ungefähr|other
la jornada|der Arbeitstag; der Tag|n|f
la jornada partida|der Arbeitstag mit langer Mittagspause|n|f
variado / variada|abwechslungsreich (m / f)|adj
el caracol|die Schnecke|n|m
la moderación|die Mäßigung|n|f
el castellano|das (kastilische) Spanisch|n|m
la valoración|die Bewertung|n|f
# 4|Minimalismo
mío / mía|meiner; mein (nachgestellt) (m / f)|adj
la duración|die Dauer|n|f
titulado / titulada|mit dem Titel; betitelt (m / f)|adj
emocionado / emocionada|gerührt; aufgeregt (m / f)|adj
la adquisición|die Anschaffung; der Erwerb|n|f
adquirir|erwerben; anschaffen|v
efímero / efímera|kurzlebig; vergänglich (m / f)|adj
la prenda|das Kleidungsstück|n|f
aspirar a|anstreben|v
almacenar|lagern; speichern|v
resumir|zusammenfassen|v
favorecer|begünstigen; fördern|v
sostenible|nachhaltig|adj
el consumo|der Konsum; der Verbrauch|n|m
reutilizar|wiederverwenden|v
reinventarse|sich neu erfinden|v
la satisfacción|die Zufriedenheit|n|f
el coste|die Kosten|n|m
la disminución|der Rückgang|n|f
la suscripción|das Abo|n|f
gran|groß (vor dem Nomen)|other
# 5|La constancia
un poquito|ein klein wenig|other
la constancia|die Beständigkeit; die Ausdauer|n|f
la perseverancia|das Durchhaltevermögen|n|f
el creador|der Schöpfer; der Macher|n|m
comprensible|verständlich|adj
sustituir|ersetzen|v
frustrado / frustrada|frustriert (m / f)|adj
el filo|die Schneide; die Klinge|n|m
desfavorable|ungünstig|adj
sobreestimar|überschätzen|v
la fábula|die Fabel|n|f
la liebre|der Feldhase|n|f
veloz|schnell|adj
el caparazón|der Panzer (Schildkröte)|n|m
hartarse|genug haben; es satthaben|v
la chulería|die Angeberei|n|f
asentir|nicken; zustimmen|v
el atletismo|die Leichtathletik|n|m
salir disparado|losschießen; davonsausen|v
el bostezo|das Gähnen|n|m
unos cuantos|einige; ein paar|other
situarse|sich platzieren|v
despacito|schön langsam|other
ágil|flink; beweglich|adj
el deportista|der Sportler|n|m
convencido / convencida|überzeugt (m / f)|adj
quedarse dormido|einschlafen|v
el aburrimiento|die Langeweile|n|m
el asombro|das Erstaunen|n|m
la impotencia|die Ohnmacht; die Hilflosigkeit|n|f
aplaudir|applaudieren; klatschen|v
avergonzado / avergonzada|beschämt (m / f)|adj
la moraleja|die Moral (der Geschichte)|n|f
la dedicación|die Hingabe; der Einsatz|n|f
reflexionar|nachdenken|v
# 6|Hiper-romanticismo
ruidoso / ruidosa|laut (Lärm) (m / f)|adj
el inconveniente|die Unannehmlichkeit; der Nachteil|n|m
relatar|erzählen; berichten|v
el relato|die Erzählung|n|m
situado / situada|gelegen (m / f)|adj
adinerado / adinerada|wohlhabend (m / f)|adj
honrado / honrada|ehrlich; anständig (m / f)|adj
la aprobación|die Zustimmung|n|f
decidido / decidida|entschlossen (m / f)|adj
la virginidad|die Jungfräulichkeit|n|f
dolido / dolida|verletzt; gekränkt (m / f)|adj
suplicar|anflehen|v
el protagonista|die Hauptfigur|n|m
desmedido / desmedida|maßlos (m / f)|adj
contemporáneo / contemporánea|zeitgenössisch (m / f)|adj
destinado a|bestimmt für|adj
la dependencia|die Abhängigkeit|n|f
dependiente|abhängig|adj
agradecido / agradecida|dankbar (m / f)|adj
suscribirse|abonnieren|v
# 7|¿Cómo estar motivado para aprender español?
reforzar|verstärken; festigen|v
ejercitar|üben; trainieren|v
el entusiasmo|die Begeisterung|n|m
gratuito / gratuita|kostenlos (m / f)|adj
el porqué|der Grund; das Warum|n|m
la fluidez|die Flüssigkeit (beim Sprechen)|n|f
fluido / fluida|fließend (m / f)|adj
ambicioso / ambiciosa|ehrgeizig (m / f)|adj
la evolución|die Entwicklung; die Evolution|n|f
la conjugación|die Konjugation|n|f
la característica|das Merkmal|n|f
el nativo|der Muttersprachler|n|m
usado / usada|benutzt; gebraucht (m / f)|adj
personalizado / personalizada|individuell angepasst (m / f)|adj
la disponibilidad|die Verfügbarkeit|n|f
procrastinar|Dinge aufschieben|v
ilustrar|veranschaulichen|v
la claridad|die Klarheit|n|f
subrayar|unterstreichen|v
la libreta|das Notizbuch|n|f
odioso / odiosa|abscheulich; lästig (m / f)|adj
apasionante|spannend; mitreißend|adj
el balance|die Bilanz|n|m
# 8|Fatiga de decisión y cambio de nombre
la fatiga|die Ermüdung; die Erschöpfung|n|f
fatigante|ermüdend|adj
el cansancio|die Müdigkeit|n|m
beneficiarse de|profitieren von|v
improvisado / improvisada|improvisiert; spontan (m / f)|adj
la acumulación|die Anhäufung|n|f
evaluar|bewerten; auswerten|v
los pros y los contras|das Für und Wider|n|m
la determinación|die Entschlossenheit|n|f
ilimitado / ilimitada|unbegrenzt (m / f)|adj
decrecer|abnehmen; zurückgehen|v
equilibrado / equilibrada|ausgewogen (m / f)|adj
el fundador|der Gründer|n|m
condicionado / condicionada|beeinflusst; bedingt (m / f)|adj
enérgico / enérgica|energiegeladen (m / f)|adj
promover|fördern|v
el rechazo|die Ablehnung|n|m
irreal|unwirklich|adj
la vanidad|die Eitelkeit|n|f
inspirador / inspiradora|inspirierend (m / f)|adj
# 9|Mi madre carnicera y yo vegano
el carnicero|der Metzger|n|m
la carnicería|die Metzgerei|n|f
entretenido / entretenida|unterhaltsam (m / f)|adj
el matadero|der Schlachthof|n|m
el cochinillo|das Spanferkel|n|m
la cría|das Jungtier; die Aufzucht|n|f
seleccionar|auswählen|v
la niñez|die Kindheit|n|f
la guarnición|die Beilage|n|f
alargar|verlängern; in die Länge ziehen|v
conectado / conectada|verbunden (m / f)|adj
# 10|Mi madre carnicera y yo vegano (Parte 2)
la alimentación|die Ernährung|n|f
alimentario / alimentaria|Ernährungs-; Lebensmittel- (m / f)|adj
la rectificación|die Berichtigung|n|f
estreñido / estreñida|verstopft (Verdauung) (m / f)|adj
el estreñimiento|die Verstopfung|n|m
constipado / constipada|erkältet (m / f)|adj
viceversa|umgekehrt (und umgekehrt)|other
repeler|abstoßen|v
los lácteos|die Milchprodukte|n|m
la revisión|die Überprüfung; die Untersuchung|n|f
rutinario / rutinaria|routinemäßig (m / f)|adj
la deficiencia|der Mangel|n|f
celíaco / celíaca|an Zöliakie leidend (m / f)|adj
en la actualidad|heutzutage|other
continuo / continua|ständig; fortlaufend (m / f)|adj
limitado / limitada|begrenzt (m / f)|adj
conforme|während; je mehr|other
medioambiental|Umwelt-|adj
ético / ética|ethisch (m / f)|adj
# 11|La dictadura española
la dictadura|die Diktatur|n|f
la variedad|die Vielfalt; die Sorte|n|f
familiarizarse con|sich vertraut machen mit|v
semanal|wöchentlich|adj
reprimir|unterdrücken|v
represivo / represiva|repressiv; unterdrückend (m / f)|adj
la represión|die Unterdrückung|n|f
el simpatizante|der Sympathisant|n|m
descontento / descontenta|unzufrieden (m / f)|adj
el atraso|die Rückständigkeit|n|m
solventar|lösen (Problem)|v
opuesto / opuesta|gegensätzlich; entgegengesetzt (m / f)|adj
el bando|die Seite; das Lager (im Konflikt)|n|m
liderar|anführen|v
destruido / destruida|zerstört (m / f)|adj
el exilio|das Exil|n|m
exiliarse|ins Exil gehen|v
paterno / paterna|väterlich; väterlicherseits (m / f)|adj
prosperar|gedeihen; vorankommen|v
la eliminación|die Beseitigung|n|f
consultivo / consultiva|beratend (m / f)|adj
laboral|Arbeits-|adj
la agrupación|der Zusammenschluss|n|f
la pantomima|die Farce; das Theater|n|f
el pilar|die Säule; der Pfeiler|n|m
la posguerra|die Nachkriegszeit|n|f
el aislamiento|die Isolation|n|m
autosuficiente|selbstversorgend; autark|adj
sumado a|zusammen mit; zuzüglich|other
cotidiano / cotidiana|alltäglich (m / f)|adj
la escasez|die Knappheit; der Mangel|n|f
la apertura|die Öffnung|n|f
el organismo|die Organisation; der Organismus|n|m
la subida|der Anstieg|n|f
fallecer|versterben|v
proclamar|ausrufen; verkünden|v
la transición|der Übergang|n|f
debido a|aufgrund von|other
alternar|abwechseln|v
irrumpir|hereinbrechen; plötzlich auftauchen|v
el resumen|die Zusammenfassung|n|m
el despido|die Entlassung|n|m
# 12|El fracaso
lingüístico / lingüística|sprachlich (m / f)|adj
el novelista|der Romanautor|n|m
el pensador|der Denker|n|m
la insuficiencia|die Unzulänglichkeit|n|f
insuficiente|ungenügend; unzureichend|adj
ordinario / ordinaria|gewöhnlich (m / f)|adj
estadístico / estadística|statistisch (m / f)|adj
la estadística|die Statistik|n|f
imperfecto / imperfecta|unvollkommen (m / f)|adj
perfeccionar|vervollkommnen|v
el atributo|die Eigenschaft; das Merkmal|n|m
la representación|die Darstellung; die Aufführung|n|f
el espectador|der Zuschauer|n|m
compasivo / compasiva|mitfühlend (m / f)|adj
atribuir|zuschreiben|v
externo / externa|äußere; extern (m / f)|adj
la noción|der Begriff; die Vorstellung|n|f
aleatorio / aleatoria|zufällig (Adjektiv) (m / f)|adj
la presentadora|die Moderatorin|n|f
la compensación|der Ausgleich|n|f
privilegiado / privilegiada|privilegiert (m / f)|adj
elogiado / elogiada|gelobt (m / f)|adj
la ruptura|die Trennung; der Bruch|n|f
la longevidad|die Langlebigkeit|n|f
malgastar|verschwenden|v
digerir|verdauen; verarbeiten|v
la envidia|der Neid|n|f
tuyo / tuya|deiner; dein (m / f)|adj
la bajada|der Abstieg; der Rückgang|n|f
construido / construida|gebaut; konstruiert (m / f)|adj
editado / editada|bearbeitet; geschnitten (Film) (m / f)|adj
reescribir|umschreiben|v
la adversidad|die Widrigkeit|n|f
ajeno / ajena|fremd; anderer Leute (m / f)|adj
contado / contada|erzählt (m / f)|adj
el vencedor|der Sieger|n|m
la rareza|die Eigenart; die Seltsamkeit|n|f
impaciente|ungeduldig|adj
la honestidad|die Ehrlichkeit|n|f
la vulnerabilidad|die Verletzlichkeit|n|f
# 13|La vida en Londres
improvisar|improvisieren|v
la coletilla|das Füllwort; die Floskel|n|f
londinense|Londoner|adj
ilusionado / ilusionada|voller Vorfreude (m / f)|adj
el entretenimiento|die Unterhaltung|n|m
céntrico / céntrica|zentral gelegen (m / f)|adj
el alojamiento|die Unterkunft|n|m
desorbitado / desorbitada|maßlos überhöht (Preis) (m / f)|adj
espabilarse|auf eigenen Beinen stehen; aufwachen|v
chulo / chula|toll; cool (auch: angeberisch) (m / f)|adj
la rotación|der Wechsel; die Fluktuation|n|f
inestable|instabil; unbeständig|adj
comunicado / comunicada|angebunden (Verkehr) (m / f)|adj
beneficioso / beneficiosa|vorteilhaft; nützlich (m / f)|adj
acostumbrado a|gewöhnt an|adj
la contribución|der Beitrag|n|f
la donación|die Spende|n|f
la castaña|die Kastanie (Frucht)|n|f
tailandés / tailandesa|thailändisch (m / f)|adj
# 14|Los estereotipos de los españoles
la ortografía|die Rechtschreibung|n|f
el boli|der Kuli|n|m
enrollarse|abschweifen; viel reden (auch: rummachen)|v
apasionado / apasionada|leidenschaftlich (m / f)|adj
preferido / preferida|Lieblings-; bevorzugt (m / f)|adj
fiestero / fiestera|feierfreudig; das Partytier (m / f)|adj
festejar|feiern|v
la invención|die Erfindung|n|f
el tardeo|das Ausgehen am Nachmittag|n|m
derivado de|abgeleitet von|adj
sociable|gesellig|adj
chillar|schreien; kreischen|v
chillón / chillona|schreiend; laut (Person) (m / f)|adj
los grados centígrados|Grad Celsius|n|m
reconocible|erkennbar|adj
el género|das Geschlecht; das Genre|n|m
postergar|aufschieben|v
posponer|verschieben|v
el procrastinador|jemand, der alles aufschiebt|n|m
cuyo / cuya|dessen; deren (m / f)|adj
la nominación|die Nominierung|n|f
nominado / nominada|nominiert (m / f)|adj
la polémica|die Kontroverse; der Streit|n|f
destacar|hervorheben; herausragen|v
la equivocación|der Irrtum; der Fehler|n|f
inadecuado / inadecuada|unangemessen; ungeeignet (m / f)|adj
la pausa|die Pause|n|f
# 15|PIN parental y libertad de educación
calificar|bezeichnen; benoten|v
la calificación|die Note; die Bewertung|n|f
la relevancia|die Bedeutung; die Relevanz|n|f
inapropiado / inapropiada|unangebracht (m / f)|adj
curricular|Lehrplan-|adj
complementario / complementaria|ergänzend (m / f)|adj
regulado / regulada|geregelt (m / f)|adj
aprobado / aprobada|genehmigt; bestanden (m / f)|adj
la promoción|die Förderung; die Werbung|n|f
promocionar|bewerben; fördern|v
la propagación|die Verbreitung|n|f
adoctrinar|indoktrinieren|v
la brecha salarial|das Lohngefälle|n|f
la brecha|die Kluft; die Lücke|n|f
salarial|Lohn-; Gehalts-|adj
controvertido / controvertida|umstritten (m / f)|adj
optar a|sich entscheiden für; sich bewerben um|v
la secundaria|die weiterführende Schule (ca. 12–16 Jahre)|n|f
el bachillerato|die Oberstufe (Abitur)|n|m
extraer|entnehmen; herausziehen|v
resumido / resumida|zusammengefasst (m / f)|adj
la reconquista|die Reconquista; die Rückeroberung|n|f
homófobo / homófoba|homophob (m / f)|adj
el negacionista|der Leugner|n|m
climático / climática|Klima- (m / f)|adj
el reciclaje|das Recycling|n|m
censurar|zensieren|v
la censura|die Zensur|n|f
sutil|subtil; fein|adj
# 16|¿Trabajo para toda la vida?
motivador / motivadora|motivierend (m / f)|adj
numeroso / numerosa|zahlreich (m / f)|adj
el partidario|der Anhänger; der Befürworter|n|m
preocupado / preocupada|besorgt (m / f)|adj
preocupante|besorgniserregend|adj
a mediados de|Mitte (des Monats, der 70er …)|other
la estabilidad|die Stabilität|n|f
la tranquilidad|die Ruhe|n|f
la hipoteca|die Hypothek|n|f
la cualificación|die Qualifikation|n|f
el veinteañero|der Mensch in den Zwanzigern|n|m
inmobiliario / inmobiliaria|Immobilien- (m / f)|adj
la financiación|die Finanzierung|n|f
generacional|Generationen-|adj
la desventaja|der Nachteil|n|f
especializado / especializada|spezialisiert (m / f)|adj
empresarial|Unternehmens-|adj
la desmotivación|die Demotivierung|n|f
desmotivar|demotivieren|v
el rendimiento|die Leistung|n|m
enriquecedor / enriquecedora|bereichernd (m / f)|adj
la licenciatura|das Studium; der Hochschulabschluss|n|f
generalista|allgemein ausgerichtet|adj
la contabilidad|die Buchhaltung|n|f
la mentalidad|die Mentalität; die Denkweise|n|f
colapsar|zusammenbrechen|v
la tasa|die Quote; die Rate|n|f
la tasa de paro|die Arbeitslosenquote|n|f
el desempleo|die Arbeitslosigkeit|n|m
abaratar|verbilligen|v
incentivar|Anreize schaffen|v
el empleador|der Arbeitgeber|n|m
jubilarse|in Rente gehen|v
concienciado / concienciada|(für ein Thema) sensibilisiert (m / f)|adj
la alineación|die Übereinstimmung; die Aufstellung|n|f
evolucionar|sich entwickeln|v
# 17|El sueño y ¿por qué dormimos?
el insomnio|die Schlaflosigkeit|n|m
llamado / llamada|sogenannt (m / f)|adj
la reparación|die Reparatur|n|f
memorizar|auswendig lernen; sich einprägen|v
la memorización|das Einprägen|n|f
variar|variieren; schwanken|v
la restauración|die Wiederherstellung; die Gastronomie|n|f
asimilar|aufnehmen; verarbeiten|v
sedentario / sedentaria|sitzend; bewegungsarm (m / f)|adj
renovar|erneuern|v
menospreciar|geringschätzen; unterschätzen|v
el competidor|der Konkurrent|n|m
superficial|oberflächlich|adj
las ojeras|die Augenringe|n|f
facilitar|erleichtern|v
dificultar|erschweren|v
el colchón|die Matratze|n|m
el ronquido|das Schnarchen|n|m
diurno / diurna|Tages-; tagsüber (m / f)|adj
provocado / provocada|verursacht (m / f)|adj
la fabricación|die Herstellung|n|f
el referente|die Bezugsperson; das Vorbild|n|m
el enfado|der Ärger; die Wut|n|m
retrasado / retrasada|verspätet; verzögert (m / f)|adj
la adolescencia|die Jugend (Pubertät)|n|f
aconsejable|ratsam|adj
el microdespertar|das kurze Aufwachen (im Schlaf)|n|m
relajado / relajada|entspannt (m / f)|adj
# 18|El privilegio
el peliculón|der großartige Film|n|m
el suspense|die Spannung (Film)|n|m
destripar|das Ende verraten; ausweiden|v
la tripa|der Bauch; die Eingeweide|n|f
el intestino|der Darm|n|m
sustancial|wesentlich; beträchtlich|adj
la discapacidad|die Behinderung|n|f
fijo / fija|fest (m / f)|adj
el nini|junger Mensch ohne Arbeit oder Ausbildung|n|m
la superioridad|die Überlegenheit|n|f
la inexperiencia|die Unerfahrenheit|n|f
el videojuego|das Videospiel|n|m
la librería|die Buchhandlung|n|f
el cuidador|der Betreuer; der Pfleger|n|m
el empujón|der Schubs; der Anstoß|n|m
la vivienda|die Wohnung; der Wohnraum|n|f
la estancia|der Aufenthalt|n|f
financiado / financiada|finanziert (m / f)|adj
la empleabilidad|die Beschäftigungsfähigkeit|n|f
considerablemente|erheblich|adv
contribuir|beitragen|v
la inacción|die Untätigkeit|n|f
la negación|die Verneinung; die Leugnung|n|f
el mérito|das Verdienst|n|m
el victimismo|die Opferhaltung|n|m
innato / innata|angeboren (m / f)|adj
cultivar|pflegen; anbauen|v
excluido / excluida|ausgeschlossen (m / f)|adj
acerca de|über (ein Thema)|other
# 19|Los españoles y los idiomas
imponer|einschüchtern; auferlegen|v
pausado / pausada|ruhig; bedächtig (m / f)|adj
la extensión|die Verlängerung; die Ausdehnung|n|f
la columna vertebral|die Wirbelsäule|n|f
aceptable|akzeptabel|adj
obligatorio / obligatoria|verpflichtend (m / f)|adj
el bachiller|der Abiturient; das Abitur|n|m
trece|dreizehn|other
quinientos|fünfhundert|other
lectivo / lectiva|Unterrichts- (m / f)|adj
paradójicamente|paradoxerweise|adv
el enunciado|die Aufgabenstellung|n|m
la lengua materna|die Muttersprache|n|f
cuadriculado / cuadriculada|kariert; engstirnig (m / f)|adj
compuesto / compuesta|zusammengesetzt (m / f)|adj
la adaptación|die Anpassung|n|f
acoplarse a|sich einfügen in|v
la enseñanza|der Unterricht; das Bildungswesen|n|f
desmotivador / desmotivadora|demotivierend (m / f)|adj
la repetición|die Wiederholung|n|f
el poder adquisitivo|die Kaufkraft|n|m
mayoritario / mayoritaria|mehrheitlich (m / f)|adj
la pronunciación|die Aussprache|n|f
contraproducente|kontraproduktiv|adj
ridiculizar|lächerlich machen|v
la inferioridad|die Unterlegenheit|n|f
remediar|beheben; Abhilfe schaffen|v
bilingüe|zweisprachig|adj
trilingüe|dreisprachig|adj
anual|jährlich (Adjektiv)|adj
anualmente|jährlich (Adverb)|adv
decisivo / decisiva|entscheidend (m / f)|adj
el subtítulo|der Untertitel|n|m
perezoso / perezosa|faul (m / f)|adj
finalizar|beenden|v
el toque|die Note; der Hauch; die Berührung|n|m
coloquial|umgangssprachlich|adj
gallego / gallega|galicisch (m / f)|adj
vasco / vasca|baskisch (m / f)|adj
el euskera|das Baskisch (Sprache)|n|m
# 20|El feminismo actual en España
el hablante|der Sprecher (einer Sprache)|n|m
el antónimo|das Gegenteil (Wort)|n|m
el hembrismo|die Abwertung von Männern (Gegenstück zu machismo)|n|m
la crianza|die Erziehung; das Aufziehen|n|f
ni siquiera|nicht einmal|other
la Ilustración|die Aufklärung (Epoche)|n|f
relevante|relevant; wichtig|adj
el sufragio|das Wahlrecht|n|m
anglosajón / anglosajona|angelsächsisch (m / f)|adj
anulado / anulada|aufgehoben; annulliert (m / f)|adj
prevalecer|vorherrschen; überwiegen|v
la finalidad|der Zweck|n|f
reivindicar|einfordern; fordern|v
ejercer|ausüben|v
ejemplificar|mit Beispielen veranschaulichen|v
la divulgación|die Verbreitung (von Wissen)|n|f
innegable|unbestreitbar|adj
ficticio / ficticia|erfunden; fiktiv (m / f)|adj
el despertador|der Wecker|n|m
la programadora|die Programmiererin|n|f
la informática|die Informatik|n|f
octogenario / octogenaria|achtzigjährig; in den Achtzigern (m / f)|adj
remunerado / remunerada|bezahlt; vergütet (m / f)|adj
el táper|die Vorratsdose|n|m
la guardería|die Kita|n|f
elevado / elevada|hoch; erhöht (m / f)|adj
reducido / reducida|reduziert; verkürzt (m / f)|adj
la repercusión|die Auswirkung|n|f
el descrédito|der Ansehensverlust|n|m
el directivo|die Führungskraft|n|m
el estancamiento|der Stillstand|n|m
estancado / estancada|festgefahren (m / f)|adj
sesenta|sechzig|other
el promedio|der Durchschnitt|n|m
el sesgo|die Verzerrung; die Voreingenommenheit|n|m
convivir|zusammenleben|v
recaer sobre|zufallen; lasten auf|v
# 21|Esto también pasará
sanitario / sanitaria|Gesundheits-; sanitär (m / f)|adj
la limitación|die Einschränkung|n|f
excesivamente|übermäßig (Adverb)|adv
teletrabajar|im Homeoffice arbeiten|v
presencial|vor Ort; in Präsenz|adj
gestionar|verwalten; bewältigen|v
la cuarentena|die Quarantäne|n|f
poner su granito de arena|seinen kleinen Beitrag leisten|v
el lema|das Motto|n|m
gigantesco / gigantesca|riesig (m / f)|adj
adverso / adversa|widrig; ungünstig (m / f)|adj
la incertidumbre|die Ungewissheit|n|f
la mascarilla|die Maske (Mund-Nasen-Schutz)|n|f
multitudinario / multitudinaria|Massen-; mit vielen Menschen (m / f)|adj
la festividad|das Fest; der Feiertag|n|f
la cancelación|die Absage; die Stornierung|n|f
el varapalo|der herbe Rückschlag|n|m
la decepción|die Enttäuschung|n|f
el llamamiento|der Aufruf|n|m
el bulo|die Falschmeldung|n|m
saquear|plündern|v
el saqueo|die Plünderung|n|m
la cristalera|die Glasfront|n|f
la peligrosidad|die Gefährlichkeit|n|f
incierto / incierta|ungewiss (m / f)|adj
reenviar|weiterleiten|v
# 22|El aburrimiento
el descuento|der Rabatt|n|m
originar|verursachen; hervorrufen|v
el estímulo|der Reiz; der Anreiz|n|m
la pereza|die Faulheit|n|f
divagar|abschweifen|v
la bombilla|die Glühbirne|n|f
el remordimiento|das schlechte Gewissen; die Reue|n|m
tumbado / tumbada|liegend (m / f)|adj
la insatisfacción|die Unzufriedenheit|n|f
recomendable|empfehlenswert|adj
reevaluar|neu bewerten|v
olvidado / olvidada|vergessen (Adj.) (m / f)|adj
el tedio|die Langeweile; der Überdruss|n|m
la reflexión|das Nachdenken; die Überlegung|n|f
la contemplación|die Betrachtung|n|f
la sucesión|die Abfolge; die Nachfolge|n|f
# 23|Cómo parar las noticias falsas
manipulado / manipulada|manipuliert (m / f)|adj
el cebo|der Köder|n|m
el lector|der Leser|n|m
la veracidad|der Wahrheitsgehalt|n|f
la desinformación|die Desinformation|n|f
la indicación|der Hinweis; die Anweisung|n|f
contagiar|anstecken|v
la ginebra|der Gin|n|f
desmentir|dementieren; widerlegen|v
la sanidad|das Gesundheitswesen|n|f
infalible|unfehlbar|adj
agravar|verschlimmern|v
dedicado a|gewidmet; spezialisiert auf|adj
la publicación|die Veröffentlichung; der Post|n|f
emotivo / emotiva|ergreifend; emotional (m / f)|adj
la desviación|die Abweichung|n|f
# 24|La monarquía española (Parte 1)
desconocer|nicht kennen; nicht wissen|v
denso / densa|dicht; schwer verdaulich (m / f)|adj
la aceptación|die Akzeptanz|n|f
empañar|trüben; beschlagen lassen|v
figurado / figurada|übertragen (Bedeutung) (m / f)|adj
perjudicar|schaden|v
el cometido|die Aufgabe; der Auftrag|n|m
reinante|herrschend|adj
reinar|herrschen; regieren (König)|v
el reinado|die Regierungszeit (König)|n|m
intermitente|mit Unterbrechungen; stoßweise|adj
la inestabilidad|die Instabilität|n|f
posterior|spätere; hintere|adj
refrescar|auffrischen; erfrischen|v
dinástico / dinástica|dynastisch (m / f)|adj
tutelado / tutelada|bevormundet; unter Aufsicht (m / f)|adj
el sucesor|der Nachfolger|n|m
el paréntesis|die Klammer|n|m
el intervalo|der Zeitabstand|n|m
abrupto / abrupta|abrupt; steil (m / f)|adj
abortar|abbrechen; abtreiben|v
televisar|im Fernsehen übertragen|v
la permanencia|der Verbleib|n|f
votado / votada|gewählt (m / f)|adj
anticuado / anticuada|altmodisch; veraltet (m / f)|adj
desfasado / desfasada|überholt; nicht mehr zeitgemäß (m / f)|adj
el defensor|der Verteidiger|n|m
la intervención|der Eingriff; der Redebeitrag|n|f
intervenir|eingreifen; sich beteiligen|v
la encuesta|die Umfrage|n|f
elaborar|ausarbeiten; herstellen|v
el suceso|das Ereignis; der Vorfall|n|m
la preferencia|die Vorliebe|n|f
discutible|strittig|adj
la abdicación|die Abdankung|n|f
la injuria|die Beleidigung|n|f
# 25|La monarquía española (Parte 2)
confinado / confinada|eingesperrt; im Lockdown (m / f)|adj
retomar|wieder aufnehmen|v
campechano / campechana|leutselig; volksnah (m / f)|adj
cordial|herzlich|adj
gozar de|genießen; sich erfreuen an|v
plebeyo / plebeya|bürgerlich (nicht adlig) (m / f)|adj
presumiblemente|vermutlich|adv
informativo / informativa|informativ; Nachrichten- (m / f)|adj
el acontecimiento|das Ereignis|n|m
la infanta|die Infantin (spanische Prinzessin)|n|f
primogénito / primogénita|erstgeboren (m / f)|adj
el punto de inflexión|der Wendepunkt|n|m
desahuciar|zwangsräumen|v
el desahucio|die Zwangsräumung|n|m
la cuota|die Rate; der Beitrag|n|f
mensual|monatlich|adj
la jarra|der Krug|n|f
gubernamental|Regierungs-|adj
el honorario|das Honorar (meist Plural)|n|m
salpicar|bespritzen; mit hineinziehen|v
manchar|beflecken; schmutzig machen|v
el yerno|der Schwiegersohn|n|m
la fundación|die Stiftung|n|f
sin ánimo de lucro|gemeinnützig|other
abdicar|abdanken|v
el protagonismo|die Hauptrolle; das Im-Mittelpunkt-Stehen|n|m
la legalidad|die Rechtmäßigkeit|n|f
dudoso / dudosa|zweifelhaft (m / f)|adj
en consonancia con|im Einklang mit|other
el criterio|das Kriterium; das Urteilsvermögen|n|m
presunto / presunta|mutmaßlich (m / f)|adj
la meritocracia|die Leistungsgesellschaft|n|f
# 26|El viaje de aprender español
cual|welcher (Relativpronomen, z. B. el cual)|other
la utilidad|der Nutzen|n|f
cerrado / cerrada|geschlossen; verschlossen (m / f)|adj
conmovido / conmovida|gerührt; bewegt (m / f)|adj
articular|artikulieren; formulieren|v
fortificado / fortificada|befestigt (m / f)|adj
el diccionario|das Wörterbuch|n|m
preciado / preciada|geschätzt; wertvoll (m / f)|adj
conjugar|konjugieren|v
angloparlante|englischsprachig|adj
profundizar en|vertiefen|v
emprender|beginnen; (ein Unternehmen) gründen|v
inscribirse|sich anmelden; sich einschreiben|v
paradisíaco / paradisíaca|paradiesisch (m / f)|adj
la postura|die Haltung|n|f
entrecortado / entrecortada|abgehackt; stockend (m / f)|adj
la barriga|der Bauch|n|f
la modalidad|die Form; die Art|n|f
la docencia|die Lehre; das Unterrichten|n|f
tener entendido|gehört haben; glauben zu wissen|v
# 27|¿Cómo nos relacionamos con la tecnología?
actualizar|aktualisieren|v
sentado / sentada|sitzend (m / f)|adj
la notificación|die Benachrichtigung|n|f
desactivar|deaktivieren|v
desbloquear|entsperren|v
el desbloqueo|das Entsperren|n|m
el emprendedor|der Unternehmer; der Gründer|n|m
ubicado / ubicada|gelegen (m / f)|adj
la cuna|die Wiege|n|f
influir en|beeinflussen|v
acumulado / acumulada|angesammelt (m / f)|adj
la proliferación|die starke Zunahme|n|f
la expectativa|die Erwartung|n|f
el anunciante|der Werbekunde|n|m
recopilar|sammeln; zusammentragen|v
personalizar|individuell anpassen|v
sonoro / sonora|klangvoll; Ton- (m / f)|adj
la ingenuidad|die Naivität|n|f
el microondas|die Mikrowelle|n|m
la desconfianza|das Misstrauen|n|f
desconfiar de|misstrauen|v
potente|stark; leistungsfähig|adj
lucrativo / lucrativa|lukrativ (m / f)|adj
la autoestima|das Selbstwertgefühl|n|f
desproporcionado / desproporcionada|unverhältnismäßig (m / f)|adj
estético / estética|ästhetisch (m / f)|adj
impactar|stark beeindrucken; treffen|v
espontáneo / espontánea|spontan (Adjektiv) (m / f)|adj
destacado / destacada|herausragend (m / f)|adj
el consumidor|der Verbraucher|n|m
la desesperación|die Verzweiflung|n|f
inexistente|nicht vorhanden|adj
cautivar|fesseln; bezaubern|v
el tercio|das Drittel|n|m
el villano|der Bösewicht|n|m
participativo / participativa|mitwirkend; aktiv beteiligt (m / f)|adj
# 28|El poder de los introvertidos
clicar|klicken|v
grupal|Gruppen-|adj
la farmacia|die Apotheke|n|f
el farmacéutico|der Apotheker|n|m
la valeriana|der Baldrian|n|f
relajante|entspannend|adj
incontrolable|unkontrollierbar|adj
bostezar|gähnen|v
mareado / mareada|schwindelig (m / f)|adj
la timidez|die Schüchternheit|n|f
el conferenciante|der Vortragsredner|n|m
hablador / habladora|gesprächig (m / f)|adj
íntimo / íntima|intim; eng (Freund) (m / f)|adj
subestimar|unterschätzen|v
desaprobar|missbilligen|v
la desaprobación|die Missbilligung|n|f
imaginario / imaginaria|eingebildet; imaginär (m / f)|adj
el rasgo|der (Charakter-)Zug; das Merkmal|n|m
el miedo escénico|das Lampenfieber|n|m
el prejuicio|das Vorurteil|n|m
el historiador|der Historiker|n|m
desequilibrado / desequilibrada|unausgeglichen (m / f)|adj
aportar|beitragen; beisteuern|v
precipitarse|überstürzt handeln|v
# 29|Declararse homosexual en España
la preparación|die Vorbereitung|n|f
exento de|frei von; befreit von|adj
el colectivo|die Gruppe; die Gemeinschaft|n|m
impactante|eindrucksvoll; erschütternd|adj
penado / penada|strafbar (m / f)|adj
legalizar|legalisieren|v
el hito|der Meilenstein|n|m
igualitario / igualitaria|gleichberechtigt (m / f)|adj
resonar|nachhallen|v
la mofa|der Spott|n|f
el maricón / el marica|der Schwule (Schimpfwort)|n|m
equivalente|gleichwertig; entsprechend|adj
la contradicción|der Widerspruch|n|f
la visibilidad|die Sichtbarkeit|n|f
reafirmar|bekräftigen|v
aceptado / aceptada|akzeptiert (m / f)|adj
interiorizado / interiorizada|verinnerlicht (m / f)|adj
el entorno|das Umfeld; die Umgebung|n|m
replantearse|überdenken|v
hacer hincapié en|Nachdruck legen auf|v
el estrato|die Schicht|n|m
indiferente|gleichgültig|adj
el impedimento|das Hindernis|n|m
vigilante|wachsam; der Wächter|adj
normativo / normativa|normativ; Regel- (m / f)|adj
penalizar|bestrafen|v
discriminar|diskriminieren; benachteiligen|v
la reseña|die Rezension|n|f
# 30|La cultura de la cancelación
natal|Geburts-; Heimat-|adj
beneficiado / beneficiada|begünstigt (m / f)|adj
la terraza|die Terrasse|n|f
ofendido / ofendida|beleidigt (m / f)|adj
ofensivo / ofensiva|beleidigend; anstößig (m / f)|adj
documentarse|sich informieren; recherchieren|v
la lavadora|die Waschmaschine|n|f
el lavaplatos|die Spülmaschine|n|m
indignado / indignada|empört (m / f)|adj
enfadado / enfadada|verärgert; wütend (m / f)|adj
la indignación|die Empörung|n|f
el altavoz|der Lautsprecher|n|m
reduccionista|stark vereinfachend|adj
la editorial|der Verlag|n|f
el legado|das Erbe; das Vermächtnis|n|m
discriminatorio / discriminatoria|diskriminierend (m / f)|adj
constructivo / constructiva|konstruktiv (m / f)|adj
punitivo / punitiva|strafend (m / f)|adj
el rapero|der Rapper|n|m
expuesto / expuesta|ausgesetzt; ausgestellt (m / f)|adj
# 31|La educación en España
maleducado / maleducada|unhöflich; schlecht erzogen (m / f)|adj
el tutor|der Klassenlehrer; der Tutor|n|m
semestral|halbjährlich|adj
escolarizado / escolarizada|eingeschult (m / f)|adj
lúdico / lúdica|spielerisch (m / f)|adj
la primera comunión|die Erstkommunion|n|f
desenvolverse|sich zurechtfinden|v
cualificado / cualificada|qualifiziert (m / f)|adj
el itinerario|die Route; der Bildungsweg|n|m
la ingeniería|das Ingenieurwesen|n|f
orientado a|ausgerichtet auf|adj
el electricista|der Elektriker|n|m
el máster|der Masterabschluss|n|m
el doctorado|die Promotion|n|m
especializarse en|sich spezialisieren auf|v
concertado / concertada|(privat, aber) staatlich bezuschusst (m / f)|adj
administrar|verwalten|v
financiar|finanzieren|v
envuelto / envuelta|verwickelt; eingewickelt (m / f)|adj
segregado / segregada|getrennt; abgesondert (m / f)|adj
considerable|beträchtlich|adj
el alumnado|die Schülerschaft|n|m
implantar|einführen; einpflanzen|v
la ciudadanía|die Bürger; die Staatsbürgerschaft|n|f
basado en|basierend auf|adj
el espectro|das Spektrum|n|m
nacionalizado / nacionalizada|eingebürgert; verstaatlicht (m / f)|adj
# 32|¿Es mejor tener un profesor nativo? - una conversación con Impolyglot
el profe|der Lehrer (Kurzform)|n|m
la inmersión|das Eintauchen; die Immersion|n|f
la facilidad|die Leichtigkeit|n|f
la filología|die Philologie; das Sprachstudium|n|f
romantizar|romantisieren; verklären|v
contigo|mit dir|other
la afición|das Hobby|n|f
reproducir|wiedergeben; abspielen|v
simplificar|vereinfachen|v
el confinamiento|der Lockdown|n|m
el indicador|der Indikator; das Anzeichen|n|m
la asunción|die Annahme; die Übernahme|n|f
el matiz|die Nuance; der Farbton|n|m
erróneo / errónea|falsch; irrtümlich (m / f)|adj
parisino / parisina|Pariser (m / f)|adj
clarificar|klarstellen|v
desarrollado / desarrollada|entwickelt (m / f)|adj
francófono / francófona|französischsprachig (m / f)|adj
# 33|Las clases sociales en España
caro / cara|teuer (m / f)|adj
adaptado / adaptada|angepasst (an etwas) (m / f)|adj
la gestión|die Verwaltung; das Management|n|f
el papeleo|der Papierkram|n|m
la ida|die Hinfahrt|n|f
la aerolínea|die Fluggesellschaft|n|f
el cultivo|der Anbau|n|m
agrario / agraria|Agrar- (m / f)|adj
emigrar|auswandern|v
impensable|undenkbar|adj
alquilado / alquilada|gemietet (m / f)|adj
el ocio|die Freizeit|n|m
la naturalidad|die Natürlichkeit|n|f
el eufemismo|der Euphemismus|n|m
madrugar|früh aufstehen|v
la movilidad|die Mobilität|n|f
nórdico / nórdica|nordisch (m / f)|adj
veranear|den Sommerurlaub verbringen|v
el observatorio|die Beobachtungsstelle; die Sternwarte|n|m
# 34|¿Eres multipotencial?
multipotencial|vielseitig begabt|adj
el subconsciente|das Unterbewusstsein|n|m
el eco|das Echo|n|m
la oratoria|die Redekunst|n|f
la vocación|die Berufung|n|f
descentrado / descentrada|unkonzentriert; aus der Mitte geraten (m / f)|adj
el aprendiz|der Lehrling; der Lernende|n|m
el renacimiento|die Renaissance; die Wiedergeburt|n|m
diferenciador / diferenciadora|unterscheidend (m / f)|adj
conformar|bilden; gestalten|v
progresar|Fortschritte machen|v
acertado / acertada|treffend; richtig (m / f)|adj
pivotar|umschwenken|v
identificado / identificada|identifiziert (m / f)|adj
el acrílico|das Acryl|n|m
la acuarela|das Aquarell|n|f
codificar|programmieren; codieren|v
incorporar|aufnehmen; einbauen|v
apasionar|begeistern|v
idear|sich ausdenken|v
editar|bearbeiten; schneiden (Film); herausgeben|v
potenciar|stärken; fördern|v
aparente|scheinbar; offensichtlich|adj
el utensilio|das Gerät; das Utensil|n|m
equipado / equipada|ausgestattet (m / f)|adj
# 35|El ego, tu mayor enemigo
elocuente|redegewandt; vielsagend|adj
la esencia|das Wesen; die Essenz|n|f
la supervivencia|das Überleben|n|f
la consciencia|das Bewusstsein|n|f
moldear|formen|v
la psicóloga|die Psychologin|n|f
el bañador|die Badehose; der Badeanzug|n|m
miedoso / miedosa|ängstlich (m / f)|adj
la ignorancia|die Unwissenheit|n|f
proyectar|projizieren; planen|v
el cuestionamiento|das Infragestellen|n|m
adquirido / adquirida|erworben (m / f)|adj
desaprender|verlernen|v
confrontar|konfrontieren; gegenüberstellen|v
la oposición|der Widerstand; die Opposition|n|f
las oposiciones|die Auswahlprüfung (für Beamte)|n|f
la gratificación instantánea|die sofortige Belohnung|n|f
nocivo / nociva|schädlich (m / f)|adj
publicitario / publicitaria|Werbe- (m / f)|adj
eficaz|wirksam|adj
# 36|La vida de barrio
el señor|der Herr|n|m
la señora|die Frau; die Dame|n|f
guionizado / guionizada|nach Drehbuch; geskriptet (m / f)|adj
la muletilla|das Füllwort|n|f
la adicción|die Sucht|n|f
la drogadicción|die Drogensucht|n|f
la peculiaridad|die Besonderheit|n|f
el suburbio|der Vorort; das Armenviertel am Stadtrand|n|m
conflictivo / conflictiva|problematisch; konfliktreich (m / f)|adj
catalogar|einordnen; katalogisieren|v
peculiar|eigenartig|adj
veintipico|zwanzig und ein paar|other
denominado / denominada|sogenannt; genannt (m / f)|adj
el éxodo rural|die Landflucht|n|m
la agricultura|die Landwirtschaft|n|f
la ganadería|die Viehzucht|n|f
alucinar|staunen; ausflippen|v
el civismo|der Gemeinsinn|n|m
la procedencia|die Herkunft|n|f
la chabola|die Elendshütte|n|f
el okupa|der Hausbesetzer|n|m
la delincuencia|die Kriminalität|n|f
vecinal|nachbarschaftlich|adj
la periferia|der Stadtrand|n|f
rehabilitar|sanieren; rehabilitieren|v
la jeringuilla|die Spritze|n|f
inyectar|spritzen; injizieren|v
consigo|mit sich|other
la problemática|die Problematik|n|f
la panadería|die Bäckerei|n|f
el panadero|der Bäcker|n|m
educado / educada|höflich; gut erzogen (m / f)|adj
la parroquia|die Pfarrgemeinde|n|f
la labor|die Arbeit; die Aufgabe|n|f
desfavorecido / desfavorecida|benachteiligt (m / f)|adj
la excursión|der Ausflug|n|f
# 37|La mejor ciudad española para vivir
el expatriado|der Expat; der im Ausland Lebende|n|m
contemplar|betrachten; in Erwägung ziehen|v
el cachondeo|der Spaß; die Witzelei|n|m
el puticlub|das Bordell (Nachtclub)|n|m
la prostitución|die Prostitution|n|f
con antelación|im Voraus|other
el ratito|das Weilchen|n|m
desconectar|abschalten|v
distintivo / distintiva|kennzeichnend (m / f)|adj
indignar|empören|v
el presentador|der Moderator|n|m
crujiente|knusprig|adj
pasota|gleichgültig; der „Ist mir egal“-Typ|adj
sufridor / sufridora|leidend; der Leidgeprüfte (m / f)|adj
estresado / estresada|gestresst (m / f)|adj
suavizar|mildern; weich machen|v
mediterráneo / mediterránea|Mittelmeer-; mediterran (m / f)|adj
acalorado / acalorada|hitzig; erhitzt (m / f)|adj
el arrebato|der Ausbruch (Gefühl)|n|m
el barullo|der Trubel; der Lärm|n|m
inverso / inversa|umgekehrt (m / f)|adj
presumir de|angeben mit|v
el repartidor|der Lieferant; der Bote|n|m
la estética|die Ästhetik|n|f
la mecha|die Strähne; die Lunte|n|f
depilarse|sich enthaaren|v
pasar desapercibido|unbemerkt bleiben|v
la particularidad|die Besonderheit|n|f
# 38|¿Vivimos acelerados?
la iluminación|die Beleuchtung|n|f
costoso / costosa|kostspielig (m / f)|adj
recetar|verschreiben (Medikament)|v
la prescripción|die Verschreibung|n|f
prescribir|verschreiben; vorschreiben|v
el ambulatorio|das Gesundheitszentrum; die Ambulanz|n|m
la acidez|die Säure; das Sodbrennen|n|f
el ganglio linfático|der Lymphknoten|n|m
inflamado / inflamada|entzündet (m / f)|adj
la competición|der Wettbewerb|n|f
acelerado / acelerada|beschleunigt; gehetzt (m / f)|adj
matutino / matutina|morgendlich (m / f)|adj
duplicado / duplicada|verdoppelt (m / f)|adj
eficiente|effizient|adj
desacelerar|verlangsamen|v
la aceleración|die Beschleunigung|n|f
la lentitud|die Langsamkeit|n|f
frenético / frenética|hektisch; rasend (m / f)|adj
distraído / distraída|zerstreut; abgelenkt (m / f)|adj
infravalorar|unterschätzen|v
la oradora|die Rednerin|n|f
sosegado / sosegada|ruhig; gelassen (m / f)|adj
priorizar|priorisieren|v
agobiarse|sich stressen; sich überfordern|v
el bienestar|das Wohlbefinden|n|m
la superación|die Überwindung; die Selbstverbesserung|n|f
distanciar|entfernen; entfremden|v
la desconexión|das Abschalten; die Trennung|n|f
prestigioso / prestigiosa|angesehen (m / f)|adj
frenar|bremsen|v
saborear|genießen; auskosten|v
# 39|2021, una hoja en blanco
la Nochevieja|Silvester|n|f
abundante|reichlich|adj
la intensidad|die Intensität|n|f
escaso / escasa|knapp; spärlich (m / f)|adj
estrenar|zum ersten Mal benutzen; Premiere haben|v
revolucionado / revolucionada|aufgedreht; in Aufruhr (m / f)|adj
incluido / incluida|inbegriffen (m / f)|adj
la planificación|die Planung|n|f
la ecografía|der Ultraschall|n|f
blando / blanda|weich (m / f)|adj
la tiroides|die Schilddrüse|n|f
el nódulo|der Knoten (medizinisch)|n|m
indeterminado / indeterminada|unbestimmt (m / f)|adj
autónomo / autónoma|selbstständig (m / f)|adj
acumular|ansammeln|v
mayoritariamente|mehrheitlich (Adverb)|adv
# 40|La cultura de la inmediatez
la inmediatez|die Unmittelbarkeit; das Sofort-Haben-Wollen|n|f
la telefonía|das Telefonwesen|n|f
el dispensador|der Automat; der Spender|n|m
exhausto / exhausta|erschöpft (m / f)|adj
la impaciencia|die Ungeduld|n|f
resoplar|schnaufen|v
el maratón|der Marathon|n|m
la cabecera|der Vorspann; das Kopfende|n|f
centenial|zur Generation Z gehörend|adj
la sintonía|die Titelmelodie; der Einklang|n|f
estresar|stressen|v
inmerso en|vertieft in; mitten in|adj
tedioso / tediosa|langweilig; ermüdend (m / f)|adj
# 41|Profesores de español por el mundo
bendito / bendita|gesegnet; verflixt (m / f)|adj
el trampolín|das Sprungbrett|n|m
parcial|teilweise; Teilzeit-|adj
precario / precaria|prekär; unsicher (m / f)|adj
el visado|das Visum|n|m
la proyección|die Projektion; die Bekanntheit|n|f
mediático / mediática|Medien-; medienwirksam (m / f)|adj
la metrópolis|die Metropole|n|f
desolado / desolada|trostlos; verwüstet (m / f)|adj
el picadero|die Reitbahn; die Absteige (ugs.)|n|m
el índice|der Index; die Rate; das Inhaltsverzeichnis|n|m
la infidelidad|die Untreue|n|f
la hipocresía|die Heuchelei|n|f
reglado / reglada|geregelt; staatlich anerkannt (m / f)|adj
la cercanía|die Nähe|n|f
el flujo migratorio|der Migrationsstrom|n|m
el contagio|die Ansteckung|n|m
el fallecimiento|das Ableben|n|m
marcado / marcada|ausgeprägt; markiert (m / f)|adj
el contraste|der Gegensatz; der Kontrast|n|m
generalizado / generalizada|allgemein verbreitet (m / f)|adj
desvirtualizar|(Online-Kontakte) im echten Leben treffen|v
la barbacoa|das Grillfest; der Grill|n|f
la ironía|die Ironie|n|f
la verbena|das Volksfest (abends im Freien)|n|f
edulcorado / edulcorada|gesüßt; beschönigt (m / f)|adj
validar|bestätigen; anerkennen|v
opositar|für die Beamtenprüfung lernen|v
el escalofrío|der Schauer; das Frösteln|n|m
asalariado / asalariada|angestellt; lohnabhängig (m / f)|adj
los cubiertos|das Besteck|n|m
susurrar|flüstern|v
formateado / formateada|formatiert (m / f)|adj
¡jolines!|Mensch!; Mist! (harmloser Ausruf)|phr
coser|nähen|v
el salero|der Salzstreuer; der Charme|n|m
la chispa|der Funke; der Witz|n|f
la natación|das Schwimmen (Sport)|n|f
el flotador|der Schwimmring|n|m
Moscú|Moskau|name
la maestría|die Meisterschaft; der Master|n|f
distante|distanziert; fern|adj
desmontar|auseinandernehmen; widerlegen|v
# 42|¿Por qué los nuevos millonarios abandonan España?
cubierto / cubierta|bedeckt (m / f)|adj
contentar|zufriedenstellen|v
la peluquería|der Friseursalon|n|f
el IVA|die Mehrwertsteuer|n|m
subvencionado / subvencionada|subventioniert (m / f)|adj
el subsidio|die Beihilfe|n|m
jubilado / jubilada|im Ruhestand; der Rentner (m / f)|adj
la infraestructura|die Infrastruktur|n|f
plantear|aufwerfen; vorschlagen|v
fraudulento / fraudulenta|betrügerisch (m / f)|adj
la injusticia|die Ungerechtigkeit|n|f
distribuir|verteilen|v
los Pirineos|die Pyrenäen|n|m
la peseta|die Pesete|n|f
equivaler a|entsprechen|v
el tenista|der Tennisspieler|n|m
el futbolista|der Fußballspieler|n|m
la visualización|der Aufruf (Video); die Visualisierung|n|f
la colaboración|die Zusammenarbeit|n|f
el requisito|die Voraussetzung|n|m
la reducción|die Senkung; die Verringerung|n|f
solidario / solidaria|solidarisch (m / f)|adj
anecdótico / anecdótica|nebensächlich; anekdotisch (m / f)|adj
el educador|der Erzieher|n|m
nevar|schneien|v
# 43|Dulces 16: un tributo a tu yo adolescente
el tributo|die Hommage; die Abgabe|n|m
decorar|dekorieren; schmücken|v
el frigorífico|der Kühlschrank|n|m
colorido / colorida|bunt (m / f)|adj
la quinceañera|die 15-Jährige; das Fest zum 15. Geburtstag|n|f
hervido / hervida|gekocht (in Wasser) (m / f)|adj
la adultez|das Erwachsenenalter|n|f
la comodidad|die Bequemlichkeit|n|f
décimo / décima|zehnter (m / f)|adj
el homenaje|die Ehrung; die Hommage|n|m
bienintencionado / bienintencionada|gut gemeint (m / f)|adj
Gran Bretaña|Großbritannien|name
la incomprensión|das Unverständnis|n|f
el egoísmo|der Egoismus|n|m
la rebeldía|die Aufsässigkeit|n|f
la independencia|die Unabhängigkeit|n|f
conmover|rühren; bewegen|v
reprochar|vorwerfen|v
el reproche|der Vorwurf|n|m
revolucionar|revolutionieren; aufwühlen|v
corporal|körperlich; Körper-|adj
el vello|die Körperbehaarung|n|m
el sobrepeso|das Übergewicht|n|m
despeinado / despeinada|ungekämmt; zerzaust (m / f)|adj
convencional|herkömmlich|adj
consistente|beständig; fest|adj
# 44|El español en Estados Unidos - Una charla con Nate’s Adventures
el censo|die Volkszählung|n|m
asimismo|ebenso; außerdem|adv
la preparatoria|die Oberstufe (Mexiko)|n|f
afuera|draußen|adv
la inauguración|die Einweihung; die Amtseinführung|n|f
el trocito|das Stückchen|n|m
significativo / significativa|bedeutsam; bezeichnend (m / f)|adj
el pretérito|die Vergangenheit (Zeitform)|n|m
el pluscuamperfecto|das Plusquamperfekt|n|m
el desprecio|die Verachtung|n|m
realizado / realizada|durchgeführt; erfüllt (m / f)|adj
el mandarín|das Mandarin (Sprache)|n|m
# 45|La Ley Trans en España
la vacunación|die Impfung|n|f
la autocrítica|die Selbstkritik|n|f
el jurista|der Jurist|n|m
desinformado / desinformada|schlecht informiert (m / f)|adj
el borrador|der Entwurf; der Radiergummi|n|m
en vigor|in Kraft|other
la modificación|die Änderung|n|f
asignar|zuweisen|v
la depilación|die Enthaarung|n|f
percibir|wahrnehmen|v
la contratación|die Einstellung (Personal)|n|f
la bonificación|der Bonus; die Vergünstigung|n|f
estimular|anregen|v
desempleado / desempleada|arbeitslos (m / f)|adj
la autodeterminación|die Selbstbestimmung|n|f
hormonarse|Hormone nehmen|v
el retroceso|der Rückschritt|n|m
autodenominarse|sich selbst nennen|v
maltratar|misshandeln|v
previsto / prevista|vorgesehen (m / f)|adj
la minoría|die Minderheit|n|f
discriminado / discriminada|diskriminiert (m / f)|adj
protestar|protestieren|v
extinguir|auslöschen; löschen|v
amenazado / amenazada|bedroht (m / f)|adj
# 46|¿Qué es el éxito?
la certificación|die Zertifizierung; die Bescheinigung|n|f
certificar|bescheinigen|v
la actualización|die Aktualisierung|n|f
interiorizar|verinnerlichen|v
el triunfo|der Triumph; der Sieg|n|m
triunfar|Erfolg haben; siegen|v
intuir|ahnen|v
inculcar|einprägen; vermitteln|v
cargado / cargada|beladen; aufgeladen (m / f)|adj
competitivo / competitiva|wettbewerbsfähig; ehrgeizig (m / f)|adj
la catedrática|die Professorin|n|f
evolutivo / evolutiva|evolutionär; Entwicklungs- (m / f)|adj
el adversario|der Gegner|n|m
la obsesión|die Besessenheit|n|f
manifestar|äußern; zeigen|v
los abdominales|die Bauchmuskeln; die Sit-ups|n|m
la serenidad|die Gelassenheit|n|f
alinear|ausrichten|v
acumulativo / acumulativa|kumulativ (m / f)|adj
# 47|La salud mental de los españoles
el hemisferio|die Hemisphäre; die Halbkugel|n|m
vacunar|impfen|v
el malestar|das Unwohlsein|n|m
el diputado|der Abgeordnete|n|m
el psicofármaco|das Psychopharmakon|n|m
el extracto|der Auszug|n|m
normalizar|normalisieren|v
medicado / medicada|unter Medikamenten (m / f)|adj
pasar inadvertido|unbemerkt bleiben|v
suyo / suya|sein; ihr; Ihr (nachgestellt) (m / f)|adj
la angustia|die Beklemmung; die Angst|n|f
involuntario / involuntaria|unfreiwillig (m / f)|adj
expandir|ausweiten; ausdehnen|v
el ansiolítico|das Beruhigungsmittel|n|m
el terapeuta|der Therapeut|n|m
prohibitivo / prohibitiva|unerschwinglich (m / f)|adj
diagnosticar|diagnostizieren|v
reacio a|abgeneigt gegenüber|adj
el fármaco|das Arzneimittel|n|m
automedicarse|sich selbst Medikamente geben|v
restante|restlich|adj
todo quisqui|jeder; alle (ugs.)|other
el pronombre|das Pronomen|n|m
comparable|vergleichbar|adj
incapacitar|arbeitsunfähig machen|v
incapacitante|(stark) beeinträchtigend|adj
cano / cana|weißhaarig; grau (m / f)|adj
# 48|Minimalismo digital
la difusión|die Verbreitung|n|f
iluminar|beleuchten|v
la percepción|die Wahrnehmung|n|f
la tentación|die Versuchung|n|f
la mesita|das Tischchen; der Nachttisch|n|f
apoderarse de|sich bemächtigen|v
agobiado / agobiada|überfordert; gestresst (m / f)|adj
el agobio|der Stress; die Beklemmung|n|m
la sofocación|das Ersticken; die Atemnot|n|f
incorporado / incorporada|eingebaut (m / f)|adj
concebir|begreifen; sich vorstellen|v
continuamente|ständig (Adverb)|adv
el concesionario|der Autohändler|n|m
el funcionamiento|die Funktionsweise|n|m
la avería|die Panne; der Defekt|n|f
la videoconsola|die Spielkonsole|n|f
decreciente|abnehmend|adj
creciente|zunehmend|adj
sumir|versenken; stürzen (in)|v
restar|abziehen; subtrahieren|v
optimizar|optimieren|v
horrorizar|entsetzen|v
la inseguridad|die Unsicherheit|n|f
adictivo / adictiva|süchtig machend (m / f)|adj
# 49|¿Por qué me bloqueo cuando hablo español?
despejado / despejada|klar (Himmel); wach (m / f)|adj
el filólogo|der Philologe|n|m
el dominio|die Beherrschung; die Domäne|n|m
intimidar|einschüchtern|v
intimidante|einschüchternd|adj
cohibido / cohibida|gehemmt (m / f)|adj
reprimido / reprimida|unterdrückt; verklemmt (m / f)|adj
la secretaría|das Sekretariat|n|f
el becario|der Praktikant; der Stipendiat|n|m
el proveedor|der Lieferant|n|m
fijamente|starr; fest|adv
la confirmación|die Bestätigung|n|f
la mierda|die Scheiße|n|f
desencadenar|auslösen|v
el saboteador|der Saboteur|n|m
inseguro / insegura|unsicher (m / f)|adj
oxidado / oxidada|verrostet; eingerostet (m / f)|adj
sensato / sensata|vernünftig (m / f)|adj
insensato / insensata|unvernünftig (m / f)|adj
indefinido / indefinida|unbestimmt; unbefristet (m / f)|adj
repetido / repetida|wiederholt (m / f)|adj
# 50|¿Puedes repetir? - La importancia de la repetición
teñirse|sich die Haare färben|v
el tinte|die (Haar-)Farbe|n|m
la cana|das graue Haar|n|f
recurrir a|zurückgreifen auf|v
el patrimonio|das Erbe; das Vermögen|n|m
educadamente|höflich (Adverb)|adv
absorber|aufsaugen; aufnehmen|v
la absorción|die Aufnahme (von Stoffen); die Übernahme|n|f
el tecnicismo|der Fachausdruck|n|m
saturarse|sich überladen; überlastet sein|v
la retención|das Behalten; der Stau|n|f
una infinidad de|unzählige|other
la coreografía|die Choreografie|n|f
el olfato|der Geruchssinn|n|m
el tacto|der Tastsinn; das Taktgefühl|n|m
el complemento|die Ergänzung; das Accessoire|n|m
agilizar|beschleunigen|v
atrasar|verschieben; zurückwerfen|v
# 51|Fácil, rápido y divertido
atlético / atlética|athletisch (m / f)|adj
gordito / gordita|mollig (m / f)|adj
el sufijo|das Suffix|n|m
desconsiderado / desconsiderada|rücksichtslos (m / f)|adj
la apreciación|die Einschätzung; die Wertschätzung|n|f
culto / culta|gebildet (m / f)|adj
la admiración|die Bewunderung|n|f
el parche|der Flicken; das Pflaster|n|m
milagroso / milagrosa|wundersam; Wunder- (m / f)|adj
la inflación|die Inflation|n|f
la etimología|die Etymologie|n|f
el augurio|das Omen|n|m
la predicción|die Vorhersage|n|f
simbolizar|symbolisieren|v
ansiado / ansiada|ersehnt (m / f)|adj
visto / vista|gesehen (m / f)|adj
asociado a|verbunden mit|adj
persuadido / persuadida|überzeugt; überredet (m / f)|adj
# 52|Una conversación con mi madre
liado / liada|beschäftigt; verwickelt (m / f)|adj
la inscripción|die Anmeldung; die Inschrift|n|f
la maternidad|die Mutterschaft|n|f
compaginar|vereinbaren; unter einen Hut bringen|v
el peque|der Kleine (Kind)|n|m
miedica|ängstlich; der Angsthase|adj
la matrona|die Hebamme|n|f
el cordón umbilical|die Nabelschnur|n|m
la tijera|die Schere|n|f
la sobreprotección|die Überbehütung|n|f
sobreprotector / sobreprotectora|überfürsorglich (m / f)|adj
el semáforo|die Ampel|n|m
el himno|die Hymne|n|m
entristecer|traurig machen|v
la maquinaria|die Maschinen|n|f
el adelanto|der Fortschritt; der Vorschuss|n|m
la leña|das Brennholz|n|f
guisar|kochen; schmoren|v
la plancha|das Bügeleisen; die Grillplatte|n|f
planchar|bügeln|v
calentito / calentita|schön warm (m / f)|adj
la cartilla|das Heft; die Karte (z. B. Sozialversicherung)|n|f
adrede|absichtlich|adv
el mostrador|die Theke; der Schalter|n|m
dignificar|aufwerten; Würde verleihen|v
el padrastro|der Stiefvater|n|m
calar|durchnässen; durchschauen|v
la participación|die Teilnahme|n|f
la educadora|die Erzieherin|n|f
pequeñito / pequeñita|winzig (m / f)|adj
# 53|¿Qué está pasando en Colombia?
extenso / extensa|ausgedehnt; umfangreich (m / f)|adj
tributario / tributaria|Steuer- (m / f)|adj
reformar|reformieren; renovieren|v
rebelarse|rebellieren|v
la canasta|der Korb|n|f
empobrecer|verarmen (lassen)|v
el gas lacrimógeno|das Tränengas|n|m
inhumano / inhumana|unmenschlich (m / f)|adj
vulnerar|verletzen (Rechte)|v
agrupar|gruppieren|v
forzoso / forzosa|Zwangs-; erzwungen (m / f)|adj
dieciséis|sechzehn|other
el telediario|die Fernsehnachrichten|n|m
intolerable|unerträglich; inakzeptabel|adj
la involución|die Rückentwicklung|n|f
el morbo|die Sensationslust; der Reiz des Verbotenen|n|m
tirado / tirada|herumliegend; spottbillig (ugs.) (m / f)|adj
desangrarse|verbluten|v
polarizado / polarizada|polarisiert (m / f)|adj
criminalizar|kriminalisieren|v
tachar de|bezeichnen als (abwertend); durchstreichen|v
desacreditar|in Verruf bringen|v
inmunizado / inmunizada|immunisiert (m / f)|adj
la humedad|die Feuchtigkeit|n|f
carnavalero / carnavalera|Karnevals- (m / f)|adj
copar|ganz einnehmen (z. B. Schlagzeilen)|v
la metodología|die Methodik|n|f
# 54|Español Ágil
la uni|die Uni|n|f
formular|formulieren|v
la preposición|die Präposition|n|f
la agilidad|die Beweglichkeit|n|f
frustrar|frustrieren; vereiteln|v
el conector|das Bindewort; der Stecker|n|m
el suplemento|der Zuschlag; die Beilage (Zeitung)|n|m
correspondiente|entsprechend|adj
oralmente|mündlich (Adverb)|adv
espaciar|zeitlich verteilen|v
el cronómetro|die Stoppuhr|n|m
el énfasis|der Nachdruck; die Betonung|n|m
rentable|rentabel; lohnend|adj
enfadadísimo / enfadadísima|stinksauer (m / f)|adj
# 55|¿Cuál es tu personaje?
la exaltación|die Begeisterung; die Verherrlichung|n|f
amoldarse a|sich anpassen an|v
el precursor|der Vorläufer; der Wegbereiter|n|m
releer|noch einmal lesen|v
el párrafo|der Absatz (im Text)|n|m
gradual|allmählich|adj
genérico / genérica|allgemein; Gattungs- (m / f)|adj
modélico / modélica|vorbildlich (m / f)|adj
el cantautor|der Liedermacher|n|m
bajito / bajita|klein (Person); leise (m / f)|adj
estirar|dehnen; strecken|v
dipear|dippen|v
eructar|rülpsen|v
el eructo|der Rülpser|n|m
la expulsión|der Ausschluss; der Rauswurf|n|f
besucón / besucona|verschmust; der gern küsst (m / f)|adj
la introspección|die Selbstbeobachtung|n|f
la validación|die Bestätigung|n|f
el molde|die Form (z. B. Backform)|n|m
anular|annullieren; aufheben|v
# 56|Camela y el clasismo en la industria musical española
fresquito / fresquita|schön kühl; angenehm frisch (m / f)|adj
el clasismo|das Klassendenken|n|m
la nana|das Wiegenlied|n|f
el cauce|das Flussbett|n|m
el posavasos|der Untersetzer|n|m
derrumbar|einreißen; zum Einsturz bringen|v
el vinilo|das Vinyl; die Schallplatte|n|m
la hucha|die Spardose|n|f
el cerdito|das Schweinchen|n|m
noventero / noventera|aus den Neunzigern (m / f)|adj
noventa|neunzig|other
madrileño / madrileña|aus Madrid (m / f)|adj
veintipocos|Anfang zwanzig|other
el desamor|der Liebeskummer; die Lieblosigkeit|n|m
los celos|die Eifersucht|n|m
la deslealtad|die Untreue; die Illoyalität|n|f
camelar|umgarnen; um den Finger wickeln|v
el integrante|das Mitglied|n|m
gitano / gitana|Roma-; der Rom (m / f)|adj
recreativo / recreativa|Freizeit-; Spiel- (m / f)|adj
recrearse en|sich ergötzen an|v
el futbolín|der Tischkicker|n|m
el billar|das Billard|n|m
el teclado|die Tastatur; das Keyboard|n|m
la maqueta|das Modell; das Demo(band)|n|f
la pretensión|die Absicht; der Anspruch|n|f
la discográfica|die Plattenfirma|n|f
el mercadillo|der Straßenmarkt; der Flohmarkt|n|m
callejero / callejera|Straßen- (m / f)|adj
la gasolinera|die Tankstelle|n|f
el veto|das Veto|n|m
el huracán|der Orkan|n|m
innovador / innovadora|innovativ (m / f)|adj
contradictorio / contradictoria|widersprüchlich (m / f)|adj
reconocido / reconocida|anerkannt; bekannt (m / f)|adj
la desavenencia|die Unstimmigkeit|n|f
el finde|das Wochenende (Kurzform)|n|m
# 57|¿Por qué no te puedes comprar una casa?
¡enhorabuena!|herzlichen Glückwunsch!|phr
la parejita|das Pärchen|n|f
el treintañero|der Mensch in den Dreißigern|n|m
el pronóstico|die Vorhersage|n|m
el occidente|der Westen|n|m
Nueva Zelanda|Neuseeland|name
asequible|erschwinglich|adj
moderado / moderada|gemäßigt; maßvoll (m / f)|adj
pagar a tocateja|bar auf einmal bezahlen|v
inimaginable|unvorstellbar|adj
jugoso / jugosa|saftig (m / f)|adj
rectangular|rechteckig|adj
el gráfico|die Grafik; das Diagramm|n|m
excepcional|außergewöhnlich|adj
la ONG|die NGO|n|f
la suma|die Summe|n|f
el alza|der Anstieg|n|f|Weiblich, aber mit el im Singular: las alzas.
la jubilación|die Rente; die Pensionierung|n|f
pertinente|sachdienlich; angebracht|adj
la utilización|die Nutzung|n|f
independizarse|selbstständig werden; von zu Hause ausziehen|v
la natalidad|die Geburtenrate|n|f
megarrico / megarrica|superreich (m / f)|adj
# 58|Levítico 18:22 - La abominación de la homosexualidad
la abominación|der Gräuel|n|f
clasificado / clasificada|eingestuft; klassifiziert (m / f)|adj
el ámbar|der Bernstein; das Gelb (Ampel)|n|m
anaranjado / anaranjada|orangefarben (m / f)|adj
la pauta|die Richtlinie; das Muster|n|f
el sanador|der Heiler|n|m
vulgar|vulgär; gewöhnlich|adj
inmundo / inmunda|schmutzig; unrein (m / f)|adj
literal|wörtlich|adj
cocido / cocida|gekocht; der Eintopf (m / f)|adj
el inmigrante|der Einwanderer|n|m
mirar de reojo|aus dem Augenwinkel ansehen|v
acompañado / acompañada|begleitet; in Gesellschaft (m / f)|adj
la complicidad|die Vertrautheit; die Komplizenschaft|n|f
idéntico / idéntica|identisch (m / f)|adj
la pertenencia|die Zugehörigkeit|n|f
dañino / dañina|schädlich (m / f)|adj
tóxico / tóxica|giftig; toxisch (m / f)|adj
agredir|angreifen|v
físicamente|körperlich (Adverb)|adv
la aportación|der Beitrag|n|f
# 59|Odio
la antipatía|die Abneigung|n|f
la aversión|die Aversion; der Widerwille|n|f
estructurar|strukturieren|v
encarcelar|einsperren|v
igualar|gleichmachen; gleichkommen|v
minoritario / minoritaria|Minderheiten- (m / f)|adj
veinticuatro|vierundzwanzig|other
la videollamada|der Videoanruf|n|f
el agravante|der erschwerende Umstand|n|m
convocar|einberufen; aufrufen zu|v
escalar|klettern; eskalieren|v
la evitación|die Vermeidung|n|f
excluir|ausschließen|v
el exterminio|die Vernichtung|n|m
partidista|parteiisch; Partei-|adj
la crueldad|die Grausamkeit|n|f
esporádico / esporádica|gelegentlich (m / f)|adj
identitario / identitaria|identitär; Identitäts- (m / f)|adj
aprendido / aprendida|gelernt (m / f)|adj
la aspiración|das Streben; der Wunsch|n|f
la afinidad|die Affinität; die Nähe|n|f
el sindicalista|der Gewerkschafter|n|m
separado / separada|getrennt (m / f)|adj
# 60|El mundo del pódcast y entrevista con Latin ELE
el tronco|der Baumstamm; der Kumpel (ugs.)|n|m
la madrugada|der frühe Morgen (nach Mitternacht)|n|f
la sexóloga|die Sexualtherapeutin|n|f
el acercamiento|die Annäherung|n|m
narrar|erzählen|v
la narración|die Erzählung|n|f
narrativo / narrativa|erzählerisch (m / f)|adj
de antemano|im Voraus|other
ambulante|umherziehend; Wander-|adj
el emprendimiento|die Unternehmensgründung; das Unternehmertum|n|m
el abejorro|die Hummel|n|m
el piropo|das Kompliment; der Anmachspruch|n|m
el reproductor|der Player|n|m
el dictado|das Diktat|n|m
tantísimo / tantísima|so unglaublich viel (m / f)|adj
# 61|Mi viaje a Neverland
Cornualles|Cornwall|name
el suroeste|der Südwesten|n|m
el trayecto|die Strecke; die Fahrt|n|m
marearse|seekrank werden; schwindelig werden|v
el mareo|der Schwindel; die Reisekrankheit|n|m
la graduación|der Schulabschluss; die Abschlussfeier|n|f
el vagón|der Waggon|n|m
reclinar|zurücklehnen|v
el revisor|der Schaffner|n|m
el gerundio|das Gerundium|n|m
el carrito|das Wägelchen|n|m
la chocolatina|der Schokoriegel|n|f
la cabezadita|das Nickerchen|n|f
embarcar|einsteigen; an Bord gehen|v
los cojones|die Eier (vulgär)|n|m
el cloro|das Chlor|n|m
bucear|tauchen|v
templado / templada|lauwarm; mild (m / f)|adj
la hamaca|die Hängematte; der Liegestuhl|n|f
moreno / morena|dunkelhaarig; gebräunt (m / f)|adj
enganchar|einhaken; fesseln; süchtig machen|v
veraniego / veraniega|sommerlich (m / f)|adj
cristalino / cristalina|kristallklar (m / f)|adj
la gaviota|die Möwe|n|f
el náufrago|der Schiffbrüchige|n|m
la cala|die kleine Bucht|n|f
el pajarillo|das Vögelchen|n|m
carísimo / carísima|sehr teuer (m / f)|adj
dar tumbos|torkeln; taumeln|v
# 62|¿Cómo crear hábitos?
enganchado a|süchtig nach|adj
el domicilio|der Wohnsitz|n|m
placentero / placentera|angenehm; lustvoll (m / f)|adj
la implementación|die Umsetzung|n|f
la anticipación|die Vorwegnahme; die Vorfreude|n|f
la adopción|die Adoption; die Übernahme|n|f
entretener|unterhalten; aufhalten|v
la máquina expendedora|der (Verkaufs-)Automat|n|f
la fricción|die Reibung|n|f
monitorizar|überwachen|v
el calendario|der Kalender|n|m
sobrevalorar|überbewerten|v
superhumano / superhumana|übermenschlich (m / f)|adj
la consultora|die Beraterin; die Beratungsfirma|n|f
falible|fehlbar|adj
# 63|Una invitación de boda
terrorífico / terrorífica|grauenhaft; Horror- (m / f)|adj
agridulce|süßsauer; bittersüß|adj
veintialgo|zwanzig und ein paar|other
llorón / llorona|weinerlich (m / f)|adj
chinchar|ärgern; nerven|v
el altar|der Altar|n|m
el cojín|das Kissen|n|m
las arras|die Hochzeitsmünzen; die Anzahlung|n|f
modesto / modesta|bescheiden (m / f)|adj
la prosperidad|der Wohlstand|n|f
la interrupción|die Unterbrechung|n|f
festivo / festiva|festlich; Feier- (m / f)|adj
el pétalo|das Blütenblatt|n|m
el petardo|der Böller|n|m
agotador / agotadora|anstrengend; erschöpfend (m / f)|adj
el vals|der Walzer|n|m
la orquesta|das Orchester|n|f
gamberro / gamberra|frech; rowdyhaft (m / f)|adj
desembolsar|hinblättern; ausgeben|v
embolsarse|einstreichen (Geld)|v
el electrodoméstico|das Haushaltsgerät|n|m
la franja|der Streifen; der Zeitraum|n|f
matrimonial|Ehe-|adj
el significante|der Signifikant (Sprachwiss.)|n|m
# 64|El día que Almodóvar me dijo que no
oscarizado / oscarizada|oscarprämiert (m / f)|adj
promocional|Werbe-|adj
el pezón|die Brustwarze|n|m
lactante|stillend; der Säugling|adj
el indicativo|der Indikativ|n|m
maquiavélico / maquiavélica|machiavellistisch (m / f)|adj
manchego / manchega|aus La Mancha (m / f)|adj
auxiliar|Hilfs-; der Assistent|adj
aventurero / aventurera|abenteuerlustig (m / f)|adj
hacer sus pinitos|seine ersten Schritte machen|v
la reivindicación|die Forderung|n|f
la celebridad|die Berühmtheit|n|f
posicionar|positionieren|v
indescriptible|unbeschreiblich|adj
la movida|die Szene; die Aktion (Movida: Kulturbewegung der 80er)|n|f
ochenta|achtzig|other
trastocar|durcheinanderbringen|v
el atrevimiento|die Kühnheit; die Dreistigkeit|n|m
escandalizar|schockieren|v
las señas de identidad|die Erkennungsmerkmale|n|f
marginado / marginada|ausgegrenzt (m / f)|adj
sometido / sometida|unterworfen (m / f)|adj
respetable|angesehen; beachtlich|adj
la españolada|der klischeehaft spanische Film|n|f
la americanada|der typisch amerikanische Film|n|f
previsible|vorhersehbar|adj
guarro / guarra|schmutzig; schweinisch (m / f)|adj
el rifirrafe|der Zank|n|m
el rodaje|der Dreh (Film)|n|m
antipático / antipática|unsympathisch (m / f)|adj
la amabilidad|die Freundlichkeit|n|f
cotillear|tratschen|v
apto / apta|geeignet (m / f)|adj
normalito / normalita|ganz normal; nichts Besonderes (m / f)|adj
# 65|¿Por qué te vas a retirar más tarde de lo que piensas?
bombear|pumpen|v
vivito y coleando|quicklebendig|adj
merecido / merecida|verdient (m / f)|adj
la inquietud|die Unruhe; die Sorge|n|f
anticipado / anticipada|vorzeitig (Adjektiv) (m / f)|adj
el ERE|die betriebsbedingte Massenentlassung|n|m
la plantilla|die Belegschaft; die Vorlage|n|f
cotizar|Sozialbeiträge zahlen|v
la cotización|der Sozialbeitrag; der Börsenkurs|n|f
la cuantía|die Höhe (Betrag)|n|f
la cobertura|die Abdeckung; der Empfang (Handy)|n|f
la sostenibilidad|die Nachhaltigkeit|n|f
el pensionista|der Rentner|n|m
la pirámide|die Pyramide|n|f
la distribución|die Verteilung|n|f
nacido / nacida|geboren (m / f)|adj
la defunción|der Todesfall|n|f
invertido / invertida|umgekehrt; investiert (m / f)|adj
premiar|belohnen; auszeichnen|v
favorecido / favorecida|begünstigt (m / f)|adj
el envejecimiento|die Alterung|n|m
anticipadamente|vorzeitig (Adverb)|adv
# 66|¿Cómo hemos llegado hasta aquí?
los auriculares|die Kopfhörer|n|m
exigente|anspruchsvoll|adj
neutro / neutra|neutral (m / f)|adj
la auditoría|die Rechnungsprüfung; das Audit|n|f
la parálisis|die Lähmung|n|f
la realización|die Durchführung; die Verwirklichung|n|f
la multipotencialidad|die Vielseitigkeit (viele Begabungen)|n|f
la precariedad|die prekäre Lage|n|f
controlador / controladora|kontrollierend; der Kontrolleur (m / f)|adj
colaborar|zusammenarbeiten|v
indudablemente|zweifellos|adv
# 67|Tres mitos sobre aprender idiomas
desprenderse de|sich lösen von; sich trennen von|v
el interludio|das Zwischenspiel|n|m
catorce|vierzehn|other
distinguir|unterscheiden|v
comunicativo / comunicativa|kommunikativ (m / f)|adj
la esponja|der Schwamm|n|f
crucial|entscheidend|adj
el cuatrimestre|das Semester (vier Monate)|n|m
guiado / guiada|geführt (m / f)|adj
el traumatólogo|der Orthopäde; der Unfallarzt|n|m
izquierdo / izquierda|linker (m / f)|adj
desviado / desviada|abgewichen; verschoben (m / f)|adj
olímpico / olímpica|olympisch (m / f)|adj
# 68|¿Cómo acabó una oyente del pódcast viviendo en mi casa?
la hostelería|das Gastgewerbe|n|f
destacable|bemerkenswert|adj
la bici|das Fahrrad (Kurzform)|n|f
comprensivo / comprensiva|verständnisvoll (m / f)|adj
promocionado / promocionada|beworben; befördert (m / f)|adj
# 69|¿Por qué somos tan irracionales?
irracional|irrational|adj
goloso / golosa|naschhaft (m / f)|adj
aceitoso / aceitosa|ölig (m / f)|adj
glaseado / glaseada|glasiert (m / f)|adj
saciar|sättigen; stillen|v
perjudicial|schädlich|adj
racional|rational|adj
el fumador|der Raucher|n|m
engañoso / engañosa|irreführend (m / f)|adj
el perjuicio|der Schaden; der Nachteil|n|m
el subidón|der Rausch; der Kick|n|m
ínfimo / ínfima|winzig; äußerst gering (m / f)|adj
el arrepentimiento|die Reue|n|m
el sorteo|die Verlosung|n|m
incontable|unzählig|adj
el planteamiento|der Ansatz; die Fragestellung|n|m
intuitivo / intuitiva|intuitiv (m / f)|adj
el jinete|der Reiter|n|m
descontrolado / descontrolada|außer Kontrolle (m / f)|adj
el herrero|der Schmied|n|m
irónico / irónica|ironisch (m / f)|adj
la tortita|der Pfannkuchen|n|f
el dátil|die Dattel|n|m
diligente|fleißig; sorgfältig|adj
# 70|La corrección política
sumergir|eintauchen|v
el acelerador|das Gaspedal|n|m
la incorrección|die Unkorrektheit|n|f
marginar|ausgrenzen|v
oprimido / oprimida|unterdrückt (m / f)|adj
el prisma|das Prisma; der Blickwinkel|n|m
aludir a|anspielen auf|v
la esclavitud|die Sklaverei|n|f
la travesura|der Streich|n|f
el judaísmo|das Judentum|n|m
subnormal|schwachsinnig (Schimpfwort)|adj
el ofendidito|der ewig Beleidigte (abwertend)|n|m
revelador / reveladora|aufschlussreich (m / f)|adj
el lastre|der Ballast|n|m
la inclusión|die Einbeziehung; die Inklusion|n|f
la contaminación|die Umweltverschmutzung|n|f
la consideración|die Überlegung; die Rücksicht|n|f
insignificante|unbedeutend|adj
moderar|mäßigen; moderieren|v
la humildad|die Bescheidenheit; die Demut|n|f
la persuasión|die Überredung; die Überzeugungskraft|n|f
el adoctrinamiento|die Indoktrination|n|m
la validez|die Gültigkeit|n|f
la ultraderecha|die extreme Rechte|n|f
el detractor|der Kritiker; der Gegner|n|m
cagado / cagada|ängstlich; der Schisser (vulgär) (m / f)|adj
flojo / floja|schlaff; schwach; faul (m / f)|adj
# 71|Daddy Issues y la teoría del apego
el apego|die Bindung; die Anhänglichkeit|n|m
tenso / tensa|angespannt (m / f)|adj
representado / representada|dargestellt; vertreten (m / f)|adj
celestial|himmlisch|adj
minimizar|herunterspielen; minimieren|v
el progenitor|der Elternteil|n|m
la autosuficiencia|die Selbstgenügsamkeit; die Autarkie|n|f
la intimidad|die Intimität; die Privatsphäre|n|f
evitativo / evitativa|vermeidend (m / f)|adj
despreciar|verachten|v
el autoconocimiento|die Selbsterkenntnis|n|m
injustificado / injustificada|ungerechtfertigt (m / f)|adj
afectivo / afectiva|emotional; Gefühls- (m / f)|adj
el publicista|der Werbefachmann|n|m
responsabilizarse de|Verantwortung übernehmen für|v
cariñoso / cariñosa|liebevoll (m / f)|adj
perjudicado / perjudicada|geschädigt; benachteiligt (m / f)|adj
el ámbito|der Bereich|n|m
juvenil|jugendlich; Jugend-|adj
# 72|¿Por qué aparezco en la última película de Marvel?
la traductora|die Übersetzerin|n|f
el superhéroe|der Superheld|n|m
fascinar|faszinieren|v
la factoría|die Fabrik|n|f
ilusionar|begeistern; Hoffnung machen|v
protagonizado por|mit … in der Hauptrolle|adj
en sentido figurado|im übertragenen Sinn|other
marino / marina|Meeres-; marineblau (m / f)|adj
el tentáculo|der Fangarm|n|m
el derrotero|der Kurs; der Weg|n|m
el secretismo|die Geheimniskrämerei|n|m
la precaución|die Vorsicht|n|f
boquiabierto / boquiabierta|mit offenem Mund; sprachlos (m / f)|adj
visualizar|sich vorstellen; sichtbar machen|v
inmerecido / inmerecida|unverdient (m / f)|adj
la excentricidad|die Überspanntheit|n|f
irrazonable|unvernünftig|adj
majo / maja|nett (m / f)|adj
envidiable|beneidenswert|adj
pasarlo pipa|einen Riesenspaß haben|v
el redoble|der Trommelwirbel|n|m
colaborativo / colaborativa|gemeinschaftlich (m / f)|adj
# 73|Respondo a tus preguntas
el batiburrillo|das Durcheinander|n|m
masticar|kauen|v
abordar|angehen (Thema)|v
monoparental|alleinerziehend|adj
reflejar|widerspiegeln|v
la sirvienta|die Dienerin|n|f
fregar|abwaschen; wischen|v
el váter|die Toilette|n|m
el charco|die Pfütze|n|m
el parón|die Pause; der Stillstand|n|m
equilibrar|ausgleichen|v
la balanza|die Waage|n|f
parlanchín / parlanchina|geschwätzig (m / f)|adj
el faro|der Leuchtturm; der Scheinwerfer|n|m
autodidacta|autodidaktisch|adj
cada maestrillo tiene su librillo|jeder hat seine eigene Methode|phr
despistar|verwirren; ablenken|v
ávido / ávida|begierig (m / f)|adj
liso / lisa|glatt (m / f)|adj
veintiún|einundzwanzig (vor dem Nomen)|other
# 74|Una conversación con el políglota Steve Kaufmann
conmigo|mit mir|other
el mochilero|der Rucksacktourist|n|m
el albergue|die Herberge|n|m
acogedor / acogedora|gemütlich; gastfreundlich (m / f)|adj
la circulación|der Verkehr; der Kreislauf|n|f
el eslogan|der Slogan|n|m
mutilado / mutilada|verstümmelt (m / f)|adj
el chófer|der Fahrer|n|m
el autostop|das Trampen|n|m
la plasticidad|die Formbarkeit; die Plastizität|n|f
la complicación|die Komplikation|n|f
persa|persisch|adj
la predisposición|die Veranlagung; die Bereitschaft|n|f
la funcionalidad|die Funktionalität|n|f
confortable|bequem; behaglich|adj
# 75|El culto al cuerpo
leve|leicht (nicht schwer)|adj
contagiado / contagiada|angesteckt (m / f)|adj
bloqueado / bloqueada|blockiert (m / f)|adj
un pelín|ein kleines bisschen|other
el fisioterapeuta|der Physiotherapeut|n|m
el podólogo|der Fußpfleger|n|m
significativamente|deutlich (Adverb)|adv
bucal|Mund-|adj
el blanqueamiento dental|das Bleaching (Zähne)|n|m
blanquear|weiß machen; bleichen; waschen (Geld)|v
el blanqueador|das Bleichmittel|n|m
la blancura|die Weiße|n|f
exfoliar|peelen|v
la impureza|die Unreinheit|n|f
la esteticista|die Kosmetikerin|n|f
hidratante|Feuchtigkeits-|adj
prevenir|vorbeugen|v
la arruga|die Falte|n|f
arrugado / arrugada|faltig; zerknittert (m / f)|adj
incipiente|beginnend|adj
el desconcierto|die Verwirrung|n|m
mear|pinkeln|v
irritar|reizen; ärgern|v
obsesionado con|besessen von|adj
la voluptuosidad|die Üppigkeit|n|f
la fertilidad|die Fruchtbarkeit|n|f
la armonía|die Harmonie|n|f
proporcionado / proporcionada|gut proportioniert (m / f)|adj
bronceado / bronceada|gebräunt; die Bräune (m / f)|adj
la autorrealización|die Selbstverwirklichung|n|f
el cuerpazo|die Traumfigur|n|m
esbelto / esbelta|schlank (m / f)|adj
deslumbrar|blenden|v
acomplejar|Komplexe machen|v
musculoso / musculosa|muskulös (m / f)|adj
la madurez|die Reife|n|f
la suficiencia|die Selbstgefälligkeit; die Hinlänglichkeit|n|f
folclórico / folclórica|folkloristisch (m / f)|adj
el entrevistador|der Interviewer|n|m
la imperfección|die Unvollkommenheit; der Makel|n|f
# 76|La gran familia
navideño / navideña|weihnachtlich (m / f)|adj
la taquilla|die Kinokasse; das Schließfach|n|f
setenta|siebzig|other
la emisión|die Sendung; die Ausstrahlung; die Emission|n|f
ambientado en|(Film, Buch) spielend in|adj
numerosísimo / numerosísima|sehr zahlreich (m / f)|adj
sensiblón / sensiblona|rührselig (m / f)|adj
escandaloso / escandalosa|skandalös; laut (m / f)|adj
el aparejador|der Bautechniker|n|m
el arquitecto|der Architekt|n|m
el pastelero|der Konditor|n|m
el veraneo|die Sommerfrische|n|m
el anticonceptivo|das Verhütungsmittel|n|m
guardado / guardada|aufbewahrt (m / f)|adj
la incorporación|die Aufnahme; der Eintritt|n|f
tardío / tardía|spät; Spät- (m / f)|adj
el sustento|der Lebensunterhalt|n|m
el niñero|der Babysitter|n|m
el bautismo|die Taufe|n|m
el ahijado|das Patenkind|n|m
el vestuario|die Garderobe; die Umkleide|n|m
la vestimenta|die Kleidung|n|f
la Nochebuena|der Heiligabend|n|f
transcurrir|verlaufen; vergehen|v
el belén|die Weihnachtskrippe|n|m
la decoración|die Dekoration|n|f
la hortaliza|das Gemüse|n|f
el adorno|der Schmuck; die Verzierung|n|m
la zambomba|die Reibtrommel|n|f
la percusión|das Schlagzeug; die Percussion|n|f
el villancico|das Weihnachtslied|n|m
guasón / guasona|scherzhaft; der Spaßvogel (m / f)|adj
entrañable|liebenswert; innig|adj
travieso / traviesa|ungezogen; frech (m / f)|adj
el hermanito|das Brüderchen|n|m
conmovedor / conmovedora|rührend (m / f)|adj
el balcón|der Balkon|n|m
la asistenta|die Haushaltshilfe|n|f
la calefacción|die Heizung|n|f
la estufa|der Ofen|n|f
abrigarse|sich warm anziehen|v
dulcificado / dulcificada|versüßt; abgemildert (m / f)|adj
aproximarse|sich nähern|v
# 77|¿Por qué tenemos miedo?
el mobiliario|das Mobiliar|n|m
la renovación|die Erneuerung|n|f
escocés / escocesa|schottisch (m / f)|adj
Escocia|Schottland|name
preferiblemente|vorzugsweise|adv
la cháchara|das Geplauder|n|f
venenoso / venenosa|giftig (m / f)|adj
la perturbación|die Störung (der Ruhe)|n|f
angustioso / angustiosa|beklemmend (m / f)|adj
la aprensión|die Besorgnis; die Abneigung|n|f
el recibimiento|der Empfang|n|m
brusco / brusca|abrupt; schroff (m / f)|adj
la humillación|die Demütigung|n|f
el acosador|der Stalker; der Mobber|n|m
el espejismo|die Fata Morgana; das Trugbild|n|m
resolutivo / resolutiva|lösungsorientiert (m / f)|adj
la fragilidad|die Zerbrechlichkeit|n|f
célebre|berühmt|adj
el rencor|der Groll|n|m
desesperar|verzweifeln|v
el desespero|die Verzweiflung|n|m
inconsecuente|inkonsequent|adj
insustituible|unersetzlich|adj
irremediablemente|unweigerlich|adv
rejuvenecer|verjüngen|v
soso / sosa|fade; langweilig (m / f)|adj
malsano / malsana|ungesund (m / f)|adj
minúsculo / minúscula|winzig (m / f)|adj
acortar|verkürzen|v
# 78|El poder de los otros
entendible|verständlich|adj
la apendicitis|die Blinddarmentzündung|n|f
convaleciente|genesend|adj
resaltar|hervorheben|v
bombardear|bombardieren|v
el seudónimo|das Pseudonym|n|m
compartido / compartida|geteilt; gemeinsam (m / f)|adj
a merced de|ausgeliefert (+ Dativ)|other
madurar|reifen|v
la gripe|die Grippe|n|f
jodido / jodida|beschissen; im Eimer (vulgär) (m / f)|adj
la interdependencia|die gegenseitige Abhängigkeit|n|f
recíproco / recíproca|gegenseitig (m / f)|adj
remar|rudern|v
# 79|Mi querida España
el verso|der Vers|n|m
amargo / amarga|bitter (m / f)|adj
vinculado a|verbunden mit|adj
la vinculación|die Verbindung; die Bindung|n|f
Chipre|Zypern|name
rondar|herumstreifen; ungefähr betragen|v
el don|die Gabe|n|m
el molino|die Mühle|n|m
la península ibérica|die Iberische Halbinsel|n|f
independentista|separatistisch; für die Unabhängigkeit|adj
la complejidad|die Komplexität|n|f
componer|zusammensetzen; komponieren|v
heterogéneo / heterogénea|uneinheitlich (m / f)|adj
el mitin|die (politische) Kundgebung|n|m
la reclamación|die Beschwerde; die Forderung|n|f
la cohesión|der Zusammenhalt|n|f
la adhesión|der Beitritt; die Haftung|n|f
la convivencia|das Zusammenleben|n|f
inquietar|beunruhigen|v
el trasplante|die Transplantation|n|m
acogido / acogida|aufgenommen (m / f)|adj
# 80|Concha Piquer, la primera española internacional
la concha|die Muschel (in Teilen Lateinamerikas vulgär)|n|f
fascinado / fascinada|fasziniert (m / f)|adj
fanfarronear|prahlen|v
la arrogancia|die Arroganz|n|f
coqueto / coqueta|kokett; schick (m / f)|adj
la folclórica|die Sängerin andalusischer Volkslieder|n|f
supersticioso / supersticiosa|abergläubisch (m / f)|adj
el albañil|der Maurer|n|m
la costurera|die Näherin|n|f
prematuro / prematura|verfrüht; frühgeboren (m / f)|adj
el boniato|die Süßkartoffel|n|m
la huerta|der Gemüsegarten|n|f
la ocurrencia|der Einfall|n|f
el empresario|der Unternehmer|n|m
la empresaria|die Unternehmerin|n|f
el músico|der Musiker|n|m
el compositor|der Komponist|n|m
el descubridor|der Entdecker|n|m
neoyorquino / neoyorquina|New Yorker (m / f)|adj
el entreacto|die Pause (Theater)|n|m
el florero|die Blumenvase|n|m
talentoso / talentosa|begabt (m / f)|adj
el cantor|der Sänger|n|m
el paisano|der Landsmann|n|m
despachar|bedienen; erledigen|v
la copla|das spanische Volkslied|n|f
la devoción|die Hingabe; die Andacht|n|f
el torero|der Stierkämpfer|n|m
disciplinado / disciplinada|diszipliniert (m / f)|adj
dividido / dividida|geteilt (m / f)|adj
apropiarse de|sich aneignen|v
mismísimo / mismísima|höchstpersönlich (m / f)|adj
la sanción|die Strafe; die Sanktion|n|f
la afonía|die Heiserkeit; der Stimmverlust|n|f
la farándula|die Showbranche|n|f
el pitorreo|die Verarsche; der Spott|n|m
sobrar|übrig sein; zu viel sein|v
la jefa|die Chefin|n|f
# 81|Lo que no sabes de Duolingo
la estimación|die Schätzung|n|f
el analfabetismo|der Analphabetismus|n|m
el componente|der Bestandteil|n|m
pedalear|in die Pedale treten|v
el puzle|das Puzzle|n|m
distorsionado / distorsionada|verzerrt (m / f)|adj
deteriorado / deteriorada|beschädigt; heruntergekommen (m / f)|adj
posteriormente|anschließend; später|adv
descifrar|entziffern|v
el incentivo|der Anreiz|n|m
encadenar|aneinanderreihen; anketten|v
el aprovechamiento|die Nutzung|n|m
influyente|einflussreich|adj
el aporte|der Beitrag|n|m
el chantaje|die Erpressung|n|m
la racha|die Serie; die Strähne (Glück, Pech)|n|f
la precisión|die Genauigkeit|n|f
el vicio|das Laster|n|m
el lingote|der (Gold-)Barren|n|m
# 82|La meritocracia y por qué dije que no a un MBA gratuito
resfriarse|sich erkälten|v
nasal|Nasen-; nasal|adj
el provecho|der Nutzen; der Vorteil|n|m
la selección|die Auswahl|n|f
becado / becada|mit Stipendium (m / f)|adj
empleable|vermittelbar (Arbeitsmarkt)|adj
pagado / pagada|bezahlt (m / f)|adj
el infiltrado|der Eingeschleuste; der V-Mann|n|m
la gama|die Palette; die Produktreihe|n|f
integrar|integrieren; bilden|v
dieciocho|achtzehn|other
el polígono industrial|das Gewerbegebiet|n|m
# 83|En defensa de Karen, boomers y cuñados
humanitario / humanitaria|humanitär (m / f)|adj
la lagrimita|das Tränchen|n|f
caracterizado por|gekennzeichnet durch|adj
irritable|reizbar|adj
la abreviación|die Abkürzung|n|f
el listillo|der Schlauberger|n|m
el sabelotodo|der Besserwisser|n|m
desprestigiar|in Verruf bringen|v
la falacia|der Trugschluss|n|f
refutar|widerlegen|v
rebatir|widerlegen; entkräften|v
irrelevante|irrelevant|adj
el desconocimiento|die Unkenntnis|n|m
la nutrición|die Ernährung|n|f
intercambiar|austauschen|v
resistente|widerstandsfähig|adj
la crispación|die Gereiztheit; die aufgeheizte Stimmung|n|f
el edadismo|die Altersdiskriminierung|n|m
la misoginia|die Frauenfeindlichkeit|n|f
invalidar|für ungültig erklären; entkräften|v
magnificar|aufbauschen; vergrößern|v
la descompensación|das Ungleichgewicht|n|f
el foro|das Forum|n|m
# 84|La necesidad de control
veintidós|zweiundzwanzig|other
la resolución|die Entschlossenheit; der Beschluss; die Auflösung|n|f
predeterminado / predeterminada|vorab festgelegt; Standard- (m / f)|adj
planificar|planen|v
exceder|überschreiten|v
la profesionalidad|die Professionalität|n|f
la rosca|das Gewinde; der Kringel|n|f
amenazador / amenazadora|bedrohlich (m / f)|adj
resentirse|leiden unter; in Mitleidenschaft gezogen werden|v
predecible|vorhersehbar|adj
la comprobación|die Überprüfung|n|f
el grifo|der Wasserhahn|n|m
el planificador|der Planer|n|m
mentalizarse|sich innerlich einstellen|v
entablar|anknüpfen (Gespräch, Beziehung)|v
el azafato|der Flugbegleiter|n|m
el afán|der Eifer; das Streben|n|m
# 85|La memoria histórica
el sonajero|die Rassel|n|m
vibrante|vibrierend; mitreißend|adj
fusilar|(standrechtlich) erschießen|v
la fosa común|das Massengrab|n|f
la urna|die Urne|n|f
incompleto / incompleta|unvollständig (m / f)|adj
imprescindible|unverzichtbar|adj
la amnistía|die Amnestie|n|f
la amnesia|der Gedächtnisverlust|n|f
impune|ungestraft|adj
la intolerancia|die Intoleranz; die Unverträglichkeit|n|f
reabrir|wieder öffnen|v
la revancha|die Revanche|n|f
la represalia|die Vergeltung|n|f
injustificable|nicht zu rechtfertigen|adj
el votante|der Wähler|n|m
desenterrar|ausgraben|v
la vanguardia|die Avantgarde; die Vorhut|n|f
la discordia|die Zwietracht|n|f
versus|gegen (im Vergleich)|other
# 86|¿Por qué no podemos concentrarnos?
¡joder!|verdammt!; Scheiße! (vulgär)|phr
intercambiable|austauschbar|adj
sostenido / sostenida|anhaltend; gestützt (m / f)|adj
repicar|läuten (Glocken)|v
decaer|nachlassen; verfallen|v
desconcentrarse|die Konzentration verlieren|v
el temporizador|der Timer|n|m
disperso / dispersa|verstreut; zerstreut (m / f)|adj
la avalancha|die Lawine|n|f
respaldar|unterstützen; untermauern|v
la corteza prefrontal|der präfrontale Kortex|n|f
la corteza|die Rinde; die Kruste|n|f
sobrecargado / sobrecargada|überlastet (m / f)|adj
la sobrecarga|die Überlastung|n|f
novedoso / novedosa|neuartig (m / f)|adj
la procrastinación|das Aufschieben|n|f
el trecho|die Strecke; das Stück (Weg)|n|m
estimulante|anregend|adj
estimulado / estimulada|angeregt (m / f)|adj
avalado por|gestützt durch; verbürgt von|adj
la interacción|die Interaktion|n|f
la enciclopedia|das Lexikon|n|f
# 87|¿Qué es la economía circular?
el basurero|der Müllmann; die Mülldeponie|n|m
el vertedero|die Mülldeponie|n|m
el desecho|der Abfall|n|m
el nutriente|der Nährstoff|n|m
el misántropo|der Menschenfeind|n|m
desechar|wegwerfen; verwerfen|v
desechable|Einweg-; wegwerfbar|adj
finito / finita|endlich (begrenzt) (m / f)|adj
contaminar|verschmutzen|v
el residuo|der Rückstand; der Abfall|n|m
desplazar|verschieben; verdrängen|v
desplazarse|sich fortbewegen|v
ilustrativo / ilustrativa|anschaulich (m / f)|adj
energético / energética|Energie- (m / f)|adj
tejano / tejana|texanisch; Jeans- (m / f)|adj
desgastar|abnutzen|v
la reutilización|die Wiederverwendung|n|f
reutilizable|wiederverwendbar|adj
reacondicionado / reacondicionada|generalüberholt; refurbished (m / f)|adj
averiarse|kaputtgehen|v
el zapatero|der Schuster|n|m
la zapatería|das Schuhgeschäft|n|f
sumar|addieren; hinzufügen|v
rellenar|auffüllen; ausfüllen|v
el aluminio|das Aluminium|n|m
# 88|Juana ¿la Loca?
maltratado / maltratada|misshandelt (m / f)|adj
el apodo|der Spitzname|n|m
impotente|machtlos; impotent|adj
la virilidad|die Männlichkeit|n|f
el tablero|das Spielbrett; die Tafel|n|m
la enemistad|die Feindschaft|n|f
bélico / bélica|Kriegs-; kriegerisch (m / f)|adj
austero / austera|karg; streng; sparsam (m / f)|adj
ingobernable|unregierbar|adj
pactar|vereinbaren; paktieren|v
el archienemigo|der Erzfeind|n|m
Flandes|Flandern|name
la opulencia|der Überfluss|n|f
devoto / devota|fromm; ergeben (m / f)|adj
infiel|untreu; ungläubig|adj
la cláusula|die Klausel|n|f
inhabilitar|für unfähig erklären; sperren|v
la incapacidad|die Unfähigkeit|n|f
el consorte|der Ehepartner; der Gemahl|n|m
el encierro|die Einsperrung; der Stiertreiben-Lauf|n|m
inflexible|unflexibel; unnachgiebig|adj
imposibilitar|unmöglich machen|v
coherente|kohärent; schlüssig|adj
casualmente|zufällig (Adverb)|adv
enviudar|verwitwen|v
el féretro|der Sarg|n|m
promovido / promovida|gefördert; befördert (m / f)|adj
la tutela|die Vormundschaft|n|f
transitorio / transitoria|vorübergehend (m / f)|adj
la desdicha|das Unglück|n|f
rosado / rosada|rosa (m / f)|adj
# 89|Emigrantes españoles
metido en|verwickelt in; steckend in|adj
el emigrante|der Auswanderer|n|m
cantado / cantada|gesungen (m / f)|adj
Estrasburgo|Straßburg|name
Alsacia|Elsass|name
cerquita|ganz in der Nähe|adj
centralista|zentralistisch|adj
cooficial|ebenfalls Amtssprache|adj
el dialecto|der Dialekt|n|m
reencontrarse|sich wiedersehen|v
el prospecto|der Beipackzettel; der Prospekt|n|m
el trámite|die Formalität; der Behördengang|n|m
conformista|angepasst (ohne eigenen Kopf)|adj
sumiso / sumisa|unterwürfig (m / f)|adj
alzar|heben; erheben|v
acentuar|betonen; verstärken|v
proclive a|neigend zu|adj
la cajera|die Kassiererin|n|f
la provincia|die Provinz|n|f
la familiaridad|die Vertrautheit|n|f
la urbe|die Großstadt|n|f
ojear|überfliegen; einen Blick werfen auf|v
deconstruir|dekonstruieren|v
la casilla|das Kästchen; das Feld|n|f
decantarse por|sich entscheiden für|v
congelado / congelada|gefroren; tiefgekühlt (m / f)|adj
el opositor|der Gegner; der Prüfungskandidat (Beamte)|n|m
la disidencia|die Abweichung (politisch); die Dissidenten|n|f
el aula|das Klassenzimmer|n|f|Weiblich, aber mit el im Singular: las aulas.
la conflictividad|das Konfliktpotenzial|n|f
organizado / organizada|organisiert (m / f)|adj
# 90|¿El mejor método para aprender un idioma? - Una conversación con mi novio
teóricamente|theoretisch (Adverb)|adv
predecir|vorhersagen|v
exageradamente|übertrieben (Adverb)|adv
Pekín|Peking|name
el pudor|die Scham; das Schamgefühl|n|m
la jerga|der Jargon; der Slang|n|f
la tos|der Husten|n|f
# 91|¿Está el planeta sobrepoblado o necesitamos más bebés?
sobrepoblado / superpoblado|überbevölkert|adj
el recordatorio|die Erinnerung; die Gedächtnisstütze|n|m
el billón|die Billion|n|m
la mortalidad|die Sterblichkeit|n|f
cursar|(ein Fach, einen Kurs) belegen|v
asentarse|sich niederlassen|v
idóneo / idónea|geeignet; ideal (m / f)|adj
la treintena|die Dreißiger; etwa dreißig|n|f
encuestado / encuestada|befragt (m / f)|adj
maternal|mütterlich|adj
la cátedra|der Lehrstuhl|n|f
culturalmente|kulturell (Adverb)|adv
la penalización|die Bestrafung; die Strafe|n|f
compatibilizar|vereinbaren; unter einen Hut bringen|v
el teletrabajo|das Homeoffice|n|m
el descenso|der Rückgang; der Abstieg|n|m
absorbente|vereinnahmend; saugfähig|adj
envejecido / envejecida|gealtert (m / f)|adj
la paradoja|das Paradox|n|f
configurado / configurada|konfiguriert; gestaltet (m / f)|adj
# 92|Silencio
el suavizante|der Weichspüler|n|m
incomodar|stören; in Verlegenheit bringen|v
la incomodidad|die Unbequemlichkeit; das Unbehagen|n|f
controlado / controlada|kontrolliert (m / f)|adj
el TOC|die Zwangsstörung|n|m
fisiológico / fisiológica|physiologisch (m / f)|adj
inmune|immun|adj
implicado / implicada|beteiligt; verwickelt (m / f)|adj
la amígdala|die Mandel; die Amygdala|n|f
fomentar|fördern|v
la autorreflexión|die Selbstreflexion|n|f
la infelicidad|die Unzufriedenheit; das Unglücklichsein|n|f
derivar de|sich ableiten von; herrühren von|v
reconfortar|trösten; stärken|v
el audiolibro|das Hörbuch|n|m
tumbarse|sich hinlegen|v
la carcajada|das schallende Gelächter|n|f
deslizar|gleiten lassen; wischen (Handy)|v
paulatino / paulatina|allmählich (m / f)|adj
desinstalar|deinstallieren|v
intrusivo / intrusiva|aufdringlich (m / f)|adj
catastrofista|schwarzseherisch|adj
desarmar|entwaffnen; zerlegen|v
el catálogo|der Katalog|n|m
# 93|¿Por qué tenemos miedo al compromiso?
difuso / difusa|diffus; verschwommen (m / f)|adj
resetear|zurücksetzen|v
la secuela|die Fortsetzung (Film); die Folge(erscheinung)|n|f
el roce|die Berührung; die Reibung|n|m
rozar|streifen; leicht berühren|v
el trapo|der Lappen|n|m
la convicción|die Überzeugung|n|f
indispensable|unentbehrlich|adj
ineludible|unumgänglich|adj
el culo|der Hintern; der Arsch|n|m
comprometido / comprometida|engagiert; gebunden; heikel (m / f)|adj
# 94|Hacer las Américas - Una conversación con mi padre
gatear|krabbeln|v
el criadero|die Zuchtanlage|n|m
despicar|die Traube von den Stielen befreien|v
próspero / próspera|wohlhabend; blühend (m / f)|adj
el regadío|das bewässerte Land|n|m
el islote|das Inselchen|n|m
sembrar|säen|v
el estraperlo|der Schwarzmarkt (Nachkriegszeit)|n|m
el contrabando|der Schmuggel|n|m
la chacra|der kleine Bauernhof (Südamerika)|n|f
la bombacha|die Pumphose; der Slip (Arg.)|n|f
ancho / ancha|breit; weit (m / f)|adj
la alpargata|der Stoffschuh; die Espadrille|n|f
lujoso / lujosa|luxuriös (m / f)|adj
Lisboa|Lissabon|name
el altercado|die Auseinandersetzung|n|m
la pancarta|das Transparent; das Spruchband|n|f
nato / nata|geboren (z. B. geborener Künstler) (m / f)|adj
la escopeta|die Flinte|n|f
el bife|das Steak (Arg.)|n|m
sabroso / sabrosa|lecker (m / f)|adj
el donante|der Spender|n|m
cocer|kochen; garen|v
el haba|die Saubohne|n|f|Weiblich, aber mit el im Singular: las habas.
el guardapolvo|der Kittel|n|m
impoluto / impoluta|makellos sauber (m / f)|adj
la escarapela|die Kokarde|n|f
ilustre|berühmt; ehrwürdig|adj
doblado / doblada|gefaltet; synchronisiert (Film) (m / f)|adj
# 95|El café más triste de la historia y otros pensamientos “random”
arbitrario / arbitraria|willkürlich (m / f)|adj
el relámpago|der Blitz (am Himmel)|n|m
el vértigo|die Höhenangst; der Schwindel|n|m
el compañerismo|die Kameradschaft|n|m
materializar|verwirklichen|v
escéptico / escéptica|skeptisch (m / f)|adj
el pis|das Pipi|n|m
el mural|das Wandbild|n|m
silenciar|zum Schweigen bringen; stummschalten|v
complementar|ergänzen|v
la purpurina|der Glitzer|n|f
la analítica|die Blutuntersuchung|n|f
el tostador|der Toaster|n|m
la redención|die Erlösung|n|f
lluvioso / lluviosa|regnerisch (m / f)|adj
laborable|Arbeits-; Werk- (Tag)|adj
el sorbo|der Schluck|n|m
salado / salada|salzig (m / f)|adj
la demostración|die Vorführung; der Beweis|n|f
clarísimo / clarísima|ganz klar (m / f)|adj
# 96|Mi viaje como emprendedor digital
cañero / cañera|fetzig; mitreißend (m / f)|adj
entrañar|mit sich bringen|v
el ciclismo|der Radsport|n|m
el nudismo|die Freikörperkultur|n|m
adicional|zusätzlich|adj
desagradecido / desagradecida|undankbar (m / f)|adj
pésimo / pésima|miserabel (m / f)|adj
reconfortante|tröstlich; wohltuend|adj
expectante|erwartungsvoll|adj
espontáneamente|spontan (Adverb)|adv
# 97|Todavía mi canción favorita de Shakira
sucesivo / sucesiva|aufeinanderfolgend (m / f)|adj
futbolero / futbolera|Fußball-; fußballverrückt (m / f)|adj
indecente|unanständig|adj
escueto / escueta|knapp; kurz und bündig (m / f)|adj
veintiséis|sechsundzwanzig|other
se rumorea que|man munkelt, dass|phr
cursi|kitschig|adj
dirigido a|gerichtet an|adj
idolatrar|vergöttern|v
anclado / anclada|verankert (m / f)|adj
la sinceridad|die Aufrichtigkeit|n|f
# 98|¿Por qué hay inflación? Causas y soluciones
elaborado / elaborada|ausgearbeitet; verarbeitet (m / f)|adj
el trigo|der Weizen|n|m
el céntimo|der Cent (beim Euro)|n|m
observador / observadora|aufmerksam; der Beobachter (m / f)|adj
el incremento|der Anstieg|n|m
deseable|wünschenswert|adj
monetario / monetaria|Geld-; Währungs- (m / f)|adj
la liquidez|die Liquidität|n|f
generado / generada|erzeugt (m / f)|adj
la puja|das Gebot (Versteigerung)|n|f
incrementado / incrementada|erhöht (m / f)|adj
la ecuación|die Gleichung|n|f
previsor / previsora|vorausschauend (m / f)|adj
la importación|der Import|n|f
la eficiencia|die Effizienz|n|f
endeudado / endeudada|verschuldet (m / f)|adj
subyacente|zugrunde liegend; Kern-|adj
# 99|¿Cómo nos adoctrinan?
fenomenal|phänomenal; super|adj
arrepentirse de|bereuen|v
el escaparate|das Schaufenster|n|m
el sintecho|der Obdachlose|n|m
el operario|der Arbeiter|n|m
el jubileo|das Jubiläum|n|m
el platino|das Platin|n|m
el arcoíris|der Regenbogen|n|m
performativo / performativa|performativ (m / f)|adj
inclusivo / inclusiva|inklusiv; integrativ (m / f)|adj
el Líbano|der Libanon|n|m
la secta|die Sekte|n|f
la doctrina|die Lehre; die Doktrin|n|f
invisibilizar|unsichtbar machen|v
la mezquita|die Moschee|n|f
concurrido / concurrida|gut besucht; belebt (m / f)|adj
el suscriptor|der Abonnent|n|m
victimizar|zum Opfer machen|v
victimista|in der Opferrolle|adj
repetitivo / repetitiva|sich wiederholend (m / f)|adj
respetuoso / respetuosa|respektvoll (m / f)|adj
# 100|¿Cuál es la precuela de este pódcast? + una sorpresa
la precuela|das Prequel; die Vorgeschichte|n|f
incompatible|unvereinbar|adj
soleado / soleada|sonnig (m / f)|adj
el renacuajo|die Kaulquappe; der Knirps|n|m
el peluche|das Kuscheltier|n|m
el besito|das Küsschen|n|m
el noviazgo|die feste Beziehung; die Verlobungszeit|n|m
la disconformidad|die Nichtübereinstimmung|n|f
la dulzura|die Süße; die Sanftheit|n|f
prudente|vorsichtig; umsichtig|adj
diecisiete|siebzehn|other
el recogepelotas|der Balljunge|n|m
veintitrés|dreiundzwanzig|other
frivolizar|ins Lächerliche ziehen; verharmlosen|v
habitar|bewohnen|v
inmaterial|immateriell|adj
endulzar|süßen; versüßen|v
el galán|der stattliche Mann; der Liebhaber (Film)|n|m
la caducidad|die Haltbarkeit; das Ablaufen|n|f
hermético / hermética|luftdicht; verschlossen (m / f)|adj
reflejado / reflejada|widergespiegelt (m / f)|adj
la rebaja|der Preisnachlass|n|f
las rebajas|der Schlussverkauf|n|f
gesticular|gestikulieren|v`;
  let topic;
  for (const line of RAW.trim().split("\n")) {
    if (line[0] === "#") {
      const [no, title] = line.slice(2).split("|");
      topic = { id: "pod" + no.padStart(3, "0"), name: "Podcast " + no, group: "podcast", no: +no, title, words: [] };
      L.topics.push(topic);
      continue;
    }
    const [t, n, pos, g = "", note = ""] = line.split("|");
    topic.words.push({ t, n, pos, g, note });
  }
  // The phrases that come up often, a lesson for every ten episodes. Each phrase is in the first ten where it is frequent.
  // "# number of the ten", then: Spanish|German|note|example with [gap]|German example.
  const PHRASES = `
# 1
ya que|da; weil (begründend)||No salimos, [ya que] está lloviendo.|Wir gehen nicht raus, da es regnet.
por ejemplo|zum Beispiel||Me gusta la fruta, [por ejemplo] las peras.|Ich mag Obst, zum Beispiel Birnen.
es decir|das heißt||Trabajo en casa, [es decir], no salgo mucho.|Ich arbeite zu Hause, das heißt, ich gehe nicht viel raus.
por otro lado / por otra parte|andererseits; außerdem||Es bonito; [por otro lado], está muy lejos.|Es ist schön; andererseits ist es sehr weit weg.
como siempre|wie immer||Llegó tarde, [como siempre].|Er kam zu spät, wie immer.
de este modo / de esta forma|auf diese Weise; so||[De este modo] ahorramos tiempo.|Auf diese Weise sparen wir Zeit.
en mi opinión|meiner Meinung nach||[En mi opinión], es demasiado caro.|Meiner Meinung nach ist es zu teuer.
por tanto / por lo tanto|daher; folglich||Está enferma; [por tanto], no viene.|Sie ist krank; daher kommt sie nicht.
de hecho|tatsächlich; sogar (bekräftigend)||Me gusta; [de hecho], lo compré ayer.|Es gefällt mir; ich habe es gestern sogar gekauft.
por cierto|übrigens||[Por cierto], ¿has llamado a tu madre?|Übrigens, hast du deine Mutter angerufen?
por último|zuletzt; zum Schluss||[Por último], añade la sal.|Zum Schluss gib das Salz dazu.
en general|im Allgemeinen||[En general] duermo bien.|Im Allgemeinen schlafe ich gut.
así que|also; sodass||No hay autobús, [así que] vamos andando.|Es fährt kein Bus, also gehen wir zu Fuß.
en primer lugar|an erster Stelle; zunächst||[En primer lugar], quiero dar las gracias.|Zunächst möchte ich mich bedanken.
desde luego|selbstverständlich; auf jeden Fall||[Desde luego], tienes razón.|Du hast auf jeden Fall recht.
de forma (+ Adjektiv) / de manera (+ Adjektiv)|auf … Weise (+ Adjektiv)|Dasselbe wie ein Adverb auf -mente: de forma clara = claramente.|Lo explicó [de forma] clara.|Er hat es auf klare Weise erklärt.
además de|außer; neben (zusätzlich zu)||[Además de] inglés, habla francés.|Neben Englisch spricht sie Französisch.
en lugar de / en vez de|anstatt; statt||Bebe agua [en lugar de] café.|Er trinkt Wasser statt Kaffee.
el hecho de que|die Tatsache, dass|Oft mit Subjuntivo.|[El hecho de que] llames ya me ayuda.|Die Tatsache, dass du anrufst, hilft mir schon.
todo el mundo|alle; jeder|Das Verb steht in der Einzahl.|[Todo el mundo] conoce esa canción.|Alle kennen dieses Lied.
al mismo tiempo / a la vez|gleichzeitig||Canta y baila [al mismo tiempo].|Sie singt und tanzt gleichzeitig.
antes de (+ Infinitiv)|bevor (gleiche Person)|Gegenteil: después de.|Lávate las manos [antes de] comer.|Wasch dir die Hände, bevor du isst.
después de (+ Infinitiv)|nachdem (gleiche Person)|Gegenteil: antes de.|[Después de] comer, damos un paseo.|Nachdem wir gegessen haben, gehen wir spazieren.
por primera vez|zum ersten Mal||Ayer comí pulpo [por primera vez].|Gestern habe ich zum ersten Mal Tintenfisch gegessen.
desde hace|seit (+ Zeitdauer)|desde = seit (+ Zeitpunkt): desde 2020.|Vivo aquí [desde hace] tres años.|Ich wohne hier seit drei Jahren.
ya no|nicht mehr||[Ya no] vivo en Berlín.|Ich wohne nicht mehr in Berlin.
cada vez más|immer mehr|cada vez menos = immer weniger.|[Cada vez más] gente va en bici.|Immer mehr Leute fahren Fahrrad.
cada vez que|jedes Mal, wenn||[Cada vez que] la veo, sonríe.|Jedes Mal, wenn ich sie sehe, lächelt sie.
a largo plazo|langfristig|Gegenteil: a corto plazo.|[A largo plazo], vale la pena.|Langfristig lohnt es sich.
a veces|manchmal||[A veces] trabajo desde casa.|Manchmal arbeite ich von zu Hause.
hace (… años)|vor (… Jahren)||Nos conocimos [hace] diez años.|Wir haben uns vor zehn Jahren kennengelernt.
hasta que|bis (+ Satz)|Für die Zukunft mit Subjuntivo.|Espera [hasta que] vuelva.|Warte, bis ich zurückkomme.
tener que (+ Infinitiv)|müssen (persönlich)||[Tengo que] irme.|Ich muss gehen.
lo que|das, was; was||No entiendo [lo que] dices.|Ich verstehe nicht, was du sagst.
espero que (+ Subjuntivo)|ich hoffe, dass||[Espero que] tengas un buen día.|Ich hoffe, dass du einen schönen Tag hast.
empezar a (+ Infinitiv)|anfangen, etwas zu tun||[Empezó a] llover.|Es fing an zu regnen.
lo (+ Adjektiv)|das … (+ Adjektiv: das Wichtige, das Gute)||[Lo] importante es practicar.|Das Wichtige ist, zu üben.
me gustaría / me encantaría|ich würde gern||[Me gustaría] aprender a nadar.|Ich würde gern schwimmen lernen.
no creo que (+ Subjuntivo)|ich glaube nicht, dass|creo que = ich glaube, dass (ohne Subjuntivo).|[No creo que] venga.|Ich glaube nicht, dass er kommt.
dejar de (+ Infinitiv)|aufhören, etwas zu tun||[Dejé de] fumar hace un año.|Ich habe vor einem Jahr aufgehört zu rauchen.
para que (+ Subjuntivo)|damit||Te lo explico [para que] lo entiendas.|Ich erkläre es dir, damit du es verstehst.
darse cuenta de|bemerken; sich klar werden über||[Me di cuenta de] que no tenía las llaves.|Ich bemerkte, dass ich die Schlüssel nicht hatte.
seguir (+ Gerundio)|weiterhin (etwas tun)||[Sigo buscando] trabajo.|Ich suche weiterhin Arbeit.
estar relacionado con|zusammenhängen mit||El problema [está relacionado con] el dinero.|Das Problem hängt mit dem Geld zusammen.
ayudar a (+ Infinitiv)|helfen, etwas zu tun||Leer [ayuda a] aprender palabras.|Lesen hilft, Wörter zu lernen.
se trata de|es handelt sich um; es geht um||[Se trata de] una novela corta.|Es handelt sich um einen kurzen Roman.
llegar a (+ Infinitiv)|es schaffen, etwas zu tun; schließlich (etwas tun)||Nunca [llegué a] conocerlo.|Ich habe es nie geschafft, ihn kennenzulernen.
ser capaz de|fähig sein, etwas zu tun||[Es capaz de] dormir en cualquier sitio.|Er ist fähig, überall zu schlafen.
estar de acuerdo (con)|einverstanden sein (mit)||No [estoy de acuerdo] contigo.|Ich bin nicht deiner Meinung.
estar a punto de|kurz davor sein, etwas zu tun||El tren [está a punto de] salir.|Der Zug fährt gleich ab.
ponerse en contacto con|sich in Verbindung setzen mit||[Me puse en contacto con] el hotel.|Ich habe mich mit dem Hotel in Verbindung gesetzt.
depender de|abhängen von||[Depende del] tiempo.|Es hängt vom Wetter ab.
al (+ Infinitiv)|beim (+ Verb); als (man etwas tat)||[Al] ver la hora, salió corriendo.|Als er sah, wie spät es war, rannte er los.
he de decir|ich muss sagen||[He de decir] que me ha sorprendido.|Ich muss sagen, dass es mich überrascht hat.
# 2
por eso|deshalb||Es tímido, [por eso] habla poco.|Er ist schüchtern, deshalb redet er wenig.
la verdad es que|ehrlich gesagt||[La verdad es que] no tengo ganas.|Ehrlich gesagt habe ich keine Lust.
en realidad|in Wirklichkeit; eigentlich||[En realidad] no es tan difícil.|Eigentlich ist es gar nicht so schwer.
pues bien|nun gut; also (Überleitung)||[Pues bien], empecemos con la primera pregunta.|Also gut, fangen wir mit der ersten Frage an.
en este caso|in diesem Fall||[En este caso], prefiero esperar.|In diesem Fall warte ich lieber.
la mayoría de|die meisten; die Mehrheit von||[La mayoría de] mis amigos vive aquí.|Die meisten meiner Freunde wohnen hier.
alrededor de / cerca de|ungefähr; rund (vor Zahlen)|alrededor de heißt auch „um … herum“, cerca de auch „in der Nähe von“.|Éramos [alrededor de] treinta personas.|Wir waren ungefähr dreißig Leute.
a pesar de|trotz|a pesar de que = obwohl.|Salimos [a pesar de] la lluvia.|Wir sind trotz des Regens rausgegangen.
gracias a|dank (+ Nomen)||Lo conseguí [gracias a] tu ayuda.|Ich habe es dank deiner Hilfe geschafft.
al menos / por lo menos|mindestens; wenigstens||Duermo [al menos] siete horas.|Ich schlafe mindestens sieben Stunden.
un par de|ein paar||Vuelvo en [un par de] días.|Ich komme in ein paar Tagen zurück.
la falta de|der Mangel an||[La falta de] sueño es peligrosa.|Schlafmangel ist gefährlich.
en cuanto a|was … betrifft||[En cuanto al] precio, podemos hablar.|Was den Preis betrifft, können wir reden.
gran parte de|ein Großteil von||Pasé [gran parte del] día en el tren.|Ich habe einen Großteil des Tages im Zug verbracht.
el punto de vista|der Standpunkt; die Sichtweise||Entiendo tu [punto de vista].|Ich verstehe deinen Standpunkt.
una serie de|eine Reihe von||Hizo [una serie de] preguntas.|Er stellte eine Reihe von Fragen.
más o menos|mehr oder weniger; ungefähr||Somos [más o menos] veinte.|Wir sind ungefähr zwanzig.
por parte de|vonseiten; durch (jemanden)||Recibió apoyo [por parte de] sus amigos.|Er bekam Unterstützung vonseiten seiner Freunde.
de nuevo|wieder; erneut||Me llamó [de nuevo] por la tarde.|Sie rief mich am Nachmittag wieder an.
poco a poco|nach und nach||[Poco a poco] entiendo más.|Nach und nach verstehe ich mehr.
a partir de|ab; von … an||[A partir de] mañana hago deporte.|Ab morgen mache ich Sport.
hoy en día|heutzutage||[Hoy en día] todo es digital.|Heutzutage ist alles digital.
siempre que|immer wenn; sofern|Mit Subjuntivo heißt es „sofern“.|[Siempre que] puedo, voy a pie.|Immer wenn ich kann, gehe ich zu Fuß.
te animo a (+ Infinitiv)|ich ermutige dich, etwas zu tun|os animo a = ich ermutige euch.|[Te animo a] intentarlo otra vez.|Ich ermutige dich, es noch einmal zu versuchen.
no solo … sino también|nicht nur … sondern auch||No solo canta, [sino también] compone.|Sie singt nicht nur, sondern komponiert auch.
tener en cuenta|berücksichtigen||Hay que [tener en cuenta] el tiempo.|Man muss das Wetter berücksichtigen.
hacer referencia a|sich beziehen auf||El título [hace referencia a] una canción.|Der Titel bezieht sich auf ein Lied.
si tuviera|wenn ich … hätte|si + Imperfecto de Subjuntivo, dann Condicional: Si tuviera …, viajaría.|[Si tuviera] tiempo, viajaría más.|Wenn ich Zeit hätte, würde ich mehr reisen.
# 3
por un lado / por una parte|einerseits||[Por un lado] quiero ir, por otro no.|Einerseits will ich hin, andererseits nicht.
en definitiva|letztlich; kurz gesagt||[En definitiva], fue un buen año.|Kurz gesagt, es war ein gutes Jahr.
por lo que|weshalb; sodass (nach einem Komma)||Estaba cerrado, [por lo que] volvimos a casa.|Es war geschlossen, weshalb wir nach Hause gingen.
en fin|na ja; also gut||[En fin], así es la vida.|Na ja, so ist das Leben.
igual que|genauso wie||Cocina [igual que] su madre.|Er kocht genauso wie seine Mutter.
de verdad|wirklich; echt||¿[De verdad] quieres irte?|Willst du wirklich gehen?
al principio|am Anfang||[Al principio] no entendía nada.|Am Anfang verstand ich nichts.
al final|am Ende; schließlich||[Al final] nos quedamos en casa.|Am Ende sind wir zu Hause geblieben.
volver a (+ Infinitiv)|etwas wieder tun||[Volví a] leer el libro.|Ich habe das Buch noch einmal gelesen.
pensar en|denken an||[Pienso en] ti.|Ich denke an dich.
hay que (+ Infinitiv)|man muss||[Hay que] comprar pan.|Man muss Brot kaufen.
dar la sensación de que|den Eindruck machen, dass||Me [da la sensación de que] miente.|Ich habe den Eindruck, dass er lügt.
a mí me|mir; mich (betont, z. B. + gusta)||[A mí me] gusta más el mar.|Mir gefällt das Meer besser.
la razón por la que|der Grund, weshalb||Esa es [la razón por la que] me fui.|Das ist der Grund, weshalb ich gegangen bin.
estar seguro de que|sicher sein, dass||[Estoy seguro de que] va a funcionar.|Ich bin sicher, dass es klappen wird.
valer la pena / merecer la pena|sich lohnen||El museo [vale la pena].|Das Museum lohnt sich.
dar igual|egal sein||Me [da igual] el color.|Die Farbe ist mir egal.
# 4
lo cierto es que / el caso es que|Tatsache ist, dass||[El caso es que] no llegamos a tiempo.|Tatsache ist, dass wir nicht rechtzeitig ankamen.
en mi caso|in meinem Fall||[En mi caso], funcionó muy bien.|In meinem Fall hat es sehr gut funktioniert.
a lo mejor|vielleicht (umgangssprachlich)|Ohne Subjuntivo.|[A lo mejor] llueve mañana.|Vielleicht regnet es morgen.
un montón de|ein Haufen; jede Menge||Tengo [un montón de] cosas que hacer.|Ich habe jede Menge zu tun.
a la hora de|wenn es darum geht, etwas zu tun; beim (+ Verb)||[A la hora de] cocinar, soy un desastre.|Beim Kochen bin ich eine Katastrophe.
desde que|seit (+ Satz)||[Desde que] vivo aquí, duermo mejor.|Seit ich hier wohne, schlafe ich besser.
a lo largo de|im Laufe von; entlang||[A lo largo del] día bebo mucha agua.|Im Laufe des Tages trinke ich viel Wasser.
como si (+ Subjuntivo Imperfecto)|als ob||Habla [como si] lo supiera todo.|Er redet, als ob er alles wüsste.
acabar (+ Gerundio)|am Ende etwas tun||[Acabamos cenando] en casa.|Am Ende haben wir zu Hause zu Abend gegessen.
es posible que (+ Subjuntivo)|es ist möglich, dass|Genauso: es importante que, es necesario que.|[Es posible que] llueva.|Es ist möglich, dass es regnet.
querer que (+ Subjuntivo)|wollen, dass (jemand etwas tut)||[Quiero que] me escuches.|Ich will, dass du mir zuhörst.
tratar de (+ Infinitiv)|versuchen, etwas zu tun||[Trato de] dormir ocho horas.|Ich versuche, acht Stunden zu schlafen.
# 5
es que|es ist nämlich so, dass (Erklärung, Ausrede)||No puedo, [es que] tengo trabajo.|Ich kann nicht, ich habe nämlich Arbeit.
de acuerdo con|laut; in Übereinstimmung mit||[De acuerdo con] el informe, hay mejoras.|Laut dem Bericht gibt es Verbesserungen.
de vez en cuando|ab und zu||[De vez en cuando] como carne.|Ab und zu esse ich Fleisch.
en muchas ocasiones|bei vielen Gelegenheiten; oft||[En muchas ocasiones] es mejor callar.|Oft ist es besser zu schweigen.
hasta ahora|bis jetzt||[Hasta ahora] todo va bien.|Bis jetzt läuft alles gut.
llevar (+ Zeit + Gerundio)|seit … etwas tun (+ Zeitdauer)||[Llevo] dos años estudiando español.|Ich lerne seit zwei Jahren Spanisch.
echar un vistazo a / echar un ojo a|einen Blick werfen auf||¿Puedes [echar un vistazo a] esto?|Kannst du einen Blick darauf werfen?
cuanto más … más|je mehr … desto mehr||[Cuanto más] leo, más aprendo.|Je mehr ich lese, desto mehr lerne ich.
tener sentido|Sinn ergeben||Eso no [tiene sentido].|Das ergibt keinen Sinn.
tener que ver con|zu tun haben mit||No [tiene nada que ver con] el dinero.|Es hat nichts mit dem Geld zu tun.
tener claro|sicher wissen; sich im Klaren sein|estar claro = klar sein.|[Tengo claro] lo que quiero.|Ich weiß genau, was ich will.
puede que (+ Subjuntivo)|es kann sein, dass||[Puede que] tengas razón.|Es kann sein, dass du recht hast.
# 6
o sea|also; das heißt (gesprochen)||[O sea], no vienes.|Du kommst also nicht.
una especie de|eine Art (von)||Es [una especie de] sopa fría.|Es ist eine Art kalte Suppe.
todavía no|noch nicht||[Todavía no] he comido.|Ich habe noch nicht gegessen.
llamar la atención|auffallen; Aufmerksamkeit erregen||Me [llamó la atención] su voz.|Mir fiel ihre Stimme auf.
ir (+ Gerundio)|allmählich etwas tun||[Vamos mejorando] poco a poco.|Wir werden nach und nach besser.
tener la oportunidad de|die Gelegenheit haben, etwas zu tun||[Tuve la oportunidad de] viajar a Perú.|Ich hatte die Gelegenheit, nach Peru zu reisen.
hacer falta|nötig sein||No [hace falta] reservar.|Es ist nicht nötig zu reservieren.
dar vergüenza|peinlich sein|dar miedo = Angst machen, dar pena = leidtun.|Me [da vergüenza] cantar en público.|Es ist mir peinlich, vor Leuten zu singen.
# 7
sin duda|zweifellos||Es, [sin duda], su mejor libro.|Es ist zweifellos sein bestes Buch.
a día de hoy|bis zum heutigen Tag; Stand heute||[A día de hoy], seguimos en contacto.|Bis zum heutigen Tag sind wir in Kontakt.
mientras que|während (Gegensatz)||Ella es alta, [mientras que] él es bajo.|Sie ist groß, während er klein ist.
formar parte de|Teil sein von; dazugehören zu||[Formo parte de] un coro.|Ich gehöre zu einem Chor.
# 8
el resto de|der Rest von||Pasé [el resto del] día leyendo.|Ich habe den Rest des Tages gelesen.
echar de menos|vermissen||[Echo de menos] a mis amigos.|Ich vermisse meine Freunde.
# 9
a favor de|für (dafür sein)|Gegenteil: en contra de = gegen.|Estoy [a favor de] la propuesta.|Ich bin für den Vorschlag.
tener ganas de|Lust haben auf||[Tengo ganas de] verte.|Ich habe Lust, dich zu sehen.
# 10
de todos modos / en cualquier caso|jedenfalls; trotzdem||[De todos modos], gracias por todo.|Jedenfalls danke für alles.`;
  for (const line of PHRASES.trim().split("\n")) {
    if (line[0] === "#") {
      const k = +line.slice(2);
      topic = { id: "podp" + String(k).padStart(2, "0"), name: `Redewendungen ${k * 10 - 9}–${k * 10}`, group: "podcast", ten: k, words: [] };
      L.topics.push(topic);
      continue;
    }
    const [t, n, note, ex, exN] = line.split("|");
    topic.words.push({ t, n, pos: "phr", g: "", note, ex: ex.replace(/[[\]]/g, ""), exN });
    L.gaps[t] = [ex, exN];
  }
  L.synonyms.push(
    ["en general", "generalmente"], ["un par de", "unos cuantos"], ["hoy en día", "en la actualidad"], ["echar un vistazo a", "ojear"], ["sin duda", "indudablemente"],
    ["veloz", "rápido"], ["aproximarse", "acercarse"], ["perjuicio", "daño"], ["tranquilidad", "calma"], ["agredir", "atacar"],
    ["solventar", "solucionar", "resolver"], ["planificar", "planear"], ["integrante", "miembro"], ["gigantesco", "enorme"], ["célebre", "famoso"],
    ["festejar", "celebrar"], ["encarcelar", "encerrar"], ["seleccionar", "escoger"], ["occidente", "oeste"], ["bici", "bicicleta"],
    ["penalizar", "castigar"], ["céntimo", "centavo"], ["desdicha", "desgracia"], ["excepcional", "extraordinario"], ["sustituir", "reemplazar"],
    ["chulo", "guay"], ["malgastar", "desperdiciar"], ["chinchar", "fastidiar"], ["niñez", "infancia"], ["continuamente", "constantemente"],
    ["féretro", "ataúd"], ["coste", "costo"], ["impedimento", "obstáculo"], ["apasionar", "entusiasmar"], ["injuria", "insulto"],
    ["relámpago", "rayo"], ["periferia", "afueras"], ["factoría", "fábrica"], ["vestimenta", "ropa"], ["bautismo", "bautizo"],
    ["¡enhorabuena!", "¡felicidades!"], ["hortaliza", "verdura"], ["sabroso", "rico"], ["frigorífico", "nevera", "refrigerador"], ["quedarse dormido", "dormirse"],
    ["tumbado", "acostado"], ["acerca de", "sobre"], ["finalizar", "terminar"], ["distinguir", "diferenciar"], ["entendible", "comprensible"],
    ["narración", "relato"], ["situado", "ubicado"], ["fomentar", "promover"], ["nutrición", "alimentación"], ["subida", "incremento", "alza"],
    ["aportación", "aporte", "contribución"], ["difusión", "propagación", "divulgación"], ["preparatoria", "bachillerato"], ["decisivo", "crucial"], ["desespero", "desesperación"],
    ["infravalorar", "subestimar"], ["beneficiado", "favorecido"], ["perjudicial", "nocivo", "dañino"], ["promocional", "publicitario"], ["peculiaridad", "particularidad"],
    ["veintialgo", "veintipico"], ["de antemano", "con antelación"], ["pasar inadvertido", "pasar desapercibido"], ["confirmación", "validación"], ["irrazonable", "insensato"],
    ["pronóstico", "predicción"], ["asociado a", "vinculado a"], ["compaginar", "compatibilizar"], ["pequeñito", "minúsculo"], ["desacreditar", "desprestigiar"],
    ["paulatino", "gradual"], ["aprovechamiento", "utilización"], ["previsible", "predecible"], ["nato", "nacido"]);
})();
