/// Inhalte der Produktseite Instinct Scoring.
window.PRODUKT_DATEN = {
  app: "instinct", seite: "instinct-scoring", stil: "b-grass",
  symbol: "bilder/marke/app-instinct.webp",
  bilder: [
    { datei: "bilder/app/instinct-1-start.webp", b: 540, h: 1170 },
    { datei: "bilder/app/instinct-2-ziel.webp", b: 540, h: 1170 },
    { datei: "bilder/app/instinct-3-statistik.webp", b: 540, h: 1170 }
  ],
  de: {
    fakten: ["Fünf Wertungssysteme", "Werten ohne Internet", "Werten bleibt gratis"],
    blickSatz: "Die Scoring-App für traditionelles und instinktives Bogenschießen auf 3D- und Feldparcours — sie ersetzt den Papierzettel.",
    vorteile: [
      { symbol: "ziel", titel: "Ein Tipp je Treffer", text: "Trefferzone antippen, die App rechnet die Punkte im gewählten Wertungssystem aus." },
      { symbol: "offline", titel: "Werten ohne Netz", text: "Runden, Parcours und Statistik liegen auf dem Gerät, ohne Werbung und ohne Tracking — im Wald wie zu Hause." },
      { symbol: "telefon", titel: "Gebaut für draußen", text: "Große Tasten für Kill, Körper und Vorbei, gut zu treffen auch mit Handschuh." },
      { symbol: "schild", titel: "Der Schütze entscheidet", text: "Die App bewertet und korrigiert nichts. Abgeschlossene Runden bleiben unverändert." }
    ],
    erlebnis: { titel: "Fünf Wertungssysteme, eine Scheibe", kurz: "Scheibe", text: "Tipp auf eine Zone — du siehst sofort, was sie in jedem System zählt. Genau diese Umrechnung nimmt dir die App im Parcours ab." },
    galerie: { text: "Aufnahmen aus der laufenden App, im Dunkelmodus.", bilder: [
      { titel: "Die Startseite", text: "Neue Runde, Profil, Spine-Rechner und Statistik — der grüne Knopf führt direkt zur Runde." },
      { titel: "Ziel für Ziel", text: "Entfernung, Pflock und Steigung oben, darunter das Zielfoto und die großen Trefferzonen." },
      { titel: "Die Statistik", text: "Punkteschnitt, Trefferquote je Zone und Bestwert der letzten zehn Runden, filterbar nach Schütze, Zuggewicht und Wertungssystem." }
    ] },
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
        { symbol: "ort", name: "Eigene Parcours", text: "Jedes Ziel mit Tiermotiv, Entfernung, Pflock und Steigung — einmal angelegt, immer in der Runde." },
        { symbol: "suche", name: "Parcours-Suche", text: "Bogenplätze und Parcours in Deutschland nach Postleitzahl und Umkreis finden, mit Daten von OpenStreetMap (Premium+)." },
        { symbol: "pfeil", name: "Bögen und Pfeilsetups", text: "Typ, Zuggewicht, Bogenlänge und Standhöhe, dazu Schaft, Spine, Länge, FOC, Befiederung und Spitze." },
        { symbol: "stapel", name: "Ausrüstung je Runde", text: "Die Ausrüstung wird je Runde festgehalten — die Historie stimmt auch nach einem Umbau." },
        { symbol: "rechner", name: "Spine-Rechner", text: "Empfiehlt den passenden Holzspine in Pfund und Carbonspine als Zahl und übernimmt ihn als Pfeilsetup (Premium)." }
      ] },
      { gruppe: "Statistik (Premium)", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Schnitt und Trefferquote", text: "Punkteschnitt, Trefferquote je Zone, Ziele, Pfeile und Bestwert aus deinen letzten zehn Runden." },
        { symbol: "kurve", name: "Punkteverlauf", text: "Deine Punkte über die Zeit als Liniendiagramm." },
        { symbol: "hoch", name: "Zuggewicht-Vergleich", text: "Mit welcher Bogenstärke du tatsächlich besser triffst." },
        { symbol: "stern", name: "Nach Tierart", text: "Der Punkteschnitt je Tiermotiv zeigt, welche Ziele dir liegen." },
        { symbol: "gruppe", name: "Duelle und Teams", text: "Eigene Auswertung, wenn ihr in Gruppen oder gegeneinander schießt." },
        { symbol: "export", name: "Export als CSV", text: "Die Statistik als Tabelle ausgeben (Premium+)." }
      ] },
      { gruppe: "Daten und Turniere", symbol: "schild", liste: [
        { symbol: "offline", name: "Ohne Internet", text: "Werten, Parcours und Statistik laufen ohne Netz; das Profil liegt auf dem Gerät." },
        { symbol: "download", name: "Backup als Datei", text: "Runden, Schützen und Parcours als Datei mit Prüfsumme sichern — ohne Bögen, Pfeilsetups, Gruppen, eigene Turniere und Fotos. Das Einspielen gehört zu Premium." },
        { symbol: "teilen", name: "Bericht als PDF", text: "Den Rundenbericht als PDF teilen (Premium+)." },
        { symbol: "kalender", name: "Turniere", text: "Übersicht großer Turnierserien mit Saisonhinweis und Link zum Veranstalter, dazu eigene Turniere mit Datum (Premium)." },
        { symbol: "globus", name: "Deutsch und Englisch", text: "Die Sprache lässt sich in den Einstellungen wechseln; einzelne Texte gibt es nur auf Deutsch." }
      ] }
    ],
    schritte: [
      { titel: "Runde einrichten", text: "Wertungssystem, Modus, Schützen und Parcours wählen — alles auf einer Seite." },
      { titel: "Ziel für Ziel werten", text: "Trefferzone antippen, weiter zum nächsten Ziel. Die Punkte rechnet die App." },
      { titel: "Auswerten", text: "Podium am Ende, alles Weitere in der Statistik und im Bericht als PDF." }
    ],
    neu: { version: "1.0.1 (App Store)", datum: "04.08.2026", punkte: [
      "Weißes App-Symbol als Standard",
      "Das App-Symbol lässt sich jetzt auch auf dem iPhone wechseln",
      "Die Datensicherung sitzt direkt im Profil unter den Profil-Einstellungen",
      "Kleinere Verbesserungen an den Einstellungen"
    ] },
    preise: {
      satz: "Runden schießen und werten bleibt dauerhaft kostenlos. Premium+ lässt sich einmalig sieben Tage gratis testen — ohne Zahlung und ohne Abo.",
      karten: [
        { name: "Gratis", preis: "0 €", zusatz: "für immer", punkte: ["Spielen und Runden komplett", "3 Schützen, je 1 Bogen und Setup", "Historie: letzte Runde", "Backup erstellen, Name ändern", "Eigene Parcours anlegen"] },
        { name: "Premium", preis: "1,99 €", zusatz: "im Monat (App Store) bzw. je 4 Wochen (Google Play) · oder 19,99 € im Jahr", punkte: ["Unbegrenzt Schützen und Gruppen", "Statistik komplett, Profil, Turniere", "Mehrere Bögen und Setups, Equipment ändern", "Löschen, Backup einspielen", "Spine-Rechner (1 Pfeil-Profil)", "Historie: letzte 3 Runden", "7 Farben und 10 Symbole"] },
        { name: "Premium+", preis: "2,99 €", zusatz: "im Monat (App Store) bzw. je 4 Wochen (Google Play) · oder 29,99 € im Jahr", punkte: ["Alles aus Premium", "Duell-Modus", "Volle Historie", "Parcours-Suche (PLZ und Umkreis)", "Alle 30 Farben und 30 Symbole", "Spine-Profile speichern und vergleichen", "Statistik-Export (CSV)", "Rundenbericht als PDF", "Turnier-Ergebnisliste teilen", "App-Symbol wechseln"] }
      ],
      fuss: "Alle Preise inkl. MwSt. Das Abo verlängert sich automatisch und ist jederzeit über den App Store bzw. Google Play kündbar."
    },
    fragen: [
      { frage: "Was kostet Instinct Scoring?", antwort: "Die App ist gratis, und Runden werten bleibt kostenlos. Premium kostet 1,99 €, Premium+ 2,99 € — im App Store je Monat, bei Google Play je vier Wochen. Im Jahr sind es 19,99 € bzw. 29,99 €." },
      { frage: "Brauche ich Internet oder ein Konto?", antwort: "Zum Werten nicht, und ein Konto brauchst du nie; das Profil liegt auf deinem Gerät. Netz brauchen nur Turnierliste, Parcours-Suche, Updates und der Abo-Kauf. Die Parcours-Suche schickt dafür die Postleitzahl an OpenStreetMap-Dienste." },
      { frage: "Welche Wertungen kennt die App?", antwort: "IFAA Hunter mit 20/16/12, IFAA Animal mit bis zu drei Pfeilen (20/16/12, dann 14/10/8, dann 8/6/4), WA 3D mit 11/10/8/5, Scheibe mit 5/4/3 und Freizeit 3D mit 20/18/16/14/10/8. Die Punkte können von der aktuellen Verbandsregel abweichen; für dein Turnier legst du eine eigene Variante mit eigenen Punkten an." },
      { frage: "Auf welchen Geräten läuft die App?", antwort: "Auf iPhone und iPad ab iOS 15, auf Android ab Version 7.0. Bei Google Play ist sie noch im Test." },
      { frage: "Was geht ohne Abo nicht?", antwort: "Statistik, Profil, Turniere, Spine-Rechner, Gruppen, das Löschen von Einträgen und das Einspielen einer Sicherung brauchen Premium. Die Historie zeigt gratis die letzte Runde, mit Premium die letzten drei und mit Premium+ alle." },
      { frage: "Wie kündige ich das Abo?", antwort: "Im App Store oder bei Google Play unter „Abos“. Der Knopf „Premium beenden“ in der App kündigt das Abo nicht." },
      { frage: "Wer steckt hinter der App?", antwort: "Instinct Scoring entsteht in Kooperation von Bogensport Instinct und FaNiCa Fun — entwickelt von Bogenschützen für Bogenschützen." }
    ],
    abschluss: { titel: "Dein Parcours. Deine Leistung. Dein Fortschritt.", text: "Der Schütze entscheidet. Die App dokumentiert.", stand: "Im App Store erhältlich — bei Google Play noch im Test." }
  },
  en: {
    fakten: ["Five scoring systems", "Scoring works offline", "Scoring stays free"],
    blickSatz: "The scoring app for traditional and instinctive archery on 3D and field courses — it replaces the paper sheet.",
    vorteile: [
      { symbol: "ziel", titel: "One tap per hit", text: "Tap the hit zone; the app works out the points in the chosen scoring system." },
      { symbol: "offline", titel: "Scores without a signal", text: "Rounds, courses and statistics are kept on the device, without ads or tracking — in the woods as at home." },
      { symbol: "telefon", titel: "Built for outdoors", text: "Large buttons for kill, body and miss, easy to hit even with a glove." },
      { symbol: "schild", titel: "The archer decides", text: "The app neither judges nor corrects. Finished rounds stay unchanged." }
    ],
    erlebnis: { titel: "Five scoring systems, one target", kurz: "Target", text: "Tap a zone and see at once what it counts in every system. That is exactly the conversion the app does for you on the course." },
    galerie: { text: "Screens from the running app, in dark mode.", bilder: [
      { titel: "The home screen", text: "New round, profile, spine calculator and statistics — the green button leads straight to the round." },
      { titel: "Target by target", text: "Distance, peg and slope at the top, below them the target photo and the large hit zones." },
      { titel: "The statistics", text: "Average score, hit rate per zone and best score of the last ten rounds, filtered by archer, draw weight and scoring system." }
    ] },
    funktionen: [
      { gruppe: "Round", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Five scoring systems", text: "IFAA Hunter, IFAA Animal, target face, WA 3D and Club 3D, each with a choice of variant. You can also set up your own with 1 to 3 arrows per target and your own points per zone." },
        { symbol: "wiederholen", name: "Training or tournament", text: "A switch sets whether the round is saved as training or as a tournament." },
        { symbol: "gruppe", name: "Several archers", text: "Several archers in the same round, up to three for free. Unlimited archers, groups, and custom colours and symbols with Premium, teams in duel mode with Premium+." },
        { symbol: "duell", name: "Duel mode", text: "Teams compete against each other, their points are added up (Premium+)." },
        { symbol: "pokal", name: "Interim score and podium", text: "Ranking in the middle of the round, places one to three with all figures at the end." },
        { symbol: "uhr", name: "Pause and resume", text: "A running round can be continued later at any time." }
      ] },
      { gruppe: "Courses and gear", symbol: "ort", liste: [
        { symbol: "ort", name: "Your own courses", text: "Every target with animal, distance, peg and slope — set up once, always in the round." },
        { symbol: "suche", name: "Course search", text: "Find archery ranges and courses in Germany by postcode and radius, using OpenStreetMap data (Premium+)." },
        { symbol: "pfeil", name: "Bows and arrow setups", text: "Type, draw weight, bow length and brace height, plus shaft, spine, length, FOC, fletching and point." },
        { symbol: "stapel", name: "Gear per round", text: "The gear is recorded for each round — the history stays right even after a change." },
        { symbol: "rechner", name: "Spine calculator", text: "Recommends the matching wood spine in pounds and carbon spine as a number and saves it as an arrow setup (Premium)." }
      ] },
      { gruppe: "Statistics (Premium)", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Average and hit rate", text: "Average score, hit rate per zone, targets, arrows and best score from your last ten rounds." },
        { symbol: "kurve", name: "Score history", text: "Your points over time as a line chart." },
        { symbol: "hoch", name: "Draw weight comparison", text: "Which bow weight you actually hit better with." },
        { symbol: "stern", name: "By animal", text: "The average per animal shows which targets suit you." },
        { symbol: "gruppe", name: "Duels and teams", text: "A separate analysis when you shoot in groups or against each other." },
        { symbol: "export", name: "CSV export", text: "Export the statistics as a table (Premium+)." }
      ] },
      { gruppe: "Data and tournaments", symbol: "schild", liste: [
        { symbol: "offline", name: "No internet needed", text: "Scoring, courses and statistics work without a connection; the profile is kept on the device." },
        { symbol: "download", name: "Backup as a file", text: "Save rounds, archers and courses as a file with checksum — without bows, arrow setups, groups, your own tournaments and photos. Restoring is part of Premium." },
        { symbol: "teilen", name: "Report as PDF", text: "Share the round report as a PDF (Premium+)." },
        { symbol: "kalender", name: "Tournaments", text: "Overview of major tournament series with season note and link to the organiser, plus your own tournaments with a date (Premium)." },
        { symbol: "globus", name: "German and English", text: "Switch the language in the settings; a few texts are in German only." }
      ] }
    ],
    schritte: [
      { titel: "Set up the round", text: "Pick scoring system, mode, archers and course — all on one page." },
      { titel: "Score target by target", text: "Tap the hit zone, move on to the next target. The app does the maths." },
      { titel: "Review", text: "Podium at the end, everything else in the statistics and the PDF report." }
    ],
    neu: { version: "1.0.1 (App Store)", datum: "4 Aug 2026", punkte: [
      "White app icon as the default",
      "The app icon can now be changed on the iPhone too",
      "Backup now sits directly in the profile under the profile settings",
      "Minor improvements to the settings"
    ] },
    preise: {
      satz: "Shooting and scoring rounds stays free for good. Premium+ can be tried once for seven days — no payment and no subscription.",
      karten: [
        { name: "Free", preis: "€0", zusatz: "forever", punkte: ["Full rounds and scoring", "3 archers, 1 bow and setup each", "History: last round", "Create backup, change name", "Create your own courses"] },
        { name: "Premium", preis: "€1.99", zusatz: "a month (App Store) or every 4 weeks (Google Play) · or €19.99 a year", punkte: ["Unlimited archers and groups", "Full statistics, profile, tournaments", "Several bows and setups, edit equipment", "Delete, restore backup", "Spine calculator (1 arrow profile)", "History: last 3 rounds", "7 colours and 10 symbols"] },
        { name: "Premium+", preis: "€2.99", zusatz: "a month (App Store) or every 4 weeks (Google Play) · or €29.99 a year", punkte: ["Everything in Premium", "Duel mode", "Full history", "Course search (postcode and radius)", "All 30 colours and 30 symbols", "Save and compare spine profiles", "Statistics export (CSV)", "Round report as PDF", "Share tournament results", "Change app icon"] }
      ],
      fuss: "All prices incl. VAT. The subscription renews automatically and can be cancelled at any time via the App Store or Google Play."
    },
    fragen: [
      { frage: "What does Instinct Scoring cost?", antwort: "The app is free, and scoring rounds stays free. Premium costs €1.99, Premium+ €2.99 — per month on the App Store, every four weeks on Google Play. A year costs €19.99 or €29.99." },
      { frage: "Do I need internet or an account?", antwort: "Not for scoring, and you never need an account; the profile is kept on your device. Only the tournament list, course search, updates and buying a subscription need a connection. The course search sends the postcode to OpenStreetMap services." },
      { frage: "Which scoring systems does it know?", antwort: "IFAA Hunter with 20/16/12, IFAA Animal with up to three arrows (20/16/12, then 14/10/8, then 8/6/4), WA 3D with 11/10/8/5, target face with 5/4/3 and Club 3D with 20/18/16/14/10/8. The points may differ from the current federation rules; for your tournament you can set up your own variant with your own points." },
      { frage: "Which devices does the app run on?", antwort: "iPhone and iPad with iOS 15 or later, Android 7.0 or later. On Google Play it is still in testing." },
      { frage: "What needs a subscription?", antwort: "Statistics, profile, tournaments, spine calculator, groups, deleting entries and restoring a backup need Premium. The history shows the last round for free, the last three with Premium and all of them with Premium+." },
      { frage: "How do I cancel the subscription?", antwort: "In the App Store or on Google Play under “Subscriptions”. The “Premium beenden” button in the app does not cancel the subscription." },
      { frage: "Who is behind the app?", antwort: "Instinct Scoring is a cooperation between Bogensport Instinct and FaNiCa Fun — made by archers for archers." }
    ],
    abschluss: { titel: "Your course. Your performance. Your progress.", text: "The archer decides. The app documents.", stand: "Available on the App Store — still in testing on Google Play." }
  }
};
