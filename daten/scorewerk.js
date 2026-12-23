/// Inhalte der Produktseite ScoreWerk.
window.PRODUKT_DATEN = {
  app: "scorewerk", seite: "scorewerk", stil: "b-lantern", quer: true,
  symbol: "bilder/marke/app-scorewerk.webp",
  bilder: [
    { datei: "bilder/app/scorewerk-uebersicht.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-bewertung.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-chart.webp", b: 1200, h: 712 },
    { datei: "bilder/app/scorewerk-favoriten.webp", b: 1200, h: 712 }
  ],
  de: {
    fakten: ["Windows · 64 Bit", "Privat", "Ohne Konto"],
    blickSatz: "Ein Windows-Programm, das Aktien nach festen Punkteregeln bewertet und zeigt, wie sich Punkte und Kurse mit jeder Aktualisierung entwickeln.",
    vorteile: [
      { symbol: "liste", titel: "Punkteregeln", text: "Bewertung nach den Checklisten von Levermann, getrennt für große, kleine und mittlere sowie Finanzwerte." },
      { symbol: "zahnrad", titel: "Eigene Profile", text: "Grenzen, Punkte und Stufen für Kaufen, Halten und Verkaufen selbst festlegen." },
      { symbol: "kurve", titel: "Verlauf", text: "Jede Bewertung bleibt gespeichert und lässt sich im Diagramm nachverfolgen." },
      { symbol: "schloss", titel: "Auf dem Rechner", text: "Kein Konto, alle Daten liegen in einer Datei auf dem eigenen PC." }
    ],
    galerie: { text: "Vier Aufnahmen aus Fassung 1.4.2. Die Aktien darin sind erfundene Testdaten.", bilder: [
      { titel: "Das Dashboard", text: "Bewertete Aktien, Stufen und die letzten Änderungen auf einen Blick." },
      { titel: "Die Bewertung", text: "Jedes Kriterium mit Wert, Quelle, Punkten und der Herleitung dahinter." },
      { titel: "Der Chart", text: "Kursverlauf mit Durchschnittslinien und automatisch erkannten Unterstützungs- und Widerstandszonen." },
      { titel: "Die Favoriten", text: "Kaufkurs, Gewinn oder Verlust seit Kauf und seit jeder Aktualisierung, dazu Punkte und Stufe." }
    ] },
    funktionen: [
      { gruppe: "Bewerten", symbol: "liste", liste: [
        { symbol: "haken", name: "Klassisches Profil", text: "Die 13 Kriterien nach Levermann mit eigenen Tabellen für Large Caps, Small & Mid Caps und Finanzwerte." },
        { symbol: "zahnrad", name: "Mein Profil", text: "Eine eigene Kopie mit anpassbaren Bändern, Punkten und Stufengrenzen." },
        { symbol: "stift", name: "Eigene Werte", text: "Kennzahlen von Hand eintragen oder aus einer CSV-Datei einlesen, Ergebnisse als CSV oder Excel ausgeben." },
        { symbol: "ziel", name: "Datenabdeckung", text: "Fehlende Werte geben keine Punkte. Die Detailseite zeigt, wie viel Prozent der Kriterien bewertet werden konnten." },
        { symbol: "suche", name: "Herleitung", text: "Zeigt zu jedem Wert, wie er entsteht und was sich für die nächste Stufe ändern müsste." }
      ] },
      { gruppe: "Beobachten", symbol: "auge", liste: [
        { symbol: "globus", name: "Aus Index wählen", text: "Aktien aus DAX, Dow Jones, Nasdaq 100 und S&P 500 übernehmen." },
        { symbol: "stern", name: "Favoriten", text: "Eigener Kaufkurs, Gewinn oder Verlust in Prozent und Stufe je Aktie. Nach einem Aktiensplit passt du den Kaufkurs von Hand an." },
        { symbol: "duell", name: "Vergleich", text: "Zwei bis sechs Aktien nebeneinander: Kennzahlen, Punkte und Gesamtbewertung." },
        { symbol: "liste", name: "Watchlists", text: "Mehrere eigene Listen zum Beobachten anlegen." },
        { symbol: "diagramm", name: "Chart", text: "Kerzen oder Linie, Durchschnittslinien, eigene Linien per Klick." }
      ] },
      { gruppe: "Verlauf", symbol: "kurve", liste: [
        { symbol: "kurve", name: "Punkteverlauf", text: "Wie sich die Punkte mit jeder Aktualisierung verändert haben." },
        { symbol: "kalender", name: "Stichtage", text: "Zwei Zeitpunkte vergleichen und sehen, welche Kriterien die Änderung verursacht haben." },
        { symbol: "schild", name: "Sicherung", text: "Die Datenbank wird täglich automatisch gesichert, die letzten zehn Stände bleiben erhalten." },
        { symbol: "wiederholen", name: "Sparsame Abrufe", text: "Kurse beim Start, Kennzahlen nur für Favoriten und ausgewählte Aktien." }
      ] }
    ],
    schritte: [
      { titel: "Aufnehmen", text: "Aktie suchen oder aus einem Index wählen." },
      { titel: "Aktualisieren", text: "Kurse und Kennzahlen holen, die Punkte entstehen von selbst." },
      { titel: "Vergleichen", text: "Stufen, Favoriten und Verlauf ansehen." }
    ],
    fragen: [
      { frage: "Kann ich ScoreWerk bekommen?", antwort: "Nein. ScoreWerk ist ein privates Projekt, das ich nur selbst nutze; es gibt keinen Download und nichts zu kaufen." },
      { frage: "Ist das eine Anlageberatung?", antwort: "Nein. Das Programm rechnet feste Regeln nach. Die Stufen Kaufen, Halten und Verkaufen sind das Ergebnis dieser Regeln, keine Empfehlung." },
      { frage: "In welcher Sprache läuft das Programm?", antwort: "Nur auf Deutsch." },
      { frage: "Woher kommen die Daten?", antwort: "Kurse und Kennzahlen aus frei zugänglichen Finanzquellen im Netz, die Index-Listen aus Wikipedia. Gespeichert wird alles nur auf dem eigenen Rechner." }
    ],
    abschluss: { titel: "Punkte statt Bauchgefühl.", text: "Feste Regeln, nachvollziehbar bis zum einzelnen Wert.", stand: "Privates Projekt — kein Download, nichts zu kaufen." }
  },
  en: {
    fakten: ["Windows · 64-bit", "Private", "No account"],
    blickSatz: "A Windows program that rates shares by fixed point rules and shows how points and prices develop with every update.",
    vorteile: [
      { symbol: "liste", titel: "Point rules", text: "Rating by Levermann's checklists, separate for large, small and mid-sized, and financial stocks." },
      { symbol: "zahnrad", titel: "Own profiles", text: "Set the thresholds, points and the levels for buy, hold and sell yourself." },
      { symbol: "kurve", titel: "History", text: "Every rating is kept and can be followed in a chart." },
      { symbol: "schloss", titel: "On the computer", text: "No account, all data sits in one file on your own PC." }
    ],
    galerie: { text: "Four shots from version 1.4.2. The shares in them are made-up test data.", bilder: [
      { titel: "The dashboard", text: "Rated shares, levels and the latest changes at a glance." },
      { titel: "The rating", text: "Every criterion with value, source, points and how it was derived." },
      { titel: "The chart", text: "Price history with moving averages and automatically detected support and resistance zones." },
      { titel: "The favourites", text: "Purchase price, gain or loss since purchase and since every update, plus points and level." }
    ] },
    funktionen: [
      { gruppe: "Rate", symbol: "liste", liste: [
        { symbol: "haken", name: "Classic profile", text: "Levermann's 13 criteria with separate tables for large caps, small & mid caps and financials." },
        { symbol: "zahnrad", name: "My profile", text: "A copy of your own with adjustable bands, points and level thresholds." },
        { symbol: "stift", name: "Your own values", text: "Enter key figures by hand or import them from a CSV file, and export results as CSV or Excel." },
        { symbol: "ziel", name: "Data coverage", text: "Missing values score no points. The detail page shows what percentage of the criteria could be rated." },
        { symbol: "suche", name: "Derivation", text: "Shows how each value comes about and what would have to change for the next level." }
      ] },
      { gruppe: "Watch", symbol: "auge", liste: [
        { symbol: "globus", name: "Pick from an index", text: "Add shares from the DAX, Dow Jones, Nasdaq 100 and S&P 500." },
        { symbol: "stern", name: "Favourites", text: "Your own purchase price, gain or loss in percent and the level per share. After a stock split you adjust the purchase price by hand." },
        { symbol: "duell", name: "Comparison", text: "Two to six shares side by side: key figures, points and overall rating." },
        { symbol: "liste", name: "Watchlists", text: "Create several watchlists of your own." },
        { symbol: "diagramm", name: "Chart", text: "Candles or line, moving averages, your own lines with a click." }
      ] },
      { gruppe: "History", symbol: "kurve", liste: [
        { symbol: "kurve", name: "Points history", text: "How the points changed with every update." },
        { symbol: "kalender", name: "Key dates", text: "Compare two points in time and see which criteria caused the change." },
        { symbol: "schild", name: "Backup", text: "The database is backed up automatically every day, and the last ten copies are kept." },
        { symbol: "wiederholen", name: "Few requests", text: "Prices at start-up, key figures only for favourites and selected shares." }
      ] }
    ],
    schritte: [
      { titel: "Add", text: "Search for a share or pick it from an index." },
      { titel: "Update", text: "Fetch prices and key figures; the points follow by themselves." },
      { titel: "Compare", text: "Look at levels, favourites and history." }
    ],
    fragen: [
      { frage: "Can I get ScoreWerk?", antwort: "No. ScoreWerk is a private project that only I use; there is no download and nothing to buy." },
      { frage: "Is this investment advice?", antwort: "No. The program works through fixed rules. The levels buy, hold and sell are the result of those rules, not a recommendation." },
      { frage: "Which language does the program use?", antwort: "German only." },
      { frage: "Where does the data come from?", antwort: "Prices and key figures from freely available financial sources on the web, the index lists from Wikipedia. Everything is stored only on your own computer." }
    ],
    abschluss: { titel: "Points, not gut feeling.", text: "Fixed rules, traceable down to every single value.", stand: "Private project — no download, nothing to buy." }
  }
};
