/// Inhalte der Produktseite ScheinBar.
window.PRODUKT_DATEN = {
  app: "scheinbar", seite: "scheinbar", stil: "b-lantern",
  symbol: "bilder/marke/app-scheinbar.webp",
  bilder: [
    { datei: "bilder/app/scheinbar-tresor-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-scan-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-erfassen-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-scheine-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-schein-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-ziehungen-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-live-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-statistik-1022.webp", b: 810, h: 1800 },
    { datei: "bilder/app/scheinbar-gewinne-1022.webp", b: 810, h: 1800 }
  ],
  de: {
    fakten: ["Android", "BINGO! · Lotto · Eurojackpot", "Daten auf dem Gerät"],
    blickSatz: "Ein Begleiter für BINGO!, Lotto 6aus49 und Eurojackpot: Schein fotografieren, Zahlen prüfen — und sehen, ob und in welcher Gewinnklasse etwas dabei ist.",
    vorteile: [
      { symbol: "scan", titel: "Foto statt Abtippen", text: "Die Texterkennung auf dem Gerät liest Tippzahlen, Superzahl, Losnummer und Teilnahme vom Schein. Unklares bleibt leer." },
      { symbol: "pokal", titel: "Gewinnklasse statt Trefferzahl", text: "Jeder Schein wird gegen alle Ziehungen seines Zeitraums gerechnet, dazu Spiel 77, SUPER 6 und die BINGO!-Superchance." },
      { symbol: "kugel", titel: "Ziehungen von selbst", text: "Beim Start holt die App die Ziehungen der letzten zwölf Monate, ergänzt fehlende und berichtigt abweichende." },
      { symbol: "schild", titel: "Kein Glücksspiel", text: "Keine Tippabgabe, kein Scheinverkauf, keine Vorhersage — die App verwaltet, was schon gespielt ist." }
    ],
    erlebnis: { titel: "Eine BINGO!-Ziehung zum Ausprobieren", kurz: "Trommel", text: "Die Trommel zieht Kugel um Kugel auf eine Beispielkarte und zählt mit, welche Reihe voll wird — so prüft die App jeden BINGO!-Schein." },
    galerie: { text: "Neun Ansichten aus Fassung 1.0.22 im Dunkelmodus. Die Scheine darin sind Beispiele; die Statistik gehört zu Premium.", bilder: [
      { titel: "Der Einstieg", text: "Dein Schein liegt auf dem Schreibtisch, darunter der Tresor mit Stand und Fächern; der rote Knopf unten startet den Scan." },
      { titel: "Nach dem Scan", text: "Oben steht, was aus dem Foto gelesen wurde. Zeitraum, Ziehungstage und Losnummer sind schon eingetragen." },
      { titel: "Die Tippfelder", text: "Superzahl und Tippfelder wie auf dem Papier. Vor dem Speichern vergleichst du alles mit deinem Schein." },
      { titel: "Die Scheine", text: "Alle Scheine mit ihrem Stand, dazu Suche, Filter und Sortierung. Aktive Scheine und Archiv sind getrennt." },
      { titel: "Der Schein im Detail", text: "Der Stand mit Gewinnklasse und deine Tippfelder mit den Treffern." },
      { titel: "Alle Ziehungen", text: "BINGO!, Lotto 6aus49 und Eurojackpot getrennt, dazu die Zahl der Richtigen auf deinem Schein; ohne Premium sind es die letzten zehn." },
      { titel: "BINGO! live", text: "Während der Sendung tippst du die gezogenen Zahlen im Raster an, gespeichert wird bei genau 22." },
      { titel: "Was die Zahlen sagen", text: "Premium: wie oft jede Zahl gezogen wurde, umschaltbar auf eigene Zahlen und Gewinne, je Zeitfenster und Ziehungstag." },
      { titel: "Die eigenen Gewinne", text: "Premium: Scheine, Einsatz und Gewinne nach Klasse. Beträge nennt die App nicht, sie schätzt auch keine." }
    ] },
    szene: [
      { titel: "Der Zettel auf dem Tisch", text: "Fotografieren statt abtippen. Gelesen wird auf dem Gerät, danach löscht die App die Bildkopie.", bild: "bilder/app/scheinbar-scan-1022.webp" },
      { titel: "Du hast das letzte Wort", text: "Vor dem Speichern vergleichst du das Gelesene mit dem Papier. Unklare Stellen bleiben leer und sind markiert.", bild: "bilder/app/scheinbar-erfassen-1022.webp" },
      { titel: "Die Ziehung ist da", text: "Bei jedem Start holt die App neue Ziehungen und rechnet alle Scheine noch einmal durch.", bild: "bilder/app/scheinbar-ziehungen-1022.webp" },
      { titel: "Treffer oder nicht", text: "Der Schein nennt die Gewinnklasse je Ziehung, die getroffenen Zahlen leuchten.", bild: "bilder/app/scheinbar-schein-1022.webp" }
    ],
    funktionen: [
      { gruppe: "Erfassen", symbol: "scan", liste: [
        { symbol: "kamera", name: "Schein fotografieren", text: "Aus Kamera oder Galerie. Bleibt etwas offen, liest die App das Bild noch einmal, auch ohne die Farbe von Textmarkern. Danach löscht sie die Bildkopie." },
        { symbol: "stift", name: "Korrigieren statt raten", text: "Das Erkannte landet immer zuerst in der Erfassung. Was nicht sicher gelesen wurde, bleibt leer und ist markiert; vor dem Speichern bestätigst du den Vergleich mit dem Schein." },
        { symbol: "liste", name: "Scan erklärt sich", text: "Über dem Formular steht, welche Angaben aus dem Bild kamen — bei BINGO! auch, wie viele der 25 Zahlen sicher gelesen sind. Ein Foto gilt für einen Schein; erkennt die App mehrere, bittet sie dich, einzeln zu scannen. Systemscheine kennt sie nicht." },
        { symbol: "rechner", name: "Auch von Hand", text: "Zahlen im Raster antippen ist ein gleichwertiger Weg, kein Notbehelf." },
        { symbol: "schein", name: "Alles vom Schein", text: "Losnummer, Einsatz, Quittungsnummer und die angekreuzten Zusatzlotterien werden mit erfasst. GlücksSpirale und Sieger-Chance sind nur vermerkt, geprüft werden sie nicht." }
      ] },
      { gruppe: "Prüfen", symbol: "pokal", liste: [
        { symbol: "pokal", name: "Gewinnklasse je Ziehung", text: "Neun Klassen bei Lotto, zwölf bei Eurojackpot — je Ziehung im Teilnahmezeitraum, die neueste oben, eigene Treffer farbig." },
        { symbol: "ebenen", name: "BINGO!-Reihen", text: "Volle Reihen der 25er-Karte zählen — waagerecht, senkrecht und diagonal; das B-I-N-G-O-Raster zeigt sie umrandet." },
        { symbol: "ziel", name: "Zusatzspiele", text: "Spiel 77, SUPER 6 und die BINGO!-Superchance werden aus Losnummer, Serie und Los mitgerechnet." },
        { symbol: "wiederholen", name: "Immer frisch gerechnet", text: "Gewinne werden nie gespeichert — kommt eine Ziehung dazu, stimmt jeder Schein sofort." },
        { symbol: "auge", name: "Zuletzt gezogen", text: "Zahlen aus den letzten fünf Ziehungen sind grau hinterlegt, per Augen-Symbol abschaltbar." }
      ] },
      { gruppe: "Ziehungen", symbol: "kugel", liste: [
        { symbol: "download", name: "Automatisch nachladen", text: "Die Liste der letzten zwölf Monate kommt bei jedem Start und, liegt der letzte Abruf sechs Stunden zurück, auch beim Zurückkehren in die App. Weicht ein Eintrag von den amtlichen Zahlen ab, auch ein selbst eingetragener, wird er ersetzt und die App sagt es dir." },
        { symbol: "kalender", name: "Archiv je Spiel", text: "BINGO!, Lotto 6aus49 und Eurojackpot getrennt, jede Ziehung mit Datum und Zusatzzahl." },
        { symbol: "kugel", name: "BINGO! live", text: "Während der Sendung Zahlen im B-I-N-G-O-Raster antippen; gespeichert wird bei genau 22 Zahlen. Dafür brauchst du mindestens einen aktiven BINGO!-Schein." },
        { symbol: "offline", name: "Auf dem Gerät", text: "Geholte Ziehungen liegen lokal — Prüfen und Auswerten gehen auch ohne Verbindung." }
      ] },
      { gruppe: "Statistik und Daten", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Drei Bereiche", text: "Gezogen, Meine Zahlen und Gewinne — mit häufigsten und überfälligen Zahlen, Zahlenpaaren, geraden und ungeraden Zahlen, Zahlenbereichen und dem Verlauf einer Zahl." },
        { symbol: "uhr", name: "Zeitfenster und Ziehungstag", text: "30 Tage, 3, 6 oder 12 Monate oder alles, dazu ein Filter nach Ziehungstag." },
        { symbol: "ordner", name: "BINGO!-Startbestand", text: "Frühere BINGO!-Ziehungen aus Excel übernehmen — jede Abweichung wird gemeldet." },
        { symbol: "export", name: "Sicherung", text: "Scheine, Ziehungen, Darstellung und Sprache als Datei sichern und wieder einspielen." },
        { symbol: "palette", name: "Aussehen", text: "Hell, dunkel oder wie das System, dazu neun Farben für die Treffer-Markierung." }
      ] }
    ],
    schritte: [
      { titel: "Schein aufnehmen", text: "Mit dem roten Knopf scannen oder die Zahlen von Hand eingeben." },
      { titel: "Prüfen und speichern", text: "Erkannte Angaben kontrollieren, Teilnahmezeitraum setzen — nur echte Ziehungstage sind wählbar." },
      { titel: "Ergebnis ablesen", text: "Der Schein zeigt je Ziehung Treffer und Gewinnklasse, die Zusatzspiele auf eigener Karte." }
    ],
    neu: { version: "1.0.24", datum: "01.01.2027", punkte: [
      "Der Scan liest BINGO!-Lose und Lotto 6aus49 auch, wenn Zahlen mit Textmarker markiert sind",
      "Liefert die Texterkennung die Zeilen ungeordnet, ordnet die App sie trotzdem zu",
      "Was unklar bleibt, lässt die App leer, statt zu raten",
      "Seit 1.0.23: Mehr Sicherheit bei der Anmeldung; Konten und Daten auf dem Handy bleiben erhalten",
      "Seit 1.0.22: Neue Gestaltung: Dein Schein liegt auf dem Schreibtisch, darunter der Tresor",
      "Die Ziehungen zeigen, wie viele Richtige auf deinem Schein stehen"
    ] },
    fragen: [
      { frage: "Ist ScheinBar ein Glücksspiel?", antwort: "Nein. Die App nimmt keine Tipps an, verkauft und vermittelt keine Scheine, lost nichts aus und zahlt nichts aus. Sie verwaltet Scheine, die schon gespielt sind." },
      { frage: "Sagt die Statistik Zahlen voraus?", antwort: "Nein. Sie beschreibt, was gezogen wurde, und verspricht keine besseren Gewinnchancen." },
      { frage: "Kostet ScheinBar etwas?", antwort: "Scannen, Gewinnprüfung, BINGO! live, zehn aktive Scheine und die letzten zehn Ziehungen je Spiel sind frei. Premium öffnet die Statistik, das Zwölf-Monats-Archiv, unbegrenzt viele Scheine und den Excel-Import und lässt sich einmalig sieben Tage kostenlos testen; kaufen lässt es sich erst, wenn die Abos im Store freigeschaltet sind. Geplant sind 0,49 € je vier Wochen oder 4,99 € im Jahr." },
      { frage: "Brauche ich Internet?", antwort: "Nur zum Holen der Ziehungen, für einen Abo-Kauf und die Update-Prüfung. Erfassen, Prüfen und Auswerten laufen ohne Verbindung. Googles ML Kit, das die Texterkennung mitbringt, kann technische Nutzungsdaten an Google senden — Foto, Zahlen und Scheine gehören nicht dazu. Ist die Android-Sicherung ins Google-Konto eingeschaltet, nimmt Android die App-Daten darin auf." },
      { frage: "Sehe ich, wie viel ich gewonnen habe?", antwort: "Nein. Die App nennt die Gewinnklasse, keinen Betrag. Die Quoten veröffentlicht die Lotteriegesellschaft; verbindlich ist immer ihre Auskunft, nicht die App." },
      { frage: "Wann ist eine neue Ziehung in der App?", antwort: "Die Liste wird einmal in der Nacht erneuert. Die Ziehung vom Abend steht deshalb am nächsten Morgen in der App." },
      { frage: "Kann ich meine Scheine sichern?", antwort: "Ja. „Daten sichern“ in den Einstellungen legt Scheine, Ziehungen, Darstellung und Sprache als Datei ab, „Sicherung einspielen“ holt sie zurück. Ohne Premium bleiben danach zehn Scheine aktiv, die übrigen kommen ins Archiv. Ist die Android-Sicherung ins Google-Konto eingeschaltet, sind die Scheine auch darin enthalten." },
      { frage: "Was brauche ich dafür?", antwort: "Ein 64-Bit-Handy ab Android 7.0, für den Scan mit Kamera. Die App gibt es auf Deutsch und Englisch. Ein Profil ist freiwillig." },
      { frage: "Was gilt, wenn ich nur an einem Ziehungstag spiele?", antwort: "Beim Schein wählst du die gespielten Ziehungstage, einen oder beide. Fehlt die Angabe, rechnet die App mit beiden und weist darauf hin; nachtragen kannst du sie über „Bearbeiten“." },
      { frage: "Wann kommt die App in die Stores?", antwort: "ScheinBar ist im Test. Die APK für Android lädst du hier auf der Seite, neue Fassungen holt danach der Update-Knopf in der App. Ein Store-Eintrag steht noch aus." }
    ],
    abschluss: { titel: "Dein Schein, nachgerechnet.", text: "Fotografieren, vergleichen, speichern — das Nachrechnen übernimmt die App.", stand: "Im Test — die Testfassung kann jeder laden, zu kaufen gibt es noch nichts." }
  },
  en: {
    fakten: ["Android", "BINGO! · Lotto · Eurojackpot", "Data on the device"],
    blickSatz: "A companion for BINGO!, Lotto 6aus49 and Eurojackpot: photograph the ticket, check the numbers — and see whether anything came up, and in which prize tier.",
    vorteile: [
      { symbol: "scan", titel: "Photo, not typing", text: "On-device text recognition reads numbers, bonus ball, ticket number and entry dates from the ticket. Anything unclear stays empty." },
      { symbol: "pokal", titel: "Prize tier, not hit count", text: "Every ticket is checked against all draws in its period, plus Spiel 77, SUPER 6 and the BINGO! Superchance." },
      { symbol: "kugel", titel: "Draws arrive by themselves", text: "On start the app fetches the last twelve months of draws, adds missing ones and corrects any that differ." },
      { symbol: "schild", titel: "Not gambling", text: "No betting, no ticket sales, no predictions — the app manages what has already been played." }
    ],
    erlebnis: { titel: "A BINGO! draw to try", kurz: "Drum", text: "The drum draws ball after ball onto a sample card and counts which line fills up — the same way the app checks every BINGO! ticket." },
    galerie: { text: "Nine views of version 1.0.22 in dark mode, shown in German. The tickets in them are examples; the statistics are part of Premium.", bilder: [
      { titel: "The way in", text: "Your ticket lies on the desk, with the safe and its compartments below; the red button at the bottom starts the scan." },
      { titel: "After the scan", text: "The top line says what was read from the photo. Period, draw days and ticket number are already filled in." },
      { titel: "The number fields", text: "Super number and number fields as on paper. Before saving, you compare everything with your ticket." },
      { titel: "The tickets", text: "All tickets with their status, plus search, filters and sorting. Active tickets and archive are separate." },
      { titel: "One ticket in detail", text: "The status with the prize tier and your number fields with the hits." },
      { titel: "All draws", text: "BINGO!, Lotto 6aus49 and Eurojackpot kept apart, plus how many numbers match your ticket; without Premium you see the last ten." },
      { titel: "BINGO! live", text: "During the show you tap the drawn numbers in the grid; it saves at exactly 22." },
      { titel: "What the numbers say", text: "Premium: how often each number was drawn, switchable to your own numbers and wins, by time span and draw day." },
      { titel: "Your own wins", text: "Premium: tickets, stakes and wins by tier. The app names no amounts and does not estimate any." }
    ] },
    szene: [
      { titel: "The slip on the table", text: "Take a photo instead of typing. It is read on the device, then the app deletes the image copy.", bild: "bilder/app/scheinbar-scan-1022.webp" },
      { titel: "You have the last word", text: "Before saving, you compare what was read with the paper. Unclear spots stay empty and are marked.", bild: "bilder/app/scheinbar-erfassen-1022.webp" },
      { titel: "The draw is in", text: "On every start the app fetches new draws and checks all tickets again.", bild: "bilder/app/scheinbar-ziehungen-1022.webp" },
      { titel: "A hit or not", text: "The ticket names the prize tier per draw, and the matching numbers light up.", bild: "bilder/app/scheinbar-schein-1022.webp" }
    ],
    funktionen: [
      { gruppe: "Capture", symbol: "scan", liste: [
        { symbol: "kamera", name: "Photograph the ticket", text: "From camera or gallery. If something is missing, the app reads the image again, also without the colour of highlighters. Then it deletes the image copy." },
        { symbol: "stift", name: "Correct, do not guess", text: "What was recognised always lands in the entry form first. Anything not read reliably stays empty and is marked; before saving you confirm that it matches your ticket." },
        { symbol: "liste", name: "The scan explains itself", text: "Above the form it says which details came from the image — for BINGO! also how many of the 25 numbers were read reliably. One photo is for one ticket; if the app spots several, it asks you to scan them one by one. It does not support system tickets." },
        { symbol: "rechner", name: "By hand as well", text: "Tapping numbers in the grid is an equal route, not a fallback." },
        { symbol: "schein", name: "Everything on the ticket", text: "Ticket number, stake, receipt number and the ticked extra lotteries are captured too. GlücksSpirale and Sieger-Chance are only noted, not checked." }
      ] },
      { gruppe: "Check", symbol: "pokal", liste: [
        { symbol: "pokal", name: "Prize tier per draw", text: "Nine tiers for Lotto, twelve for Eurojackpot — for every draw in the entry period, newest first, your own hits in colour." },
        { symbol: "ebenen", name: "BINGO! lines", text: "Full lines on the 25-number card count — across, down and diagonal; the B-I-N-G-O grid shows them outlined." },
        { symbol: "ziel", name: "Extra games", text: "Spiel 77, SUPER 6 and the BINGO! Superchance are worked out from ticket number, series and draw number." },
        { symbol: "wiederholen", name: "Always freshly calculated", text: "Wins are never stored — when a draw is added, every ticket is right at once." },
        { symbol: "auge", name: "Recently drawn", text: "Numbers from the last five draws are greyed, switchable with the eye icon." }
      ] },
      { gruppe: "Draws", symbol: "kugel", liste: [
        { symbol: "download", name: "Fetched automatically", text: "The list of the last twelve months arrives on every start and, if the last fetch was six hours ago, also when you return to the app. If an entry differs from the official numbers, even one you typed in, it is replaced and the app tells you." },
        { symbol: "kalender", name: "Archive per game", text: "BINGO!, Lotto 6aus49 and Eurojackpot apart, every draw with date and bonus number." },
        { symbol: "kugel", name: "BINGO! live", text: "Tap the numbers in the B-I-N-G-O grid during the broadcast; saving works with exactly 22 numbers. You need at least one active BINGO! ticket for it." },
        { symbol: "offline", name: "On the device", text: "Fetched draws are stored locally — checking and analysing work without a connection." }
      ] },
      { gruppe: "Statistics and data", symbol: "diagramm", liste: [
        { symbol: "diagramm", name: "Three areas", text: "Drawn, My numbers and Wins — with most frequent and overdue numbers, number pairs, even and odd numbers, number ranges and the history of a single number." },
        { symbol: "uhr", name: "Time window and draw day", text: "30 days, 3, 6 or 12 months or everything, plus a filter by draw day." },
        { symbol: "ordner", name: "BINGO! starting data", text: "Take over past BINGO! draws from Excel — every mismatch is reported." },
        { symbol: "export", name: "Backup", text: "Save tickets, draws, appearance and language as a file and restore them." },
        { symbol: "palette", name: "Appearance", text: "Light, dark or like the system, plus nine colours for marking hits." }
      ] }
    ],
    schritte: [
      { titel: "Capture the ticket", text: "Scan it with the red button or type in the numbers by hand." },
      { titel: "Check and save", text: "Review what was recognised and set the entry period — only real draw days can be picked." },
      { titel: "Read the result", text: "The ticket shows hits and prize tier for every draw, the extra games on a card of their own." }
    ],
    neu: { version: "1.0.24", datum: "1 Jan 2027", punkte: [
      "The scan reads BINGO! and Lotto 6aus49 tickets even if numbers are marked with a highlighter",
      "If text recognition returns the lines out of order, the app still sorts them",
      "Anything unclear is left empty instead of guessed",
      "Since 1.0.23: Safer sign-in; accounts and data on the phone are kept",
      "Since 1.0.22: New design: your ticket lies on the desk, below it the vault",
      "The draws show how many you got right on your ticket"
    ] },
    fragen: [
      { frage: "Is ScheinBar gambling?", antwort: "No. The app takes no bets, neither sells nor brokers tickets, draws nothing and pays nothing out. It manages tickets that have already been played." },
      { frage: "Do the statistics predict numbers?", antwort: "No. They describe what was drawn and promise no better chances of winning." },
      { frage: "Does ScheinBar cost anything?", antwort: "Scanning, checking wins, BINGO! live, ten active tickets and the last ten draws per game are free. Premium unlocks the statistics, the twelve-month archive, unlimited tickets and the Excel import, and can be tried once for seven days free of charge; it can only be bought once the subscriptions are live in the store. Planned are €0.49 per four weeks or €4.99 per year." },
      { frage: "Do I need internet?", antwort: "Only to fetch draws, for a subscription purchase and the update check. Capturing, checking and analysing work offline. Google’s ML Kit, which provides the text recognition, may send technical usage data to Google — photos, numbers and tickets are not part of it. If Android backup to your Google account is switched on, Android includes the app data in it." },
      { frage: "Does it show how much I have won?", antwort: "No. The app names the prize tier, not an amount. Payouts are published by the lottery company, and only its information is binding, not the app." },
      { frage: "When does a new draw appear in the app?", antwort: "The list is renewed once a night, so an evening draw shows up in the app the next morning." },
      { frage: "Can I back up my tickets?", antwort: "Yes. “Back up data” in the settings saves tickets, draws, appearance and language as a file, and restoring brings them back. Without Premium ten tickets stay active afterwards and the rest go to the archive. If Android backup to your Google account is switched on, the tickets are included there too." },
      { frage: "What do I need?", antwort: "A 64-bit phone with Android 7.0 or later, with a camera for scanning. The app comes in German and English. A profile is optional." },
      { frage: "What if I only play one draw day?", antwort: "You choose the draw days played on the ticket, one or both. If that is missing, the app counts both and says so; you can add it later by editing the ticket." },
      { frage: "When will it be in the stores?", antwort: "ScheinBar is in testing. You download the APK for Android here on the page; after that, the update button inside the app fetches new versions. A store listing is still to come." }
    ],
    abschluss: { titel: "Your ticket, checked.", text: "Photograph, compare, save — the app does the checking.", stand: "In testing — anyone can download the test build, nothing to buy yet." }
  }
};
