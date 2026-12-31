/// Inhalte der Produktseite ScoreWerk.
window.PRODUKT_DATEN = {
  app: "scorewerk", seite: "scorewerk", stil: "b-lantern", quer: true,
  symbol: "bilder/marke/app-scorewerk.webp",
  bilder: [
    { datei: "bilder/app/scorewerk-uebersicht.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-chart.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-signale.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-bewertung.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-flaggen.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-favoriten.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-app-160.webp", b: 1800, h: 1068 },
    { datei: "bilder/app/scorewerk-app-mehr-160.webp", b: 1800, h: 1068 }
  ],
  de: {
    fakten: ["Windows · 64 Bit", "Android", "Ohne Konto"],
    blickSatz: "Ein Programm für den PC und eine App für das Handy, die Aktien nach festen Regeln bewerten und das eigene Depot auf einer Seite zeigen. Ein privates Projekt, die Android-App kann jeder testen.",
    vorteile: [
      { symbol: "liste", titel: "Drei Wertungen", text: "Levermann, Piotroski F-Score und Trend-Template stehen je Aktie nebeneinander." },
      { symbol: "ziel", titel: "Ein Regelsignal", text: "Fünf Stimmen ergeben Kaufen, Halten oder Verkaufen, jede mit Begründung." },
      { symbol: "diagramm", titel: "3D-Diagramme", text: "Depot und Kurse räumlich dargestellt; ein Klick spielt den Verlauf von links nach rechts ab." },
      { symbol: "schloss", titel: "Auf dem eigenen Gerät", text: "Kein Konto und kein eigener Server. Alle Daten liegen in einer Datei auf dem PC oder dem Handy." }
    ],
    galerie: { text: "Sechs Aufnahmen aus dem PC-Programm 1.5.0, danach die Android-App 1.6.0 in ihrem eigenen Aussehen. Firmen, Kurse und Kennzahlen darin sind frei erfunden.", bilder: [
      { titel: "Die Übersicht", text: "Gruppen, Regelsignale, Wertungen, Positionen, Depotverlauf, Zonen und Flaggen auf einer Seite." },
      { titel: "Chart und Zonen", text: "Kerzen in 3D mit Unterstützung, Widerstand und erkannter Flagge, rechts die fünf Stimmen." },
      { titel: "Die Empfehlungen", text: "Was die Regeln sagen, mit einem Satz Begründung je Position." },
      { titel: "Die Wertungen", text: "Drei Systeme nebeneinander; ein Klick zeigt die einzelnen Kriterien." },
      { titel: "Die Flaggen", text: "Schalter bestimmen, welche Treffer erscheinen: Flaggen, Wimpel, Ausbrüche, Hochs und Tiefs, Zonen und Signale." },
      { titel: "Die Favoriten", text: "Eigener Kaufkurs, Gewinn oder Verlust, Punkte und Stufe." },
      { titel: "Die App", text: "Dieselben Bereiche als Sternwarte: Übersicht, Chart und Wertungen. Kaufen ist grün, Halten blau, Verkaufen orange." },
      { titel: "Noch mehr aus der App", text: "Empfehlungen, Favoriten und die Seite „Mehr“. Unten führen Planeten durch die Bereiche." }
    ] },
    szene: [
      { titel: "Eine Aktie, drei Blickwinkel", text: "Levermann, Piotroski und Trend-Template rechnen unabhängig voneinander.", bild: "bilder/app/scorewerk-bewertung.webp" },
      { titel: "Der Kurs im Raum", text: "Kerzen in 3D, dazu Unterstützung, Widerstand und erkannte Flaggen.", bild: "bilder/app/scorewerk-chart.webp" },
      { titel: "Fünf Stimmen, ein Signal", text: "Jede Stimme nennt ihren Grund. Fehlen Daten, steht das dort.", bild: "bilder/app/scorewerk-signale.webp" },
      { titel: "Das Depot auf einer Seite", text: "Positionen, Wertungen und Verlauf seit dem Stichtag, gespeichert auf dem eigenen Gerät.", bild: "bilder/app/scorewerk-uebersicht.webp" }
    ],
    funktionen: [
      { gruppe: "Bewerten", symbol: "liste", liste: [
        { symbol: "haken", name: "Levermann", text: "13 Kriterien zu Gewinn, Preis und Kursverlauf mit eigenen Tabellen für Large Caps, Small & Mid Caps und Finanzwerte." },
        { symbol: "schild", name: "Piotroski F-Score", text: "Neun Fragen an die Bilanz: Verdient das Unternehmen Geld, sinken die Schulden, steigt die Marge? Für Finanzwerte nicht anwendbar." },
        { symbol: "hoch", name: "Trend-Template", text: "Acht Bedingungen nach Minervini: Durchschnittslinien, Abstand zu Jahreshoch und Jahrestief, Stärke gegenüber dem Index." },
        { symbol: "zahnrad", name: "Eigene Profile", text: "Grenzen, Punkte, Gewichte und Stufen selbst festlegen. Alte Bewertungen behalten ihre Regelfassung." },
        { symbol: "suche", name: "Herleitung", text: "Zeigt zu jedem Wert, wie er entsteht und was sich für die nächste Stufe ändern müsste. Fehlende Werte geben keine Punkte." }
      ] },
      { gruppe: "Signale", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Fünf Stimmen", text: "Levermann, Piotroski, Trend, Chartmuster und Zone stimmen ab. Fehlen Daten, steht das dort." },
        { symbol: "ebenen", name: "Zonen", text: "Unterstützung und Widerstand werden aus dem Kursverlauf erkannt, mit Abstand zum Kurs und Chance zu Risiko." },
        { symbol: "blitz", name: "Flaggen und Wimpel", text: "Bullische und bärische Muster mit Ausbruch und einer Güte von 0 bis 100." },
        { symbol: "wiederholen", name: "Rückblick", text: "Prüft Zonen, Muster und Trend an den gespeicherten Kursen: Was wurde nach 20 Handelstagen daraus?" }
      ] },
      { gruppe: "Depot", symbol: "ordner", liste: [
        { symbol: "kalender", name: "Seit dem Stichtag", text: "Jede Position mit dem Kurs vom Stichtag, dem heutigen Kurs und der Veränderung in Prozent." },
        { symbol: "stern", name: "Favoriten", text: "Eigener Kaufkurs mit Gewinn oder Verlust in Prozent; Aktiensplits werden umgerechnet." },
        { symbol: "auge", name: "Watchlists", text: "Eigene Listen anlegen, Aktien suchen oder aus DAX, Dow Jones, Nasdaq 100 und S&P 500 übernehmen." },
        { symbol: "duell", name: "Vergleich", text: "Zwei bis sechs Aktien nebeneinander: Kennzahlen, Punkte und Stufe." }
      ] },
      { gruppe: "Verlauf", symbol: "kurve", liste: [
        { symbol: "diagramm", name: "Chart", text: "3D oder 2D, Durchschnittslinien, Volumen und eigene Linien." },
        { symbol: "kurve", name: "Historie", text: "Punkte und Kennzahlen im Zeitverlauf. Zwei Stichtage zeigen, welche Kriterien die Änderung verursacht haben." },
        { symbol: "stift", name: "Eigene Werte", text: "Kennzahlen von Hand eintragen oder aus einer CSV-Datei einlesen, Ergebnisse als CSV oder Excel ausgeben." },
        { symbol: "sync", name: "PC und Handy", text: "Eine Sicherungsdatei bringt den Stand vom PC auf das Handy und zurück. Von selbst gleichen sich beide nicht ab." }
      ] }
    ],
    schritte: [
      { titel: "Aufnehmen", text: "Aktie suchen, aus einem Index wählen oder eine Depot-Datei einlesen." },
      { titel: "Abrufen", text: "„Kurse abrufen“ holt Kurse und Kennzahlen, die Wertungen entstehen von selbst." },
      { titel: "Ansehen", text: "Übersicht, Signale, Zonen und Verlauf vergleichen." }
    ],
    neu: { version: "1.6.0 (Android-App)", datum: "31.12.2026", punkte: [
      "Neues Aussehen als Sternwarte, mit Planeten als Leiste unten",
      "Eigene Aufteilung im Querformat",
      "Eine Auswahl aus einem Index wird gespeichert, die Liste bleibt beim Auswählen stehen",
      "Die Zurück-Taste bleibt in der App, und der Rückblick stürzt nicht mehr ab",
      "Ohne Netz meldet die App „keine Verbindung“"
    ] },
    fragen: [
      { frage: "Kann ich ScoreWerk bekommen?", antwort: "Die Android-App ja: Die Testfassung lädst du hier auf der Seite. ScoreWerk ist ein privates Projekt, zu kaufen gibt es nichts. Das Programm für Windows gibt es nicht zum Herunterladen." },
      { frage: "Ist das eine Anlageberatung?", antwort: "Nein. Das Programm rechnet feste Regeln nach. Kaufen, Halten und Verkaufen sind das Ergebnis dieser Regeln, keine Empfehlung." },
      { frage: "Auf welchen Geräten läuft es?", antwort: "Als Programm unter Windows (Fassung 1.5.0) und als App für Android (Fassung 1.6.0). Eine iPhone-Fassung ist vorbereitet, aber noch nicht gebaut." },
      { frage: "Braucht ScoreWerk Internet?", antwort: "Nur zum Abrufen von Kursen, Kennzahlen und Index-Listen und für den Update-Knopf. Alles Gespeicherte lässt sich ohne Netz ansehen." },
      { frage: "Woher kommen die Daten?", antwort: "Kurse und Kennzahlen aus frei zugänglichen Finanzquellen im Netz, die Index-Listen aus Wikipedia. Gespeichert wird alles nur auf dem eigenen Gerät." },
      { frage: "In welcher Sprache läuft es?", antwort: "Nur auf Deutsch." }
    ],
    abschluss: { titel: "Punkte statt Bauchgefühl.", text: "Feste Regeln, nachvollziehbar bis zum einzelnen Wert.", stand: "Privates Projekt — die Android-App kann jeder testen, zu kaufen gibt es nichts." }
  },
  en: {
    fakten: ["Windows · 64-bit", "Android", "No account"],
    blickSatz: "A program for the PC and an app for the phone that rate shares by fixed rules and show your own portfolio on one page. A private project; anyone can test the Android app.",
    vorteile: [
      { symbol: "liste", titel: "Three ratings", text: "Levermann, Piotroski F-Score and Trend Template side by side for every share." },
      { symbol: "ziel", titel: "One rule signal", text: "Five votes add up to buy, hold or sell, each with its reason." },
      { symbol: "diagramm", titel: "3D charts", text: "Portfolio and prices shown in depth; a click plays the history from left to right." },
      { symbol: "schloss", titel: "On your own device", text: "No account and no server of its own. All data sits in one file on the PC or the phone." }
    ],
    galerie: { text: "Six shots from the PC program 1.5.0, then the Android app 1.6.0 with a look of its own. The companies, prices and key figures in them are made up.", bilder: [
      { titel: "The overview", text: "Groups, rule signals, ratings, positions, portfolio history, zones and flags on one page." },
      { titel: "Chart and zones", text: "3D candles with support, resistance and a detected flag, the five votes on the right." },
      { titel: "The recommendations", text: "What the rules say, with one sentence of reasoning per position." },
      { titel: "The ratings", text: "Three systems side by side; a click shows the individual criteria." },
      { titel: "The flags", text: "Switches decide which hits appear: flags, pennants, breakouts, highs and lows, zones and signals." },
      { titel: "The favourites", text: "Your own purchase price, gain or loss, points and level." },
      { titel: "The app", text: "The same areas as an observatory: overview, chart and ratings. Buy is green, hold blue, sell orange. The app is in German." },
      { titel: "More from the app", text: "Recommendations, favourites and the “More” page. Planets at the bottom lead through the areas." }
    ] },
    szene: [
      { titel: "One share, three angles", text: "Levermann, Piotroski and Trend Template calculate independently of each other.", bild: "bilder/app/scorewerk-bewertung.webp" },
      { titel: "The price in space", text: "3D candles with support, resistance and detected flags.", bild: "bilder/app/scorewerk-chart.webp" },
      { titel: "Five votes, one signal", text: "Every vote states its reason. If data is missing, it says so.", bild: "bilder/app/scorewerk-signale.webp" },
      { titel: "The portfolio on one page", text: "Positions, ratings and the history since the key date, stored on your own device.", bild: "bilder/app/scorewerk-uebersicht.webp" }
    ],
    funktionen: [
      { gruppe: "Rate", symbol: "liste", liste: [
        { symbol: "haken", name: "Levermann", text: "13 criteria on earnings, price and price history with separate tables for large caps, small & mid caps and financials." },
        { symbol: "schild", name: "Piotroski F-Score", text: "Nine questions to the balance sheet: does the company earn money, is debt falling, is the margin rising? Not applicable to financials." },
        { symbol: "hoch", name: "Trend Template", text: "Eight conditions after Minervini: moving averages, distance to the 52-week high and low, strength against the index." },
        { symbol: "zahnrad", name: "Your own profiles", text: "Set thresholds, points, weights and levels yourself. Old ratings keep the version of the rules they were made with." },
        { symbol: "suche", name: "Derivation", text: "Shows how each value comes about and what would have to change for the next level. Missing values score no points." }
      ] },
      { gruppe: "Signals", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Five votes", text: "Levermann, Piotroski, trend, chart pattern and zone cast a vote. If data is missing, it says so." },
        { symbol: "ebenen", name: "Zones", text: "Support and resistance are detected from the price history, with distance to the price and reward to risk." },
        { symbol: "blitz", name: "Flags and pennants", text: "Bullish and bearish patterns with breakout and a quality from 0 to 100." },
        { symbol: "wiederholen", name: "Look back", text: "Checks zones, patterns and trend against the stored prices: what came of them after 20 trading days?" }
      ] },
      { gruppe: "Portfolio", symbol: "ordner", liste: [
        { symbol: "kalender", name: "Since the key date", text: "Every position with its price on the key date, today's price and the change in percent." },
        { symbol: "stern", name: "Favourites", text: "Your own purchase price with gain or loss in percent; stock splits are converted." },
        { symbol: "auge", name: "Watchlists", text: "Create your own lists, search for shares or add them from the DAX, Dow Jones, Nasdaq 100 and S&P 500." },
        { symbol: "duell", name: "Comparison", text: "Two to six shares side by side: key figures, points and level." }
      ] },
      { gruppe: "History", symbol: "kurve", liste: [
        { symbol: "diagramm", name: "Chart", text: "3D or 2D, moving averages, volume and your own lines." },
        { symbol: "kurve", name: "Development", text: "Points and key figures over time. Two key dates show which criteria caused the change." },
        { symbol: "stift", name: "Your own values", text: "Enter key figures by hand or import them from a CSV file, and export results as CSV or Excel." },
        { symbol: "sync", name: "PC and phone", text: "A backup file takes the data from the PC to the phone and back. The two do not sync by themselves." }
      ] }
    ],
    schritte: [
      { titel: "Add", text: "Search for a share, pick it from an index or import a portfolio file." },
      { titel: "Fetch", text: "One button fetches prices and key figures; the ratings follow by themselves." },
      { titel: "Look", text: "Compare overview, signals, zones and history." }
    ],
    neu: { version: "1.6.0 (Android app)", datum: "31 Dec 2026", punkte: [
      "A new look as an observatory, with planets as the bottom bar",
      "A layout of its own in landscape",
      "A selection from an index is saved, and the list stays put while you select",
      "The back button stays inside the app, and the look-back no longer crashes",
      "Without a connection the app says so"
    ] },
    fragen: [
      { frage: "Can I get ScoreWerk?", antwort: "The Android app, yes: you download the test build here on the page. ScoreWerk is a private project and there is nothing to buy. The Windows program is not available for download." },
      { frage: "Is this investment advice?", antwort: "No. The program works through fixed rules. Buy, hold and sell are the result of those rules, not a recommendation." },
      { frage: "Which devices does it run on?", antwort: "As a program on Windows (version 1.5.0) and as an app on Android (version 1.6.0). An iPhone version is prepared but not built yet." },
      { frage: "Does ScoreWerk need the internet?", antwort: "Only to fetch prices, key figures and index lists and for the update button. Everything stored can be viewed offline." },
      { frage: "Where does the data come from?", antwort: "Prices and key figures from freely available financial sources on the web, the index lists from Wikipedia. Everything is stored only on your own device." },
      { frage: "Which language does it use?", antwort: "German only." }
    ],
    abschluss: { titel: "Points, not gut feeling.", text: "Fixed rules, traceable down to every single value.", stand: "Private project — anyone can test the Android app, nothing to buy." }
  }
};
