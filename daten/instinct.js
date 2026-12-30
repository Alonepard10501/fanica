/// Inhalte der Produktseite Instinct Scoring.
window.PRODUKT_DATEN = {
  app: "instinct", seite: "instinct-scoring", stil: "b-grass",
  symbol: "bilder/marke/app-instinct.webp",
  bilder: [
    { datei: "bilder/app/instinct-start-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-neue-runde-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-runde-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-zwischenstand-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-auswertung-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-parcours-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-statistik-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-ausruestung-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-spine-1100.webp", b: 860, h: 1864 },
    { datei: "bilder/app/instinct-lichtung-1100.webp", b: 860, h: 1864 }
  ],
  de: {
    fakten: ["Fünf Wertungssysteme", "Werten ohne Internet", "Werten bleibt gratis"],
    blickSatz: "Die Scoring-App für traditionelles und instinktives Bogenschießen auf 3D- und Feldparcours — sie ersetzt den Papierzettel.",
    vorteile: [
      { symbol: "ziel", titel: "Ein Tipp je Treffer", text: "Trefferzone antippen, die App rechnet die Punkte im gewählten Wertungssystem aus." },
      { symbol: "offline", titel: "Werten ohne Netz", text: "Runden, Parcours und Statistik liegen auf dem Gerät, ohne Werbung und ohne Tracking — im Wald wie zu Hause." },
      { symbol: "telefon", titel: "Gebaut für draußen", text: "Große, erhabene Tasten für Spot, Kill, Körper und Vorbei, gut zu treffen auch mit Handschuh." },
      { symbol: "schild", titel: "Der Schütze entscheidet", text: "Die App bewertet und korrigiert nichts. Treffer und Punkte abgeschlossener Runden bleiben unverändert." }
    ],
    erlebnis: { titel: "Fünf Wertungssysteme, eine Scheibe", kurz: "Scheibe", text: "Tipp auf eine Zone — du siehst sofort, was sie in jedem System zählt. Genau diese Umrechnung nimmt dir die App im Parcours ab." },
    galerie: { text: "Zehn Aufnahmen aus Fassung 1.10.0 im Dunkelmodus. Schützen, Parcours und Punkte darin sind Beispiele.", bilder: [
      { titel: "Die Startseite", text: "Neue Runde, Profil, Spine-Rechner und Statistiken. Die grüne Taste führt direkt zur Runde." },
      { titel: "Die Runde einrichten", text: "Wertungssystem, Variante, Training oder Turnier, Duell, Gruppe und Schützen auf einer Seite." },
      { titel: "Ziel für Ziel", text: "Oben das Tier mit Entfernung, Pflock und Steigung, darunter je Schütze die großen Tasten für Spot, Kill, Körper und Vorbeigeschossen." },
      { titel: "Der Zwischenstand", text: "Die Rangliste mitten in der Runde, darunter die letzten Ziele mit den Punkten jedes Schützen." },
      { titel: "Die Auswertung", text: "Das Podium mit den Plätzen eins bis drei, darunter Kennzahlen und alle Schützen mit ihrem Schnitt." },
      { titel: "Der eigene Parcours", text: "Jedes Ziel mit Tier, Entfernung, Pflock und Steigung; Runden und Bilder liegen in eigenen Reitern." },
      { titel: "Die Statistik", text: "Punkteschnitt, Trefferquote je Zone und Rekord, filterbar nach Schütze, Zuggewicht und Spielmodus (Premium)." },
      { titel: "Die Ausrüstung", text: "Bögen mit Zuggewicht und Pfeilsetups mit Spine und Gewicht auf einer Seite." },
      { titel: "Der Spine-Rechner", text: "Aus Zuggewicht, Pfeillänge, Spitze und Sehne wird eine Empfehlung für Holz und Carbon (Premium)." },
      { titel: "Die Optik „Lichtung“", text: "Dieselbe Startseite mit Fotos aus dem Wald, wählbar mit Premium+." }
    ] },
    szene: [
      { titel: "Am ersten Pflock", text: "Wertungssystem, Schützen und Parcours stehen auf einer Seite. Danach zählt nur noch das Ziel.", bild: "bilder/app/instinct-neue-runde-1100.webp" },
      { titel: "Ein Tipp je Treffer", text: "Die Tasten sind groß genug für Handschuhe, und die Punkte rechnet die App im gewählten System.", bild: "bilder/app/instinct-runde-1100.webp" },
      { titel: "Mitten in der Runde", text: "Der Zwischenstand zeigt, wer vorn liegt und was die letzten Ziele gebracht haben. Alles ohne Netz.", bild: "bilder/app/instinct-zwischenstand-1100.webp" },
      { titel: "Am Ende das Podium", text: "Plätze, Schnitt und Treffer je Zone stehen fest, die Punkte einer fertigen Runde ändert niemand mehr.", bild: "bilder/app/instinct-auswertung-1100.webp" },
      { titel: "Über viele Runden", text: "Die Statistik zeigt, mit welcher Ausrüstung und auf welche Tiere du besser triffst.", bild: "bilder/app/instinct-statistik-1100.webp" }
    ],
    funktionen: [
      { gruppe: "Runde", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Fünf Wertungssysteme", text: "IFAA Hunter, IFAA Animal, Scheibe, WA 3D und Freizeit 3D, je mit wählbarer Variante. Eigene Varianten mit 1 bis 3 Pfeilen je Ziel und eigenen Punkten je Zone gehen auch." },
        { symbol: "wiederholen", name: "Training oder Turnier", text: "Ein Schalter legt fest, ob die Runde als Training oder als Turnier gespeichert wird." },
        { symbol: "gruppe", name: "Mehrere Schützen", text: "Mehrere Schützen in derselben Runde, gratis bis zu drei. Unbegrenzt viele, Gruppen sowie eigene Farben und Symbole mit Premium, Teams im Duell mit Premium+." },
        { symbol: "duell", name: "Duell-Modus", text: "Teams treten gegeneinander an, ihre Punkte werden zusammengezählt (Premium+)." },
        { symbol: "pokal", name: "Zwischenstand und Podium", text: "Rangliste mitten in der Runde, am Ende die Plätze eins bis drei mit allen Kennzahlen." },
        { symbol: "uhr", name: "Unterbrechen und fortsetzen", text: "Eine laufende Runde lässt sich jederzeit später weiterspielen." }
      ] },
      { gruppe: "Parcours und Ausrüstung", symbol: "ort", liste: [
        { symbol: "ort", name: "Eigene Parcours", text: "Jedes Ziel mit Tiermotiv, Entfernung, Pflock und Steigung — einmal angelegt, immer in der Runde. Zielfotos sind gratis und liegen im Reiter „Bilder“." },
        { symbol: "suche", name: "Parcours-Suche", text: "Bogenplätze und Parcours in Deutschland, Österreich und der Schweiz nach Postleitzahl und Umkreis finden, mit Daten von OpenStreetMap (Premium+)." },
        { symbol: "pfeil", name: "Bögen und Pfeilsetups", text: "Typ, Zuggewicht, Bogenlänge und Standhöhe, dazu Schaft, Spine, Länge, FOC, Befiederung und Spitze." },
        { symbol: "stapel", name: "Ausrüstung je Runde", text: "Die Ausrüstung wird je Runde festgehalten — die Historie stimmt auch nach einem Umbau." },
        { symbol: "rechner", name: "Spine-Rechner", text: "Empfiehlt den passenden Holzspine in Pfund und Carbonspine als Zahl und übernimmt ihn als Pfeilsetup (Premium)." }
      ] },
      { gruppe: "Statistik (Premium)", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Schnitt und Trefferquote", text: "Punkteschnitt und Trefferquote je Zone aus deinen letzten zehn Runden. Runden, Ziele, Pfeile und Rekord zählen über alle abgeschlossenen Runden." },
        { symbol: "kurve", name: "Punkteverlauf", text: "Deine Punkte über die Zeit als Liniendiagramm." },
        { symbol: "hoch", name: "Zuggewicht-Vergleich", text: "Mit welcher Bogenstärke du tatsächlich besser triffst." },
        { symbol: "stern", name: "Nach Tierart", text: "Der Punkteschnitt je Tiermotiv zeigt, welche Ziele dir liegen." },
        { symbol: "gruppe", name: "Duelle und Teams", text: "Eigene Auswertung, wenn ihr in Gruppen oder gegeneinander schießt." },
        { symbol: "export", name: "Export als CSV", text: "Die Statistik als Tabelle ausgeben (Premium+)." }
      ] },
      { gruppe: "Daten und Turniere", symbol: "schild", liste: [
        { symbol: "offline", name: "Ohne Internet", text: "Werten, Parcours und Statistik laufen ohne Netz; das Profil liegt auf dem Gerät." },
        { symbol: "download", name: "Backup als Datei", text: "Runden, Schützen, Parcours, Bögen, Pfeilsetups, Gruppen, eigene Varianten, Turniere, Spine-Profile und Zielfotos in einer Datei mit Prüfsumme. Das Profil und sein Passwort sind nicht dabei, die Datei ist nicht verschlüsselt. Sichern ist gratis, das Einspielen gehört zu Premium." },
        { symbol: "teilen", name: "Bericht als PDF", text: "Den Rundenbericht als PDF teilen (Premium+)." },
        { symbol: "kalender", name: "Turniere", text: "Übersicht großer Turnierserien mit Saisonhinweis und Link zum Veranstalter, dazu eigene Turniere mit Datum (Premium)." },
        { symbol: "palette", name: "Aussehen", text: "Hell, dunkel oder wie das Gerät, drei Schriftgrößen und Treffertasten als Scheibe, farbig oder einfarbig." },
        { symbol: "globus", name: "Deutsch und Englisch", text: "Die Sprache lässt sich in den Einstellungen wechseln." }
      ] }
    ],
    schritte: [
      { titel: "Runde einrichten", text: "Wertungssystem, Modus, Schützen und Parcours wählen — alles auf einer Seite." },
      { titel: "Ziel für Ziel werten", text: "Trefferzone antippen, weiter zum nächsten Ziel. Die Punkte rechnet die App." },
      { titel: "Auswerten", text: "Podium am Ende, alles Weitere in der Statistik und im Bericht als PDF." }
    ],
    neu: { version: "1.10.0 (App Store)", datum: "29.12.2026", punkte: [
      "Neue Gestaltung „Klassisch“ mit Holz, Himmel und Logo",
      "Neue Startseite: eine offene Runde siehst du auf einen Blick",
      "Dunkelgrüne, erhabene Tasten und Bilder echter Gegenstände statt Symbole",
      "Optik „Lichtung“ mit Fotos aus dem Wald (Premium+)",
      "Das App-Symbol lässt sich jetzt schon mit Premium wechseln"
    ] },
    preise: {
      satz: "Runden schießen und werten bleibt dauerhaft kostenlos. Premium+ lässt sich einmalig sieben Tage gratis testen — ohne Zahlung und ohne Abo.",
      karten: [
        { name: "Gratis", preis: "0 €", zusatz: "für immer", punkte: ["Spielen und Runden komplett", "3 Schützen, je 1 Bogen und Setup", "Historie: letzte Runde", "Backup erstellen, Name ändern", "Eigene Parcours anlegen"] },
        { name: "Premium", preis: "1,99 €", zusatz: "im Monat (App Store) bzw. je 4 Wochen (Google Play) · oder 19,99 € im Jahr", punkte: ["Unbegrenzt Schützen und Gruppen", "Statistik komplett, Profil, Turniere", "Mehrere Bögen und Setups, Equipment ändern", "Löschen, Backup einspielen", "Spine-Rechner (1 Pfeil-Profil)", "Historie: letzte 3 Runden", "7 Farben und 10 Symbole", "App-Symbol wechseln"] },
        { name: "Premium+", preis: "2,99 €", zusatz: "im Monat (App Store) bzw. je 4 Wochen (Google Play) · oder 29,99 € im Jahr", punkte: ["Alles aus Premium", "Duell-Modus", "Volle Historie", "Parcours-Suche (PLZ und Umkreis)", "Alle 30 Farben und 30 Symbole", "Spine-Profile speichern und vergleichen", "Statistik-Export (CSV)", "Rundenbericht als PDF", "Turnier-Ergebnisliste teilen", "Optik „Lichtung“ mit Fotos aus dem Wald"] }
      ],
      fuss: "Alle Preise inkl. MwSt. Das Abo verlängert sich automatisch und ist jederzeit über den App Store bzw. Google Play kündbar."
    },
    fragen: [
      { frage: "Was kostet Instinct Scoring?", antwort: "Die App ist gratis, und Runden werten bleibt kostenlos. Premium kostet 1,99 €, Premium+ 2,99 € — im App Store je Monat, bei Google Play je vier Wochen. Im Jahr sind es 19,99 € bzw. 29,99 €." },
      { frage: "Brauche ich Internet oder ein Konto?", antwort: "Zum Werten nicht, und ein Konto brauchst du nie; das Profil liegt auf deinem Gerät. Netz brauchen nur Turnierliste, Parcours-Suche, Updates und das Abo, dessen Stand die App beim Start im Store abfragt. Bist du mit einem Profil angemeldet und hast noch kein Premium+, lädt sie außerdem eine Freischaltliste für Premium. Die Parcours-Suche schickt dafür die Postleitzahl an OpenStreetMap-Dienste." },
      { frage: "Welche Wertungen kennt die App?", antwort: "IFAA Hunter mit 20/16/12, IFAA Animal mit bis zu drei Pfeilen (20/16/12, dann 14/10/8, dann 8/6/4), WA 3D mit 11/10/8/5, Scheibe mit 5/4/3 und Freizeit 3D mit 20/18/16/14/10/8. Die Punkte können von der aktuellen Verbandsregel abweichen; für dein Turnier legst du eine eigene Variante mit eigenen Punkten an." },
      { frage: "Auf welchen Geräten läuft die App?", antwort: "Auf iPhone und iPad ab iOS 15, auf Android ab Version 7.0. Bei Google Play ist sie noch im Test." },
      { frage: "Was geht ohne Abo nicht?", antwort: "Statistik, Profil, Turniere, Spine-Rechner, Gruppen, das Löschen von Einträgen und das Einspielen einer Sicherung brauchen Premium. Die Historie zeigt gratis die letzte Runde, mit Premium die letzten drei und mit Premium+ alle." },
      { frage: "Wie kündige ich das Abo?", antwort: "Im App Store oder bei Google Play unter „Abos“. In der App führt „Abo verwalten“ dorthin. „Premium beenden“ siehst du nur in der kostenlosen Testzeit; der Knopf beendet nur diese." },
      { frage: "Wer steckt hinter der App?", antwort: "Instinct Scoring entsteht in Kooperation von Bogensport Instinct und FaNiCa Fun — entwickelt von Bogenschützen für Bogenschützen." }
    ],
    abschluss: { titel: "Dein Parcours. Deine Leistung. Dein Fortschritt.", text: "Der Schütze entscheidet. Die App dokumentiert.", stand: "Im App Store erhältlich — bei Google Play noch im Test." }
  },
  en: {
    bilder: [
      { datei: "bilder/app/instinct-start-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-neue-runde-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-runde-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-zwischenstand-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-auswertung-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-parcours-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-statistik-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-ausruestung-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-spine-1100-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/instinct-lichtung-1100-en.webp", b: 860, h: 1864 }
    ],
    fakten: ["Five scoring systems", "Scoring works offline", "Scoring stays free"],
    blickSatz: "The scoring app for traditional and instinctive archery on 3D and field courses — it replaces the paper sheet.",
    vorteile: [
      { symbol: "ziel", titel: "One tap per hit", text: "Tap the hit zone; the app works out the points in the chosen scoring system." },
      { symbol: "offline", titel: "Scores without a signal", text: "Rounds, courses and statistics are kept on the device, without ads or tracking — in the woods as at home." },
      { symbol: "telefon", titel: "Built for outdoors", text: "Large raised buttons for spot, kill, body and miss, easy to hit even with a glove." },
      { symbol: "schild", titel: "The archer decides", text: "The app neither judges nor corrects. Hits and points of finished rounds stay unchanged." }
    ],
    erlebnis: { titel: "Five scoring systems, one target", kurz: "Target", text: "Tap a zone and see at once what it counts in every system. That is exactly the conversion the app does for you on the course." },
    galerie: { text: "Ten screens from version 1.10.0 in dark mode. The archers, course and points in them are examples.", bilder: [
      { titel: "The home screen", text: "New round, profile, spine calculator and statistics. The green button leads straight to the round." },
      { titel: "Setting up the round", text: "Scoring system, variant, practice or tournament, duel, group and archers on one page." },
      { titel: "Target by target", text: "The animal with distance, stake and slope at the top, below it large buttons for spot, kill, body and miss for each archer." },
      { titel: "The standings", text: "The ranking in the middle of the round, followed by the latest targets with every archer’s points." },
      { titel: "The result", text: "The podium with places one to three, followed by key figures and every archer with their average." },
      { titel: "Your own course", text: "Every target with animal, distance, stake and slope; rounds and pictures have tabs of their own." },
      { titel: "The statistics", text: "Average score, hit rate per zone and record, filtered by archer, draw weight and scoring mode (Premium)." },
      { titel: "The gear", text: "Bows with draw weight and arrow setups with spine and weight on one page." },
      { titel: "The spine calculator", text: "Draw weight, arrow length, point and string turn into a recommendation for wood and carbon (Premium)." },
      { titel: "The “Clearing” look", text: "The same home screen with photos from the woods, available with Premium+." }
    ] },
    szene: [
      { titel: "At the first stake", text: "Scoring system, archers and course sit on one page. After that, only the target counts.", bild: "bilder/app/instinct-neue-runde-1100-en.webp" },
      { titel: "One tap per hit", text: "The buttons are large enough for gloves, and the app works out the points in the chosen system.", bild: "bilder/app/instinct-runde-1100-en.webp" },
      { titel: "In the middle of the round", text: "The standings show who is ahead and what the latest targets brought. All of it offline.", bild: "bilder/app/instinct-zwischenstand-1100-en.webp" },
      { titel: "The podium at the end", text: "Places, averages and hits per zone are settled, and nobody changes the points of a finished round.", bild: "bilder/app/instinct-auswertung-1100-en.webp" },
      { titel: "Over many rounds", text: "The statistics show which gear and which animals bring you better hits.", bild: "bilder/app/instinct-statistik-1100-en.webp" }
    ],
    funktionen: [
      { gruppe: "Round", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Five scoring systems", text: "IFAA Hunter, IFAA Animal, target face, WA 3D and Leisure 3D (20), each with a choice of variant. You can also set up your own with 1 to 3 arrows per target and your own points per zone." },
        { symbol: "wiederholen", name: "Training or tournament", text: "A switch sets whether the round is saved as training or as a tournament." },
        { symbol: "gruppe", name: "Several archers", text: "Several archers in the same round, up to three for free. Unlimited archers, groups, and custom colours and symbols with Premium, teams in duel mode with Premium+." },
        { symbol: "duell", name: "Duel mode", text: "Teams compete against each other, their points are added up (Premium+)." },
        { symbol: "pokal", name: "Interim score and podium", text: "Ranking in the middle of the round, places one to three with all figures at the end." },
        { symbol: "uhr", name: "Pause and resume", text: "A running round can be continued later at any time." }
      ] },
      { gruppe: "Courses and gear", symbol: "ort", liste: [
        { symbol: "ort", name: "Your own courses", text: "Every target with animal, distance, peg and slope — set up once, always in the round. Target photos are free and kept in the “Photos” tab." },
        { symbol: "suche", name: "Course search", text: "Find archery ranges and courses in Germany, Austria and Switzerland by postcode and radius, using OpenStreetMap data (Premium+)." },
        { symbol: "pfeil", name: "Bows and arrow setups", text: "Type, draw weight, bow length and brace height, plus shaft, spine, length, FOC, fletching and point." },
        { symbol: "stapel", name: "Gear per round", text: "The gear is recorded for each round — the history stays right even after a change." },
        { symbol: "rechner", name: "Spine calculator", text: "Recommends the matching wood spine in pounds and carbon spine as a number and saves it as an arrow setup (Premium)." }
      ] },
      { gruppe: "Statistics (Premium)", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Average and hit rate", text: "Average score and hit rate per zone from your last ten rounds. Rounds, targets, arrows and record count across all finished rounds." },
        { symbol: "kurve", name: "Score history", text: "Your points over time as a line chart." },
        { symbol: "hoch", name: "Draw weight comparison", text: "Which bow weight you actually hit better with." },
        { symbol: "stern", name: "By animal", text: "The average per animal shows which targets suit you." },
        { symbol: "gruppe", name: "Duels and teams", text: "A separate analysis when you shoot in groups or against each other." },
        { symbol: "export", name: "CSV export", text: "Export the statistics as a table (Premium+)." }
      ] },
      { gruppe: "Data and tournaments", symbol: "schild", liste: [
        { symbol: "offline", name: "No internet needed", text: "Scoring, courses and statistics work without a connection; the profile is kept on the device." },
        { symbol: "download", name: "Backup as a file", text: "Rounds, archers, courses, bows, arrow setups, groups, your own variants, tournaments, spine profiles and target photos in one file with checksum. The profile and its password are not included, and the file is not encrypted. Backing up is free, restoring is part of Premium." },
        { symbol: "teilen", name: "Report as PDF", text: "Share the round report as a PDF (Premium+)." },
        { symbol: "kalender", name: "Tournaments", text: "Overview of major tournament series with season note and link to the organiser, plus your own tournaments with a date (Premium)." },
        { symbol: "palette", name: "Appearance", text: "Light, dark or like the device, three text sizes and hit buttons as target face, coloured or plain." },
        { symbol: "globus", name: "German and English", text: "Switch the language in the settings." }
      ] }
    ],
    schritte: [
      { titel: "Set up the round", text: "Pick scoring system, mode, archers and course — all on one page." },
      { titel: "Score target by target", text: "Tap the hit zone, move on to the next target. The app does the maths." },
      { titel: "Review", text: "Podium at the end, everything else in the statistics and the PDF report." }
    ],
    neu: { version: "1.10.0 (App Store)", datum: "29 Dec 2026", punkte: [
      "New “Classic” look with wood, sky and logo",
      "New home screen: an open round is visible at a glance",
      "Dark green raised buttons and pictures of real objects instead of symbols",
      "“Clearing” look with photos from the woods (Premium+)",
      "The app icon can now be changed with Premium already"
    ] },
    preise: {
      satz: "Shooting and scoring rounds stays free for good. Premium+ can be tried once for seven days — no payment and no subscription.",
      karten: [
        { name: "Free", preis: "€0", zusatz: "forever", punkte: ["Full rounds and scoring", "3 archers, 1 bow and setup each", "History: last round", "Create backup, change name", "Create your own courses"] },
        { name: "Premium", preis: "€1.99", zusatz: "a month (App Store) or every 4 weeks (Google Play) · or €19.99 a year", punkte: ["Unlimited archers and groups", "Full statistics, profile, tournaments", "Several bows and setups, edit equipment", "Delete, restore backup", "Spine calculator (1 arrow profile)", "History: last 3 rounds", "7 colours and 10 symbols", "Change app icon"] },
        { name: "Premium+", preis: "€2.99", zusatz: "a month (App Store) or every 4 weeks (Google Play) · or €29.99 a year", punkte: ["Everything in Premium", "Duel mode", "Full history", "Course search (postcode and radius)", "All 30 colours and 30 symbols", "Save and compare spine profiles", "Statistics export (CSV)", "Round report as PDF", "Share tournament results", "“Clearing” look with photos from the woods"] }
      ],
      fuss: "All prices incl. VAT. The subscription renews automatically and can be cancelled at any time via the App Store or Google Play."
    },
    fragen: [
      { frage: "What does Instinct Scoring cost?", antwort: "The app is free, and scoring rounds stays free. Premium costs €1.99, Premium+ €2.99 — per month on the App Store, every four weeks on Google Play. A year costs €19.99 or €29.99." },
      { frage: "Do I need internet or an account?", antwort: "Not for scoring, and you never need an account; the profile is kept on your device. Only the tournament list, course search, updates and the subscription need a connection; the app checks its status with the store at launch. If you are signed in with a profile and don’t have Premium+ yet, it also loads a list of Premium unlocks. The course search sends the postcode to OpenStreetMap services." },
      { frage: "Which scoring systems does it know?", antwort: "IFAA Hunter with 20/16/12, IFAA Animal with up to three arrows (20/16/12, then 14/10/8, then 8/6/4), WA 3D with 11/10/8/5, target face with 5/4/3 and Leisure 3D (20) with 20/18/16/14/10/8. The points may differ from the current federation rules; for your tournament you can set up your own variant with your own points." },
      { frage: "Which devices does the app run on?", antwort: "iPhone and iPad with iOS 15 or later, Android 7.0 or later. On Google Play it is still in testing." },
      { frage: "What needs a subscription?", antwort: "Statistics, profile, tournaments, spine calculator, groups, deleting entries and restoring a backup need Premium. The history shows the last round for free, the last three with Premium and all of them with Premium+." },
      { frage: "How do I cancel the subscription?", antwort: "In the App Store or on Google Play under “Subscriptions”. “Manage subscription” in the app takes you there. “End Premium” only appears during the free trial and ends just that." },
      { frage: "Who is behind the app?", antwort: "Instinct Scoring is a cooperation between Bogensport Instinct and FaNiCa Fun — made by archers for archers." }
    ],
    abschluss: { titel: "Your course. Your performance. Your progress.", text: "The archer decides. The app documents.", stand: "Available on the App Store — still in testing on Google Play." }
  }
};
