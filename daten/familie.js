/// Inhalte der Produktseite Instinct Familie.
window.PRODUKT_DATEN = {
  app: "familie", seite: "instinct-familie", stil: "b-grass",
  symbol: "bilder/marke/app-familie.webp",
  familie: true,
  bilder: [
    { datei: "bilder/app/familie-start-101.webp", b: 540, h: 1200 },
    { datei: "bilder/app/familie-module-101.webp", b: 540, h: 1200 },
    { datei: "bilder/app/familie-analyse.webp", b: 540, h: 1200 },
    { datei: "bilder/app/familie-zielwerte.webp", b: 540, h: 1200 },
    { datei: "bilder/app/familie-modul-101.webp", b: 540, h: 1200 }
  ],
  de: {
    fakten: ["Zehn Apps, neun davon in einer", "Eine Analyse über alle", "Deine Einträge liegen auf dem Gerät"],
    blickSatz: "Eine Dach-App für den Bogensport: die Instinct-Apps unter einem Start, verbunden über eine gemeinsame Drehscheibe.",
    vorteile: [
      { symbol: "ebenen", titel: "Ein Start für alle", text: "Ein Tipp öffnet die echte App mit voller Funktion, der Familien-Knopf führt zurück." },
      { symbol: "diagramm", titel: "Eine Analyse über alles", text: "Die Kennzahlen der neun Apps an einem Ort. Wo es einen Zielbereich gibt, siehst du, ob du darin liegst." },
      { symbol: "sync", titel: "Daten wandern mit", text: "Ein Eintrag lässt sich in eine andere App holen; dort entsteht eine eigene Kopie." },
      { symbol: "schild", titel: "Ehrlich statt geraten", text: "Jede Empfehlung nennt ihren Grund und worauf sie beruht: gemessen, Fachliteratur oder Erfahrungswert." }
    ],
    erlebnis: { titel: "Die Drehscheibe, live", kurz: "Drehscheibe", text: "Sie sammelt die Werte der Apps ein, lässt sie vom Coach bewerten und zeigt in der Analyse, welche App welchen Rat betrifft. Die Zahlen hier sind Beispiele." },
    galerie: { text: "Fünf Aufnahmen im Dunkelmodus, die Oberfläche folgt der Systemeinstellung. Start, Apps und Scoring stammen aus der Testfassung 1.0.1, die beiden Analysebilder aus 1.0.0.", bilder: [
      { titel: "Der Start", text: "Oben das Logo, darunter die Analyse und die Apps mit Nummer, Symbol und Zweckzeile — „enthalten“ oder „in Arbeit“." },
      { titel: "Die Apps", text: "Weiter unten Builder, Coach, Community, Trade, Range und Tune, jede mit eigener Farbe und der Zahl ihrer Funktionen. Darunter folgen Pack und Weather." },
      { titel: "Die Analyse", text: "Alles, was deine Apps wissen, an einem Ort: Deine Daten, Statistik und die Hinweise, was du tun solltest." },
      { titel: "Wo du stehst", text: "Kennzahlen mit Zielbereich und Angabe der App, aus der sie stammen — hier Beispielwerte." },
      { titel: "Eine App öffnet sich", text: "Ein Tipp auf Scoring öffnet die echte App mit voller Funktion; der Familien-Knopf führt zurück." }
    ] },
    familieSatz: "Jede App hat einen klaren Zweck und steht für sich — die Dach-App führt sie zusammen.",
    szene: [
      { titel: "Ein Start", text: "Alle Instinct-Apps stehen untereinander, jede mit Nummer, Farbe und Zweck.", bild: "bilder/app/familie-start-101.webp" },
      { titel: "Ein Tipp öffnet die ganze App", text: "Scoring, Builder, Coach oder Tune laufen darin mit vollem Umfang. Der Familien-Knopf führt zurück.", bild: "bilder/app/familie-modul-101.webp" },
      { titel: "Die Daten kommen zusammen", text: "Schützen, Ausrüstung und Runden sammelt die Analyse an einem Ort.", bild: "bilder/app/familie-analyse.webp" },
      { titel: "Jeder Rat hat einen Grund", text: "Zu jeder Empfehlung steht, ob sie gemessen ist, aus der Fachliteratur kommt oder auf Erfahrung beruht.", bild: "bilder/app/familie-zielwerte.webp" }
    ],
    funktionen: [
      { gruppe: "Start", symbol: "ebenen", liste: [
        { symbol: "liste", name: "Alle Apps auf einen Blick", text: "Die Startseite zeigt die Instinct-Apps mit Nummer, Symbol und Zweckzeile." },
        { symbol: "telefon", name: "Antippen, App läuft", text: "Eine enthaltene App öffnet sich mit voller Funktion und eigener Farbe, nicht als Beschreibung." },
        { symbol: "haus", name: "Zurück zur Familie", text: "Der Familien-Knopf bringt dich zurück und lädt Schützen, Ausrüstung und Runden neu ein." },
        { symbol: "auge", name: "Hell und dunkel", text: "Die Oberfläche folgt der Systemeinstellung." }
      ] },
      { gruppe: "Analyse", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Analyse über alles", text: "Eine Seite sammelt die Kennzahlen aller Apps und zeigt zuerst deine Schützen." },
        { symbol: "glocke", name: "Was du tun solltest", text: "Empfehlungen quer über alle Bereiche, das Dringendste zuerst, jede mit Begründung." },
        { symbol: "ziel", name: "Zielbereiche", text: "Werte werden als im Band, knapp oder außerhalb eingestuft." },
        { symbol: "buch", name: "Belastbarkeit", text: "An jeder Empfehlung steht, worauf sie beruht: gemessen, Fachliteratur oder Erfahrungswert." },
        { symbol: "stern", name: "Statistik in drei Sichten", text: "Geschossene Runden ausgewertet nach Tieren, Scheiben und Runden." }
      ] },
      { gruppe: "Daten", symbol: "ordner", liste: [
        { symbol: "ordner", name: "Deine Daten an einem Ort", text: "Einträge aus Scoring, Builder, Coach und Tune in einer Übersicht: Schützen, Ausrüstung und Verlauf." },
        { symbol: "sync", name: "Einträge übernehmen", text: "Ein Knopf holt einen Eintrag in eine andere App — kopiert, nicht verknüpft." },
        { symbol: "haken", name: "Nur passende Ziele", text: "Angeboten werden nur Apps, die diese Datenart wirklich annehmen." },
        { symbol: "person", name: "Schützen wiedererkennen", text: "Die Farbe eines Schützen kommt aus Instinct Scoring und erscheint auch in der Dach-App und im Builder." },
        { symbol: "teilen", name: "Übernehmen, was passt", text: "Schützen gehen in den Coach, Bögen nach Tune und Pfeile in den Builder." }
      ] }
    ],
    schritte: [
      { titel: "Startseite öffnen", text: "Die Familie zeigt ihre Apps untereinander — mit Nummer, Symbol und Zweckzeile." },
      { titel: "App antippen und arbeiten", text: "Runde schießen, Pfeil bauen, Werkstattbuch führen — ganz normal in der gewählten App." },
      { titel: "Analyse aufrufen", text: "Der Knopf ANALYSE sammelt die Kennzahlen ein und zeigt deine Schützen und die Empfehlungen." }
    ],
    fragen: [
      { frage: "Gibt es die Instinct Familie schon?", antwort: "Als Testfassung für Android ja: Die Dach-App mit neun Apps liegt auf dieser Seite als Download. Community zeigt darin nur deine eigenen Beiträge auf dem Gerät, der Markt in Trade ist noch geschlossen. AI-Instinct, die zehnte, entsteht noch als eigene App. Im Store ist bisher allein Instinct Scoring." },
      { frage: "Brauche ich die Familie für Instinct Scoring?", antwort: "Nein. Instinct Scoring ist eine eigenständige App und funktioniert ohne die Familie." },
      { frage: "Bewertet die Familie meine Leistung?", antwort: "Es gilt der Leitsatz „Der Schütze entscheidet. Die App dokumentiert.“ Die App vergleicht Werte mit Zielbereichen und gibt Hinweise mit Begründung. Was du daraus machst, entscheidest du." },
      { frage: "Brauche ich Internet?", antwort: "Für das Wetter in Weather und im Coach ja: Die Vorhersage kommt von Open-Meteo. Ohne Netz zeigt Weather berechnete Modellwerte und kennzeichnet sie. Training, Pfeilbau, Werkstattbuch, Packlisten, Schätztraining und das Werten laufen ohne Netz." },
      { frage: "Welche Daten verlassen das Gerät?", antwort: "Für das Wetter gehen die Koordinaten deines Orts an Open-Meteo, bei der Ortssuche der Suchtext ebenfalls dorthin und eine Postleitzahl an zippopotam.us. Der Scoring-Teil nutzt dieselben Dienste wie Instinct Scoring. Eine Anmeldung oder einen eigenen Server gibt es nicht." },
      { frage: "Kann ich meine Daten sichern?", antwort: "Ja. Ein Knopf auf der Startseite packt die Einträge und Fotos aller Teil-Apps in eine Datei, du entscheidest, wo sie liegt. Nicht dabei sind Videos und die Anmeldung in Scoring, und die Datei ist nicht verschlüsselt. Einen Abgleich zwischen Geräten gibt es nicht. Die Sicherungsdatei gibt es seit der Testfassung 1.0.1." },
      { frage: "Welche Geräte und Sprachen sind geplant?", antwort: "Android ab Version 7 und iPhone ab iOS 15. Die Oberfläche der neuen Apps ist zurzeit nur auf Deutsch." },
      { frage: "Welche Rechte möchte die App?", antwort: "Mitteilungen und Vibration für Erinnerungen und den Start nach einem Neustart, damit gestellte Erinnerungen erhalten bleiben. Nach den Mitteilungen fragt Android; ohne sie läuft alles andere weiter." },
      { frage: "Was kostet die Familie?", antwort: "Ein Preis steht noch nicht fest; es gibt noch nichts zu kaufen." },
      { frage: "Ist AI-Instinct dabei?", antwort: "AI-Instinct gehört zur Familie, steckt aber noch nicht in der Dach-App." }
    ],
    abschluss: { titel: "Zehn Apps. Ein Bogensport.", text: "Jede für sich. Alle zusammen.", stand: "In Arbeit — als Testfassung für Android, in keinem Store und nichts zu kaufen." }
  },
  en: {
    fakten: ["Ten apps, nine of them in one", "One analysis across all", "Your entries are stored on the device"],
    blickSatz: "One umbrella app for archery: the Instinct apps under one start, connected by a shared hub.",
    vorteile: [
      { symbol: "ebenen", titel: "One start for all", text: "A tap opens the real app with every feature, the family button takes you back." },
      { symbol: "diagramm", titel: "One analysis for everything", text: "The figures of the nine apps in one place. Where a target range exists, you see whether you are inside it." },
      { symbol: "sync", titel: "Data moves with you", text: "An entry can be brought into another app, where it becomes a copy of its own." },
      { symbol: "schild", titel: "Honest, not guessed", text: "Every recommendation gives its reason and what it rests on: measured, literature or experience." }
    ],
    erlebnis: { titel: "The hub, live", kurz: "Hub", text: "It collects the values of the apps, has the coach rate them and shows in the analysis which app each piece of advice concerns. The figures here are examples." },
    galerie: { text: "Five captures in dark mode; the interface follows the system setting. Start, apps and scoring come from test build 1.0.1, the two analysis shots from 1.0.0.", bilder: [
      { titel: "The start", text: "The logo at the top, then the analysis and the apps with number, icon and purpose line — “included” or “in progress”." },
      { titel: "The apps", text: "Further down Builder, Coach, Community, Trade, Range and Tune, each in its own colour with its number of functions. Pack and Weather follow below." },
      { titel: "The analysis", text: "Everything your apps know in one place: your data, statistics and hints on what to do." },
      { titel: "Where you stand", text: "Figures with their target range and the app they come from — example values here." },
      { titel: "An app opens", text: "A tap on Scoring opens the real app with full function; the Family button leads back." }
    ] },
    familieSatz: "Every app has one clear purpose and stands on its own — the umbrella app brings them together.",
    szene: [
      { titel: "One start", text: "All Instinct apps are listed one below the other, each with number, colour and purpose.", bild: "bilder/app/familie-start-101.webp" },
      { titel: "One tap opens the whole app", text: "Scoring, Builder, Coach or Tune run inside it in full. The Family button leads back.", bild: "bilder/app/familie-modul-101.webp" },
      { titel: "The data comes together", text: "The analysis gathers archers, gear and rounds in one place.", bild: "bilder/app/familie-analyse.webp" },
      { titel: "Every hint has a reason", text: "Each recommendation states whether it is measured, taken from specialist literature or based on experience.", bild: "bilder/app/familie-zielwerte.webp" }
    ],
    funktionen: [
      { gruppe: "Start", symbol: "ebenen", liste: [
        { symbol: "liste", name: "All apps at a glance", text: "The home screen shows the Instinct apps with number, icon and purpose line." },
        { symbol: "telefon", name: "Tap and it runs", text: "An included app opens with every feature and its own colour, not as a description." },
        { symbol: "haus", name: "Back to the family", text: "The family button takes you back and reloads archers, equipment and rounds." },
        { symbol: "auge", name: "Light and dark", text: "The interface follows the system setting." }
      ] },
      { gruppe: "Analysis", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Analysis across everything", text: "One page collects the figures of all apps and shows your archers first." },
        { symbol: "glocke", name: "What to do next", text: "Recommendations across all areas, most urgent first, each with a reason." },
        { symbol: "ziel", name: "Target ranges", text: "Values are rated as in range, close or outside." },
        { symbol: "buch", name: "Reliability", text: "Every recommendation states what it rests on: measured, literature or experience." },
        { symbol: "stern", name: "Statistics in three views", text: "Rounds shot, analysed by animals, target faces and rounds." }
      ] },
      { gruppe: "Data", symbol: "ordner", liste: [
        { symbol: "ordner", name: "All your data in one place", text: "Entries from Scoring, Builder, Coach and Tune in one overview: archers, equipment and history." },
        { symbol: "sync", name: "Take over entries", text: "One button brings an entry into another app — copied, not linked." },
        { symbol: "haken", name: "Only matching targets", text: "Only apps that really accept this kind of data are offered." },
        { symbol: "person", name: "Recognise archers", text: "An archer’s colour comes from Instinct Scoring and also appears in the umbrella app and in Builder." },
        { symbol: "teilen", name: "Take over what fits", text: "Archers go to Coach, bows to Tune and arrows to Builder." }
      ] }
    ],
    schritte: [
      { titel: "Open the home screen", text: "The family lists its apps one below the other — with number, icon and purpose line." },
      { titel: "Tap an app and work", text: "Shoot a round, build an arrow, keep a workshop log — as usual in the chosen app." },
      { titel: "Open the analysis", text: "The ANALYSIS button collects the figures and shows your archers and the recommendations." }
    ],
    fragen: [
      { frage: "Is the Instinct family available yet?", antwort: "As a test build for Android, yes: the umbrella app with nine apps is here on the page as a download. Community only shows your own posts on the device, and the market in Trade is still closed. AI-Instinct, the tenth, is still in the making as an app of its own. So far only Instinct Scoring is in a store." },
      { frage: "Do I need the family for Instinct Scoring?", antwort: "No. Instinct Scoring is a standalone app and works without the family." },
      { frage: "Does the family judge my performance?", antwort: "The motto applies: “The archer decides. The app documents.” The app compares values with target ranges and gives hints with reasons. What you make of them is up to you." },
      { frage: "Do I need internet?", antwort: "For the weather in Weather and Coach, yes: the forecast comes from Open-Meteo. Without a connection Weather shows calculated model values and labels them. Training, arrow building, workshop log, packing lists, distance practice and scoring work offline." },
      { frage: "Which data leaves the device?", antwort: "For the weather, the coordinates of your location go to Open-Meteo; when you search for a place, the search text goes there too, and a postcode goes to zippopotam.us. The scoring part uses the same services as Instinct Scoring. There is no sign-in and no server of our own." },
      { frage: "Can I back up my data?", antwort: "Yes. A button on the start page packs the entries and photos of all apps into one file, and you decide where to keep it. Videos and the sign-in in Scoring are not included, and the file is not encrypted. There is no sync between devices. The backup file is available since test build 1.0.1." },
      { frage: "Which devices and languages are planned?", antwort: "Android 7 and later and iPhone with iOS 15 and later. The interface of the new apps is currently in German only." },
      { frage: "Which permissions does the app ask for?", antwort: "Notifications and vibration for reminders, and starting after a reboot so that reminders you have set are kept. Android asks you about notifications; everything else works without them." },
      { frage: "What does the family cost?", antwort: "A price has not been set yet; there is nothing to buy." },
      { frage: "Is AI-Instinct included?", antwort: "AI-Instinct belongs to the family but is not part of the umbrella app yet." }
    ],
    abschluss: { titel: "Ten apps. One sport.", text: "Each on its own. All together.", stand: "In progress — as a test build for Android, in no store and nothing to buy." }
  }
};
