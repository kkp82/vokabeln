// Vocabulary flashcards. Everything is stored on this device: cards and the daily log in
// IndexedDB (one record per card), settings and backups in localStorage.
(function () {
  "use strict";
  const $app = document.getElementById("app");

  // ---------- UI text ----------
  const TEXT = {
    de: {
      hello: "¡Hola!", archive: "Kenne ich sicher – nicht mehr abfragen", archiveShort: "Nicht mehr abfragen", archived: "Wird nicht mehr abgefragt. Rückgängig in der Wortliste.", archivedLabel: "kenne ich", oftWrong: "Oft falsch", wrongN: (n) => n + "× falsch", wrongLast: (n, k) => (k === 1 ? "Letztes Mal falsch" : `${n} der letzten ${k} Male falsch`), wrongHint: "Wörter, die du am häufigsten falsch hattest – die häufigsten zuerst.", wrongNone: "Noch keine falschen Antworten. Gut so!", wrongPractice: (n) => "Diese " + n + " üben", unarchive: "Wieder abfragen", unarchived: "Wird wieder abgefragt", soundOff: "Ton aus", soundOn: "Ton an", mutedToast: "Ton aus – nichts wird vorgelesen", voiceInfo: (p) => "Aussprache: " + (p.saved < p.total ? Math.floor(100 * p.saved / p.total) + " % der Aufnahmen für offline gespeichert." : "alle Aufnahmen sind offline gespeichert.") + " Die Stimme ist computererzeugt (Supertonic 3).", soundToast: "Ton an", noSpeech: "Kein Ton möglich. Bitte Lautstärke und installierte Stimmen prüfen.", today: "Heute",
      dayGoal: "Tagesziel", newWords: "neue Wörter", verbForms: "Verbformen", due: "fällig", goalOf: (a, b) => `${a} von ${b}`, stillToday: "Heute noch", minsLeft: (m) => `ca. ${m} Min.`, cardsDone: "Alle Karten für heute geschafft", verbsLeft: (n) => (n === 1 ? "Noch 1 Verbform üben" : `Noch ${n} Verbformen üben`), start: "Lernen starten", nothing: "Alles erledigt für heute", limitHit: (n) => `Heute ${n === 1 ? "kam 1 neues Wort" : `kamen ${n} neue Wörter`} dran – das ist dein Tageslimit.`, tomorrow: (n, d) => `Morgen: ${n} neue, ${d} zum Wiederholen.`, noPlan: "Kein Thema im Lernplan. Unter „Themen“ kannst du eins einschalten.", planDone: "Alle Wörter im Lernplan sind gelernt. Unter „Themen“ kannst du weitere einschalten.",
      addWord: "Wort hinzufügen", progress: "Fortschritt", words: "Wörter", settings: "Einstellungen",
      mode: "Modus", typeMode: "Tippen & prüfen", flipMode: "Nur umdrehen",
      dirN2T: (n, t) => `${n} → ${t}`, dirMix: "Gemischt", wotd: "Wort des Tages", days: (n) => `${n} ${n === 1 ? "Tag" : "Tage"}`,
      close: "Schließen", back: "Zurück", isNew: "NEU", tapToFlip: "Tippen zum Umdrehen", flip: "Umdrehen",
      answerIn: (t) => `Auf ${t}`, withArticle: ", mit Artikel", dontKnow: "Weiß nicht", copyIt: "Schreib es einmal richtig ab", copyNot: "Noch nicht ganz richtig – vergleiche mit der Lösung", onlyArt: "Das war erst der Artikel – tippe einfach weiter", onlyPron: "Das Verb fehlt noch – tippe einfach weiter", check: "Prüfen",
      right: "Richtig!", accent: "Fast! Nur der Akzent fehlt", article: "Fast! Der Artikel stimmt nicht", typo: "Fast! Ein kleiner Tippfehler", wrong: "Leider falsch",
      you: "Du", correct: "Richtig", countWrong: "Als Fehler zählen", countRight: "War nur ein Tippfehler – richtig zählen", next: "Weiter",
      didYouKnow: "Wusstest du es?", again: "Nochmal", hard: "Schwer", good: "Gut", easy: "Leicht",
      inDays: (n) => (n === 0 ? "heute" : n === 1 ? "morgen" : `in ${n} Tagen`),
      masc: "maskulin", fem: "feminin", neut: "neutrum", listen: "Aussprache anhören", noteTitle: "Merkhilfe", alsoRight: "Auch richtig!", synMeant: (a, b) => `„${a}“ bedeutet dasselbe. Hier war „${b}“ gemeint.`, alsoOkBtn: "Meine Antwort war auch richtig", alsoOkSaved: "Wird bei dieser Karte ab jetzt als richtig gezählt", sameMeaning: "Gleiche Bedeutung", alsoOkField: "Auch richtig (mit Komma trennen)",
      pos: { n: "Substantiv", v: "Verb", adj: "Adjektiv", adv: "Adverb", prep: "Präposition", conj: "Konjunktion", pron: "Pronomen", num: "Zahl", phr: "Ausdruck", art: "Artikel" },
      doneTitle: "Geschafft! ¡Muy bien!", doneText: (n, p) => `${n} Karten gelernt, ${p}% richtig.`, home: "Zur Startseite",
      newWord: "Neues Wort", target: (t) => t, native: (n) => n, gender: "Artikel", none: "keiner",
      checked: "Geprüft und ergänzt", save: "Speichern", saved: "Gespeichert. Kommt in deiner nächsten Lerneinheit.",
      waiting: "Kommt in deiner nächsten Lerneinheit", aiCheck: "Mit KI prüfen", aiChecking: "Wird geprüft …",
      aiHint: "Tipp: Mit einem Anthropic-API-Schlüssel in den Einstellungen prüft die App auch Rechtschreibung und ergänzt Beispiele.",
      chAccent: (a, b) => `Schreibweise: ${a} → ${b}`, chArticle: (a, why) => `Artikel ergänzt: ${a}${why ? ` (nach Endung ${why})` : ""}`,
      chFromDeck: "Aus der Top-Liste übernommen", chNative: (a) => `Übersetzung ergänzt: ${a}`, guessed: "geraten – bitte prüfen",
      exists: "Dieses Wort ist schon in deinen Karten.", dupNew: "noch nicht gelernt", dupLearning: "wird schon gelernt", dupArch: "als „kenne ich“ archiviert", dupQueued: "Kommt in deiner nächsten Runde dran", needBoth: "Bitte das Wort und die Übersetzung eingeben.", meanings: "Bedeutungen aus dem Wörterbuch – antippen zum Auswählen", meant: "Meinst du eines davon? Antippen übernimmt es.", recommended: "Empfohlen", alsoMeans: "auch:", more: (n) => `Weitere (${n}) – selten oder regional`, region: "Spanisch-Variante", regions: { "": "Alle", es: "Spanien", latam: "Lateinamerika", mx: "Mexiko" }, regionHelp: "Bestimmt, welche Wörter das Wörterbuch zuerst vorschlägt.", savePick: "Empfohlenes Wort übernommen", typeEither: (a, b) => `${a}es oder ${b}es Wort`, isNative: (l) => `Das ist ${l}. Meinst du eines dieser Wörter? Antippen übernimmt es.`, fromBi: "Übersetzung aus dem Wörterbuch vorgeschlagen", noBi: "Nicht im Wörterbuch – bitte Übersetzung selbst eingeben.", composed: (a, b) => `Zusammengesetzt aus „${a}“ und „${b}“ – bitte kurz prüfen`, onlyBase: "Oder nur den Baustein lernen", partsOf: "Die einzelnen Teile",
      learned: "Wörter gelernt", streak: "Tage am Stück", accuracy: "Trefferquote", currentTopic: "Aktuelles Thema",
      yearGoal: (y) => `Jahresziel ${y}`, yearOf: (a, b) => `${a} von ${b} Wörtern`, yearTarget: (n) => `Soll heute: ${n}`, onWay: (n) => `${n} unterwegs`,
      yearHint: "Es zählen Wörter, die du in diesem Jahr neu gelernt und mindestens auf das 30-Tage-Level gebracht hast.",
      yearStart: (d) => `Der Marker läuft am ${d} los, denn ein neues Wort braucht rund 25 Tage bis zum 30-Tage-Level.`,
      strength: "Wie fest sitzen deine Wörter?", perInterval: "Karten je Wiederholungsabstand", upcoming: "Was steht an?", upcomingHint: "Fällige Wiederholungen in den nächsten 8 Tagen (ohne neue Wörter)", todayShort: "Heute", tmrwShort: "Morgen", newShort: "Neu",
      last4: "Letzte 4 Wochen", daysOf: (a, b) => `${a} von ${b} Tagen`, retiredTab: "Ausgelernt", retiredLabel: (d) => "ausgelernt " + d, retiredToast: "Ausgelernt! Dreimal nach 120 Tagen gewusst – wird nicht mehr abgefragt.", retiredHint: "Wörter, die du dreimal nach 120 Tagen gewusst hast. Sie werden nicht mehr abgefragt. Antippen und „Wieder abfragen“ holt eines zurück.", retiredNone: "Noch keine ausgelernten Wörter. Ein Wort ist ausgelernt, wenn du es dreimal nach 120 Tagen gewusst hast.", retiredShow: "Liste ansehen", stumble: "Deine Stolpersteine", stumbleHint: (k) => `Am wenigsten gewusst in den letzten ${k} Wiederholungen, das schwierigste Wort zuerst. Je kräftiger die Farbe, desto öfter falsch.`, practice: "Extra üben", noStumble: "Noch keine – weiter so!", tapToView: "Tippe ein Wort an, um seine Karte anzusehen.",
      search: "Suchen …", status: { new: "neu", dueToday: "heute fällig", inD: (n) => `in ${n} T.` }, edit: "Bearbeiten", del: "Löschen", reset: "Zurücksetzen", cancel: "Abbrechen",
      confirmDel: "Diese Karte löschen?", lang: "Sprache", direction: "Abfragerichtung", newPerDay: "Neue Wörter pro Tag (aus der Liste)", verbGoal: "Verbformen pro Tag",
      ai: "KI-Prüfung (optional)", apiKey: "Anthropic-API-Schlüssel", apiKeyHelp: "Bleibt nur auf diesem Gerät. Ohne Schlüssel funktioniert alles außer der KI-Prüfung.",
      model: "Modell", data: "Deine Daten", exportBtn: "Exportieren", importBtn: "Importieren", imported: (n) => `${n} Karten importiert.`, importBad: "Diese Datei konnte nicht gelesen werden.",
      resetAll: "Fortschritt löschen", undo: "Rückgängig", resetDone: "Fortschritt gelöscht", resetUndone: "Fortschritt wiederhergestellt", backups: "Sicherungen", backupsHint: "Die App sichert deinen Lernstand automatisch einmal am Tag und vor jedem Löschen, Importieren oder Wiederherstellen. Gespeichert auf diesem Gerät. Löscht das Gerät die Daten der App, sind auch diese Sicherungen weg. Davor schützt nur eine Datei außerhalb der App.", storeFail: "Dein Lernstand lässt sich gerade nicht lesen. Er wurde nicht verändert. Bitte lade die App neu. Hilft das nicht, starte das Gerät neu.", reload: "Neu laden", saveFail: "Dein Lernstand konnte nicht gespeichert werden. Vielleicht ist der Speicher voll. Bitte sichere ihn in den Einstellungen als Datei.", recovered: (d) => `Dein Lernstand fehlte. Er wurde aus der Sicherung vom ${d} wiederhergestellt.`, fileTitle: "Sicherung als Datei", fileWhy: (n) => `Dein Lernstand (${n} Wörter) liegt nur in dieser App. Sichere ihn einmal pro Woche als Datei, zum Beispiel in „Dateien“ oder iCloud.`, fileSave: "Datei sichern", fileLater: "Später", fileLast: (d) => `Zuletzt als Datei gesichert: ${d}`, fileNever: "Noch nie als Datei gesichert.", backupNow: "Jetzt sichern", backupSaved: "Gesichert", restore: "Wiederherstellen", noBackups: "Noch keine Sicherung.", confirmRestore: (d) => `Lernstand vom ${d} wiederherstellen? Der jetzige Stand wird vorher gesichert.`, restored: "Lernstand wiederhergestellt", bkLearned: (n) => `${n} Wörter gelernt`, bkWhy: { daily: "täglich", reset: "vor dem Löschen", import: "vor dem Import", restore: "vor dem Wiederherstellen", manual: "von Hand" }, confirmReset: "Wirklich allen Lernfortschritt löschen? Eigene Wörter bleiben erhalten.",
      cloud: "Abgleich und Online-Sicherung", cloudWhy: "Hält deinen Lernstand auf iPhone und iPad gleich und sichert ihn zugleich online: in einem privaten Ordner in deinem GitHub-Konto, einem sogenannten Repository. Für andere ist er nicht sichtbar. Richte es auf jedem Gerät einmal ein, mit demselben Ordner und Schlüssel.",
      cloudStep1: "1. Privaten Ordner anlegen", cloudStep1Why: "Einmalig. Die Seite ist schon ausgefüllt, tippe unten auf „Create repository“. Auf dem zweiten Gerät überspringst du das.", cloudStep2: "2. Schlüssel erstellen", cloudStep2Why: (r) => `Wähle bei „Repository access“ die Option „Only select repositories“ und dort nur „${r}“. Tippe dann auf „Generate token“ und kopiere den Schlüssel. Bewahre ihn in der App „Passwörter“ auf, dann kannst du ihn auf dem zweiten Gerät einfach einfügen.`,
      cloudKey: "3. Schlüssel einfügen", cloudRepo: "Ordner (Konto/Name)", cloudConnect: "Verbinden", cloudBusy: "Einen Moment …", cloudBad: "Bitte Ordner und Schlüssel eintragen.",
      cloudOk: (d, n) => `Zuletzt abgeglichen: ${d}, ${n} Wörter gelernt.`, cloudEmpty: "Verbunden. Abgeglichen wird, sobald du etwas gelernt hast.", cloudNow: "Jetzt abgleichen", cloudOff: "Trennen", cloudOffAsk: "Abgleich auf diesem Gerät trennen? Was online liegt, bleibt dort.",
      cloudAll: "Das gilt dann auch für deine anderen Geräte.", cloudGot: (n) => `Abgeglichen: ${n} Wörter gelernt`, cloudRuns: "Abgleich läuft …", cloudDone: "Abgeglichen ✓", cloudAway: "Kein Abgleich möglich, du kannst trotzdem lernen",
      cloudOld: "Ältere Stände", cloudNone: "Noch keine älteren Stände.", cloudOldAsk: (d, n) => `Online-Stand vom ${d} (${n} Wörter) holen? Der jetzige Stand wird vorher gesichert.`, cloudFail: "Der Abgleich klappt gerade nicht", cloudLast: (d) => `Zuletzt abgeglichen: ${d}.`, cloudHint: "Lernst du schon auf einem anderen Gerät? Abgleich einrichten",
      cloudErr: { offline: "Keine Verbindung zu GitHub. Die App versucht es später wieder.", later: "GitHub antwortet gerade nicht richtig. Die App versucht es später wieder.", conflict: "Der Online-Stand hat sich gerade geändert. Die App versucht es später wieder.", key: "Der Schlüssel ist ungültig oder abgelaufen. Trenne die Verbindung in den Einstellungen und erstelle einen neuen.", rights: "Der Schlüssel darf dort nicht schreiben. Er braucht bei „Contents“ das Recht „Read and write“.", repo: "Der Ordner wurde nicht gefunden, oder der Schlüssel gilt nicht für ihn.", public: "Dieser Ordner ist öffentlich. Dort wird nichts gespeichert. Stelle ihn auf GitHub auf „Private“ um.", broken: "Der Online-Stand lässt sich nicht lesen. Er wird nicht überschrieben.", update: "Auf dem anderen Gerät läuft eine neuere Version der App. Schließ die App hier ganz und öffne sie wieder.", store: "Der Lernstand konnte auf diesem Gerät nicht gespeichert werden." },
      install: "Als App installieren: Im Browser-Menü „Zum Startbildschirm“ oder „App installieren“ wählen.",
      offline: "Funktioniert auch offline.", practiceDone: "Übung beendet.", aiFail: "KI-Prüfung fehlgeschlagen: ",
      examples: "Beispiel", plural: "Plural",
      gapTitle: "Ergänze den Satz", gapWord: "Gesucht", gapAnswer: "Das fehlende Wort", gapAnswers: (n) => `Die fehlenden ${n} Wörter`, gapStarts: (x) => `beginnt mit „${x}“`, form: "Richtiges Wort, aber hier in einer anderen Form", countForm: "Wort gewusst – richtig zählen",
      gapPractice: "Mit Sätzen üben", gapSetting: "Lückensätze beim täglichen Lernen", gapOn: "An", gapOff: "Aus", gapHelp: (n, k) => `Wenn an: Wörter, die du mindestens ${n}× falsch hattest, kommen auch beim normalen Lernen als Satz mit Lücke, bis du sie ${k}-mal hintereinander wusstest. Bei „Oft falsch“ und „Stolpersteine“ startest du Sätze mit „Mit Sätzen üben“.`,
      podcast: "Podcast-Lektionen", episodes: "Folgen", podcastHint: "Eine Lektion je Folge des Intermediate Spanish Podcast (1 bis 100), dazu je zehn Folgen eine mit den häufigen Redewendungen. Tippe auf den Titel, um die Wörter zu sehen. In deine tägliche Runde kommen sie nur, wenn du „Im Lernplan“ einschaltest.",
      topics: "Themen", inPlan: "Im Lernplan", learnNow: "Jetzt lernen", learnedOf: (a, b) => `${a} von ${b} gelernt`, ownTags: "Deine Themen", planOrder: "Reihenfolge im Lernplan", planHint: "Neue Wörter kommen in dieser Reihenfolge dran. Mit den Pfeilen verschieben.", ownWords: "Deine eigenen Wörter", ownAll: "alle sofort", moveUp: "Nach oben", moveDown: "Nach unten", inOrder: "Der Reihe nach", mixed: "Abwechselnd", inOrderHint: "Erst das oberste Thema fertig, dann das nächste.", mixedHint: "Jeden Tag ein Wort aus jedem Thema im Wechsel.",
      topicsHint: "Aktive Themen liefern neue Wörter in deine tägliche Runde. „Jetzt lernen“ übt nur dieses Thema.", noOwnTags: "Beim Hinzufügen eines Wortes kannst du ein Thema wählen oder ein neues anlegen.",
      tagLabel: "Thema", newTag: "Neues Thema …", all: "Alle", own: "Eigene", tagsField: "Themen (mit Komma getrennt)", exField: "Beispielsatz (Spanisch)", exNField: "Beispielsatz (Deutsch)",
      verbs: "Verben üben", verbsSub: "Im Satz oder einzeln, mit Imperativ und reflexiven Verben", verbForm: "Verbform", vos: "mit vosotros",
      vSent: "Im Satz", vForm: "Nur Formen", vRefl: "reflexive Verben", vPick: (n, m) => `Zeiten und Formen (${n} von ${m})`, vFill: "Was fehlt im Satz?", vHint: "Zeit zeigen", gap: "Lücke",
      vIs: (w, t, p) => `„${w}“ ist ${t}, ${p}.`, vPron: (p) => `Das Pronomen „${p}“ fehlt.`, vAlso: (f) => `Auch möglich: ${f}`, vLatam: (f) => `So sagt man es vor allem in Lateinamerika. In Spanien meist: ${f}`,
      grammar: "Grammatik", grammarSub: "Kurze Regeln mit Beispielen und Lückensätzen", grammarIntro: "Regel lesen, Beispiele ansehen, dann üben. Unsichere Sätze kommen zuerst.", gMixed: "Alles gemischt üben", gPractise: "Üben", gRules: "Regeln", gExamples: "Beispiele",
      gSure: (n, m) => `${n} von ${m} sicher`, gTopics: "Zurück zu den Themen", gAlso: (f) => `Auch möglich: ${f}`,
      verbDone: (n, k) => `${k} von ${n} richtig.`, again2: "Noch eine Runde", allForms: "Alle Formen",
      moreNew: (n) => `${n} weitere neue Wörter`, freePractice: "Freies Üben", freeHint: "Wiederholt gelernte Wörter, die schwächsten zuerst. Ändert deinen Lernplan nicht.",
      chSpell: (a, b) => `Rechtschreibung: ${a} → ${b}`, notFound: (w) => `„${w}“ steht nicht im Wörterbuch – bitte prüfen`, spellGuess: "Korrektur vorgeschlagen – bitte prüfen",
    },
    en: {
      hello: "Hallo!", archive: "I know this – stop asking", archiveShort: "Stop asking", archived: "Won't be asked again. Undo in the word list.", archivedLabel: "known", oftWrong: "Often wrong", wrongN: (n) => n + "× wrong", wrongLast: (n, k) => (k === 1 ? "Wrong last time" : `Wrong ${n} of the last ${k} times`), wrongHint: "Words you got wrong most often – most frequent first.", wrongNone: "No wrong answers yet. Nice!", wrongPractice: (n) => "Practise these " + n, unarchive: "Ask again", unarchived: "Will be asked again", soundOff: "Mute", soundOn: "Sound on", mutedToast: "Sound off – nothing is read aloud", voiceInfo: (p) => "Pronunciation: " + (p.saved < p.total ? Math.floor(100 * p.saved / p.total) + "% of the recordings saved for offline use." : "all recordings are saved for offline use.") + " The voice is computer-generated (Supertonic 3).", soundToast: "Sound on", noSpeech: "No sound available. Please check your volume and the installed voices.", today: "Today",
      dayGoal: "Daily goal", newWords: "new words", verbForms: "verb forms", due: "due", goalOf: (a, b) => `${a} of ${b}`, stillToday: "Left today", minsLeft: (m) => `about ${m} min`, cardsDone: "All cards done for today", verbsLeft: (n) => (n === 1 ? "Practise 1 more verb form" : `Practise ${n} more verb forms`), start: "Start learning", nothing: "All done for today", limitHit: (n) => `${n} new ${n === 1 ? "word" : "words"} today – that's your daily limit.`, tomorrow: (n, d) => `Tomorrow: ${n} new, ${d} to review.`, noPlan: "No topic in your plan. Turn one on under “Topics”.", planDone: "Every word in your plan is learned. Turn on more under “Topics”.",
      addWord: "Add a word", progress: "Progress", words: "Words", settings: "Settings",
      mode: "Mode", typeMode: "Type & check", flipMode: "Flip only",
      dirN2T: (n, t) => `${n} → ${t}`, dirMix: "Mixed", wotd: "Word of the day", days: (n) => `${n} ${n === 1 ? "day" : "days"}`,
      close: "Close", back: "Back", isNew: "NEW", tapToFlip: "Tap to flip", flip: "Flip",
      answerIn: (t) => `In ${t}`, withArticle: ", with article", dontKnow: "Don't know", copyIt: "Copy it correctly once", copyNot: "Not quite right yet – compare it with the answer", onlyArt: "That was only the article – just keep typing", onlyPron: "The verb is still missing – just keep typing", check: "Check",
      right: "Correct!", accent: "Almost! Only the accent/umlaut is missing", article: "Almost! Wrong article", typo: "Almost! A small typo", wrong: "Not quite",
      you: "You", correct: "Correct", countWrong: "Count as mistake", countRight: "Just a typo – count as correct", next: "Next",
      didYouKnow: "Did you know it?", again: "Again", hard: "Hard", good: "Good", easy: "Easy",
      inDays: (n) => (n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`),
      masc: "masculine", fem: "feminine", neut: "neuter", listen: "Play pronunciation", noteTitle: "Memory hook", alsoRight: "Also right!", synMeant: (a, b) => `“${a}” means the same. This card was asking for “${b}”.`, alsoOkBtn: "My answer was right too", alsoOkSaved: "Counted as right on this card from now on", sameMeaning: "Same meaning", alsoOkField: "Also right (separate with commas)",
      pos: { n: "noun", v: "verb", adj: "adjective", adv: "adverb", prep: "preposition", conj: "conjunction", pron: "pronoun", num: "number", phr: "phrase", art: "article" },
      doneTitle: "Done! Sehr gut!", doneText: (n, p) => `${n} cards reviewed, ${p}% correct.`, home: "Home",
      newWord: "New word", target: (t) => t, native: (n) => n, gender: "Article", none: "none",
      checked: "Checked and completed", save: "Save", saved: "Saved. It will come up in your next session.",
      waiting: "Coming up in your next session", aiCheck: "Check with AI", aiChecking: "Checking …",
      aiHint: "Tip: with an Anthropic API key in Settings, the app also checks spelling and adds examples.",
      chAccent: (a, b) => `Spelling: ${a} → ${b}`, chArticle: (a, why) => `Article added: ${a}${why ? ` (from ending ${why})` : ""}`,
      chFromDeck: "Taken from the word list", chNative: (a) => `Translation added: ${a}`, guessed: "guessed – please check",
      exists: "This word is already in your cards.", dupNew: "not learned yet", dupLearning: "already learning", dupArch: "archived as known", dupQueued: "Comes up in your next round", needBoth: "Please enter the word and its translation.", meanings: "Meanings from the dictionary – tap to choose", meant: "Did you mean one of these? Tap to use it.", recommended: "Recommended", alsoMeans: "also:", more: (n) => `More (${n}) – rare or regional`, region: "Variety", regions: { "": "All", es: "Spain", latam: "Latin America", mx: "Mexico" }, regionHelp: "Decides which words the dictionary suggests first.", savePick: "Recommended word used", typeEither: (a, b) => `${a} or ${b} word`, isNative: (l) => `That is ${l}. Did you mean one of these? Tap to use it.`, fromBi: "Translation suggested from the dictionary", noBi: "Not in the dictionary – please type the translation.", composed: (a, b) => `Put together from “${a}” and “${b}” – please check`, onlyBase: "Or learn just the building block", partsOf: "The parts",
      learned: "words learned", streak: "day streak", accuracy: "accuracy", currentTopic: "Current topic",
      yearGoal: (y) => `Goal for ${y}`, yearOf: (a, b) => `${a} of ${b} words`, yearTarget: (n) => `Target today: ${n}`, onWay: (n) => `${n} on the way`,
      yearHint: "Counts words you first met this year and brought to at least the 30-day level.",
      yearStart: (d) => `The marker starts moving on ${d}, because a new word takes about 25 days to reach the 30-day level.`,
      strength: "How well do you know your words?", perInterval: "Cards per review interval", upcoming: "What's coming up?", upcomingHint: "Reviews due over the next 8 days (not counting new words)", todayShort: "Today", tmrwShort: "Tmrw", newShort: "New",
      last4: "Last 4 weeks", daysOf: (a, b) => `${a} of ${b} days`, retiredTab: "Mastered", retiredLabel: (d) => "mastered " + d, retiredToast: "Mastered! Known three times after 120 days – won't be asked again.", retiredHint: "Words you knew three times after 120 days. They are no longer asked. Tap one and choose “Ask again” to bring it back.", retiredNone: "No mastered words yet. A word is mastered once you know it three times after 120 days.", retiredShow: "Show list", stumble: "Your tricky words", stumbleHint: (k) => `Known least in the last ${k} reviews, hardest first. The stronger the colour, the more often wrong.`, practice: "Practise these", noStumble: "None yet – keep going!", tapToView: "Tap a word to see its card.",
      search: "Search …", status: { new: "new", dueToday: "due today", inD: (n) => `in ${n} d` }, edit: "Edit", del: "Delete", reset: "Reset", cancel: "Cancel",
      confirmDel: "Delete this card?", lang: "Language", direction: "Direction", newPerDay: "New words per day (from the list)", verbGoal: "Verb forms per day",
      ai: "AI check (optional)", apiKey: "Anthropic API key", apiKeyHelp: "Stays on this device only. Everything except the AI check works without it.",
      model: "Model", data: "Your data", exportBtn: "Export", importBtn: "Import", imported: (n) => `${n} cards imported.`, importBad: "That file could not be read.",
      resetAll: "Reset progress", undo: "Undo", resetDone: "Progress reset", resetUndone: "Progress restored", backups: "Backups", backupsHint: "The app backs up your progress automatically once a day and before every reset, import or restore. Stored on this device. If the device deletes the app's data, these backups are gone too. Only a file outside the app protects against that.", storeFail: "Your progress can't be read right now. It has not been changed. Please reload the app. If that does not help, restart the device.", reload: "Reload", saveFail: "Your progress could not be saved. The storage may be full. Please save it as a file in Settings.", recovered: (d) => `Your progress was missing. It was restored from the backup of ${d}.`, fileTitle: "Backup as a file", fileWhy: (n) => `Your progress (${n} words) is only stored in this app. Save it as a file once a week, for example in Files or iCloud.`, fileSave: "Save file", fileLater: "Later", fileLast: (d) => `Last saved as a file: ${d}`, fileNever: "Never saved as a file.", backupNow: "Back up now", backupSaved: "Backed up", restore: "Restore", noBackups: "No backup yet.", confirmRestore: (d) => `Restore progress from ${d}? Your current progress is backed up first.`, restored: "Progress restored", bkLearned: (n) => `${n} words learned`, bkWhy: { daily: "daily", reset: "before reset", import: "before import", restore: "before restore", manual: "manual" }, confirmReset: "Really reset all learning progress? Your own words are kept.",
      cloud: "Sync and online backup", cloudWhy: "Keeps your progress the same on all your devices and backs it up online, in a private folder in your GitHub account called a repository. Others cannot see it. Set it up once on each device, with the same folder and key.",
      cloudStep1: "1. Create a private folder", cloudStep1Why: "Once only. The page is already filled in, tap “Create repository” at the bottom. Skip this on your second device.", cloudStep2: "2. Create a key", cloudStep2Why: (r) => `Under “Repository access” choose “Only select repositories” and pick only “${r}”. Then tap “Generate token” and copy the key. Keep it in your password app, so you can paste it on your second device.`,
      cloudKey: "3. Paste the key", cloudRepo: "Folder (account/name)", cloudConnect: "Connect", cloudBusy: "One moment …", cloudBad: "Please enter the folder and the key.",
      cloudOk: (d, n) => `Last sync: ${d}, ${n} words learned.`, cloudEmpty: "Connected. The first sync happens once you have learned something.", cloudNow: "Sync now", cloudOff: "Disconnect", cloudOffAsk: "Disconnect this device? What is online stays there.",
      cloudAll: "This then applies to your other devices too.", cloudGot: (n) => `Synced: ${n} words learned`, cloudRuns: "Syncing …", cloudDone: "Synced ✓", cloudAway: "Can't sync now, you can study anyway",
      cloudOld: "Older versions", cloudNone: "No older versions yet.", cloudOldAsk: (d, n) => `Get the online progress from ${d} (${n} words)? Your current progress is backed up first.`, cloudFail: "Syncing is not working", cloudLast: (d) => `Last sync: ${d}.`, cloudHint: "Already learning on another device? Set up sync",
      cloudErr: { offline: "No connection to GitHub. The app will try again later.", later: "GitHub is not responding properly. The app will try again later.", conflict: "The online progress just changed. The app will try again later.", key: "The key is invalid or has expired. Disconnect in Settings and create a new one.", rights: "The key may not write there. It needs “Read and write” for “Contents”.", repo: "The folder was not found, or the key is not valid for it.", public: "This folder is public. Nothing is saved there. Set it to “Private” on GitHub.", broken: "The online progress can't be read. It will not be overwritten.", update: "Your other device has a newer version of the app. Close the app here completely and open it again.", store: "The progress could not be saved on this device." },
      install: "Install as an app: choose “Add to Home Screen” or “Install app” in your browser menu.",
      offline: "Works offline too.", practiceDone: "Practice finished.", aiFail: "AI check failed: ",
      examples: "Example", plural: "Plural",
      gapTitle: "Complete the sentence", gapWord: "Word", gapAnswer: "The missing word", gapAnswers: (n) => `The ${n} missing words`, gapStarts: (x) => `starts with “${x}”`, form: "Right word, but another form here", countForm: "I knew the word – count as right",
      gapPractice: "Practise with sentences", gapSetting: "Gap sentences in daily learning", gapOn: "On", gapOff: "Off", gapHelp: (n, k) => `When on: words you got wrong at least ${n} times also come as a sentence with a gap in normal learning, until you know them ${k} times in a row. Under “Often wrong” and “tricky words”, start sentences with “Practise with sentences”.`,
      podcast: "Podcast lessons", episodes: "Episodes", podcastHint: "One lesson for each episode, and one with the common phrases for every ten. Tap the title to see the words. They only join your daily round if you switch on “In my plan”.",
      topics: "Topics", inPlan: "In my plan", learnNow: "Learn now", learnedOf: (a, b) => `${a} of ${b} learned`, ownTags: "Your topics", planOrder: "Order in your plan", planHint: "New words come in this order. Move with the arrows.", ownWords: "Your own words", ownAll: "all right away", moveUp: "Move up", moveDown: "Move down", inOrder: "One after another", mixed: "Alternating", inOrderHint: "Finish the top topic first, then the next.", mixedHint: "One word from each topic in turn.",
      topicsHint: "Active topics add new words to your daily round. “Learn now” practises just that topic.", noOwnTags: "When you add a word you can pick a topic or create a new one.",
      tagLabel: "Topic", newTag: "New topic …", all: "All", own: "Own", tagsField: "Topics (comma separated)", exField: "Example sentence", exNField: "Example translation",
      verbs: "Practise verbs", verbsSub: "In a sentence or on their own, with imperative and reflexive verbs", verbForm: "Verb form", vos: "with vosotros",
      vSent: "In a sentence", vForm: "Forms only", vRefl: "reflexive verbs", vPick: (n, m) => `Tenses and forms (${n} of ${m})`, vFill: "What is missing?", vHint: "Show tense", gap: "gap",
      vIs: (w, t, p) => `“${w}” is ${t}, ${p}.`, vPron: (p) => `The pronoun “${p}” is missing.`, vAlso: (f) => `Also possible: ${f}`, vLatam: (f) => `This is mostly how it is said in Latin America. In Spain usually: ${f}`,
      grammar: "Grammar", grammarSub: "Short rules with examples and gap sentences", grammarIntro: "Read the rule, look at the examples, then practise. Unsure sentences come first.", gMixed: "Practise everything mixed", gPractise: "Practise", gRules: "Rules", gExamples: "Examples",
      gSure: (n, m) => `${n} of ${m} known`, gTopics: "Back to the topics", gAlso: (f) => `Also possible: ${f}`,
      verbDone: (n, k) => `${k} of ${n} correct.`, again2: "Another round", allForms: "All forms",
      moreNew: (n) => `${n} more new words`, freePractice: "Free practice", freeHint: "Repeats words you have learned, weakest first. Does not change your schedule.",
      chSpell: (a, b) => `Spelling: ${a} → ${b}`, notFound: (w) => `“${w}” is not in the dictionary – please check`, spellGuess: "Correction suggested – please check",
    },
  };

  // ---------- storage ----------
  const SKEY = "vocab:settings";
  const defaults = { decks: ["top200"], vTenses: ["presente", "indefinido", "imperfecto", "perfecto", "futuro"], vVos: true, lang: "es-de", mode: "type", dir: "n2t", newPerDay: 10, apiKey: "", model: "claude-opus-5-5", region: "", mute: false, newMix: false, gapDaily: false };
  const settingsLost = !localStorage.getItem(SKEY);
  let S = { ...defaults, ...JSON.parse(localStorage.getItem(SKEY) || "{}") };
  if (!window.LANGS[S.lang]) S.lang = "es-de";
  S = { vMode: "sent", vRefl: true, ...S }; // verb trainer: gap sentences or single forms, with reflexive verbs
  // Verb forms added later are switched on once; after that your own choice counts.
  if (!S.vNewForms) { S.vNewForms = 1; S.vTenses = [...new Set([...S.vTenses, "gerundio", "imperativo", "imperativoNeg"])]; try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch { /* full: saved with the next change */ } }
  const saveSettings = () => { touchCloud(); return write(SKEY, S); };

  let L, T, cards, log, recoveredFrom = 0;
  let base = {}; // what this device last had in common with the online copy (cloud.js)
  const ck = () => `vocab:${L.id}:cards`;
  const lk = () => `vocab:${L.id}:log`;
  // Ids of listed words contain the Spanish and the German text ("t:freq2:loco / loca|verrückt").
  // The key leaves out what may be reworded later, so progress can still be matched to the card.
  const cardKey = (id) => (id.includes("|") ? id.slice(0, id.indexOf("|")).split(" / ")[0].trim() : id);
  const idText = (id) => { const i = id.indexOf("|"); return [id.slice(0, i).replace(/^(t:[^:]*:|[dx]:)/, ""), id.slice(i + 1)]; };
  async function load() {
    const data = await Store.start(S.lang);
    L = window.LANGS[S.lang]; synMap = null;
    T = TEXT[L.ui] || TEXT.en;
    document.documentElement.lang = L.ui;
    document.title = L.title;
    // Cards missing or unreadable although there are backups: the storage lost them. Never start over
    // silently in that case, take the newest backup (below, once the listed words are in place).
    cards = data.cards; log = data.log || {}; base = (Array.isArray(cards) && data.base) || {};
    // Daily and manual backups first: the others hold the state from before a reset, import or restore.
    const all = getBackups(), lost = !Array.isArray(cards) && (all.find((b) => b.why === "daily" || b.why === "manual") || all[0]);
    if (!Array.isArray(cards)) cards = [];
    fillLostDay();
    // Merged theme decks (e.g. the food sub-decks became one): move cards, tags and plan entries over.
    const merged = L.mergedTopics || {};
    if (Object.keys(merged).length) {
      for (const c of cards) {
        const to = merged[c.deck];
        if (to) { c.id = c.id.replace("t:" + c.deck + ":", "t:" + to + ":"); c.deck = to; }
        if (c.tags) c.tags = [...new Set(c.tags.map((t) => merged[t] || t))];
      }
      const pos = S.decks.findIndex((d) => merged[d] || Object.values(merged).includes(d));
      if (pos >= 0) {
        const to = merged[S.decks[pos]] || S.decks[pos];
        S.decks = S.decks.filter((d, i) => i === pos || !(merged[d] || d === to)).map((d) => merged[d] || d);
        saveSettings();
      }
    }
    cards = renameLessons(cards);
    const tOrder = new Map((L.topics || []).flatMap((tp) => tp.words.map((d, i) => ["t:" + tp.id + ":" + d.t + "|" + d.n, i])));
    for (const c of cards) if (tOrder.has(c.id)) c.order = tOrder.get(c.id);
    // Add deck words that are not yet in the store (keeps progress on existing ones).
    const have = new Set(cards.map((c) => c.id));
    // "otro" became "otro / otra": same card, keep the progress.
    const first = (t) => t.split(" / ")[0].trim();
    // Take the new text, but never overwrite text you edited yourself (it differs from the one in the id).
    const retext = (old, id, d) => {
      const [t0, n0] = idText(old.id);
      if (old.t === t0) Object.assign(old, { t: d.t, pos: d.pos, g: d.g || "" });
      if (old.n === n0) old.n = d.n;
      if (!old.exMine) { old.note = d.note || old.note || ""; if (d.ex) Object.assign(old, { ex: d.ex, exN: d.exN }); }
      old.id = id;
    };
    const byKey = new Map();
    for (const c of cards) {
      const k = cardKey(c.id), o = byKey.get(k);
      if (!o || (c.step ?? -1) > (o.step ?? -1)) byKey.set(k, c);
    }
    const renamed = (d, id) => {
      if (have.has(id)) return;
      const old = byKey.get(cardKey(id));
      if (old) { retext(old, id, d); have.add(id); }
    };
    L.deck.forEach((d, i) => {
      const id = "d:" + d.t + "|" + d.n;
      // Word list updated (e.g. clearer translation): keep the progress, take the new text.
      renamed(d, id);
      if (!have.has(id)) cards.push({ id, src: "deck", order: i, t: d.t, n: d.n, pos: d.pos, g: d.g || "", note: d.note || "", ex: d.ex || "", exN: d.exN || "", step: -1, due: null, created: Date.now() });
    });
    const mineBare = new Set(cards.filter((c) => c.src === "user").map((c) => bareT(c.t)));
    (L.topics || []).forEach((tp) => tp.words.forEach((d, i) => {
      const id = "t:" + tp.id + ":" + d.t + "|" + d.n;
      renamed(d, id);
      // Already one of your own words: don't learn it twice.
      if (!have.has(id) && mineBare.has(bareT(d.t))) return;
      if (!have.has(id)) cards.push({ id, src: "deck", deck: tp.id, tags: [tp.id], order: i, t: d.t, n: d.n, pos: d.pos, g: d.g || "", note: d.note || "", ex: d.ex || "", exN: d.exN || "", step: -1, due: null, created: Date.now() });
    }));
    (L.extra || []).forEach((d, i) => {
      const id = "x:" + d.t + "|" + d.n;
      renamed(d, id);
      const mine = cards.find((c) => c.id === id);
      if (mine && d.tags && !mine.tags) mine.tags = d.tags;
      if (!have.has(id)) cards.push({ id, src: "user", tags: d.tags || [], t: d.t, n: d.n, pos: d.pos, g: d.g || "", note: d.note || "", ex: d.ex || "", exN: d.exN || "", step: -1, due: null, created: Date.now() + i });
    });
    // Take example sentences that were added or changed later, without touching your own edits.
    const listed = new Map([...L.deck.map((d) => ["d:" + d.t + "|" + d.n, d]), ...(L.extra || []).map((d) => ["x:" + d.t + "|" + d.n, d]),
      ...(L.topics || []).flatMap((tp) => tp.words.map((d) => ["t:" + tp.id + ":" + d.t + "|" + d.n, d]))]);
    for (const c of cards) { const d = listed.get(c.id); if (d && d.ex && !c.exMine && (c.ex !== d.ex || c.exN !== (d.exN || ""))) Object.assign(c, { ex: d.ex, exN: d.exN || "" }); }
    // The same for words you added yourself: only where there is no sentence yet.
    for (const c of cards) { const x = !listed.has(c.id) && !c.ex && !c.exMine && ownExample(c.t); if (x) Object.assign(c, { ex: x[0], exN: x[1] }); }
    // A theme word that was merged into another card ("quizás" into "quizá / quizás"): keep the
    // better progress on the merged card and drop the old one.
    const valid = new Set((L.topics || []).flatMap((tp) => tp.words.map((d) => "t:" + tp.id + ":" + d.t + "|" + d.n)));
    const vars = (t) => t.split(" / ").map((x) => x.trim());
    cards = cards.filter((o) => {
      if (!o.id.startsWith("t:") || valid.has(o.id) || o.hidden) return true;
      const into = cards.find((c) => c !== o && c.deck === o.deck && valid.has(c.id) && c.t.includes(" / ") && vars(c.t).includes(first(o.t)));
      if (!into) return true;
      if ((o.step ?? -1) > (into.step ?? -1)) Object.assign(into, { step: o.step, due: o.due, lapses: o.lapses || 0, first: SRS.firstSeen(o) });
      return false;
    });
    if (lost) { applyBackup(lost); recoveredFrom = lost.at; }
    const known = data.prefs || (lost && lost.prefs);
    if (settingsLost && known) { Object.assign(S, known); saveSettings(); }
    stampFirst();
    dedupe();
    if (data.move) await Store.move(); else persist();
    startDayGoals();
    startGoalYear();
    if (addNew()) saveSettings();
  }
  // Added in December 2026: the lesson words (in the plan right after the own words) and more
  // tenses. For them only S.off decides: on, unless switched off by hand. So a synced state from a device that still
  // runs an older version can't remove them by accident, and one that was just updated can't bring them back.
  const NEW_TENSES = ["pluscuam", "condPerf", "subjPerf", "subjImp", "subjPluscuam"], ADDED = ["condicional", "subjuntivo", ...NEW_TENSES];
  function addNew() {
    if (L.id !== "es-de") return;
    const before = JSON.stringify([S.decks, S.vTenses, S.off]);
    S.decks = lessonIds(S.decks); if (S.off) S.off = lessonIds(S.off);
    const off = S.off || [];
    if (off.includes(L.lessons)) S.decks = S.decks.filter((d) => d !== L.lessons);
    else if (!S.decks.includes(L.lessons)) { const at = S.decks.indexOf("_own") + 1; S.decks = [...S.decks.slice(0, at), L.lessons, ...S.decks.slice(at)]; }
    S.vTenses = [...new Set([...S.vTenses, ...ADDED])].filter((t) => !off.includes(t));
    return JSON.stringify([S.decks, S.vTenses, S.off]) !== before;
  }
  const lessonIds = (ids) => [...new Set(ids.map((id) => ((S.oldLessons || []).includes(id) ? L.lessons : id)))];
  // The lesson topic had another id at first. Cards on the device, backups, exported files and the online copy may
  // still have it, also later, from a device with an older version. It is recognised by the words, remembered in
  // S.oldLessons (for tags and the plan) and replaced. If a card is there under both ids, the better progress stays.
  function renameLessons(list) {
    if (!L.lessons) return list;
    const topics = new Set([...L.topics.map((t) => t.id), ...Object.keys(L.mergedTopics || {})]), found = {}, out = new Map();
    const words = new Set(L.topics.find((t) => t.id === L.lessons).words.map((d) => cardKey(d.t + "|" + d.n)));
    const topicOf = (id) => (/^t:([^:]+):/.exec(id) || [])[1], isOld = (id) => { const t = topicOf(id); return !!t && !topics.has(t) && words.has(cardKey(id.slice(t.length + 3))); };
    for (const c of list) if (isOld(c.id)) found[topicOf(c.id)] = (found[topicOf(c.id)] || 0) + 1;
    const olds = new Set([...(S.oldLessons || []), ...Object.keys(found).filter((t) => found[t] >= 10)]); // fewer may be a leftover of another topic
    if (olds.size > (S.oldLessons || []).length) { S.oldLessons = [...olds]; write(SKEY, S); }
    const rank = (c) => (c.step ?? -1) * 1e14 + (c.last || 0);
    for (const c of list) {
      if (isOld(c.id)) { const t = topicOf(c.id); c.id = "t:" + L.lessons + ":" + c.id.slice(t.length + 3); if (c.deck) c.deck = L.lessons; if (c.tags) c.tags = c.tags.map((x) => (x === t ? L.lessons : x)); }
      if (c.tags && c.tags.some((t) => olds.has(t))) c.tags = [...new Set(c.tags.map((t) => (olds.has(t) ? L.lessons : t)))];
      const o = out.get(c.id); if (!o || rank(c) > rank(o)) out.set(c.id, c);
    }
    return [...out.values()];
  }
  // After a change to the plan or the tenses: remember which of the additions are switched off.
  function noteOff() { if (L.id === "es-de") S.off = [...(S.decks.includes(L.lessons) ? [] : [L.lessons]), ...ADDED.filter((t) => !S.vTenses.includes(t))]; }
  // Example sentence for a word you add yourself (L.ownEx), or undefined.
  const ownExample = (t) => (L.ownEx || {})[t.trim().toLowerCase()];
  const bareT = (t) => SRS.stripAccents(stripArt(t.split(" / ")[0], L.target.articleWords)[1].toLowerCase());
  // Counts one day that is missing after a restore as studied, so the streak goes on. Only where all the
  // conditions below hold. The real numbers are unknown, so it is one card.
  function fillLostDay() {
    const day = (d) => log["2026-12-" + d];
    if (L.id !== "es-de" || day(26) || ![19, 20, 21, 22, 23, 24, 25].every((d) => day(d) && day(d).n)) return;
    if (getBackups().some((b) => b.why === "restore" && b.at >= Date.UTC(2026, 11, 27))) log["2026-12-26"] = { n: 1, ok: 1, intro: 0, filled: true };
  }
  // Keep the date of the first meeting on the card itself: the history only holds the last 30 reviews.
  const stampFirst = () => { for (const c of cards) if (!c.first && SRS.firstSeen(c)) c.first = SRS.firstSeen(c); };
  // The daily goals: 10 new words, 20 verb forms and every review that is due. Set once on each device,
  // also where another number was chosen before; after that your own choice counts.
  function startDayGoals() {
    if (L.id !== "es-de" || S.verbGoal != null) return;
    S.newPerDay = 10; S.verbGoal = 20; delete S.goal; saveSettings();
  }
  const goalYear = () => L.id === "es-de" && SRS.inGoalYear();
  // The daily number of new words changes once when the goal year starts; after that your own choice counts.
  function startGoalYear() {
    if (!goalYear() || S.goalYear === SRS.YEAR_GOAL.year) return;
    S.goalYear = SRS.YEAR_GOAL.year; S.newPerDay = SRS.YEAR_GOAL.newPerDay; saveSettings();
  }
  // One record per id: if a card is there twice (two merged decks), the better progress stays.
  function dedupe() {
    const best = new Map(), rank = (c) => (c.step ?? -1) * 1e14 + (c.last || 0);
    for (const c of cards) { const o = best.get(c.id); if (!o || rank(c) > rank(o)) best.set(c.id, c); }
    if (best.size < cards.length) cards = cards.filter((c) => best.get(c.id) === c);
  }
  // Browsers allow about 5 MB per site. Safari counts two bytes per character as soon as a text holds one
  // character outside Latin-1 (such as "–"), so those are written as \uXXXX; JSON.parse reads them back.
  const pack = (value) => JSON.stringify(value).replace(/[^\x00-\xff]/g, (ch) => "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0"));
  // When it is full, the current progress matters more than old backups: drop the oldest ones, but never
  // the last. If it still does not fit, all backups stay and the result is false (with a message).
  function write(key, value) {
    const text = pack(value), before = localStorage.getItem(bk()), list = getBackups();
    for (;;) {
      try { localStorage.setItem(key, text); return true; } catch { /* full */ }
      if (list.length <= 1) break;
      list.pop();
      localStorage.setItem(bk(), pack(list)); // shorter than before, so it fits
    }
    try { if (before) localStorage.setItem(bk(), before); } catch { /* the newest backup is still there */ }
    toast(T.saveFail);
    return false;
  }
  const prefs = () => ({ decks: S.decks, newPerDay: S.newPerDay, verbGoal: S.verbGoal });
  // Saves what changed. Resolves to false (with a message) if that did not work, never rejects.
  const persist = () => { touchCloud(); return Store.save(); };

  // Cards and log in IndexedDB. Every save writes only the cards that changed, in one transaction: it is
  // stored completely or not at all. Until December 2026 they were two large texts in localStorage; start()
  // reads those and move() takes them over. The old texts stay untouched for KEEP_OLD as a second copy.
  const Store = (() => {
    const KEEP_OLD = 7 * 86400000, OPEN_WAIT = 5000;
    // db: IndexedDB. local: the old way, only if IndexedDB does not work and was never used here.
    let mode = "local", db = null, lang = "", saved = new Map(), next = 0, savedMeta = {};
    const pending = new Set();
    const track = (p) => { pending.add(p); const done = () => pending.delete(p); p.then(done, done); return p; };
    const oldKey = (what) => `vocab:${lang}:${what}`;
    const readOld = (what) => { try { return JSON.parse(localStorage.getItem(oldKey(what))); } catch { return null; } };
    const range = () => IDBKeyRange.bound([lang], [lang, []]);

    function openOnce() {
      return new Promise((resolve, reject) => {
        let late = false;
        const timer = setTimeout(() => { late = true; reject(new Error("IndexedDB does not answer")); }, OPEN_WAIT);
        const q = indexedDB.open("vokabeln", 1);
        q.onupgradeneeded = () => { q.result.createObjectStore("cards"); q.result.createObjectStore("meta"); };
        q.onerror = () => { clearTimeout(timer); reject(q.error); };
        q.onsuccess = () => {
          clearTimeout(timer);
          if (late) return q.result.close();
          db = q.result; db.onclose = () => { db = null; };
          resolve();
        };
      });
    }
    // iOS sometimes loses the connection or does not answer the first time: always try twice.
    async function open() {
      if (db) { try { db.close(); } catch { /* already gone */ } db = null; }
      try { await openOnce(); } catch { await openOnce(); }
    }
    // Runs fn in one transaction; resolves once everything is really written.
    function tx(kind, fn) {
      return new Promise((resolve, reject) => {
        if (!db) throw new Error("no connection");
        const t = db.transaction(["cards", "meta"], kind);
        t.oncomplete = () => resolve();
        t.onabort = t.onerror = () => reject(t.error || new Error("aborted"));
        fn(t.objectStore("cards"), t.objectStore("meta"));
        if (kind === "readwrite" && t.commit) t.commit();
      });
    }
    async function readAll() {
      let rows, moved, logText, prefsText, baseText;
      await tx("readonly", (c, m) => {
        c.getAll(range()).onsuccess = (e) => { rows = e.target.result; };
        m.get(lang + ":moved").onsuccess = (e) => { moved = e.target.result; };
        m.get(lang + ":log").onsuccess = (e) => { logText = e.target.result; };
        m.get(lang + ":prefs").onsuccess = (e) => { prefsText = e.target.result; };
        m.get(lang + ":base").onsuccess = (e) => { baseText = e.target.result; };
      });
      rows.sort((a, b) => a.i - b.i); // the order they were added in
      return { rows, moved, logText, prefsText, baseText };
    }
    function remember({ rows, logText, prefsText, baseText }) {
      saved = new Map(rows.map((r) => [r.c.id, { text: JSON.stringify(r.c), i: r.i }]));
      next = rows.length ? rows[rows.length - 1].i + 1 : 0;
      savedMeta = { log: logText, prefs: prefsText, base: baseText };
    }

    // Returns { cards, log, prefs, move }. cards is null if there are none or they got lost.
    async function start(id) {
      await idle();
      lang = id; saved = new Map(); next = 0; savedMeta = {};
      const marker = readOld("store"); // set once the cards live in IndexedDB
      let d;
      try { await open(); d = await readAll(); }
      catch (e) {
        // Never go back to the old texts once they are outdated: that would look like lost progress.
        if (marker) throw e;
        mode = "local";
        return { cards: readOld("cards"), log: readOld("log"), base: readOld("base") };
      }
      mode = "db";
      if (d.moved && d.rows.length) {
        remember(d);
        if (!marker) setMarker();
        else if (Date.now() - marker.at > KEEP_OLD) for (const k of ["cards", "log"]) localStorage.removeItem(oldKey(k));
        return { cards: d.rows.map((r) => r.c), log: d.logText && JSON.parse(d.logText), prefs: d.prefsText && JSON.parse(d.prefsText), base: d.baseText && JSON.parse(d.baseText) };
      }
      // Not moved yet (or interrupted on the way): the old texts count. If the cards were already moved and
      // are gone, the old texts only count when no backup is newer.
      const backups = (readOld("backups") || []).map((b) => b.at), stale = marker && Math.max(0, ...backups) > marker.at;
      return { cards: stale ? null : readOld("cards"), log: stale ? null : readOld("log"), move: true };
    }
    const setMarker = () => { try { localStorage.setItem(oldKey("store"), JSON.stringify({ at: Date.now() })); } catch { /* "moved" in the database counts too */ } };

    // First copies everything, then reads it back and compares, and only then declares the copy valid.
    const move = () => track((async () => {
      const texts = cards.map((c) => JSON.stringify(c)), logText = JSON.stringify(log), prefsText = JSON.stringify(prefs());
      try {
        await tx("readwrite", (c, m) => {
          m.delete(lang + ":moved"); c.delete(range());
          texts.forEach((t, i) => { const card = JSON.parse(t); c.put({ i, c: card }, [lang, card.id]); });
          m.put(logText, lang + ":log"); m.put(prefsText, lang + ":prefs"); m.delete(lang + ":base");
        });
        const d = await readAll();
        if (d.rows.length !== texts.length || d.logText !== logText || d.rows.some((r, i) => JSON.stringify(r.c) !== texts[i])) throw new Error("copy differs");
        await tx("readwrite", (c, m) => { m.put(Date.now(), lang + ":moved"); });
        remember(d);
        setMarker();
      } catch {
        mode = "local"; // stay with the old way, try again at the next start
        try { localStorage.removeItem(oldKey("store")); } catch { /* nothing to undo */ }
        save();
      }
    })());

    function save(again = false) {
      if (mode === "local") { const ok = write(ck(), cards); return Promise.resolve(write(lk(), log) && write(oldKey("base"), base) && ok); }
      const puts = [], gone = [], now = new Set(), before = new Map(), metaBefore = { ...savedMeta }, mine = lang;
      for (const c of cards) {
        now.add(c.id);
        const text = JSON.stringify(c), old = saved.get(c.id);
        if (old && old.text === text) continue;
        const i = old ? old.i : next++;
        puts.push({ i, c: JSON.parse(text) }); before.set(c.id, i); saved.set(c.id, { text, i });
      }
      for (const [id, old] of saved) if (!now.has(id)) { gone.push(id); before.set(id, old.i); }
      gone.forEach((id) => saved.delete(id));
      const meta = Object.entries({ log: JSON.stringify(log), prefs: JSON.stringify(prefs()), base: JSON.stringify(base) }).filter(([k, v]) => savedMeta[k] !== v);
      if (!puts.length && !gone.length && !meta.length) return Promise.resolve(true);
      Object.assign(savedMeta, Object.fromEntries(meta));
      return track(tx("readwrite", (c, m) => {
        for (const row of puts) c.put(row, [mine, row.c.id]);
        for (const id of gone) c.delete([mine, id]);
        for (const [k, v] of meta) m.put(v, mine + ":" + k);
      }).then(() => true, async () => {
        // Not written: count these as unsaved again, get a fresh connection and save the current state.
        if (mine !== lang) return false;
        for (const [id, i] of before) saved.set(id, { text: "", i });
        for (const [k] of meta) savedMeta[k] = metaBefore[k] === undefined ? null : "";
        if (!again) { try { await open(); return await save(true); } catch { /* reported below */ } }
        toast(T.saveFail);
        return false;
      }));
    }
    // Resolves when nothing is being written any more; wait for it before leaving the page.
    async function idle() { while (pending.size) await Promise.allSettled([...pending]); }
    return { start, move, save, idle, get mode() { return mode; } };
  })();
  const reload = () => Store.idle().then(() => location.reload());

  // ---------- backups ----------
  // Snapshots of the learning progress, kept on this device: one a day (last 7) and one before
  // every reset, import or restore (last 5). Only cards with progress are stored, plus own words in full.
  const bk = () => `vocab:${L.id}:backups`;
  const PROG = ["step", "due", "lapses", "reps", "history", "last", "arch", "boost", "top", "retired", "first"];
  function getBackups() { try { return JSON.parse(localStorage.getItem(bk()) || "[]"); } catch { return []; } }
  function snapshot() {
    const out = [];
    for (const c of cards) {
      if (c.src === "user") { out.push({ ...c }); continue; }
      if ((c.step ?? -1) < 0 && !c.reps && !c.arch && !c.lapses && !c.first) continue;
      const o = { id: c.id }; for (const k of PROG) if (c[k] != null) o[k] = c[k]; out.push(o);
    }
    return out;
  }
  function makeBackup(why) {
    const snap = snapshot();
    if (!snap.some((c) => (c.step ?? -1) >= 0 || c.reps || c.arch)) return null; // nothing worth keeping
    const list = getBackups(), b = { at: Date.now(), why, learned: cards.filter((c) => c.step >= 0).length, cards: snap, log, prefs: prefs() };
    list.unshift(b);
    const daily = list.filter((x) => x.why === "daily").slice(0, 7), other = list.filter((x) => x.why !== "daily").slice(0, 5);
    const keep = list.filter((x) => daily.includes(x) || other.includes(x));
    for (let n = keep.length; n > 0; n--) {
      try { localStorage.setItem(bk(), pack(keep.slice(0, n))); return b; } catch { /* storage full: drop the oldest */ }
    }
    return null;
  }
  function dailyBackup() {
    const last = getBackups().find((x) => x.why === "daily");
    if (!last || Date.now() - last.at > 20 * 3600 * 1000) makeBackup("daily");
  }
  const restoreBackup = (b) => { applyBackup(b); newEpoch(); return persist(); };
  function applyBackup(b) {
    b = { ...b, cards: renameLessons(b.cards) };
    // Backups may be older than a rewording of the cards, so fall back to the key without the German text.
    const byId = new Map(b.cards.map((c) => [c.id, c])), byKey = new Map(b.cards.map((c) => [cardKey(c.id), c]));
    const have = new Set(cards.map((c) => cardKey(c.id)));
    for (const c of cards) {
      const s = byId.get(c.id) || byKey.get(cardKey(c.id));
      if (s) { for (const k of PROG) delete c[k]; Object.assign(c, c.src === "user" ? (s.id === c.id ? s : { ...s, id: c.id, t: c.t, n: c.n, note: c.note }) : Object.fromEntries(Object.entries(s).filter(([k]) => k !== "id"))); }
      else if (!(c.src === "user" && (c.created || 0) > b.at)) Object.assign(c, { step: -1, due: null, lapses: 0, reps: 0, history: [], last: 0, arch: false, top: 0, retired: 0, first: 0 });
      if (c.step == null) c.step = -1;
    }
    for (const s of b.cards) if (s.src === "user" && !have.has(cardKey(s.id))) cards.push({ ...s });
    log = JSON.parse(JSON.stringify(b.log || {}));
    stampFirst();
  }
  // A file outside the app is the only copy that survives when the device deletes the app's storage:
  // the browser always drops everything of a site at once, cards and backups alike.
  const FILE_EVERY = 7 * SRS.DAY, FILE_LATER = 2 * SRS.DAY, FILE_MIN = 20;
  const learnedCount = (list = cards) => list.filter((c) => (c.step ?? -1) >= 0 && !c.hidden).length;
  const fileSavedAt = () => (S.fileSaved || {})[L.id] || 0;
  const fileDue = () => !cloudGood() && learnedCount() >= FILE_MIN && Date.now() - fileSavedAt() > FILE_EVERY && Date.now() > (S.fileLater || 0);
  // Resolves to true once the file was handed over. Call it inside a tap, the share sheet needs that.
  async function saveFile() {
    const data = { app: "vocab", version: 1, lang: L.id, exported: new Date().toISOString(), decks: S.decks, cards, log };
    const file = new File([JSON.stringify(data)], `vokabeln-${L.id}-${dayKey()}.json`, { type: "application/json" });
    let shared = false;
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); shared = true; }
      catch (e) { if (e.name === "AbortError") return false; } // closed the share sheet; other errors: download instead
    }
    if (!shared) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file); a.download = file.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    S.fileSaved = { ...S.fileSaved, [L.id]: Date.now() }; saveSettings();
    return true;
  }
  // ---------- sync between devices, also the online backup ----------
  // Talks to GitHub and merges in cloud.js. The key stays in localStorage on this device: it is in no export and
  // no backup.
  const CLOUDKEY = "vocab:cloud", CLOUD_REPO = "vokabeln-sicherung", CLOUD_WAIT = 45000, CLOUD_GAP = 20000, CLOUD_QUIET = 3 * SRS.DAY;
  // Settings that are the same on all devices. Never add the API key here. Sound, typing or flipping and the
  // direction are up to each device.
  const SHARED = ["decks", "vTenses", "vVos", "newPerDay", "verbGoal", "region", "newMix", "gapDaily", "vMode", "vRefl", "goalYear", "off"];
  const Cloud = CLOUD.create({
    read() { try { return JSON.parse(localStorage.getItem(CLOUDKEY)); } catch { return null; } },
    write(cfg) { if (cfg) write(CLOUDKEY, cfg); else localStorage.removeItem(CLOUDKEY); },
    lang: () => L.id,
    payload: cloudState,
    base: () => base,
    setBase(patch) { base = { ...base, ...patch }; return Store.save(); },
    align: alignCards,
    apply: applyCloud,
    changed: () => showCloud(),
  });
  // Reset or restored on purpose: this state counts on the other devices too, instead of being merged with theirs.
  function newEpoch() { if (base.sha) base = { ...base, epoch: Date.now() }; }
  // An older version can't conjugate the tenses it doesn't know. They are left out; addNew puts them back from "off".
  const sharedSettings = () => ({ ...Object.fromEntries(SHARED.map((k) => [k, S[k]])), vTenses: S.vTenses.filter((t) => !NEW_TENSES.includes(t)) });
  // Every card that differs in any way from the supplied word lists, in full; the rest comes with the app.
  function cloudState() {
    const listed = new Map(), add = (id, d, tags) => listed.set(id, [d.t, d.n, d.pos || "", d.g || "", d.note || "", d.ex || "", d.exN || "", tags].join("\n"));
    L.deck.forEach((d) => add("d:" + d.t + "|" + d.n, d, ""));
    (L.topics || []).forEach((tp) => tp.words.forEach((d) => add("t:" + tp.id + ":" + d.t + "|" + d.n, d, tp.id)));
    const plain = new Set(["id", "src", "deck", "order", "tags", "t", "n", "pos", "g", "note", "ex", "exN", "step", "due", "created"]);
    const untouched = (c) => c.src === "deck" && (c.step ?? -1) < 0 && !Object.entries(c).some(([k, v]) => !plain.has(k) && (Array.isArray(v) ? v.length : v)) &&
      listed.get(c.id) === [c.t, c.n, c.pos || "", c.g || "", c.note || "", c.ex || "", c.exN || "", (c.tags || []).join()].join("\n");
    return { app: "vocab", version: 1, lang: L.id, cards: cards.filter((c) => !untouched(c)), log, settings: sharedSettings(), verbs: verbStats(), epoch: base.epoch || 0 };
  }
  // Cards from a device with an older or newer word list: matched without the German text, but only if the id is
  // really unknown here. They get the id and the text they have on this device.
  function alignCards(state) {
    state = { ...state, cards: renameLessons(state.cards) };
    if (state.settings) {
      const s = state.settings = { ...state.settings };
      for (const k of ["decks", "off"]) if (s[k]) s[k] = lessonIds(s[k]);
    }
    const here = new Set(cards.map((c) => c.id)), there = new Set(state.cards.map((c) => c.id));
    const free = new Map(cards.filter((c) => !there.has(c.id) && c.id.includes("|")).map((c) => [cardKey(c.id), c]));
    return { ...state, cards: state.cards.map((s) => {
      const c = !here.has(s.id) && s.id.includes("|") && free.get(cardKey(s.id));
      return c ? { ...s, id: c.id, ...(s.exMine ? {} : { t: c.t, n: c.n, pos: c.pos, g: c.g, note: c.note, ex: c.ex, exN: c.exN }) } : s;
    }) };
  }
  // Makes this device hold exactly the given state. Cards are changed in place, a running round keeps using them.
  function applyCloud(state, patch) {
    if (S.lang !== L.id) return Promise.resolve(false); // the language is being switched right now
    const learned = learnedCount(), next = new Map(state.cards.map((c) => [c.id, c])), touched = new Set(cloudState().cards.map((c) => c.id));
    const fill = (c, s) => { for (const k of Object.keys(c)) if (!(k in s)) delete c[k]; Object.assign(c, JSON.parse(JSON.stringify(s))); };
    cards = cards.filter((c) => {
      const s = next.get(c.id);
      if (s) { next.delete(c.id); if (!CLOUD.same(s, c)) fill(c, s); return true; }
      if (c.src === "user") return false; // deleted on another device
      if (touched.has(c.id)) { for (const k of [...PROG, "hidden"]) delete c[k]; c.step = -1; c.due = null; }
      return true;
    });
    for (const s of next.values()) cards.push(JSON.parse(JSON.stringify(s)));
    // Theme words that are among your own words are not learned twice (as in load()).
    const mine = new Set(cards.filter((c) => c.src === "user" && !c.hidden).map((c) => bareT(c.t))), came = new Set(state.cards.map((c) => c.id));
    cards = cards.filter((c) => !(c.deck && !came.has(c.id) && mine.has(bareT(c.t))));
    log = JSON.parse(JSON.stringify(state.log || {}));
    if (state.settings) { for (const k of SHARED) if (state.settings[k] !== undefined) S[k] = state.settings[k]; addNew(); write(SKEY, S); }
    write(vk(), state.verbs || {});
    stampFirst(); dedupe();
    base = { ...base, ...patch, epoch: state.epoch || 0 };
    // Words already done on the other device are not asked again in the round that is open here.
    if (sess && !sess.practice) {
      const left = sess.queue.filter((id, i) => { const c = cardById(id); return !i || sess.requeued[id] || (c && !c.hidden && !c.arch && ((c.step ?? -1) < 0 || SRS.isDue(c))); });
      sess.total -= sess.queue.length - left.length; sess.queue = left;
    }
    const saved = Store.save();
    if (learnedCount() !== learned) toast(T.cloudGot(learnedCount()));
    if (view === "home" || view === "topics" || (view === "stats" && !document.getElementById("sheet"))) render();
    return saved;
  }
  // When to sync: at start and whenever the app comes back to the front (the other device may have been used), soon
  // after a change, at the end of a round, and when the app is put away.
  let cloudAt = 0, cloudDirty = false, cloudTimer = 0;
  async function syncCloud() {
    if (!L || !cards || !Cloud.on) return;
    clearTimeout(cloudTimer); cloudTimer = 0; cloudAt = Date.now(); cloudDirty = false;
    const r = await Cloud.sync();
    if (r.code === "error") cloudDirty = true; // tried again with the next occasion
    return r;
  }
  // Several changes shortly after each other go up together.
  function touchCloud() {
    if (!L || cloudTimer) return;
    cloudDirty = true; cloudTimer = setTimeout(syncCloud, CLOUD_WAIT);
  }
  const checkCloud = () => { if (!document.hidden && Date.now() - cloudAt > CLOUD_GAP) syncCloud(); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkCloud(); else if (cloudDirty) syncCloud(); });
  window.addEventListener("pageshow", checkCloud);
  window.addEventListener("online", checkCloud);
  const cloudGood = () => Cloud.on && ["ok", ""].includes(Cloud.state.code);
  // On the home screen: one line, or a box if the connection is broken or there was no sync for days.
  function cloudBox() {
    const s = Cloud.state;
    if (!Cloud.on) return learnedCount() ? "" : `<button class="btn small" data-go="settings">${T.cloudHint}</button>`;
    if (s.code === "error" && (!["offline", "later", "conflict"].includes(s.why) || Date.now() - s.last > CLOUD_QUIET))
      return `<section class="panel" role="status"><b>${T.cloudFail}</b><div class="small">${T.cloudErr[s.why]}${s.last ? " " + T.cloudLast(esc(fmtWhen(s.last))) : ""}</div><button class="btn small" data-go="settings">${T.settings}</button></section>`;
    return `<div class="small" role="status" style="text-align:center">${s.code === "error" ? T.cloudAway : s.code ? T.cloudDone : T.cloudRuns}</div>`;
  }
  function cloudPanel() {
    const s = Cloud.state, owner = location.hostname.endsWith(".github.io") ? location.hostname.split(".")[0] : "";
    const link = (href, text) => `<a class="btn small linkbtn" href="${href}" target="_blank" rel="noopener">${text}</a>`;
    if (!Cloud.on) return `<b>${T.cloud}</b><div class="small">${T.cloudWhy}</div>
      ${link(`https://github.com/new?name=${CLOUD_REPO}&visibility=private`, T.cloudStep1)}<div class="small">${T.cloudStep1Why}</div>
      ${link(`https://github.com/settings/personal-access-tokens/new?name=${CLOUD_REPO}&expires_in=none&contents=write`, T.cloudStep2)}<div class="small">${T.cloudStep2Why(CLOUD_REPO)}</div>
      <div class="field"><label for="ckey">${T.cloudKey}</label><input id="ckey" class="input soft" type="password" autocomplete="off" placeholder="github_pat_…"></div>
      <div class="field"><label for="crepo">${T.cloudRepo}</label><input id="crepo" class="input soft" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(owner && owner + "/" + CLOUD_REPO)}"></div>
      <button class="btn small primary" data-cloud="connect">${T.cloudConnect}</button>`;
    const text = { ok: () => T.cloudOk(esc(fmtWhen(s.at)), s.learned), empty: () => T.cloudEmpty, error: () => T.cloudErr[s.why] + (s.last ? " " + T.cloudLast(esc(fmtWhen(s.last))) : "") }[s.code];
    return `<b>${T.cloud}</b><div class="small" role="status">${text ? text() : T.cloudBusy}</div>
      <div class="row"><button class="btn small grow" data-cloud="now">${T.cloudNow}</button><button class="btn small grow" data-cloud="old">${T.cloudOld}</button></div>
      <div class="list" id="cold" hidden></div>
      <button class="btn small" data-cloud="off">${T.cloudOff}</button>`;
  }
  // Redraws only its own part, so a running round or an open field is never disturbed.
  function showCloud() {
    const box = document.getElementById("cloud"); if (!box) return;
    box.innerHTML = view === "home" ? cloudBox() : cloudPanel();
  }
  $app.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-cloud]"); if (!b) return;
    const busy = () => { b.disabled = true; b.textContent = T.cloudBusy; };
    const act = b.dataset.cloud;
    if (act === "connect") {
      const token = document.getElementById("ckey").value.trim(), repo = document.getElementById("crepo").value.trim();
      if (!token || !/^[\w.-]+\/[\w.-]+$/.test(repo)) return toast(T.cloudBad);
      busy(); const r = await Cloud.connect(repo, token);
      // Not usable like this: show the fields again with the reason, instead of staying half connected.
      if (r.code === "error" && !["offline", "later"].includes(r.why)) {
        Cloud.disconnect(); toast(T.cloudErr[r.why]);
        const k = document.getElementById("ckey"); if (k) { k.value = token; document.getElementById("crepo").value = repo; }
      }
    } else if (act === "now") { busy(); await syncCloud(); showCloud(); }
    else if (act === "off") { if (confirm(T.cloudOffAsk)) Cloud.disconnect(); }
    else if (act === "version") {
      if (!confirm(`${T.cloudOldAsk(fmtWhen(+b.dataset.at), b.dataset.n)} ${T.cloudAll}`)) return;
      busy(); makeBackup("restore");
      try { await Cloud.restore(b.dataset.commit); } catch (err) { toast(T.cloudErr[err.code] || T.cloudErr.later); if (!err.code) console.error(err); }
      showCloud();
    }
    else if (act === "old") {
      const list = document.getElementById("cold"); b.disabled = true;
      try {
        const vs = await Cloud.versions();
        list.innerHTML = vs.map((v) => `<div class="item"><span>${esc(fmtWhen(v.at))}<br><span class="small">${T.bkLearned(v.learned)}</span></span><button class="btn small" style="flex:none" data-cloud="version" data-commit="${esc(v.commit)}" data-at="${v.at}" data-n="${v.learned}">${T.restore}</button></div>`).join("") || `<div class="empty small">${T.cloudNone}</div>`;
        list.hidden = false;
      } catch (err) { toast(T.cloudErr[err.code] || T.cloudErr.later); }
      b.disabled = false;
    }
  });
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const todayLog = () => (log[dayKey()] ||= { n: 0, ok: 0, intro: 0, verbs: 0 });

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = {
    x: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/></svg>',
    plus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--accent)" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--n)" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    list: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--m)" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    flip: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>',
    muted: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5zM16 9l6 6M22 9l-6 6"/></svg>',
    speaker: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    verb: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" style="stroke:var(--f)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M4 12h16M4 17h7"/><path d="M17 4l3 3-3 3"/></svg>',
    tag: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--f)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--f)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>',
  };
  const articleOf = (g) => L.target.articles[g] || "";
  // Feminine words with a stressed a at the start take "el" (el agua), plural-only words "los"/"las".
  const isElFem = (w) => { const [a, more] = w.toLowerCase().split(" "); return (L.elFem || []).includes(a) && !(more && a === "alta"); };
  const articleFor = (g, w) => g === "f" && isElFem(w) ? articleOf("m") : g && (L.pluralOnly || []).includes(w) ? { m: "los", f: "las" }[g] : articleOf(g);
  const genderFromArticle = (a) => {
    a = a.toLowerCase();
    for (const [g, art] of Object.entries(L.target.articles)) if (art === a) return g;
    return { un: "m", una: "f", ein: "m", eine: "f" }[a] || "";
  };
  // Shows "el perro" with the article coloured by gender.
  function fmtTarget(c) {
    const parts = c.t.split(" ");
    if (c.g && parts.length > 1 && L.target.articleWords.includes(parts[0].toLowerCase()))
      return `<span class="art-${c.g}">${esc(parts[0])}</span> ${esc(parts.slice(1).join(" "))}`;
    return esc(c.t);
  }
  function genderTag(g) { return g ? `<span class="tag ${g}">${{ m: T.masc, f: T.fem, n: T.neut }[g]}</span>` : ""; }
  // Sound on/off button (shown on home, in study and in the verb trainer); remembered.
  const muteBtn = () => `<button class="icon-btn mute-btn" aria-pressed="${!!S.mute}" aria-label="${S.mute ? T.soundOn : T.soundOff}" title="${S.mute ? T.soundOn : T.soundOff}">${S.mute ? icon.muted : icon.speaker}</button>`;
  document.documentElement.classList.toggle("muted", !!S.mute);
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".mute-btn"); if (!b) return;
    S.mute = !S.mute; saveSettings();
    if (S.mute) { Recordings.release(); if ("speechSynthesis" in window) speechSynthesis.cancel(); }
    document.documentElement.classList.toggle("muted", !!S.mute);
    document.querySelectorAll(".mute-btn").forEach((x) => (x.outerHTML = muteBtn()));
    toast(S.mute ? T.mutedToast : T.soundToast);
  });
  // While practising, every tap and key keeps the sound output ready, so that it already runs when a word is read aloud.
  for (const type of ["touchend", "click", "keydown"])
    document.addEventListener(type, () => { if (!S.mute && ["study", "verbs", "grammar"].includes(view)) try { Recordings.wake(); } catch { /* no sound output */ } }, { capture: true, passive: true });
  // Reads a text aloud: the recording if there is one (Spanish only), otherwise the voice of the device.
  function speak(text, lang) {
    if (S.mute) return;
    text = text.replace(/\s*\/\s*/g, ", "); // "alguno / alguna": a short pause, not a spoken slash
    if (!lang.startsWith("es") || !Recordings.has(text)) { Recordings.stop(); speakDevice(text, lang); return; }
    if ("speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending)) { speech = null; speechSynthesis.cancel(); }
    Recordings.play(text, () => speakDevice(text, lang));
  }
  // The voice of the device. iOS Safari needs care: it drops an utterance queued right after cancel(),
  // getVoices() lists voices that are not installed (choosing one stays silent), and the synthesizer
  // can stay paused after the app was in the background.
  let speech = null; // current utterance; the reference also keeps it from being garbage-collected
  function speakDevice(text, lang) {
    if (S.mute) return;
    const synth = window.speechSynthesis;
    if (!synth) { toast(T.noSpeech); return; }
    const say = (retry) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = 0.9;
      // First let the system pick its voice for the language; only name one if that did not work.
      if (retry) {
        const tag = (v) => (v.lang || "").replace("_", "-").toLowerCase();
        const vs = synth.getVoices().filter((v) => tag(v).startsWith(lang.slice(0, 2)));
        const v = vs.find((v) => v.localService && tag(v) === lang.toLowerCase()) || vs[0];
        if (v) u.voice = v;
      }
      speech = u;
      const failed = () => {
        clearTimeout(timer);
        if (speech !== u) return; // replaced by a newer text or switched off
        speech = null;
        if (S.mute) return;
        if (retry) { synth.cancel(); toast(T.noSpeech); } else restart(true);
      };
      const timer = setTimeout(failed, 2500);
      u.onstart = () => clearTimeout(timer);
      u.onend = () => { clearTimeout(timer); if (speech === u) speech = null; };
      u.onerror = failed;
      if (synth.paused) synth.resume();
      synth.speak(u);
    };
    const restart = (retry) => {
      const mark = speech = {};
      synth.cancel();
      setTimeout(() => { if (speech === mark && !S.mute) say(retry); }, 80);
    };
    // Without anything to stop, speak at once: iOS only allows the first sound directly inside a tap.
    if (synth.speaking || synth.pending) restart(false); else say(false);
  }
  function toast(msg) {
    const d = document.createElement("div");
    d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 2600);
  }
  // A toast with a button (e.g. Undo) that stays a little longer.
  function actionToast(msg, label, fn, ms = 10000) {
    document.querySelectorAll(".toast.act").forEach((x) => x.remove());
    const d = document.createElement("div");
    d.className = "toast act"; d.setAttribute("role", "status");
    d.innerHTML = `<span>${esc(msg)}</span><button type="button">${esc(label)}</button>`;
    d.querySelector("button").onclick = () => { d.remove(); fn(); };
    document.body.appendChild(d);
    setTimeout(() => d.remove(), ms);
  }
  const fmtDay = (t) => new Date(t).toLocaleDateString(L.ui === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  const fmtWhen = (t) => new Date(t).toLocaleString(L.ui === "de" ? "de-DE" : "en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const daysUntil = (due) => SRS.daysUntil(due);

  // ---------- stats ----------
  function streak() {
    let n = 0; const d = new Date();
    if (!(log[dayKey(d)] && log[dayKey(d)].n)) d.setDate(d.getDate() - 1);
    while (log[dayKey(d)] && log[dayKey(d)].n) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function dueCards() { return cards.filter((c) => !c.hidden && !c.arch && SRS.isDue(c)).sort((a, b) => a.due - b.due || (a.last || 0) - (b.last || 0)); }
  const deckOn = (c) => S.decks.includes(c.deck || "top200");
  // Phones: while the answer field has the keyboard open, fit the screen into the visible area
  // above the keyboard, so the question stays in view instead of scrolling away.
  (function keepQuestionVisible() {
    const vv = window.visualViewport; if (!vv) return;
    const root = document.documentElement;
    function update() {
      const a = document.activeElement;
      const typing = !!a && ["ans", "vans", "copy"].includes(a.id);
      const kb = typing && vv.height < root.clientHeight - 80;
      root.classList.toggle("kb", kb);
      if (kb) {
        root.style.setProperty("--vvh", vv.height + "px");
        root.style.setProperty("--vvtop", vv.offsetTop + "px");
        if (window.scrollY) window.scrollTo(0, 0);
      }
    }
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    document.addEventListener("focusin", () => setTimeout(update, 60));
    document.addEventListener("focusout", () => setTimeout(update, 60));
  })();
  // Nouns with one clear gender get a light tint (blue = el, red = la). Words that can be
  // both (el/la estudiante, el/la policía, -ista) stay neutral.
  const COMMON = new Set(["estudiante", "artista", "periodista", "policía", "guía", "joven", "testigo", "agente", "cantante", "paciente", "turista", "colega",
    "modelo", "líder", "intérprete", "representante", "atleta", "pianista", "dentista", "taxista", "deportista", "adolescente", "cónyuge", "pariente", "huésped", "cómplice", "rehén", "mártir", "astronauta", "guardia", "detective", "chef", "bebé", "criminal", "habitante", "residente", "comerciante", "asistente", "gerente", "estudiante", "aspirante", "compatriota", "homicida", "suicida", "radical"]);
  function gClass(c) {
    if (c.pos !== "n" || !["m", "f"].includes(c.g) || c.t.includes("/")) return "";
    const [, w] = stripArt(c.t, L.target.articleWords);
    const head = w.split(" ")[0].toLowerCase();
    if (COMMON.has(head) || /ista$/.test(head)) return "";
    if (cards.some((o) => o !== c && o.pos === "n" && o.g && o.g !== c.g && stripArt(o.t, L.target.articleWords)[1].toLowerCase() === w.toLowerCase())) return "";
    return "tint-" + c.g;
  }
  // Background of a card. Words you got wrong in their last reviews stand out: blue or red for nouns,
  // golden yellow for everything else (and for nouns that can be both), in three strengths that fade
  // again as you get better (SRS.level). A noun asked in your own language
  // stays plain, because the colour would give the article away.
  function cardClass(c, asked = false) {
    const level = SRS.level(c), noun = c.pos === "n" || !!c.g;
    if (asked && noun) return "";
    const tint = gClass(c);
    return level ? `${tint || "tint-gold"} often lv${level}` : tint;
  }
  let lastTags = [], wordTag = "";
  // A typed tag name becomes the id of the theme deck with that name, otherwise the name itself.
  function tagId(name) {
    const tp = (L.topics || []).find((t) => t.id === name || t.name.toLowerCase() === name.toLowerCase());
    return tp ? tp.id : name;
  }
  // Topics with a "group" (the podcast lessons) are too many for the lists of themes. They have their own section
  // under "Themen", and their new words stay out of the way until they are learned or put in the plan.
  const lessonOf = (id) => (/^podp?\d/.test(id || "") && (L.topics || []).find((t) => t.group && t.id === id)) || null;
  const shelved = (c) => c.step < 0 && !c.boost && !S.decks.includes(c.deck) && !!lessonOf(c.deck);
  // Names of all themes and tags: theme decks first, then your own tags. Without the lessons if they are to be picked from.
  function allTags(pick = false) {
    const out = new Map((L.topics || []).filter((t) => !pick || !t.group).map((t) => [t.id, t.name]));
    for (const c of cards) for (const t of c.tags || []) if (!out.has(t) && !(pick && lessonOf(t))) out.set(t, t);
    return out;
  }
  const hasTag = (c, t) => !c.hidden && ((c.tags || []).includes(t) || (c.deck || (c.src === "deck" ? "top200" : "")) === t);
  // The plan is S.decks in priority order. "_own" stands for your own words: at the top they all
  // come first every day (outside the daily limit), further down they count like a theme deck.
  const OWN = "_own";
  function planIds() { if (!S.decks.includes(OWN)) S.decks = [OWN, ...S.decks]; return S.decks; }
  const ownFirst = () => planIds()[0] === OWN;
  function newQueue() {
    const ids = planIds(), groups = new Map(ids.map((id) => [id, []]));
    for (const c of cards) {
      if (c.hidden || c.arch || c.step >= 0) continue;
      const g = groups.get(c.src === "user" ? OWN : c.src === "deck" ? c.deck || "top200" : null);
      if (g) g.push(c);
    }
    for (const [k, g] of groups) g.sort(k === OWN ? (a, b) => (a.created || 0) - (b.created || 0) : (a, b) => (a.order ?? 0) - (b.order ?? 0));
    const boosted = cards.filter((c) => c.boost && !c.hidden && !c.arch && c.step < 0).sort((a, b) => a.boost - b.boost);
    const isB = new Set(boosted);
    for (const g of groups.values()) for (let i = g.length - 1; i >= 0; i--) if (isB.has(g[i])) g.splice(i, 1);
    const head = [...boosted, ...(ownFirst() ? groups.get(OWN) : [])];
    const rest = ids.filter((id) => !(id === OWN && ownFirst())).map((id) => groups.get(id)).filter((g) => g.length);
    let tail = [];
    if (S.newMix) { // take one word from each deck in turn
      for (let i = 0; rest.some((g) => i < g.length); i++) for (const g of rest) if (i < g.length) tail.push(g[i]);
    } else tail = rest.flat();
    return [head, tail];
  }
  function newCards() {
    startGoalYear(); // the app may have stayed open over New Year
    const [head, tail] = newQueue(), left = Math.max(0, S.newPerDay - todayLog().intro);
    return [...head, ...tail.slice(0, left)];
  }

  // ---------- router ----------
  const VERSION = 68; // shown in the settings; keep it the same as CACHE in sw.js
  let view = "home", updatePending = false, shownDay = "";
  function go(v, arg) {
    if (v === "verbs" && view !== "verbs") vs = null;
    if (v === "grammar") gs = null;
    if (v === "home") Recordings.release(); // music of other apps may go on
    if (updatePending && v === "home") return reload(); document.querySelectorAll(".toast:not(.act)").forEach((t) => t.remove()); view = v; window.scrollTo(0, 0); render(arg); }
  function render(arg) {
    shownDay = dayKey();
    if (cloudDirty && ["home", "done"].includes(view)) syncCloud(); else if (view === "home" || view === "settings") checkCloud();
    ({ topics: renderTopics, verbs: renderVerbs, grammar: renderGrammar, home: renderHome, study: renderStudy, add: renderAdd, words: renderWords, stats: renderStats, settings: renderSettings, done: renderDone }[view])(arg);
  }
  // The phone keeps the app open in the background: once a new day has begun, show its words and numbers.
  // Study rounds and screens with input stay untouched; the home screen is drawn afresh after them anyway.
  function checkNewDay() {
    if (!shownDay || document.hidden || shownDay === dayKey()) return;
    dailyBackup();
    if (view === "home" || view === "done") go("home");
    else if (view === "stats" && !document.getElementById("sheet")) render();
  }
  document.addEventListener("visibilitychange", checkNewDay);
  window.addEventListener("pageshow", checkNewDay);
  window.addEventListener("focus", checkNewDay);
  setInterval(checkNewDay, 30000);
  $app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(b.dataset.go);
  });

  // ---------- goals of the day ----------
  const hasVerbs = () => !!window.VERBS && L.target.code === "es";
  const verbsLeft = () => (hasVerbs() ? Math.max(0, (S.verbGoal ?? 0) - (todayLog().verbs || 0)) : 0);
  // New words, verb forms and reviews together: how much of the goal is done today. Each part counts up to
  // its full number only, so extra words don't make up for missing reviews.
  function dayGoal() {
    const words = cards.filter((c) => !c.hidden && SRS.metToday(c)).length, open = dueCards(), isOpen = new Set(open);
    const reviews = cards.filter((c) => !c.hidden && !isOpen.has(c) && SRS.reviewedToday(c)).length;
    // With fewer new words left in the learning plan than the goal, the goal is what is left.
    const wordGoal = Math.min(S.newPerDay, words + newCards().length), verbGoal = hasVerbs() ? S.verbGoal ?? 0 : 0;
    return { done: Math.min(words, wordGoal) + verbGoal - verbsLeft() + reviews, goal: wordGoal + verbGoal + reviews + open.length };
  }
  function goalBar() {
    const { done, goal } = dayGoal(), full = done >= goal, text = T.goalOf(done, goal);
    if (!goal) return "";
    return `<div class="daygoal" id="daygoal"><div class="row between"><b>${T.dayGoal}</b><span class="${full ? "reached" : "small"}">${text}${full ? " ✓" : ""}</span></div>
      <div class="bar" role="progressbar" aria-label="${T.dayGoal}" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${done}" aria-valuetext="${text}"><div style="width:${(done / goal) * 100}%"></div></div></div>`;
  }

  // ---------- home ----------
  function renderHome() {
    const due = dueCards().length, nw = newCards().length, total = due + nw, verbs = verbsLeft();
    const mins = Math.max(1, Math.round((total + verbs) * 0.25));
    const dirs = [["n2t", T.dirN2T(L.native.name, L.target.name)], ["t2n", T.dirN2T(L.target.name, L.native.name)], ["mix", T.dirMix]];
    $app.innerHTML = `
      <div class="row between"><h1>${esc(T.hello)}</h1><span class="row" style="gap:6px">${muteBtn()}<span class="pill streak">${icon.flame} ${T.days(streak())}</span></span></div>
      <section class="panel" aria-label="${T.today}">
        ${total + verbs ? `<div class="row between"><div class="label">${T.stillToday}</div><span class="small" id="left">${T.minsLeft(mins)}</span></div>
        <div class="stats3">
          <div><div class="big">${nw}</div><div class="small">${T.newWords}</div></div>
          ${hasVerbs() ? `<div><div class="big">${verbs}</div><div class="small">${T.verbForms}</div></div>` : ""}
          <div><div class="big">${due}</div><div class="small">${T.due}</div></div>
        </div>` : `<div class="label">${T.today}</div>`}
        ${goalBar()}
        ${total ? `<button class="btn primary" id="start">${T.start}</button>` : `<div class="small" style="font-weight:600;color:var(--good)">${verbs ? T.cardsDone : T.nothing} ✓</div>${verbs ? `<button class="btn primary" data-go="verbs" id="verbsleft">${T.verbsLeft(verbs)}</button>` : ""}${doneHint()}${moreButtons(verbs)}`}
      </section>
      <div id="cloud" class="col">${cloudBox()}</div>
      ${fileDue() ? `<section class="panel" id="filebox"><b>${T.fileTitle}</b><div class="small">${T.fileWhy(learnedCount())}</div>
        <div class="row"><button class="btn small grow" id="flater">${T.fileLater}</button><button class="btn small primary grow" id="fsave">${T.fileSave}</button></div></section>` : ""}
      <div class="tiles">
        ${hasVerbs() ? `<button class="tile" data-go="verbs" style="grid-column: span 2; flex-direction: row; align-items: center; justify-content: flex-start; gap: 14px">${icon.verb}<span class="col" style="gap:2px">${T.verbs}<span class="small" style="font-weight:400">${T.verbsSub}</span></span></button>` : ""}
        ${L.grammar ? `<button class="tile" data-go="grammar">${icon.book}${T.grammar}</button>` : ""}
        <button class="tile" data-go="add">${icon.plus}${T.addWord}</button>
        <button class="tile" data-go="stats">${icon.chart}${T.progress}</button>
        <button class="tile" data-go="words">${icon.list}${T.words}</button>
        <button class="tile" data-go="topics">${icon.tag}${T.topics}</button>
        <button class="tile" data-go="settings">${icon.gear}${T.settings}</button>
      </div>
      <div class="col">
        <div class="label">${T.mode}</div>
        <div class="chips">
          <button class="chip" data-mode="type" aria-pressed="${S.mode === "type"}">${T.typeMode}</button>
          <button class="chip" data-mode="flip" aria-pressed="${S.mode === "flip"}">${T.flipMode}</button>
        </div>
        <div class="chips">${dirs.map(([k, l]) => `<button class="chip" data-dir="${k}" aria-pressed="${S.dir === k}">${esc(l)}</button>`).join("")}</div>
      </div>
    `;
    const st = document.getElementById("start");
    if (st) st.onclick = () => startSession();
    if (document.getElementById("filebox")) {
      document.getElementById("flater").onclick = () => { S.fileLater = Date.now() + FILE_LATER; saveSettings(); renderHome(); };
      document.getElementById("fsave").onclick = async () => { if (await saveFile() && view === "home") renderHome(); };
    }
    bindMore();
    $app.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { S.mode = b.dataset.mode; saveSettings(); renderHome(); }));
    $app.querySelectorAll("[data-dir]").forEach((b) => (b.onclick = () => { S.dir = b.dataset.dir; saveSettings(); renderHome(); }));
  }

  // ---------- keep going after a session ----------
  const MORE = 10;
  function moreNew() { const [head, tail] = newQueue(); return [...head, ...tail].slice(0, MORE); }
  function freePool() {
    const learned = cards.filter((c) => !c.hidden && !c.arch && c.step >= 0);
    // Weakest first: low step and many mistakes, then shuffle a little.
    return learned.map((c) => [c, c.step - (c.lapses || 0) + Math.random() * 2]).sort((a, b) => a[1] - b[1]).slice(0, 20).map((x) => x[0]);
  }
  // Why there is nothing today, and what tomorrow brings.
  function doneHint() {
    const [head, tail] = newQueue(), plan = planIds().filter((d) => d !== OWN);
    if (!head.length && !tail.length) {
      const msg = plan.length ? T.planDone : T.noPlan;
      return `<div class="small">${msg}</div><button class="btn small" data-go="topics">${T.topics}</button>`;
    }
    const dueTmrw = cards.filter((c) => !c.hidden && !c.arch && c.step >= 0 && c.due && daysUntil(c.due) <= 1).length;
    const newTmrw = head.length + Math.min(S.newPerDay, tail.length);
    const intro = todayLog().intro;
    return `<div class="small">${intro && tail.length ? T.limitHit(intro) + " " : ""}${T.tomorrow(newTmrw, dueTmrw)}</div>`;
  }
  // Adding a word you already have: offer to pull that card into the next round right away.
  function showDup(c) {
    document.getElementById("dupbox")?.remove();
    const box = document.createElement("section");
    box.id = "dupbox"; box.className = "panel"; box.setAttribute("role", "status");
    const where = c.src === "deck" ? (c.deck && c.deck !== "top200" ? allTags().get(c.deck) || c.deck : L.deckName) : T.ownWords;
    const state = c.arch ? T.dupArch : c.step < 0 ? T.dupNew : T.dupLearning;
    box.innerHTML = `<b>${T.exists}</b><div><span style="font-weight:600">${esc(c.t)}</span> – ${esc(c.n)}</div>
      <div class="small">${esc(where)} · ${state}</div>
      <button class="btn primary" id="duplearn">${T.learnNow}</button>`;
    document.getElementById("f").after(box);
    box.scrollIntoView({ block: "nearest" });
    document.getElementById("duplearn").onclick = () => {
      c.arch = false; c.boost = Date.now();
      if (c.step >= 0) c.due = SRS.today(); // already learning: due now
      persist(); box.remove(); toast(T.dupQueued);
    };
  }
  function moreButtons(plain) { // plain: another button is the main one
    const nn = moreNew().length, fp = freePool().length;
    return `<div class="col">${nn ? `<button class="btn ${plain ? "" : "primary"}" id="morenew">${T.moreNew(nn)}</button>` : ""}
      ${fp ? `<button class="btn" id="freeprac">${T.freePractice}</button><div class="small">${T.freeHint}</div>` : ""}</div>`;
  }
  function bindMore() {
    const a = document.getElementById("morenew"), b = document.getElementById("freeprac");
    if (a) a.onclick = () => startSession(moreNew().map((c) => c.id));
    if (b) b.onclick = () => startSession(freePool().map((c) => c.id), "free");
  }

  // ---------- study session ----------
  let sess = null;
  function startSession(list, practice = false, gaps = false) {
    let queue;
    if (list) queue = list.slice();
    else {
      // Words you just added or asked for with "learn now" (boost) open the round.
      const allDue = dueCards(), allNew = newCards();
      queue = [...allNew, ...allDue].filter((c) => c.boost).sort((a, b) => a.boost - b.boost).map((c) => c.id);
      const due = allDue.filter((c) => !c.boost), nw = allNew.filter((c) => !c.boost);
      // Mix new words in between reviews so a session never starts with a wall of new cards.
      const gap = nw.length ? Math.max(1, Math.floor(due.length / nw.length)) : 0;
      let i = 0;
      for (const c of due) { queue.push(c.id); if (nw.length && ++i % gap === 0 && nw.length) queue.push(nw.shift().id); }
      nw.forEach((c) => queue.push(c.id));
    }
    queue = queue.map((x) => (typeof x === "string" ? x : x.id));
    if (!queue.length) return;
    sess = { queue, total: queue.length, done: 0, ok: 0, answered: 0, practice, gaps, requeued: {} };
    go("study");
  }
  const cardById = (id) => cards.find((c) => c.id === id);
  function direction(c) {
    if (S.dir === "mix") return (c.id.length + (c.reps || 0)) % 2 ? "n2t" : "t2n";
    return S.dir;
  }

  // Asked as a sentence with a gap (always towards the target language): practice "with sentences", and
  // often-missed words in daily learning if that is switched on.
  function gapOf(c) {
    if (!sess.gaps && !(S.gapDaily && !sess.practice && GAPS.needs(c))) return null;
    // A different sentence each time, in turn.
    const list = GAPS.all(c, L.target, L.gaps, L.moreGaps);
    return list.length ? list[(c.gapN || 0) % list.length] : null;
  }
  function gapFront(c, gap) {
    // Several words mean the same: say which one is meant.
    const first = synonymsOf(c).length ? stripArt(gap.form, L.target.articleWords)[1][0].toLowerCase() : "";
    return `<span class="small gaptitle">${T.gapTitle}</span>
      <span class="gapline" lang="${L.target.code}">${esc(gap.before)}<span class="gap">&nbsp;</span>${esc(gap.after)}</span>
      <span class="small">${esc(gap.native)}</span>
      <span class="gapword"><span class="small">${T.gapWord}:</span> <b>${esc(c.n)}</b>${first ? ` <span class="small">(${T.gapStarts(esc(first))})</span>` : ""}</span>`;
  }
  function checkGap(c, gap, typed) {
    const r = SRS.check(typed, gap.form, L.target.articleWords);
    if (r.result === "right" || (r.result === "accent" && gap.attached)) return { ...r, result: "right" };
    if ((c.altGap || []).some((a) => SRS.check(typed, a, L.target.articleWords).result === "right")) return { ...r, result: "right", syn: typed };
    // The sentence has the word just as on the card: the card's synonyms fit as well.
    if (SRS.norm(gap.form) === SRS.norm(c.t)) { const r2 = checkAnswer(c, "n2t", typed, c.t, L.target.articleWords); if (r2.result === "right") return { ...r2, expected: gap.form }; }
    if (r.result !== "accent" && GAPS.otherForm(typed, gap, c, L.target)) return { ...r, result: "form" };
    return r;
  }

  function topbar() {
    const pct = Math.round((sess.done / sess.total) * 100);
    return `<div class="topbar"><button class="icon-btn" id="quit" aria-label="${T.close}">${icon.x}</button>
      <div class="bar"><div style="width:${pct}%"></div></div><span class="count">${Math.min(sess.done + 1, sess.total)}/${sess.total}</span>${muteBtn()}</div>`;
  }

  // The row of special letters under an answer field.
  const charKeys = (chars) => (chars.length ? `<div class="keys">${chars.map((ch) => `<button type="button" data-ch="${ch}">${ch}</button>`).join("")}</div>` : "");
  function bindKeys(inp) {
    $app.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => {
      const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s;
      inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(e);
      inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    }));
  }

  // Sent too early (return key next to the space bar): add the space and let them go on typing.
  function keepTyping(inp, msg) {
    inp.value = inp.value.trim() + " ";
    inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
    labelSays(inp, msg);
  }
  function labelSays(inp, msg) {
    const label = $app.querySelector(`label[for="${inp.id}"]`);
    label.textContent = msg; label.setAttribute("role", "status"); label.style.color = "var(--warn-deep)";
  }

  function renderStudy() {
    if (!sess || !sess.queue.length) return go("done");
    const c = cardById(sess.queue[0]);
    if (!c) { sess.queue.shift(); return renderStudy(); }
    const gap = gapOf(c);
    const dir = gap ? "n2t" : direction(c);
    const prompt = dir === "n2t" ? esc(c.n) : fmtTarget(c);
    const fromName = dir === "n2t" ? L.native.name : L.target.name;
    const toName = dir === "n2t" ? L.target.name : L.native.name;
    const isNew = c.step < 0;
    const badge = isNew ? `<span class="tag new corner-l">${T.isNew}</span>` : "";
    const src = c.src === "deck" ? `<span class="corner-r">${esc(c.deck && c.deck !== "top200" ? allTags().get(c.deck) || c.deck : L.deckName + " · #" + (c.order + 1))}</span>` : "";
    const front = gap ? gapFront(c, gap) : `<span class="small">${esc(fromName)}</span><span class="prompt">${prompt}</span>`;
    if (S.mode === "flip") {
      $app.innerHTML = `${topbar()}
        <button class="flash ${cardClass(c, dir === "n2t")}" id="card">${badge}${src}${front}
          <span class="hint">${icon.flip} ${T.tapToFlip}</span></button>
        <button class="btn primary" id="flipbtn">${T.flip}</button>`;
      const flip = () => renderBack(c, dir, null, gap);
      document.getElementById("card").onclick = flip;
      document.getElementById("flipbtn").onclick = flip;
    } else {
      const needArt = gap ? gap.article : dir === "n2t" && c.pos === "n" && c.g;
      const nWords = gap ? stripArt(gap.form, L.target.articleWords)[1].split(" ").length : 0;
      const label = gap ? (nWords > 1 ? T.gapAnswers(nWords) : T.gapAnswer) : T.answerIn(toName);
      const chars = dir === "n2t" ? L.target.chars : [];
      $app.innerHTML = `${topbar()}
        <div class="flash ${cardClass(c, dir === "n2t")}" style="min-height:240px">${badge}${src}${front}
          ${dir === "t2n" ? `<button class="icon-btn" id="say" aria-label="${T.listen}" style="border:1px solid var(--line2);border-radius:999px">${icon.speaker}</button>` : ""}</div>
        <form id="f" class="col" autocomplete="off">
          <label for="ans" class="small" style="font-weight:600">${esc(label)}${needArt ? T.withArticle : ""}</label>
          <input id="ans" class="input" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="${dir === "n2t" ? L.target.code : L.native.code}">
          ${charKeys(chars)}
          <div class="row"><button type="button" class="btn" id="idk" style="flex:1">${T.dontKnow}</button><button class="btn primary" style="flex:2">${T.check}</button></div>
        </form>`;
      const inp = document.getElementById("ans");
      setTimeout(() => inp.focus(), 50);
      bindKeys(inp);
      document.getElementById("f").onsubmit = (e) => {
        e.preventDefault();
        if (!inp.value.trim()) return;
        const answer = gap ? gap.form : dir === "n2t" ? c.t : c.n;
        const arts = dir === "n2t" ? L.target.articleWords : L.native.articleWords;
        if (SRS.onlyArticle(inp.value, answer, arts)) return keepTyping(inp, T.onlyArt);
        if (gap) return renderBack(c, dir, { typed: inp.value.trim(), ...checkGap(c, gap, inp.value) }, gap);
        renderBack(c, dir, { typed: inp.value.trim(), ...checkAnswer(c, dir, inp.value, answer, arts) });
      };
      document.getElementById("idk").onclick = () => renderBack(c, dir, { typed: "", result: "wrong", expected: gap ? gap.form : dir === "n2t" ? c.t : c.n }, gap);
      const say = document.getElementById("say");
      if (say) say.onclick = () => speak(c.ex || c.t, L.target.tts);
    }
    document.getElementById("quit").onclick = () => { sess = null; go("home"); };
  }

  // Exact synonyms (from the word list) and answers you marked as "also right" count as right.
  var synMap = null;
  // "local" and "el local" are two cards: the plain form means the adjective, and the noun beside it only gets
  // the synonyms listed with its article.
  function synonymsOf(c) {
    const first = (t) => t.split(" / ")[0].trim().toLowerCase();
    const bare = (t) => stripArt(first(t), L.target.articleWords)[1];
    if (!synMap) {
      const forms = new Map(), isBare = (t) => first(t) === bare(t);
      for (const x of cards) if (!x.hidden) {
        const b = bare(x.t), o = forms.get(b);
        if (!o || (x.src === "deck" && (isBare(x.t) || !isBare(o)))) forms.set(b, x.t);
      }
      synMap = new Map(); synMap.forms = forms;
      const add = (key, words) => synMap.set(key, [...new Set([...(synMap.get(key) || []), ...words])]);
      const form = (w) => (first(w) === bare(w) ? forms.get(bare(w)) || w : w);
      for (const g of L.synonyms || []) for (const w of g) add(first(w), g.filter((o) => bare(o) !== bare(w)).map(form));
      // One-way: the other word has more meanings, so it counts here but not the other way round.
      for (const [w, also] of Object.entries(L.alsoRight || {})) add(first(w), also.map(form));
    }
    const b = bare(c.t), twin = first(c.t) !== b && first(synMap.forms.get(b) || c.t) === b;
    return (twin ? synMap.get(first(c.t)) : synMap.get(b) || synMap.get(first(c.t))) || [];
  }
  function checkAnswer(c, dir, typed, answer, arts) {
    const r = SRS.check(typed, answer, arts);
    if (r.result === "right") return r;
    const alts = dir === "n2t" ? [...(c.alt || []), ...synonymsOf(c)] : c.altN || [];
    for (const a of alts) {
      const r2 = SRS.check(typed, a, arts);
      if (r2.result === "right") return { ...r2, result: "right", syn: a, expected: answer };
    }
    return r;
  }

  function diffHtml(arr, cls) { return arr.map(([ch, bad]) => (bad ? `<span class="${cls}">${esc(ch)}</span>` : esc(ch))).join(""); }

  // The card's answer side: word, gender, examples, memory hook.
  function cardFace(c, gap) {
    const ex = gap ? `${esc(gap.before)}<b class="gapfill">${esc(gap.form)}</b>${esc(gap.after)}` : esc(c.ex);
    const exN = gap ? gap.native : c.exN;
    const syns = synonymsOf(c), mine = c.alt || [];
    const extra = [c.plural ? `<div class="small">${T.plural}: ${esc(c.plural)}</div>` : "",
      ex ? `<div class="col" style="gap:4px"><div class="label">${T.examples}</div><div style="font-size:17px">${ex}</div><div class="small">${esc(exN || "")}</div></div>` : "",
      c.note ? `<div class="col" style="gap:4px"><div class="label">${T.noteTitle}</div><div class="note">${esc(c.note)}</div></div>` : "",
      syns.length || mine.length ? `<div class="small"><b>${T.sameMeaning}:</b> ${esc([...syns, ...mine].join(", "))}</div>` : ""].join("");
    return `<div class="back ${cardClass(c)}">
        <div class="head">
          <div class="small" style="font-size:15px">${esc(c.n)}</div>
          <div class="row" style="justify-content:center;flex-wrap:wrap"><span class="answer">${fmtTarget(c)}</span>
            <button class="icon-btn" id="say" aria-label="${T.listen}" style="border:1px solid var(--line2);border-radius:999px;color:var(--ink)">${icon.speaker}</button></div>
          <div class="chips" style="justify-content:center">${genderTag(c.g)}${c.pos ? `<span class="tag">${esc(T.pos[c.pos] || c.pos)}</span>` : ""}</div>
        </div>
        ${extra ? `<div class="divider"></div>${extra}` : ""}
      </div>`;
  }

  function renderBack(c, dir, res, gap = null, aloud = true) {
    const spoken = gap ? gap.full : c.ex || c.t;
    const copy = gap ? gap.form : c.t; // what to copy after a mistake: always the word you are learning
    const pv = SRS.preview(c);
    let verdict = "", actions = "";
    const g = (k, sug) => `<button class="grade g-${k}${sug ? " suggest" : ""}" data-grade="${k}">${T[k]}<span>${T.inDays(pv[k])}</span></button>`;
    if (!res) {
      actions = `<div class="small" style="text-align:center;font-weight:600">${T.didYouKnow}</div><div class="grades">${g("again")}${g("hard")}${g("good")}${g("easy")}</div>`;
    } else if (res.result === "right") {
      verdict = `<div class="verdict ok"><div class="title">${icon.check} ${res.syn ? T.alsoRight : T.right}</div>${res.syn ? `<div class="small">${T.synMeant(res.typed, gap ? gap.form : dir === "n2t" ? c.t : c.n)}</div>` : ""}</div>`;
      actions = `<div class="grades three">${g("hard")}${g("good", true)}${g("easy")}</div>`;
    } else {
      const d = SRS.diff(res.typed, res.matched || res.expected);
      const almost = res.result !== "wrong";
      verdict = `<div class="verdict ${almost ? "almost" : "bad"}"><div class="title">${icon.alert} ${T[res.result]}</div>
        ${res.typed ? `<div class="difflines"><span class="k">${T.you}</span><span>${diffHtml(d.typed, "x")}</span><span class="k">${T.correct}</span><span>${diffHtml(d.expected, "y")}</span></div>` : ""}</div>`;
      // A mistake: the word has to be copied correctly once before it goes on.
      actions = `<form id="cf" class="col" autocomplete="off">
          <div class="small" style="font-weight:600"><label for="copy">${T.copyIt}</label>${SRS.norm(copy) !== SRS.norm(c.t) ? `: <b style="color:var(--ink)">${esc(copy)}</b>` : ""}</div>
          <input id="copy" class="input" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="${L.target.code}">
          ${charKeys(L.target.chars)}
          <button class="btn primary">${almost ? T.countWrong + " · " : ""}${T.next}</button></form>`;
      if (almost) actions += `<button class="btn" data-grade="hard">${res.result === "form" ? T.countForm : T.countRight}</button>`;
      if (res.typed) actions += `<button class="btn ghost small" id="alsook">${T.alsoOkBtn}</button>`;
    }
    $app.innerHTML = `${topbar()}
      ${cardFace(c, gap)}
      ${verdict}
      <div class="col">${actions}<button class="btn ghost small" id="arch" style="color:var(--muted)">${T.archive}</button></div>`;
    document.getElementById("arch").onclick = () => {
      // Known for sure: never ask again (can be undone in the word list).
      c.arch = true; sess.queue = sess.queue.filter((id) => id !== c.id); sess.done++;
      persist(); toast(T.archived); renderStudy();
    };
    document.getElementById("say").onclick = () => speak(spoken, L.target.tts);
    const ao = document.getElementById("alsook");
    if (ao) ao.onclick = () => {
      // Your answer was a real synonym: accept it on this card from now on.
      const key = gap ? "altGap" : dir === "n2t" ? "alt" : "altN";
      c[key] = [...new Set([...(c[key] || []), res.typed])]; persist(); toast(T.alsoOkSaved);
      renderBack(c, dir, { ...res, result: "right", syn: res.typed }, gap, false);
    };
    document.getElementById("quit").onclick = () => { sess = null; go("home"); };
    $app.querySelectorAll("[data-grade]").forEach((b) => (b.onclick = () => grade(c, b.dataset.grade)));
    if (res && aloud) speak(spoken, L.target.tts);
    const inp = document.getElementById("copy");
    if (inp) {
      bindKeys(inp);
      document.getElementById("cf").onsubmit = (e) => {
        e.preventDefault();
        const arts = L.target.articleWords;
        if (!inp.value.trim()) return inp.focus();
        if (SRS.norm(inp.value) === SRS.norm(copy) || SRS.check(inp.value, copy, arts).result === "right") return grade(c, "again");
        if (SRS.onlyArticle(inp.value, copy, arts)) return keepTyping(inp, T.onlyArt);
        labelSays(inp, T.copyNot); inp.focus();
      };
      // A slip leaves a choice: on a phone the keyboard would hide the other button.
      if (res.result === "wrong" || matchMedia("(pointer: fine)").matches) inp.focus({ preventScroll: true });
      return;
    }
    const first = $app.querySelector(".suggest") || $app.querySelector("[data-grade]");
    if (first) first.focus({ preventScroll: true });
  }

  const tomorrow = () => SRS.addDays(SRS.today(), 1);
  function grade(c, g) {
    const tl = todayLog();
    if (gapOf(c)) c.gapN = (c.gapN || 0) + 1; // next time another sentence
    if (!sess.requeued[c.id]) { sess.answered++; if (g !== "again") sess.ok++; }
    tl.n++; if (g !== "again") tl.ok++;
    // Free practice never changes the schedule; other practice only does so after mistakes.
    if (sess.practice !== "free" && (!sess.practice || g === "again")) {
      if (c.step < 0 && !c.boost && (c.src === "deck" || !ownFirst())) tl.intro++;
      const wasRetired = c.retired;
      Object.assign(c, SRS.schedule(c, g));
      delete c.boost; // has had its turn
      // Known three times at 120 days: out of the reviews, but kept in the "Mastered" list.
      if (c.retired && !wasRetired) { c.arch = true; toast(T.retiredToast); }
      else if (wasRetired && !c.retired) c.arch = false;
    } else if (c.step >= 0) Object.assign(c, SRS.record(c, g)); // still counts for the colour and the tricky words
    sess.queue.shift();
    if (g === "again") {
      // See it again at the end of this session.
      sess.requeued[c.id] = (sess.requeued[c.id] || 0) + 1;
      if (sess.requeued[c.id] <= 3) sess.queue.push(c.id);
      else {
        // Missed four times in one session: enough for today.
        sess.done++;
        if (sess.practice !== "free") c.due = tomorrow();
      }
    } else {
      sess.done++;
      // Practice doesn't record right answers, so a card missed earlier in it would stay due today.
      if (sess.practice === true && sess.requeued[c.id]) c.due = tomorrow();
    }
    persist();
    renderStudy();
  }

  function renderDone() {
    const p = sess && sess.answered ? Math.round((sess.ok / sess.answered) * 100) : 0;
    const n = sess ? sess.answered : 0;
    const wasPractice = sess && sess.practice;
    sess = null;
    $app.innerHTML = `<div class="col" style="flex:1;justify-content:center;align-items:center;text-align:center;gap:16px">
      <div class="big" style="font-size:40px">${wasPractice ? T.practiceDone : T.doneTitle}</div>
      <div style="font-size:17px;color:var(--muted)">${T.doneText(n, p)}</div>
      <span class="pill streak">${icon.flame} ${T.days(streak())}</span></div>
      ${moreButtons()}
      <button class="btn" data-go="home">${T.home}</button>`;
    bindMore();
  }

  // ---------- offline spelling dictionary ----------
  // Bilingual word list: target word -> gender, part of speech, translations; plus the reverse index.
  let bi = null, biFor = null;
  async function loadBi() {
    if (!L.biUrl || biFor === L.id) return;
    biFor = L.id;
    try {
      const txt = await (await fetch(L.biUrl)).text();
      const byT = new Map(), byBare = new Map(), rev = new Map();
      const bareN = (s) => SRS.stripAccents(stripArt(s.toLowerCase(), L.native.articleWords)[1]);
      for (const line of txt.split("\n")) {
        if (!line) continue;
        const [w, g, pos, de, rank] = line.split("\t");
        const parts = de ? de.split("|").map((x) => x.split("~")) : [];
        const e = { w, g: pos === "n" && isElFem(w) ? "f" : g, pos, tr: parts.map((x) => x[0]), labs: parts.map((x) => (x[1] ? x[1].split(",") : [])), rank: +rank || 99999 };
        const k = w.toLowerCase();
        if (!byT.has(k)) byT.set(k, e);
        const b = SRS.stripAccents(k); if (!byBare.has(b)) byBare.set(b, e);
        e.tr.forEach((d, i) => { const r = bareN(d); if (!rev.has(r)) rev.set(r, []); const l = rev.get(r); if (l.length < 12) l.push([i, e]); });
      }
      for (const l of rev.values()) l.sort((a, b) => a[0] - b[0]);
      bi = { byT, byBare, rev, bareN };
      if (L.phrasesUrl) await loadPhrases(await (await fetch(L.phrasesUrl)).text());
    } catch (e) { bi = null; biFor = null; }
  }
  // Expressions of several words (phrases.js): added to the word list, ahead of its own entries.
  function loadPhrases(txt) {
    const list = PHRASES.parse(txt), low = (s) => SRS.stripAccents(s.toLowerCase()), words = new Set(), own = new Map(), verbs = new Set(["langen", "tun", "visieren", "rangieren"]);
    // "acabar de + Inf." is also found as "acabar de".
    for (const e of [...bi.byT.values()]) {
      const k = PHRASES.plainKey(e.w.toLowerCase());
      if (k.includes(" ") && !bi.byT.has(k)) { bi.byT.set(k, { ...e, w: k }); if (!bi.byBare.has(low(k))) bi.byBare.set(low(k), bi.byT.get(k)); }
      if (e.w.includes(" ")) for (const w of k.split(" ")) words.add(w);
      if (/^(v|)$/.test(e.pos)) for (const d of e.tr) if (/^[a-zäöüß]{4,}n$/.test(d)) verbs.add(d);
    }
    for (const p of list) {
      for (const w of p.es.split(" ")) words.add(w);
      if (p.only) continue;
      const e = { w: p.es, g: "", pos: "phr", tr: p.de, labs: p.de.map(() => []), rank: 2500 };
      bi.byT.set(p.es, e); bi.byBare.set(low(p.es), e);
      p.de.forEach((d, i) => { const r = bi.bareN(d); bi.rev.set(r, [[i, e], ...(bi.rev.get(r) || []).filter((x) => x[1].w !== p.es)]); });
    }
    // The meanings on the app's own cards come first: they are the ones being learned.
    for (const d of L.deck.concat(...(L.topics || []).map((t) => t.words))) {
      const w = stripArt(d.t.split(" / ")[0], L.target.articleWords)[1].toLowerCase();
      if (!own.has(w)) own.set(w, d.n.split(/;\s*/).map((x) => x.replace(/\s*\(.*?\)/g, "").trim()).filter(Boolean));
    }
    // Conjugated forms of the verbs in the verb trainer: "estoy" -> estar.
    const V = window.VERBS, forms = new Map();
    for (const v of V.VERBS) for (const t of Object.keys(V.TENSES)) if (V.has(v, t)) for (const f of V.conjugate(v[0], v[2], t) || []) if (f && !forms.has(f)) forms.set(f, v[0]);
    const exact = (w) => { const e = biLookup(w); return [...new Set([...(own.get(w) || []), ...(e ? e.tr : [])])]; };
    const mean = (w) => {
      let m = exact(w);
      if (!m.length && forms.has(w)) m = exact(forms.get(w));
      for (const one of [w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/(as|a|os)$/, "o")]) if (!m.length && one !== w) m = exact(one);
      const lo = w.match(/^(.+[aeií]r)lo$/); // hacerlo -> es machen
      if (!m.length && lo) m = (mean(SRS.stripAccents(lo[1])) || []).filter((x) => /^[a-zäöüß]+n$/.test(x)).map((x) => "es " + x);
      return m.length ? m : null;
    };
    bi.phr = PHRASES.make(list, { mean, verbs, bare: low });
    bi.known = (w) => words.has(w) || own.has(w) || bi.byT.has(w) || forms.has(w)
      || (/[aeiáéí]r((me|te|se|nos)?(lo|la|le|los|las|les)|me|te|se|nos)$/.test(w) && bi.byT.has(SRS.stripAccents(w.replace(/((me|te|se|nos)?(lo|la|le|los|las|les)|me|te|se|nos)$/, ""))));
  }
  const biLookup = (word) => bi && (bi.byT.get(word.toLowerCase()) || bi.byBare.get(SRS.stripAccents(word.toLowerCase())));
  // Native word -> target words that translate it, e.g. "Schmetterling" -> la mariposa.
  // Region labels in the word list and what they mean for the learner's chosen variety of Spanish.
  const LAB = { "Esp.": "Spanien", "Am.": "Lateinamerika", "Méx.": "Mexiko", Chile: "Chile", "Arg.": "Argentinien", "Perú": "Peru", Cuba: "Kuba", "Bol.": "Bolivien",
    "coloq.": "umgangssprachlich", "ugs.": "umgangssprachlich", "fam.": "umgangssprachlich", "vulg.": "vulgär", "pey.": "abwertend", abwertend: "abwertend", "fig.": "übertragen" };
  const LATAM = ["Am.", "Méx.", "Chile", "Arg.", "Perú", "Cuba", "Bol."];
  function labPenalty(labs) {
    let p = 0;
    for (const l of labs) {
      if (l === "vulg.") p += 40000;
      else if (["coloq.", "ugs.", "fam.", "pey.", "abwertend"].includes(l)) p += 6000;
      else if (l === "Esp.") p += S.region === "es" ? -500 : S.region ? 30000 : 3000;
      else if (LATAM.includes(l)) {
        const ok = S.region === "latam" ? true : S.region === "mx" ? l === "Méx." || l === "Am." : false;
        p += ok ? (l === "Méx." && S.region === "mx" ? -800 : -300) : S.region === "es" ? 30000 : S.region ? 15000 : l === "Am." || l === "Méx." ? 3000 : 8000;
      }
    }
    return p;
  }
  // Native word -> target words that translate it, best first, each with a short note.
  function biReverse(n) {
    if (!bi || !n.trim()) return [];
    const q = bi.bareN(n.trim()), out = [], seen = new Set();
    const hits = [];
    for (const d of L.deck.concat(...(L.topics || []).map((t) => t.words))) {
      const ns = d.n.split(/;\s*/).map((x) => x.replace(/\(.*?\)/g, "").trim());
      if (ns.some((x) => bi.bareN(x) === q)) {
        const [, w] = stripArt(d.t.split(" / ")[0], L.target.articleWords);
        const be = biLookup(w), other = ns.filter((x) => bi.bareN(x) !== q);
        const extra = be ? be.tr.filter((x) => bi.bareN(x) !== q && bi.bareN(x) !== q + "in" && !other.includes(x)) : [];
        const o = [...other, ...extra].slice(0, 3);
        hits.push({ w, g: d.g || "", score: -1, nat: ns.find((x) => bi.bareN(x) === q), note: o.length ? T.alsoMeans + " " + o.join(", ") : "" });
      }
    }
    for (const [i, e] of bi.rev.get(q) || []) {
      const reg = (L.regional || {})[e.w];
      const labs = [...(e.labs[i] || []), ...(reg ? [reg] : [])];
      // Person nouns like "policía": "der Polizist" means el policía, "die Polizei" la policía.
      const mine = e.tr[i];
      let g = e.g;
      if (g === "f" && /^der /i.test(mine) && /a$/.test(e.w) && e.tr.some((x) => bi.bareN(x) === q + "in")) g = "m";
      const others = e.tr.filter((x) => bi.bareN(x) !== q && bi.bareN(x) !== q + "in").slice(0, 3);
      const note = [...new Set(labs.map((l) => LAB[l] || l))].join(", ") + (others.length ? (labs.length ? " · " : "") + T.alsoMeans + " " + others.join(", ") : "");
      hits.push({ w: e.w, g, nat: mine, score: e.rank + i * 400 + labPenalty(labs), note, rare: e.rank > 20000 || labPenalty(labs) >= 6000 });
    }
    hits.sort((a, b) => a.score - b.score);
    for (const h of hits) { if (seen.has(h.w)) continue; seen.add(h.w); out.push(h); }
    return out.slice(0, 12);
  }
  // List of target-word suggestions: the best one recommended, a few more, the rare ones folded away.
  function pickList(list, nativeWord) {
    const row = (e, rec) => {
      const w = (e.g ? articleFor(e.g, e.w) + " " : "") + e.w;
      return `<button type="button" class="item" data-pick="${esc(w)}" data-n="${esc(nativeWord(e))}" style="align-items:center">
        <span><b style="font-size:17px">${esc(w)}</b>${e.note ? `<br><span class="small">${esc(e.note)}</span>` : ""}</span>${rec ? `<span class="tag new">${T.recommended}</span>` : ""}</button>`;
    };
    const main = [list[0], ...list.slice(1).filter((e) => !e.rare).slice(0, 2)];
    const more = list.slice(1).filter((e) => !main.includes(e));
    return `<div class="list">${main.map((e, i) => row(e, i === 0)).join("")}</div>
      ${more.length ? `<details><summary class="small" style="font-weight:600;cursor:pointer;min-height:32px">${T.more(more.length)}</summary><div class="list" style="margin-top:6px">${more.map((e) => row(e, false)).join("")}</div></details>` : ""}`;
  }
  let dict = null, dictFor = null;
  async function loadDict() {
    if (!L.wordsUrl || dictFor === L.id) return;
    dictFor = L.id;
    try {
      const txt = await (await fetch(L.wordsUrl)).text();
      const set = new Set(), byBare = new Map();
      for (const w of txt.split("\n")) {
        if (!w) continue;
        set.add(w);
        const b = SRS.stripAccents(w);
        if (b !== w || !byBare.has(b)) byBare.set(b, b !== w ? w : byBare.get(b) || w);
      }
      dict = { set, byBare };
    } catch (e) { dict = null; dictFor = null; }
  }
  // Returns [fixed word, kind, other suggestions]; kind is "" (fine), "accent", "typo" or "unknown".
  function spell(word) {
    if (!dict || !word) return [word, "", []];
    const w = word.toLowerCase();
    if (dict.set.has(w) || (bi && bi.known && bi.known(w))) return [word, "", []];
    const bare = SRS.stripAccents(w);
    if (dict.byBare.has(bare)) return [dict.byBare.get(bare), "accent", []];
    // Likely typing slips first: swapped letters, a missing letter, a wrong letter, an extra letter.
    const abc = "abcdefghijklmnopqrstuvwxyzñ", swaps = [], ins = [], subs = [], dels = [];
    for (let i = 0; i <= bare.length; i++) {
      const a = bare.slice(0, i), b = bare.slice(i);
      if (b.length > 1) swaps.push(a + b[1] + b[0] + b.slice(2));
      for (const c of abc) { ins.push(a + c + b); if (b) subs.push(a + c + b.slice(1)); }
      if (b) dels.push(a + b.slice(1));
    }
    const found = [];
    for (const c of [...swaps, ...ins, ...subs, ...dels]) {
      const f = dict.byBare.get(c);
      if (f && !found.includes(f)) found.push(f);
      if (found.length >= 4) break;
    }
    if (found.length) return [found[0], "typo", found.slice(1)];
    return [word, "unknown", []];
  }

  // ---------- topics ----------
  // The learning plan: which decks deliver new words, in which order.
  function planPanel() {
    const names = new Map([[OWN, T.ownWords], ["top200", L.deckName], ...(L.topics || []).map((t) => [t.id, t.group ? lessonName(t) : t.name])]);
    const ids = planIds().filter((id) => names.has(id));
    const up = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`;
    const dn = up.replace("M6 15l6-6 6 6", "M6 9l6 6 6-6");
    return `<section class="panel" style="gap:8px" aria-label="${T.planOrder}"><b>${T.planOrder}</b><span class="small">${T.planHint}</span>
      <ol class="plan">${ids.map((id, i) => `<li><span class="grow">${i + 1}. ${esc(names.get(id))}${id === OWN && i === 0 ? ` <span class="small">· ${T.ownAll}</span>` : ""}</span>
        <button class="icon-btn" data-mv="-1" data-id="${esc(id)}" aria-label="${T.moveUp}: ${esc(names.get(id))}" ${i ? "" : "disabled"}>${up}</button>
        <button class="icon-btn" data-mv="1" data-id="${esc(id)}" aria-label="${T.moveDown}: ${esc(names.get(id))}" ${i < ids.length - 1 ? "" : "disabled"}>${dn}</button></li>`).join("")}</ol>
      <div class="chips"><button class="chip" data-mix="0" aria-pressed="${!S.newMix}">${T.inOrder}</button><button class="chip" data-mix="1" aria-pressed="${!!S.newMix}">${T.mixed}</button></div>
      <span class="small">${S.newMix ? T.mixedHint : T.inOrderHint}</span></section>`;
  }
  // The podcast lessons: one line per episode, ten at a time.
  const lessonName = (t) => (t.ten ? t.name : t.no + " · " + t.title);
  let podOpen = false, podPage = -1;
  function podcastPanel() {
    const every = (L.topics || []).filter((t) => t.group === "podcast"), list = every.filter((t) => !t.ten);
    if (!list.length) return "";
    const n = new Map(every.map((t) => [t.id, [0, 0, 0]])); // all, learned, last answer
    for (const c of cards) { const x = !c.hidden && n.get(c.deck); if (x) { x[0]++; if (c.step >= 0) x[1]++; x[2] = Math.max(x[2], c.last || 0); } }
    // Opens where you learned last.
    if (podPage < 0) { const t = every.reduce((best, t) => (n.get(t.id)[2] > n.get(best.id)[2] ? t : best)); podPage = t.ten ? t.ten - 1 : Math.floor((t.no - 1) / 10); }
    const sum = (i) => [...n.values()].reduce((a, x) => a + x[i], 0);
    return `<details class="panel" id="pod" ${podOpen ? "open" : ""}><summary><b>${T.podcast}</b> <span class="small">${T.learnedOf(sum(1), sum(0))}</span></summary>
      <p class="small" style="margin:10px 0">${T.podcastHint}</p>
      <div class="chips" role="group" aria-label="${T.episodes}">${Array.from({ length: Math.ceil(list.length / 10) }, (_, i) => `<button class="chip" data-page="${i}" aria-pressed="${i === podPage}">${list[i * 10].no}–${list[Math.min(i * 10 + 9, list.length - 1)].no}</button>`).join("")}</div>
      <ul class="lessons">${[...list.slice(podPage * 10, podPage * 10 + 10), ...every.filter((t) => t.ten === podPage + 1)].map((t) => { const [all, done] = n.get(t.id); return `<li>
        <button class="lname" data-lesson="${t.id}"><b>${esc(lessonName(t))}</b><span class="small">${T.learnedOf(done, all)}</span></button>
        <div class="row"><button class="chip" data-deck="${t.id}" aria-pressed="${S.decks.includes(t.id)}">${T.inPlan}</button><span class="grow"></span>
        <button class="btn small" data-learn="${t.id}" ${all ? "" : "disabled"}>${T.learnNow}</button></div></li>`; }).join("")}</ul></details>`;
  }
  function renderTopics() {
    if (lessonOf(wordTag)) wordTag = "";
    const tags = allTags(), topicIds = new Set((L.topics || []).map((t) => t.id));
    const row = (id, name, toggle) => {
      const list = cards.filter((c) => hasTag(c, id)), learned = list.filter((c) => c.step >= 0).length;
      return `<div class="panel" style="gap:10px"><div class="row between"><b>${esc(name)}</b><span class="small">${T.learnedOf(learned, list.length)}</span></div>
        <div class="bar"><div style="width:${list.length ? (learned / list.length) * 100 : 0}%"></div></div>
        <div class="row">${toggle ? `<button class="chip" data-deck="${esc(id)}" aria-pressed="${S.decks.includes(id)}">${T.inPlan}</button>` : ""}<span class="grow"></span>
        <button class="btn small" data-learn="${esc(id)}" ${list.length ? "" : "disabled"}>${T.learnNow}</button></div></div>`;
    };
    const own = [...tags].filter(([id]) => !topicIds.has(id));
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="home" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.topics}</h1></div>
      <p class="small" style="margin:0">${T.topicsHint}</p>
      ${planPanel()}
      ${podcastPanel()}
      ${row("top200", L.deckName, true)}
      ${(L.topics || []).filter((t) => !t.group).map((t) => row(t.id, t.name, true)).join("")}
      <div class="label">${T.ownTags}</div>
      ${own.length ? own.map(([id, name]) => row(id, name, false)).join("") : `<p class="small" style="margin:0">${T.noOwnTags}</p>`}`;
    const pod = document.getElementById("pod");
    if (pod) pod.ontoggle = () => { podOpen = pod.open; };
    $app.querySelectorAll("[data-page]").forEach((b) => (b.onclick = () => { podPage = +b.dataset.page; renderTopics(); $app.querySelector(`[data-page="${podPage}"]`).focus(); }));
    $app.querySelectorAll("[data-lesson]").forEach((b) => (b.onclick = () => { wordTag = b.dataset.lesson; go("words"); }));
    $app.querySelectorAll("[data-deck]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.deck;
      S.decks = S.decks.includes(id) ? S.decks.filter((x) => x !== id) : [...S.decks, id];
      noteOff(); saveSettings(); renderTopics();
    }));
    $app.querySelectorAll("[data-mv]").forEach((b) => (b.onclick = () => {
      const ids = planIds(), i = ids.indexOf(b.dataset.id), j = i + +b.dataset.mv;
      if (i < 0 || j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]]; saveSettings(); renderTopics();
      const f = $app.querySelector(`[data-id="${CSS.escape(b.dataset.id)}"][data-mv="${b.dataset.mv}"]`); if (f && !f.disabled) f.focus();
    }));
    $app.querySelectorAll("[data-mix]").forEach((b) => (b.onclick = () => { S.newMix = b.dataset.mix === "1"; saveSettings(); renderTopics(); }));
    $app.querySelectorAll("[data-learn]").forEach((b) => (b.onclick = () => {
      const id = b.dataset.learn, list = cards.filter((c) => hasTag(c, id) && !c.arch);
      const due = list.filter((c) => SRS.isDue(c)), fresh = list.filter((c) => c.step < 0).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).slice(0, 10);
      const ids = [...due, ...fresh].map((c) => c.id);
      // Nothing new or due left: practise the whole topic without changing the plan.
      if (ids.length) startSession(ids); else startSession(list.map((c) => c.id).slice(0, 20), "free");
    }));
  }

  // ---------- verb trainer ----------
  let vs = null;
  const vk = () => `vocab:${L.id}:verbs`;
  function verbStats() { return JSON.parse(localStorage.getItem(vk()) || "{}"); }
  const verbPersons = () => [0, 1, 2, 3, 4, 5].filter((p) => S.vVos || p !== 4);
  function pickVerb() {
    const st = verbStats(), V = window.VERBS;
    const tenses = S.vTenses.length ? S.vTenses : ["presente"];
    const persons = verbPersons(), seen = (vs && vs.seen) || new Set();
    // In sentence mode only verb/tense pairs that have a sentence count, unseen sentences first.
    const byPair = new Map();
    if (S.vMode === "sent") for (const s of window.VERB_SENTENCES || []) {
      if (seen.has(s) || !persons.includes(s.person)) continue;
      const k = s.inf + "|" + s.tense;
      if (!byPair.has(k)) byPair.set(k, []);
      byPair.get(k).push(s);
    }
    const all = [];
    for (const v of V.VERBS) for (const t of tenses) {
      if (!V.has(v, t) || (v[2].refl && !S.vRefl)) continue;
      // More weight on verb/tense pairs you got wrong before.
      const s = st[v[0] + "|" + t] || { n: 0, ok: 0 };
      all.push([v, t, 1 + 2 * (s.n - s.ok) + (s.n ? 0 : 0.5)]);
    }
    const withSent = all.filter((x) => byPair.has(x[0][0] + "|" + x[1]));
    const pool = withSent.length ? withSent : all;
    let r = Math.random() * pool.reduce((a, x) => a + x[2], 0), pick = pool[0];
    for (const x of pool) { r -= x[2]; if (r <= 0) { pick = x; break; } }
    const [v, t] = pick, any = (list) => list[Math.floor(Math.random() * list.length)];
    const sent = withSent.length ? any(byPair.get(v[0] + "|" + t)) : null;
    const p = sent ? sent.person : any(persons.filter((x) => x || !V.isImp(t)));
    const forms = V.conjugate(v[0], v[2], t);
    // In "No ___ tarde" the "no" is already in the sentence.
    const expected = sent ? sent.own || forms[p].replace(/^no /, "") : forms[p];
    return { v, inf: v[0], de: v[1], tense: t, person: p, forms, sent, expected };
  }
  // Compare the answer. "note" explains what the typed form really is.
  function checkVerb(c, typed) {
    const V = window.VERBS, bare = (s) => s.replace(/^no\s+/i, "");
    // Accept the form with or without the subject pronoun.
    let t = typed.trim().replace(/^[¡¿]+|[.!?]+$/g, "").replace(/^(yo|tú|tu|él|el|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes)\s+/i, "");
    if (V.isImp(c.tense)) t = bare(t);
    if (!t) return { typed: t, result: "wrong" };
    const want = bare(c.expected), low = SRS.norm(t);
    if (!(c.sent && c.sent.own) && V.alternatives(c.inf, c.v[2], c.tense, c.person).includes(low)) return { typed: t, result: "right", note: T.vAlso(c.expected) };
    let { result } = SRS.check(t, want, []);
    if (result === "right") return { typed: t, result };
    if (c.sent && c.sent.indef && low === V.conjugate(c.inf, c.v[2], "indefinido")[c.person]) return { typed: t, result: "right", note: T.vLatam(c.expected) };
    if (c.v[2].refl && !V.isImp(c.tense) && low === want.split(" ").slice(1).join(" ")) return { typed: t, result: "wrong", note: T.vPron(want.split(" ")[0]) };
    if (c.sent && /me$/.test(c.sent.own) && low === c.forms[c.person]) return { typed: t, result: "wrong", note: T.vPron("me") };
    const is = V.identify(c.v, low, c.tense, c.person);
    if (!is) return { typed: t, result };
    // A real form of the verb is a mix-up, not a typo (tuvo instead of tuve).
    if (result === "typo") result = "wrong";
    return { typed: t, result, note: T.vIs(low, V.TENSES[is.tense].name, V.personName(is.tense, is.person)) };
  }
  // Only a pronoun or "no" typed so far ("me" for "me levanto")? Sent too early, not an answer.
  function onlyPronoun(c, typed) {
    return /^((yo|tú|tu|él|el|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|no|me|te|se|nos|os)( |$))+$/.test(SRS.norm(typed))
      && !["right", "accent"].includes(checkVerb(c, typed).result);
  }
  // The sentence with a gap, or with the form filled in and the signal words marked.
  function sentenceHtml(s, fill) {
    const [a, b] = s.es.split("{}");
    const cap = /(^|[.!?]\s+)[¿¡]*$/.test(a.replace(/[[\]]/g, ""));
    const mark = (x) => esc(x).replace(/\[/g, fill ? '<mark class="signal">' : "").replace(/\]/g, fill ? "</mark>" : "");
    const word = fill && cap ? fill[0].toUpperCase() + fill.slice(1) : fill;
    return mark(a) + (fill ? `<b class="filled">${esc(word)}</b>` : `<span class="gap" role="img" aria-label="${T.gap}">&nbsp;</span>`) + mark(b);
  }
  const sentenceText = (c) => c.sent.es.replace(/[[\]]/g, "").replace("{}", c.expected);

  function renderVerbs() {
    // A round holds what is missing for the goal of the day; after that 15 forms at a time.
    if (!vs) { vs = { total: Math.min(verbsLeft(), 20) || 15, done: 0, ok: 0, seen: new Set(), res: null }; vs.cur = pickVerb(); }
    if (vs.done >= vs.total) return verbsDone();
    const V = window.VERBS, c = vs.cur;
    if (c.sent) vs.seen.add(c.sent);
    const pct = Math.round((vs.done / vs.total) * 100);
    const tchips = Object.entries(V.TENSES).map(([k, t]) => `<button class="chip" data-t="${k}" aria-pressed="${S.vTenses.includes(k)}">${esc(t.name)}</button>`).join("");
    const expected = c.expected, person = V.personName(c.tense, c.person), tense = V.TENSES[c.tense];
    let bottom;
    if (!vs.res) {
      bottom = `<form id="vf" class="col" autocomplete="off">
        <label for="vans" class="small" style="font-weight:600">${c.sent ? T.vFill : T.verbForm}</label>
        <input id="vans" class="input" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="es">
        <div class="keys">${L.target.chars.slice(0, 6).map((ch) => `<button type="button" data-ch="${ch}">${ch}</button>`).join("")}</div>
        <div class="row"><button type="button" class="btn" id="vidk" style="flex:1">${T.dontKnow}</button><button class="btn primary" style="flex:2">${T.check}</button></div></form>`;
    } else {
      const r = vs.res, d = SRS.diff(r.typed, expected);
      const cls = r.result === "right" ? "ok" : r.result === "wrong" ? "bad" : "almost";
      const verdict = `<div class="verdict ${cls}"><div class="title">${r.result === "right" ? icon.check : icon.alert} ${T[r.result === "right" ? "right" : r.result === "accent" ? "accent" : r.result === "typo" ? "typo" : "wrong"]}</div>
        ${r.result !== "right" && r.typed ? `<div class="difflines"><span class="k">${T.you}</span><span>${diffHtml(d.typed, "x")}</span><span class="k">${T.correct}</span><span>${diffHtml(d.expected, "y")}</span></div>` : ""}
        ${r.result !== "right" && !r.typed ? `<div class="difflines"><span class="k">${T.correct}</span><span>${esc(expected)}</span></div>` : ""}
        ${r.note ? `<div class="note" id="vnote">${esc(r.note)}</div>` : ""}</div>`;
      const table = `<div class="panel" style="gap:8px"><div class="small" style="font-weight:600">${T.allForms} · ${esc(tense.name)}</div>
        ${c.sent ? `<div class="note" id="vwhy">${esc(tense.why)}</div>` : ""}
        <div style="display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:15px">${c.forms.map((f, i) => (f ? `<span class="small">${esc(V.personName(c.tense, i))}</span><span style="${i === c.person ? "font-weight:700;color:var(--good)" : ""}">${esc(f)}${i === c.person && c.sent && c.sent.own ? " → " + esc(c.sent.own) : ""}</span>` : "")).join("")}</div></div>`;
      bottom = verdict + table + `<button class="btn primary" id="vnext">${T.next}</button>`;
    }
    const tag = (cls, text, id) => `<span class="tag ${cls}" ${id ? `id="${id}"` : ""} style="font-size:14px;padding:8px 12px">${esc(text)}</span>`;
    // "estar + hablar" and "decir + me" say what belongs in the gap when it is more than the plain verb form.
    const own = c.sent && c.sent.own, lemma = c.tense === "gerundio" ? "estar + " + c.inf : own && own !== "hay" ? c.inf + " + me" : c.inf;
    const front = c.sent
      ? `<span class="gapline" lang="es">${sentenceHtml(c.sent, vs.res && expected)}</span><span class="small" style="font-size:15px">${esc(c.sent.de)}</span>
        <div class="chips" style="justify-content:center">${tag("", lemma)}${tag("f", person)}${vs.res || vs.hint ? tag("m", tense.name, "vtense") : `<button type="button" class="tag m tap" id="vhint" style="font-size:14px;padding:8px 12px">${T.vHint}</button>`}</div>`
      : `<span class="prompt">${esc(c.inf)}</span><span class="small">${esc(c.de)}</span>
        <div class="chips" style="justify-content:center">${tag("m", tense.name)}${tag("f", person)}</div>
        <span class="small">${esc(tense.de)}</span>`;
    const modes = `<div class="chips vmode">${[["sent", T.vSent], ["form", T.vForm]].map(([k, l]) => `<button class="chip" data-vmode="${k}" aria-pressed="${S.vMode === k}">${l}</button>`).join("")}</div>`;
    const first = vs.done === 0 && !vs.res;
    $app.innerHTML = `<div class="topbar"><button class="icon-btn" id="vquit" aria-label="${T.close}">${icon.x}</button>
        <div class="bar"><div style="width:${pct}%"></div></div><span class="count">${Math.min(vs.done + 1, vs.total)}/${vs.total}</span>${muteBtn()}</div>
      ${first ? modes : ""}
      <details><summary class="small" style="font-weight:600;cursor:pointer;min-height:32px">${T.vPick(S.vTenses.length, Object.keys(V.TENSES).length)}</summary>
        ${first ? "" : modes}<div class="chips" style="margin-top:8px">${tchips}<button class="chip" id="vrefl" aria-pressed="${S.vRefl}">${T.vRefl}</button><button class="chip" id="vvos" aria-pressed="${S.vVos}">${T.vos}</button></div></details>
      <div class="flash" style="min-height:200px;flex:0 0 auto;padding:28px 22px">
        ${front}
      </div>
      ${bottom}`;
    document.getElementById("vquit").onclick = () => { vs = null; go("home"); };
    // A changed setting brings a new question, unless the current one is already answered.
    const changed = (keepOpen) => {
      saveSettings(); if (!vs.res) { vs.hint = false; vs.cur = pickVerb(); } renderVerbs();
      if (keepOpen) $app.querySelector("details").open = true;
    };
    $app.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
      const k = b.dataset.t;
      S.vTenses = S.vTenses.includes(k) ? S.vTenses.filter((x) => x !== k) : [...S.vTenses, k];
      if (!S.vTenses.length) S.vTenses = [k];
      noteOff();
      changed(true);
    }));
    $app.querySelectorAll("[data-vmode]").forEach((b) => (b.onclick = () => { S.vMode = b.dataset.vmode; changed($app.querySelector("details").open); }));
    document.getElementById("vvos").onclick = () => { S.vVos = !S.vVos; changed(true); };
    document.getElementById("vrefl").onclick = () => { S.vRefl = !S.vRefl; changed(true); };
    const hint = document.getElementById("vhint");
    if (hint) hint.onclick = () => { vs.hint = true; hint.outerHTML = tag("m", tense.name, "vtense"); document.getElementById("vans").focus(); };
    if (!vs.res) {
      const inp = document.getElementById("vans");
      setTimeout(() => inp.focus(), 50);
      $app.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => {
        const s = inp.selectionStart ?? inp.value.length;
        inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(inp.selectionEnd ?? s);
        inp.focus(); inp.setSelectionRange(s + 1, s + 1);
      }));
      const answer = (typed) => {
        const r = vs.res = checkVerb(c, typed);
        const st = verbStats(), key = c.inf + "|" + c.tense;
        st[key] = st[key] || { n: 0, ok: 0 }; st[key].n++; if (r.result === "right") { st[key].ok++; vs.ok++; }
        write(vk(), st);
        const tl = todayLog(); tl.n++; tl.verbs = (tl.verbs || 0) + 1; if (r.result === "right") tl.ok++; persist();
        renderVerbs();
        speak(c.sent ? sentenceText(c) : expected, L.target.tts);
      };
      document.getElementById("vf").onsubmit = (e) => { e.preventDefault(); if (!inp.value.trim()) return; if (onlyPronoun(c, inp.value)) return keepTyping(inp, T.onlyPron); answer(inp.value); };
      document.getElementById("vidk").onclick = () => answer("");
    } else {
      const nb = document.getElementById("vnext");
      nb.focus({ preventScroll: true });
      nb.onclick = () => { vs.done++; vs.res = null; vs.hint = false; vs.cur = pickVerb(); renderVerbs(); window.scrollTo(0, 0); };
    }
  }
  function verbsDone() {
    const n = vs.total, k = vs.ok;
    $app.innerHTML = `<div class="col" style="flex:1;justify-content:center;align-items:center;text-align:center;gap:16px">
      <div class="big" style="font-size:40px">${T.doneTitle}</div><div style="font-size:17px;color:var(--muted)">${T.verbDone(n, k)}</div></div>
      <button class="btn primary" id="vagain">${T.again2}</button><button class="btn" data-go="home">${T.home}</button>`;
    document.getElementById("vagain").onclick = () => { vs = null; renderVerbs(); };
  }

  // ---------- grammar ----------
  // Topics with rules, examples and gap sentences (L.grammar). The counts sit next to those of the verb trainer
  // ("g|topic|line"), so they are synced and backed up with them.
  let gs = null; // null: list of topics, { topic }: one topic, { queue … }: a round
  const gk = (t, i) => `g|${t.id}|${i}`;
  const gSure = (st, t, i) => { const s = st[gk(t, i)]; return !!s && s.ok > s.n - s.ok; };
  function startGrammar(topic) {
    const st = verbStats(), all = (topic ? [topic] : L.grammar).flatMap((t) => t.tasks.map((task, i) => ({ t, i, task })));
    // Most mistakes first, then new ones, then those you know; shuffled within each group.
    const rank = (x) => { const s = st[gk(x.t, x.i)]; return !s ? 1 : gSure(st, x.t, x.i) ? 2 : 0; };
    const queue = all.map((x) => [x, rank(x) + Math.random()]).sort((a, b) => a[1] - b[1]).slice(0, topic ? 8 : 12).map((x) => x[0]);
    gs = { topic, queue, done: 0, ok: 0, res: null };
    renderGrammar(); window.scrollTo(0, 0);
  }
  const gParts = (task) => { const m = task.es.match(/^(.*)\[(.+)\](.*)$/); return { before: m[1], word: m[2], after: m[3] }; };
  function checkGrammar(task, typed) {
    const t = typed.trim().replace(/^[¡¿]+|[.!?]+$/g, ""), want = gParts(task).word, low = SRS.norm(t);
    if (task.alt.some((a) => SRS.norm(a) === low)) return { typed: t, result: "right", note: T.gAlso(want) };
    let { result } = SRS.check(t, want, []);
    // One of the other choices ("tu" for "tú") or another ending ("muchos" for "muchas") is a mistake, not a slip.
    if (result !== "right" && task.hint.split(" / ").some((h) => SRS.norm(h) === low)) result = "wrong";
    if (result === "typo") {
      const w = SRS.norm(want); let same = 0;
      while (same < w.length && w[same] === low[same]) same++;
      if (same >= w.length - 2) result = "wrong";
    }
    return { typed: t, result };
  }
  const ruleList = (t) => `<ul class="rules">${t.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;
  function renderGrammar() {
    if (!gs) return grammarList();
    if (!gs.queue) return grammarTopic(gs.topic);
    if (gs.done >= gs.queue.length) return grammarDone();
    const { t, i, task } = gs.queue[gs.done], { before, word, after } = gParts(task), r = gs.res;
    const tag = (cls, text) => `<span class="tag ${cls}" style="font-size:14px;padding:8px 12px">${esc(text)}</span>`;
    let bottom;
    if (!r) {
      bottom = `<form id="gf" class="col" autocomplete="off">
        <label for="gans" class="small" style="font-weight:600">${T.vFill}</label>
        <input id="gans" class="input" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="${L.target.code}">
        <div class="keys">${L.target.chars.slice(0, 6).map((ch) => `<button type="button" data-ch="${ch}">${ch}</button>`).join("")}</div>
        <div class="row"><button type="button" class="btn" id="gidk" style="flex:1">${T.dontKnow}</button><button class="btn primary" style="flex:2">${T.check}</button></div></form>`;
    } else {
      const d = SRS.diff(r.typed, word), cls = r.result === "right" ? "ok" : r.result === "wrong" ? "bad" : "almost";
      bottom = `<div class="verdict ${cls}"><div class="title">${r.result === "right" ? icon.check : icon.alert} ${T[r.result]}</div>
        ${r.result !== "right" && r.typed ? `<div class="difflines"><span class="k">${T.you}</span><span>${diffHtml(d.typed, "x")}</span><span class="k">${T.correct}</span><span>${diffHtml(d.expected, "y")}</span></div>` : ""}
        ${r.result !== "right" && !r.typed ? `<div class="difflines"><span class="k">${T.correct}</span><span>${esc(word)}</span></div>` : ""}
        ${r.note ? `<div class="note">${esc(r.note)}</div>` : ""}</div>
        <div class="panel" id="grule" style="gap:8px"><b>${esc(t.title)}</b>${ruleList(t)}</div>
        <button class="btn primary" id="gnext">${T.next}</button>`;
    }
    $app.innerHTML = `<div class="topbar"><button class="icon-btn" id="gquit" aria-label="${T.close}">${icon.x}</button>
        <div class="bar"><div style="width:${Math.round((gs.done / gs.queue.length) * 100)}%"></div></div><span class="count">${gs.done + 1}/${gs.queue.length}</span>${muteBtn()}</div>
      <div class="flash" style="min-height:200px;flex:0 0 auto;padding:28px 22px">
        <span class="gapline" lang="${L.target.code}">${esc(before)}${r ? `<b class="filled">${esc(word)}</b>` : `<span class="gap" role="img" aria-label="${T.gap}">&nbsp;</span>`}${esc(after)}</span>
        <span class="small" style="font-size:15px">${esc(task.de)}</span>
        ${task.hint ? `<div class="chips" style="justify-content:center">${tag("m", task.hint)}</div>` : ""}</div>
      ${bottom}`;
    document.getElementById("gquit").onclick = () => { gs = gs.topic ? { topic: gs.topic } : null; renderGrammar(); window.scrollTo(0, 0); };
    if (r) {
      const nb = document.getElementById("gnext");
      nb.focus({ preventScroll: true });
      nb.onclick = () => { gs.done++; gs.res = null; renderGrammar(); window.scrollTo(0, 0); };
      return;
    }
    const inp = document.getElementById("gans");
    setTimeout(() => inp.focus(), 50);
    $app.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => {
      const s = inp.selectionStart ?? inp.value.length;
      inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(inp.selectionEnd ?? s);
      inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    }));
    const answer = (typed) => {
      gs.res = checkGrammar(task, typed);
      const st = verbStats(), key = gk(t, i), right = gs.res.result === "right";
      st[key] = st[key] || { n: 0, ok: 0 }; st[key].n++; if (right) { st[key].ok++; gs.ok++; }
      write(vk(), st); touchCloud();
      renderGrammar();
      speak(before + word + after, L.target.tts);
    };
    document.getElementById("gf").onsubmit = (e) => { e.preventDefault(); if (inp.value.trim()) answer(inp.value); };
    document.getElementById("gidk").onclick = () => answer("");
  }
  function grammarList() {
    const st = verbStats();
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="home" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.grammar}</h1></div>
      <p class="small" style="margin:0">${T.grammarIntro}</p>
      <button class="btn primary" id="gmixed">${T.gMixed}</button>
      <div class="list">${L.grammar.map((t) => {
        const n = t.tasks.filter((_, i) => gSure(st, t, i)).length;
        return `<button class="item" data-gt="${t.id}"><span style="font-weight:600">${esc(t.title)}</span><span class="r small" style="flex:none">${T.gSure(n, t.tasks.length)}</span></button>`;
      }).join("")}</div>`;
    document.getElementById("gmixed").onclick = () => startGrammar(null);
    $app.querySelectorAll("[data-gt]").forEach((b) => (b.onclick = () => { gs = { topic: L.grammar.find((t) => t.id === b.dataset.gt) }; renderGrammar(); window.scrollTo(0, 0); }));
  }
  function grammarTopic(t) {
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="grammar" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1 style="font-size:24px">${esc(t.title)}</h1></div>
      <section class="panel" style="gap:8px"><div class="label">${T.gRules}</div>${ruleList(t)}</section>
      <section class="panel" style="gap:12px"><div class="label">${T.gExamples}</div>
        ${t.ex.map(([es, de], i) => `<div class="row between" style="flex-wrap:nowrap"><div><div lang="${L.target.code}" style="font-weight:600">${esc(es)}</div><div class="small">${esc(de)}</div></div>
          <button class="icon-btn" data-say="${i}" aria-label="${T.listen}" style="flex:none">${icon.speaker}</button></div>`).join("")}</section>
      <button class="btn primary" id="gstart">${T.gPractise}</button>`;
    $app.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => speak(t.ex[+b.dataset.say][0], L.target.tts)));
    document.getElementById("gstart").onclick = () => startGrammar(t);
  }
  function grammarDone() {
    const { topic } = gs;
    $app.innerHTML = `<div class="col" style="flex:1;justify-content:center;align-items:center;text-align:center;gap:16px">
      <div class="big" style="font-size:40px">${T.doneTitle}</div><div style="font-size:17px;color:var(--muted)">${T.verbDone(gs.queue.length, gs.ok)}</div></div>
      <button class="btn primary" id="gagain">${T.again2}</button><button class="btn" data-go="grammar">${T.gTopics}</button><button class="btn" data-go="home">${T.home}</button>`;
    document.getElementById("gagain").onclick = () => startGrammar(topic);
  }

  // ---------- add a word ----------
  function stripArt(s, words) {
    const p = s.split(" ");
    if (p.length > 1 && words.includes(p[0].toLowerCase())) return [p[0].toLowerCase(), p.slice(1).join(" ")];
    return ["", s];
  }
  // Offline clean-up: fix spelling from the word list, normalise and add the article.
  function cleanup(tIn, nIn, gChoice, keep = "") {
    const changes = [];
    let t = tIn.trim().replace(/\s+/g, " "), n = nIn.trim().replace(/\s+/g, " ");
    let [art, word] = stripArt(t, L.target.articleWords);
    if (L.target.code !== "de") word = word.toLowerCase();
    // "la mayoría de", "un montón de": the article belongs to the expression.
    const withArt = art && bi && bi.phr ? bi.phr.find((art + " " + word).toLowerCase()) : null;
    if (withArt) { word = art + " " + word; art = ""; }
    let g = art ? genderFromArticle(art) : "", guessed = false, why = "", pos = "", warn = "", alts = [], sure = true;
    const bare = (s) => SRS.stripAccents(stripArt(s, L.target.articleWords)[1].toLowerCase());
    const hit = L.deck.find((d) => bare(d.t) === SRS.stripAccents(word.toLowerCase()));
    if (hit) {
      const [ha, hw] = stripArt(hit.t, L.target.articleWords);
      if (hw !== word) changes.push(T.chAccent(word, hw));
      word = hw; pos = hit.pos; g = hit.g || g; if (ha) art = ha;
      const bareN = (s) => stripArt(s.toLowerCase(), L.native.articleWords)[1];
      if (!n || hit.n.toLowerCase().split(/;\s*/).map(bareN).includes(bareN(n))) { if (n !== hit.n) changes.push(T.chNative(hit.n)); n = hit.n; }
      changes.push(T.chFromDeck);
    } else if (dict && word !== keep) {
      const fixed = word.split(" ").map((p, i, all) => {
        const [f, kind, more] = spell(p);
        if (kind === "accent" || kind === "typo") { changes.push(T.chSpell(p, f)); if (kind === "typo") { warn = T.spellGuess; alts = [p, ...more].map((x) => all.map((o, j) => (j === i ? x : o)).join(" ")); } }
        if (kind === "unknown") warn = T.notFound(p);
        return f;
      });
      word = fixed.join(" ");
    }
    let tr = [], fromBi = false;
    let be = !hit && biLookup(word), comp = null, parts = [];
    if (!hit && !be && bi && bi.phr && word.includes(" ")) {
      const p = bi.phr.find(word); // dispuesta a, estar dispuestos a
      if (p) be = { ...biLookup(p.es), w: word };
      else if ((comp = bi.phr.compose(word))) {
        tr = comp.tr;
        if (!n) { n = tr[0]; fromBi = true; }
      } else parts = bi.phr.parts(word);
    }
    if (be) {
      if (be.w !== word && SRS.stripAccents(be.w.toLowerCase()) === SRS.stripAccents(word.toLowerCase())) { changes.push(T.chSpell(word, be.w)); word = be.w; }
      warn = ""; alts = [];
      if (be.g && !art) { g = be.g; }
      if (be.pos === "n" && be.g) pos = "n";
      tr = be.tr;
      if (!n && tr.length) { n = tr[0]; fromBi = true; }
    }
    // Native side tells us it is a noun if it has an article (die Stadt) or, in German, a capital letter.
    const [nArt, nWord] = stripArt(n, L.native.articleWords);
    const phrase = !!comp || (!!be && word.includes(" ") && (be.pos === "phr" || be.pos === "v" || (!be.pos && !be.g && /^\S+([aei]r|ír)(se)? /.test(word))));
    const looksNoun = phrase ? false : pos === "n" || !!art || !!nArt || (L.native.code === "de" && /^[A-ZÄÖÜ]/.test(nWord) && !/\s/.test(nWord)) || (L.target.code === "de" && /^[A-ZÄÖÜ]/.test(word));
    // "el agua", "el hambre": feminine in spite of the article.
    if (looksNoun && isElFem(word)) g = "f";
    if (gChoice === "none") g = "";
    else if (gChoice) g = gChoice;
    else if (looksNoun && !g) { [g, why, sure] = L.guessGender(word); guessed = !sure; }
    if (g) pos = "n";
    const newArt = g ? articleFor(g, word) : "";
    if (g && newArt !== art) changes.push(T.chArticle(newArt, why));
    // German translation: keep the noun capitalised.
    if (L.native.code === "de" && nWord && looksNoun) n = (nArt ? nArt.toLowerCase() + " " : "") + nWord.charAt(0).toUpperCase() + nWord.slice(1);
    const finalT = (g ? newArt + " " : art && !g ? art + " " : "") + word;
    const [ex, exN] = ownExample(finalT) || ["", ""];
    return { t: finalT.trim(), n, g, ex, exN, pos: pos || (looksNoun ? "n" : phrase ? "phr" : ""), guessed, warn, alts, changes, note: hit && hit.note ? hit.note : "", deckHit: !!hit, tr, fromBi, noBi: !hit && !be && !n, comp, parts };
  }

  async function aiCheck(t, n) {
    const schema = {
      type: "object", additionalProperties: false,
      required: ["target", "native", "pos", "gender", "plural", "example", "example_native", "note", "changes"],
      properties: {
        target: { type: "string", description: "Corrected word in the target language. Nouns WITH their definite article." },
        native: { type: "string", description: "Corrected translation in the native language. Nouns WITH their definite article." },
        pos: { type: "string", enum: ["n", "v", "adj", "adv", "prep", "conj", "pron", "num", "phr"] },
        gender: { type: "string", enum: ["m", "f", "n", "none"] },
        plural: { type: "string", description: "Plural with article for nouns, else empty." },
        example: { type: "string", description: "One short, everyday example sentence in the target language (A1–A2 level)." },
        example_native: { type: "string", description: "Translation of the example." },
        note: { type: "string", description: "Optional one-line memory hook or pitfall in the native language, else empty." },
        changes: { type: "array", items: { type: "string" }, description: "Each correction you made, in the native language, short. Empty if nothing changed." },
      },
    };
    const prompt = `A learner whose native language is ${L.native.name} is learning ${L.target.name}. They wrote down a new vocabulary card:
target word (${L.target.name}): ${JSON.stringify(t)}
translation (${L.native.name}): ${JSON.stringify(n)}
Fix spelling and accents, add the definite article and gender for nouns, fill in a missing translation, and keep the learner's meaning. Write all explanations in ${L.native.name}.`;
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": S.apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: S.model, max_tokens: 2048, output_config: { effort: "low", format: { type: "json_schema", schema } }, messages: [{ role: "user", content: prompt }] }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error((body.error && body.error.message) || res.status);
    if (body.stop_reason === "refusal") throw new Error("refused");
    const text = (body.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
    return JSON.parse(text);
  }

  function renderAdd() {
    let ai = null; // result of the AI check, if any
    const waiting = cards.filter((c) => c.src === "user" && c.step < 0).sort((a, b) => b.created - a.created);
    const gOpts = [["", "auto"], ...Object.entries(L.target.articles).map(([g, a]) => [g, a]), ["none", T.none]];
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="home" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.newWord}</h1></div>
      <form id="f" class="col" autocomplete="off">
        <div class="field"><label for="t">${esc(L.target.name)}</label><input id="t" class="input" autocapitalize="off" spellcheck="false" lang="${L.target.code}" placeholder="${esc(T.typeEither(L.target.name, L.native.name))}"></div>
        <div class="keys">${L.target.chars.map((ch) => `<button type="button" data-ch="${ch}">${ch}</button>`).join("")}</div>
        <div class="field"><label for="n">${esc(L.native.name)}</label><input id="n" class="input soft" lang="${L.native.code}"></div>
        <div id="preview"></div>
        <div class="field"><span class="small" style="font-weight:600">${T.gender}</span>
          <div class="chips" role="group" aria-label="${T.gender}">${gOpts.map(([g, l]) => `<button type="button" class="chip" data-g="${g}" aria-pressed="${g === ""}">${esc(l)}</button>`).join("")}</div></div>
        <div class="field"><span class="small" style="font-weight:600">${T.tagLabel}</span>
          <div class="chips" id="tagchips"></div>
          <input id="newtag" class="input soft" placeholder="${T.newTag}" style="min-height:44px;font-size:15px"></div>
        <div class="row">${S.apiKey ? `<button type="button" class="btn" id="aibtn" style="flex:1">${T.aiCheck}</button>` : ""}<button class="btn primary" style="flex:2">${T.save}</button></div>
        ${S.apiKey ? "" : `<div class="small">${T.aiHint}</div>`}
      </form>
      <div class="col"><div class="label">${T.waiting}</div>
        <div class="list">${waiting.length ? waiting.slice(0, 30).map((c) => `<div class="item"><span>${fmtTarget(c)}</span><span class="r">${esc(c.n)}</span></div>`).join("") : `<div class="empty">–</div>`}</div></div>`;
    const ti = document.getElementById("t"), ni = document.getElementById("n"), pv = document.getElementById("preview");
    let gChoice = "", keepSpelling = "", pending = null; // pending: recommended [target, native] while choosing
    const chosen = new Set(lastTags);
    const tc = document.getElementById("tagchips"), nt = document.getElementById("newtag");
    function drawTags() {
      const names = allTags(true);
      for (const t of chosen) if (!names.has(t)) names.set(t, t);
      tc.innerHTML = [...names].map(([id, name]) => `<button type="button" class="chip" data-tag="${esc(id)}" aria-pressed="${chosen.has(id)}">${esc(name)}</button>`).join("");
    }
    tc.onclick = (e) => { const b = e.target.closest("[data-tag]"); if (!b) return; const t = b.dataset.tag; chosen.has(t) ? chosen.delete(t) : chosen.add(t); drawTags(); };
    nt.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); addNewTag(); } };
    nt.onchange = addNewTag;
    function addNewTag() { const v = nt.value.trim(); if (!v) return; chosen.add(tagId(v)); nt.value = ""; drawTags(); }
    drawTags();
    const current = () => {
      if (ai) return ai;
      return cleanup(ti.value, ni.value, gChoice, keepSpelling);
    };
    function showPreview() {
      ni.placeholder = ""; pending = null;
      if (!ti.value.trim()) {
        const back = biReverse(ni.value);
        pv.innerHTML = back.length ? `<div class="panel" style="gap:10px"><div class="small" style="font-weight:600">${T.meant}</div>
          ${pickList(back, (e) => e.nat || ni.value)}</div>` : "";
        pending = back[0] ? [(back[0].g ? articleFor(back[0].g, back[0].w) + " " : "") + back[0].w, back[0].nat || ni.value] : null;
        return;
      }
      const r = current();
      // A German word typed into the Spanish field: offer the Spanish words instead.
      const [, tw] = stripArt(ti.value.trim(), L.target.articleWords);
      const asNative = !ai && !r.deckHit && !biLookup(tw) && !(dict && dict.set.has(tw.toLowerCase())) && !ni.value.trim() ? biReverse(ti.value) : [];
      if (asNative.length) {
        pv.innerHTML = `<div class="panel" style="gap:10px"><div class="small" style="font-weight:600">${T.isNative(L.native.name)}</div>
          ${pickList(asNative, (e) => e.nat || ti.value)}</div>`;
        pending = [(asNative[0].g ? articleFor(asNative[0].g, asNative[0].w) + " " : "") + asNative[0].w, asNative[0].nat || ti.value];
        return;
      }
      if (r.fromBi) ni.placeholder = r.n;
      const nParts = (ni.value || r.n).split(/;\s*/).map((x) => x.trim().toLowerCase());
      const card = { t: r.t, g: r.g };
      pv.innerHTML = `<div class="panel" style="gap:10px">
        <div class="${r.guessed || r.warn ? "warn-line" : "ok-line"}">${r.guessed || r.warn ? icon.alert : icon.check} ${esc(r.warn || (r.guessed ? T.guessed : T.checked))}</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700">${fmtTarget(card)} <span style="font-family:Inter,sans-serif;font-size:16px;font-weight:400;color:var(--muted)">· ${esc(r.n)}</span></div>
        ${r.changes.length ? `<ul class="changes">${r.changes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${r.comp ? `<div class="small">${T.composed(r.comp.head, r.comp.tail)}</div>` : r.fromBi ? `<div class="small">${T.fromBi}</div>` : ""}${r.noBi ? `<div class="small">${T.noBi}</div>` : ""}
        ${r.tr && r.tr.length > 1 ? `<div class="small" style="font-weight:600">${T.meanings}</div>${(() => { const chip = (d) => `<button type="button" class="chip" data-tr="${esc(d)}" aria-pressed="${nParts.includes(d.toLowerCase())}">${esc(d)}</button>`;
          return `<div class="chips">${r.tr.slice(0, 4).map(chip).join("")}</div>${r.tr.length > 4 ? `<details><summary class="small" style="font-weight:600;cursor:pointer;min-height:32px">${T.more(r.tr.length - 4)}</summary><div class="chips" style="margin-top:6px">${r.tr.slice(4).map(chip).join("")}</div></details>` : ""}`; })()}` : ""}
        ${r.noBi && r.parts.length ? `<div class="small" style="font-weight:600">${T.partsOf}</div><ul class="changes">${r.parts.map(([a, b]) => `<li><b>${esc(a)}</b> = ${esc(b)}</li>`).join("")}</ul>` : ""}
        ${r.comp && !r.comp.base.only ? `<div class="small" style="font-weight:600">${T.onlyBase}</div><div class="chips"><button type="button" class="chip" data-pick="${esc(r.comp.base.es)}" data-n="${esc(r.comp.base.de[0])}">${esc(r.comp.base.es)} = ${esc(r.comp.base.de[0])}</button></div>` : ""}
        ${r.alts && r.alts.length ? `<div class="chips">${r.alts.map((a) => `<button type="button" class="chip" data-alt="${esc(a)}">${esc(a)}</button>`).join("")}</div>` : ""}
        ${r.ex ? `<div class="small"><i>${esc(r.ex)}</i> – ${esc(r.exN)}</div>` : ""}
      </div>`;
    }
    ti.oninput = ni.oninput = () => { ai = null; showPreview(); };
    pv.onclick = (e) => {
      const pk = e.target.closest("[data-pick]");
      if (pk) { ti.value = pk.dataset.pick; ni.value = pk.dataset.n || ni.value; ai = null; showPreview(); return; }
      const tb = e.target.closest("[data-tr]");
      if (tb) {
        // Toggle this meaning in the translation field.
        const cur = ni.value.split(/;\s*/).map((x) => x.trim()).filter(Boolean);
        const d = tb.dataset.tr, i = cur.findIndex((x) => x.toLowerCase() === d.toLowerCase());
        if (i >= 0) cur.splice(i, 1); else cur.push(d);
        ni.value = cur.join("; "); ai = null; showPreview(); return;
      }
      const b = e.target.closest("[data-alt]"); if (!b) return;
      // Use the chosen spelling as typed; a word the learner insists on is kept as is.
      const [a] = stripArt(ti.value.trim(), L.target.articleWords);
      ti.value = (a ? a + " " : "") + b.dataset.alt; keepSpelling = b.dataset.alt; ai = null; showPreview();
    };
    $app.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => {
      const s = ti.selectionStart ?? ti.value.length;
      ti.value = ti.value.slice(0, s) + b.dataset.ch + ti.value.slice(ti.selectionEnd ?? s);
      ti.focus(); ti.setSelectionRange(s + 1, s + 1); ai = null; showPreview();
    }));
    $app.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => {
      gChoice = b.dataset.g;
      $app.querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      if (ai) { ai.g = gChoice === "none" ? "" : gChoice || ai.g; const [, w] = stripArt(ai.t, L.target.articleWords); ai.t = (ai.g ? articleFor(ai.g, w) + " " : "") + w; ai.guessed = false; }
      showPreview();
    }));
    const aib = document.getElementById("aibtn");
    if (aib) aib.onclick = async () => {
      if (!ti.value.trim()) return;
      aib.disabled = true; aib.textContent = T.aiChecking;
      try {
        const r = await aiCheck(ti.value.trim(), ni.value.trim());
        ai = { t: r.target, n: r.native, g: r.gender === "none" ? "" : r.gender, pos: r.pos, plural: r.plural, ex: r.example, exN: r.example_native, note: r.note, changes: r.changes, guessed: false };
        showPreview();
      } catch (e) { toast(T.aiFail + e.message); }
      aib.disabled = false; aib.textContent = T.aiCheck;
    };
    document.getElementById("f").onsubmit = (e) => {
      e.preventDefault();
      if (pending) { ti.value = pending[0]; ni.value = pending[1]; pending = null; ai = null; }
      const r = current();
      if (!r.t || !r.n) return toast(T.needBoth);
      const key = SRS.stripAccents(r.t.toLowerCase());
      const dup = cards.find((c) => !c.hidden && SRS.stripAccents(c.t.toLowerCase()) === key);
      if (dup) return showDup(dup);
      cards.push({ id: "u:" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), src: "user", t: r.t, n: r.n, g: r.g, pos: r.pos, note: r.note || "",
        plural: r.plural || "", ex: r.ex || "", exN: r.exN || "", tags: [...chosen], step: -1, due: null, created: Date.now(), boost: Date.now() });
      lastTags = [...chosen];
      persist();
      toast(T.saved);
      renderAdd();
      document.getElementById("t").focus();
    };
    setTimeout(() => ti.focus(), 50);
    Promise.all([loadDict(), loadBi()]).then(showPreview);
  }

  // ---------- word list ----------
  // "Often wrong": how often a card was answered with "again" (history keeps the last 30 answers).
  const WRONG = "_wrong", RETIRED = "_retired";
  const wrongCount = (c) => Math.max((c.history || []).filter((h) => h[1] === "again").length, c.lapses || 0);
  const lastWrong = (c) => (c.history || []).reduce((m, h) => (h[1] === "again" && h[0] > m ? h[0] : m), 0);
  function renderWords(q = "", tag = wordTag) {
    wordTag = tag;
    const lesson = lessonOf(tag);
    const status = (c) => (c.step < 0 ? T.status.new : daysUntil(c.due) <= 0 ? T.status.dueToday : T.status.inD(daysUntil(c.due)));
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="${lesson ? "topics" : "home"}" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.words}</h1><span class="small grow" style="text-align:right">${cards.filter((c) => (lesson ? hasTag(c, tag) : !shelved(c))).length}</span></div>
      <input id="q" class="input soft" type="search" placeholder="${T.search}" aria-label="${T.search}" value="${esc(q)}">
      <div class="chips" id="wtags" style="flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px">${[["", T.all], [WRONG, T.oftWrong], [RETIRED, T.retiredTab], ...(lesson ? [[tag, lessonName(lesson)]] : []), ...allTags(true)].map(([id, name]) => `<button class="chip" style="flex:none" data-wt="${esc(id)}" aria-pressed="${id === tag}">${esc(name)}</button>`).join("")}</div>
      <div id="wtop"></div>
      <div class="list" id="wl"></div>`;
    document.getElementById("wtags").onclick = (e) => { const b = e.target.closest("[data-wt]"); if (b) renderWords(document.getElementById("q").value, b.dataset.wt); };
    const wl = document.getElementById("wl"), qi = document.getElementById("q");
    function fill() {
      const s = SRS.stripAccents(qi.value.toLowerCase());
      const match = (c) => !s || SRS.stripAccents((c.t + " " + c.n).toLowerCase()).includes(s);
      const wrong = wordTag === WRONG, retired = wordTag === RETIRED;
      const list = retired
        ? cards.filter((c) => !c.hidden && c.retired && match(c)).sort((a, b) => b.retired - a.retired)
        : wrong
        ? cards.filter((c) => !c.hidden && wrongCount(c) > 0 && match(c)).sort((a, b) => wrongCount(b) - wrongCount(a) || lastWrong(b) - lastWrong(a)).slice(0, 300)
        : cards.filter((c) => !c.hidden && (wordTag ? hasTag(c, wordTag) : s || !shelved(c))).filter(match)
          .sort((a, b) => (lesson ? a.order - b.order : 0) || shelved(a) - shelved(b) || (b.src === "user") - (a.src === "user") || (b.created || 0) - (a.created || 0) || (a.order ?? 0) - (b.order ?? 0)).slice(0, 300);
      const top = document.getElementById("wtop");
      const practice = list.filter((c) => !c.arch).slice(0, 20);
      top.innerHTML = retired ? `<div class="small" style="margin:4px 0 8px">${list.length ? T.retiredHint : ""}</div>` : wrong ? `<div class="row" style="flex-wrap:wrap;gap:8px;margin:4px 0 8px"><span class="small" style="flex:1 0 100%">${list.length ? T.wrongHint : ""}</span>${practice.length ? `<button class="btn small primary" id="wpract">${T.wrongPractice(practice.length)}</button><button class="btn small" id="wgaps">${T.gapPractice}</button>` : ""}</div>` : "";
      if (wrong && practice.length) {
        document.getElementById("wpract").onclick = () => startSession(practice.map((c) => c.id), true);
        document.getElementById("wgaps").onclick = () => startSession(practice.map((c) => c.id), true, true);
      }
      wl.innerHTML = list.map((c) => `<button class="item ${gClass(c)}" data-id="${esc(c.id)}"><span>${fmtTarget(c)}<br><span class="small">${esc(c.n)}</span></span><span class="r small">${wrong ? T.wrongN(wrongCount(c)) : c.retired ? T.retiredLabel(fmtDay(c.retired)) : c.arch ? T.archivedLabel : status(c)}</span></button>`).join("") || `<div class="empty">${wrong && !s ? T.wrongNone : retired && !s ? T.retiredNone : "–"}</div>`;
      wl.querySelectorAll("[data-id]").forEach((b) => (b.onclick = () => editCard(b.dataset.id, b)));
    }
    qi.oninput = fill;
    fill();
  }
  function editCard(id, el) {
    const c = cardById(id);
    const box = document.createElement("form");
    box.className = "col"; box.style.padding = "14px 16px"; box.style.background = "var(--bg)";
    box.innerHTML = `<div class="field"><label>${esc(L.target.name)}</label><input class="input soft" name="t" value="${esc(c.t)}"></div>
      <div class="field"><label>${esc(L.native.name)}</label><input class="input soft" name="n" value="${esc(c.n)}"></div>
      <div class="field"><label>${T.noteTitle}</label><input class="input soft" name="note" value="${esc(c.note || "")}"></div>
      <div class="field"><label>${T.alsoOkField}</label><input class="input soft" name="alt" value="${esc((c.alt || []).join(", "))}"></div>
      <div class="field"><label>${T.exField}</label><input class="input soft" name="ex" lang="${L.target.code}" value="${esc(c.ex || "")}"></div>
      <div class="field"><label>${T.exNField}</label><input class="input soft" name="exN" value="${esc(c.exN || "")}"></div>
      <div class="field"><label>${T.tagsField}</label><input class="input soft" name="tags" value="${esc((c.tags || []).map((t) => allTags().get(t) || t).join(", "))}"></div>
      <div class="row" style="flex-wrap:wrap"><button type="button" class="btn small" data-a="del">${T.del}</button><button type="button" class="btn small" data-a="reset">${T.reset}</button><button type="button" class="btn small" data-a="arch">${c.arch ? T.unarchive : T.archiveShort}</button><span class="grow"></span><button class="btn small primary">${T.save}</button></div>`;
    el.replaceWith(box);
    box.onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(box);
      c.t = f.get("t").trim(); c.n = f.get("n").trim(); c.note = f.get("note").trim(); c.alt = f.get("alt").split(",").map((x) => x.trim()).filter(Boolean); c.ex = f.get("ex").trim(); c.exN = f.get("exN").trim(); c.exMine = true;
      c.tags = [...new Set(f.get("tags").split(",").map((x) => x.trim()).filter(Boolean).map(tagId))];
      if (c.deck && c.deck !== "top200" && !c.tags.includes(c.deck)) c.tags.unshift(c.deck);
      const [a] = stripArt(c.t, L.target.articleWords);
      if (a) c.g = isElFem(stripArt(c.t, L.target.articleWords)[1]) ? "f" : genderFromArticle(a) || c.g;
      persist(); renderWords(document.getElementById("q").value);
    };
    box.querySelector('[data-a="del"]').onclick = () => {
      if (!confirm(T.confirmDel)) return;
      cards = cards.filter((x) => x !== c);
      if (c.src === "deck") cards.push({ ...c, hidden: true }); // keep a tombstone so it is not re-added
      persist(); renderWords(document.getElementById("q").value);
    };
    box.querySelector('[data-a="arch"]').onclick = () => { c.arch = !c.arch; if (!c.arch && c.retired) Object.assign(c, { retired: 0, top: 0 }); persist(); toast(c.arch ? T.archived : T.unarchived); renderWords(document.getElementById("q").value); };
    box.querySelector('[data-a="reset"]').onclick = () => {
      const before = Object.fromEntries(PROG.map((k) => [k, c[k]]));
      Object.assign(c, { step: -1, due: null, lapses: 0, reps: 0, history: [], top: 0 }, c.retired ? { retired: 0, arch: false } : {}); persist(); renderWords(document.getElementById("q").value);
      actionToast(T.resetDone, T.undo, () => { Object.assign(c, before); persist(); if (view === "words") renderWords(document.getElementById("q").value); toast(T.resetUndone); });
    };
  }

  // ---------- progress ----------
  // The topic you are working on: the one your latest new word came from. Once all its words
  // have been started, the topic that delivers the next new word.
  function currentTopic() {
    const deckOf = (c) => c.deck || "top200";
    let latest = null, at = 0;
    for (const c of cards) {
      if (c.src !== "deck" || c.hidden || c.step < 0) continue;
      const t = SRS.firstSeen(c);
      if (t > at) { at = t; latest = deckOf(c); }
    }
    if (latest && cards.some((c) => c.src === "deck" && deckOf(c) === latest && !c.hidden && !c.arch && c.step < 0)) return latest;
    const next = newQueue().flat().find((c) => c.src === "deck");
    return next ? deckOf(next) : latest || "top200";
  }
  // In the goal year the bar shows the year's goal, with a marker for where you should be today.
  function yearPanel(topicName, deckDone, deckAll) {
    const G = SRS.YEAR_GOAL, { done, onWay } = SRS.yearProgress(cards), target = SRS.yearTarget();
    const loc = L.ui === "de" ? "de-DE" : "en-GB", num = (n) => n.toLocaleString(loc);
    const part = (n) => Math.min(1, n / G.words);
    const starts = new Date(G.year, 0, 1 + G.lag).toLocaleDateString(loc, { day: "numeric", month: "long" });
    return `<div class="panel" id="yeargoal" style="gap:10px"><div class="row between" style="font-size:14px"><b>${T.yearGoal(G.year)}</b><span class="small">${T.yearOf(num(done), num(G.words))}</span></div>
        <div class="goalbar"><div class="bar"><div style="width:${part(done) * 100}%"></div></div><span class="goalmark" style="--at:${part(target)}"></span></div>
        <div class="row between small"><span class="row" style="gap:6px"><span class="goalmark key"></span>${T.yearTarget(num(target))}</span><span>${T.onWay(num(onWay))}</span></div>
        <span class="small">${T.yearHint}${target ? "" : " " + T.yearStart(starts)}</span>
        <div class="row between small goaltopic"><span>${T.currentTopic}<br><b>${esc(topicName)}</b></span><span style="flex:none;align-self:flex-end">${T.learnedOf(deckDone, deckAll)}</span></div></div>`;
  }
  function renderStats() {
    const learned = cards.filter((c) => c.step >= 0 && !c.hidden);
    let tot = 0, ok = 0;
    for (const [k, v] of Object.entries(log)) if (Date.now() - new Date(k).getTime() < 30 * SRS.DAY) { tot += v.n; ok += v.ok; }
    const acc = tot ? Math.round((ok / tot) * 100) : 0;
    const topic = currentTopic(), deck = cards.filter((c) => hasTag(c, topic)), deckDone = deck.filter((c) => c.step >= 0).length;
    const topicName = (L.topics || []).find((t) => t.id === topic)?.name || L.deckName;
    const buckets = [cards.filter((c) => c.step < 0 && !c.hidden && !shelved(c)).length, ...SRS.STEPS.map((_, i) => learned.filter((c) => c.step === i).length)];
    const labels = [T.newShort, ...SRS.STEPS.map((d) => d + (L.ui === "de" ? " T" : " d"))];
    const max = Math.max(1, ...buckets.slice(1), Math.min(buckets[0], Math.max(...buckets.slice(1), 1) * 2));
    // Reviews due per day for the next 8 days; today includes anything overdue.
    const t0 = SRS.today(), fut = Array(8).fill(0);
    for (const c of learned) { if (c.arch || !c.due) continue; const i = Math.max(0, daysUntil(c.due)); if (i < 8) fut[i]++; }
    const futMax = Math.max(1, ...fut);
    const futLabels = fut.map((_, i) => i === 0 ? T.todayShort : i === 1 ? T.tmrwShort : ((d) => (d.setDate(d.getDate() + i), d))(new Date(t0)).toLocaleDateString(L.ui === "de" ? "de-DE" : "en-GB", { weekday: "short" }).replace(".", ""));
    const heat = [];
    let active = 0;
    for (let i = 27; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const n = (log[dayKey(d)] || {}).n || 0; if (n) active++;
      heat.push(`<div class="${n === 0 ? "" : n < 10 ? "l1" : n < 25 ? "l2" : "l3"}" title="${dayKey(d)}: ${n}"></div>`);
    }
    const nRetired = cards.filter((c) => c.retired && !c.hidden).length;
    const tricky = cards.filter((c) => !c.hidden && !c.arch && SRS.level(c) > 0).sort((a, b) => SRS.difficulty(b) - SRS.difficulty(a)).slice(0, 8);
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="home" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.progress}</h1></div>
      <div class="stats3">
        <div class="panel" style="padding:14px;gap:2px"><span class="big" style="font-size:26px">${learned.length}</span><span class="small">${T.learned}</span></div>
        <div class="panel" style="padding:14px;gap:2px"><span class="big" style="font-size:26px">${streak()}</span><span class="small">${T.streak}</span></div>
        <div class="panel" style="padding:14px;gap:2px"><span class="big" style="font-size:26px">${acc}%</span><span class="small">${T.accuracy}</span></div>
      </div>
      ${goalYear() ? yearPanel(topicName, deckDone, deck.length) : `<div class="panel" id="curtopic" style="gap:10px"><span class="small">${T.currentTopic}</span><div class="row between" style="font-size:14px"><b>${esc(topicName)}</b><span class="small">${T.learnedOf(deckDone, deck.length)}</span></div>
        <div class="bar" style="height:10px"><div style="width:${deck.length ? (deckDone / deck.length) * 100 : 0}%"></div></div></div>`}
      <div class="panel" style="gap:8px"><b style="font-size:14px">${T.strength}</b><span class="small">${T.perInterval}</span>
        <div class="hist">${buckets.map((n, i) => `<div>${n}<div class="b" style="height:${Math.round((Math.min(n, max) / max) * 80)}px;${i === 0 ? "background:#9AA6B2" : `opacity:${0.45 + i * 0.08}`}"></div><span class="k">${labels[i]}</span></div>`).join("")}</div></div>
      <div class="panel" style="gap:8px"><div class="row between" style="font-size:14px"><b>${T.retiredTab}</b><span class="small">${nRetired}</span></div>
        ${nRetired ? `<button class="btn small" id="retlist">${T.retiredShow}</button>` : `<span class="small">${T.retiredNone}</span>`}</div>
      <div class="panel" style="gap:8px"><b style="font-size:14px">${T.upcoming}</b><span class="small">${T.upcomingHint}</span>
        <div class="hist" id="fut">${fut.map((n, i) => `<div>${n}<div class="b" style="height:${Math.round((n / futMax) * 80)}px;${i === 0 ? "" : "opacity:.7"}"></div><span class="k">${futLabels[i]}</span></div>`).join("")}</div></div>
      <div class="panel" style="gap:10px"><div class="row between" style="font-size:14px"><b>${T.last4}</b><span class="small">${T.daysOf(active, 28)}</span></div><div class="heat">${heat.join("")}</div></div>
      <div class="panel" style="gap:10px"><b style="font-size:14px">${T.stumble}</b>
        ${tricky.length ? `<span class="small">${T.stumbleHint(SRS.RECENT)} ${T.tapToView}</span><div class="chips">${tricky.map((c, i) => `<button type="button" class="tag tap ${cardClass(c)}" data-tricky="${i}" style="font-size:13px">${esc(c.t)}</button>`).join("")}</div>
        <div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn small" id="practice">${T.practice}</button><button class="btn small" id="gappractice">${T.gapPractice}</button></div>` : `<span class="small">${T.noStumble}</span>`}</div>`;
    const rb = document.getElementById("retlist");
    if (rb) rb.onclick = () => { wordTag = RETIRED; go("words"); };
    const pb = document.getElementById("practice");
    if (pb) {
      pb.onclick = () => startSession(tricky.map((c) => c.id), true);
      document.getElementById("gappractice").onclick = () => startSession(tricky.map((c) => c.id), true, true);
    }
    $app.querySelectorAll("[data-tricky]").forEach((b) => (b.onclick = () => showCardSheet(tricky, +b.dataset.tricky)));
  }

  // Look at a card without being quizzed (e.g. your tricky words); swipe or use the buttons to page through.
  function showCardSheet(list, i) {
    document.getElementById("sheet")?.remove();
    const c = list[i], back = document.activeElement;
    const el = document.createElement("div");
    el.id = "sheet"; el.className = "sheet";
    el.innerHTML = `<div class="sheet-in" role="dialog" aria-modal="true" aria-label="${esc(c.t)}">
        <div class="row between"><span class="small">${list.length > 1 ? `${i + 1} / ${list.length} · ` : ""}${T.wrongLast(SRS.missed(c), SRS.recent(c).length)}</span>
          <button class="icon-btn" id="shx" aria-label="${T.close}" style="color:var(--ink)">${icon.x}</button></div>
        ${cardFace(c)}
        ${list.length > 1 ? `<div class="row"><button class="btn grow" id="shp" ${i ? "" : "disabled"}>${T.back}</button><button class="btn primary grow" id="shn" ${i < list.length - 1 ? "" : "disabled"}>${T.next}</button></div>` : ""}
      </div>`;
    document.body.appendChild(el);
    document.documentElement.classList.add("sheet-open");
    const close = () => { el.remove(); document.documentElement.classList.remove("sheet-open"); document.removeEventListener("keydown", onKey); back?.focus?.({ preventScroll: true }); };
    const to = (j) => { if (j < 0 || j >= list.length) return; document.removeEventListener("keydown", onKey); el.remove(); showCardSheet(list, j); };
    const onKey = (e) => { if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") to(i - 1); else if (e.key === "ArrowRight") to(i + 1); };
    document.addEventListener("keydown", onKey);
    el.onclick = (e) => { if (e.target === el) close(); };
    el.querySelector("#shx").onclick = close;
    el.querySelector("#say").onclick = () => speak(c.ex || c.t, L.target.tts);
    const p = el.querySelector("#shp"), n = el.querySelector("#shn");
    if (p) p.onclick = () => to(i - 1);
    if (n) n.onclick = () => to(i + 1);
    let x0 = null;
    el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) to(dx < 0 ? i + 1 : i - 1); });
    el.querySelector(n && !n.disabled ? "#shn" : "#shx").focus({ preventScroll: true });
  }

  // ---------- settings ----------
  function renderSettings() {
    const langs = Object.values(window.LANGS);
    $app.innerHTML = `
      <div class="row"><button class="icon-btn" data-go="home" aria-label="${T.back}" style="color:var(--ink)">${icon.back}</button><h1>${T.settings}</h1></div>
      <section class="panel">
        <div class="field"><label for="lang">${T.lang}</label><select id="lang" class="input">${langs.map((l) => `<option value="${l.id}" ${l.id === S.lang ? "selected" : ""}>${esc(l.title)} (${esc(l.target.name)} · ${esc(l.native.name)})</option>`).join("")}</select></div>
        <div class="field"><label for="region">${T.region}</label><select id="region" class="input">${Object.entries(T.regions).map(([k, v]) => `<option value="${k}" ${k === S.region ? "selected" : ""}>${esc(v)}</option>`).join("")}</select><span class="small">${T.regionHelp}</span></div>
        <div class="field"><label for="npd">${T.newPerDay}</label><input id="npd" class="input soft" type="number" min="0" max="50" inputmode="numeric" value="${S.newPerDay}"></div>
        ${hasVerbs() ? `<div class="field"><label for="vgoal">${T.verbGoal}</label><input id="vgoal" class="input soft" type="number" min="0" max="200" inputmode="numeric" value="${S.verbGoal ?? 0}"></div>` : ""}
        <div class="field"><label for="gaps">${T.gapSetting}</label><select id="gaps" class="input"><option value="1" ${S.gapDaily ? "selected" : ""}>${T.gapOn}</option><option value="" ${S.gapDaily ? "" : "selected"}>${T.gapOff}</option></select><span class="small">${T.gapHelp(GAPS.MIN_WRONG, GAPS.STREAK)}</span></div>
      </section>
      <section class="panel">
        <b>${T.ai}</b>
        <div class="field"><label for="key">${T.apiKey}</label><input id="key" class="input soft" type="password" autocomplete="off" value="${esc(S.apiKey)}" placeholder="sk-ant-…"></div>
        <div class="small">${T.apiKeyHelp}</div>
        <div class="field"><label for="model">${T.model}</label><select id="model" class="input">${["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"].map((m) => `<option ${m === S.model ? "selected" : ""}>${m}</option>`).join("")}</select></div>
      </section>
      <section class="panel">
        <b>${T.data}</b>
        <div class="row"><button class="btn small grow" id="exp">${T.exportBtn}</button><label class="btn small grow" style="display:flex;align-items:center;justify-content:center">${T.importBtn}<input id="imp" type="file" accept="application/json,.json" class="sr"></label></div>
        <div class="small">${fileSavedAt() ? T.fileLast(fmtDay(fileSavedAt())) : T.fileNever}</div>
        <button class="btn small" id="reset" style="color:var(--bad)">${T.resetAll}</button>
      </section>
      <section class="panel" id="cloud">${cloudPanel()}</section>
      <section class="panel" id="bkp">
        <div class="row"><b class="grow">${T.backups}</b><button class="btn small" id="bknow">${T.backupNow}</button></div>
        <div class="small">${T.backupsHint}</div>
        <div class="list">${getBackups().map((b, i) => `<div class="item"><span>${esc(fmtWhen(b.at))}<br><span class="small">${T.bkLearned(b.learned)} · ${esc(T.bkWhy[b.why] || b.why)}</span></span><button class="btn small" style="flex:none" data-restore="${i}">${T.restore}</button></div>`).join("") || `<div class="empty small">${T.noBackups}</div>`}</div>
      </section>
      <p class="small">${T.install} ${T.offline}</p>
      ${Recordings.progress() ? `<p class="small" id="voice">${T.voiceInfo(Recordings.progress())}</p>` : ""}
      <p class="small">Version ${VERSION}</p>`;
    const num = (id, lo, hi) => Math.max(lo, Math.min(hi, parseInt(document.getElementById(id).value, 10) || lo));
    document.getElementById("lang").onchange = async (e) => { S.lang = e.target.value; saveSettings(); await load(); renderSettings(); syncCloud(); };
    document.getElementById("region").onchange = (e) => { S.region = e.target.value; saveSettings(); };
    document.getElementById("npd").onchange = () => { S.newPerDay = num("npd", 0, 50); saveSettings(); };
    if (hasVerbs()) document.getElementById("vgoal").onchange = () => { S.verbGoal = num("vgoal", 0, 200); saveSettings(); };
    document.getElementById("gaps").onchange = (e) => { S.gapDaily = !!e.target.value; saveSettings(); };
    document.getElementById("key").onchange = (e) => { S.apiKey = e.target.value.trim(); saveSettings(); };
    document.getElementById("model").onchange = (e) => { S.model = e.target.value; saveSettings(); };
    document.getElementById("exp").onclick = async () => { if (await saveFile() && view === "settings") renderSettings(); };
    document.getElementById("imp").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!Array.isArray(data.cards)) throw new Error();
        makeBackup("import");
        if (data.lang && data.lang !== L.id && window.LANGS[data.lang]) { S.lang = data.lang; saveSettings(); await load(); }
        data.cards = renameLessons(data.cards);
        const before = learnedCount();
        // Merge: for each card keep whichever copy was reviewed most recently.
        const byId = new Map(cards.map((c) => [c.id, c])), byKey = new Map(cards.map((c) => [cardKey(c.id), c]));
        for (let c of data.cards) {
          // Exported before a card was reworded: use the card's current id and text.
          const now = !byId.has(c.id) && byKey.get(cardKey(c.id));
          if (now) c = { ...c, id: now.id, t: now.t, n: now.n, note: now.note };
          const mine = byId.get(c.id), first = Math.min(...[c, mine || c].map((x) => SRS.firstSeen(x) || Infinity));
          if (!mine || (c.last || 0) >= (mine.last || 0)) byId.set(c.id, c);
          if (first < Infinity) byId.get(c.id).first = first;
        }
        cards = [...byId.values()];
        for (const [k, v] of Object.entries(data.log || {})) if (!log[k] || v.n > log[k].n) log[k] = v;
        // A fuller state than the one here (e.g. after the storage was lost): bring its learning plan too.
        const known = new Set(["top200", OWN, ...(L.topics || []).map((t) => t.id)]);
        if (Array.isArray(data.decks) && before < learnedCount(data.cards)) { S.decks = lessonIds(data.decks).filter((d) => known.has(d)); addNew(); saveSettings(); }
        dedupe(); if (await persist()) toast(T.imported(data.cards.length)); renderSettings();
      } catch { toast(T.importBad); }
    };
    document.getElementById("bknow").onclick = () => { makeBackup("manual") ? toast(T.backupSaved) : toast(T.noBackups); renderSettings(); };
    $app.querySelectorAll("[data-restore]").forEach((btn) => (btn.onclick = async () => {
      const b = getBackups()[+btn.dataset.restore]; if (!b || !confirm(T.confirmRestore(fmtWhen(b.at)) + (Cloud.on ? " " + T.cloudAll : ""))) return;
      makeBackup("restore"); if (await restoreBackup(b)) toast(T.restored); renderSettings();
    }));
    document.getElementById("reset").onclick = () => {
      if (!confirm(T.confirmReset + (Cloud.on ? " " + T.cloudAll : ""))) return;
      const b = makeBackup("reset");
      cards.forEach((c) => Object.assign(c, { step: -1, due: null, lapses: 0, reps: 0, history: [], last: 0, top: 0, first: 0 }, c.retired ? { retired: 0, arch: false } : {}));
      log = {}; newEpoch(); persist(); renderSettings();
      if (b) actionToast(T.resetDone, T.undo, () => { restoreBackup(b); toast(T.resetUndone); renderSettings(); }, 15000);
      else toast("✓");
    };
  }

  // Keyboard shortcuts on the answer screen: 1–4 grade, Enter = suggested.
  document.addEventListener("keydown", (e) => {
    if (view !== "study" || e.target.tagName === "INPUT") return;
    const map = { 1: "again", 2: "hard", 3: "good", 4: "easy" };
    const b = map[e.key] && $app.querySelector(`[data-grade="${map[e.key]}"]`);
    if (b) { e.preventDefault(); b.click(); }
    else if ((e.key === " " || e.key === "Enter") && document.getElementById("card")) { e.preventDefault(); document.getElementById("card").click(); }
  });

  load().then(() => {
    dailyBackup();
    render();
    if (recoveredFrom) toast(T.recovered(fmtWhen(recoveredFrom)));
  }).catch((e) => {
    // The cards are there but can't be read now. Don't start with an empty state, that would overwrite them.
    console.error(e);
    T = TEXT[window.LANGS[S.lang].ui] || TEXT.en;
    $app.innerHTML = `<section class="panel" role="alert"><div>${T.storeFail}</div><button class="btn primary" id="again">${T.reload}</button></section>`;
    document.getElementById("again").onclick = () => location.reload();
  });

  // Ask the browser not to clear this app's storage when the device runs low on space.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  Recordings.saveAll();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    const hadController = !!navigator.serviceWorker.controller;
    let looked = Date.now();
    navigator.serviceWorker.register("sw.js").then((reg) => {
      // The browser only looks for a new version when the app is started. One that stays open in the background
      // for days would miss new lessons, so look whenever it comes back to the front, at most every 10 minutes.
      const look = () => { if (document.hidden || Date.now() - looked < 600000) return; looked = Date.now(); reg.update().catch(() => {}); };
      document.addEventListener("visibilitychange", look);
      window.addEventListener("pageshow", look);
    }).catch(() => {});
    // A new version was installed: reload once you are back on the home screen.
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController) return;
      if (view === "home") reload(); else updatePending = true;
    });
  }
  window.__vocab = { get cards() { return cards; }, get settings() { return S; }, get log() { return log; }, Store, newCards: () => newCards(), moreNew: () => moreNew() };
})();
