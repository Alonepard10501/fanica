/// Inhalte der Produktseite NeonPunkt.
window.PRODUKT_DATEN = {
  app: "neonpunkt", seite: "neonpunkt", stil: "b-helix",
  symbol: "bilder/marke/app-neonpunkt.webp",
  bilder: [
    { datei: "bilder/app/neonpunkt-start-233.webp", b: 824, h: 1830 },
    { datei: "bilder/app/neonpunkt-spiel-233.webp", b: 824, h: 1830 },
    { datei: "bilder/app/neonpunkt-gross-233.webp", b: 824, h: 1830 },
    { datei: "bilder/app/neonpunkt-bestenliste-233.webp", b: 824, h: 1830 },
    { datei: "bilder/app/neonpunkt-gesperrt-233.webp", b: 824, h: 1830 },
    { datei: "bilder/app/neonpunkt-premium-233.webp", b: 824, h: 1830 }
  ],
  de: {
    fakten: ["Android", "Ohne Konto", "Spielt offline"],
    blickSatz: "Ein Neonpunkt wächst 48 Stunden lang, bis er den Bildschirm füllt — wer ihn antippt, schickt ihn klein und in neuer Farbe zurück an den Start.",
    vorteile: [
      { symbol: "uhr", titel: "48 Stunden", text: "Der Punkt wächst gleichmäßig weiter, auch wenn die App geschlossen ist." },
      { symbol: "ziel", titel: "Ein Tipp genügt", text: "Jeder Treffer setzt den Punkt auf Anfangsgröße zurück und startet seine Uhr neu." },
      { symbol: "pokal", titel: "Gegen dich selbst", text: "Deine längste Geduld und zwei Bestenlisten auf dem Gerät — kein Gegner, keine Online-Rangliste." },
      { symbol: "schild", titel: "Ohne Beiwerk", text: "Kein Konto, keine Werbung, und gespielt wird ohne Internet." }
    ],
    erlebnis: { titel: "48 Stunden in zwölf Sekunden", kurz: "Zeitraffer", text: "So wächst der Punkt wirklich, nur im Zeitraffer — und darunter liegt ein echter Punkt zum Antippen." },
    galerie: { text: "Sechs Ansichten aus Fassung 2.33 mit erfundenen Spielständen.", bilder: [
      { titel: "Der Start", text: "Der runde Knopf startet die Runde. Darunter steht, was gratis ist, ganz unten warten Einführung, Premium und Sprache." },
      { titel: "Das Spielfeld", text: "Der Punkt wächst an zufälliger Stelle. Oben in der Mitte stehen Klicks und Spielzeit in Wochen, Tagen, Stunden, Minuten und Sekunden, unten die laufende Sitzung und der Gesamtzähler." },
      { titel: "Nach einem Tag", text: "Derselbe Punkt, lange nicht angetippt. Er wächst weiter, bis er alles füllt." },
      { titel: "Die Bestenliste", text: "Die besten Runden mit Klicks und Dauer, darüber der Durchschnitt und die Längste Geduld: So lange ist ein Punkt höchstens gewachsen." },
      { titel: "Bestenliste ohne Premium", text: "Die Plätze sind zu sehen, ihre Werte liegen hinter dem Schloss. Die Längste Geduld bleibt gratis." },
      { titel: "Premium", text: "Endlose Klicks, beide Bestenlisten und der Durchschnitt, je vier Wochen oder im Jahr." }
    ] },
    szene: [
      { titel: "Stunde null", text: "Der Punkt ist klein und sitzt irgendwo im Schwarz.", bild: "bilder/app/neonpunkt-start-233.webp" },
      { titel: "Er wächst", text: "Gleichmäßig, 48 Stunden lang, auch wenn die App geschlossen ist.", bild: "bilder/app/neonpunkt-spiel-233.webp" },
      { titel: "Ein Tipp", text: "Der Punkt springt klein an eine neue Stelle und nimmt die nächste von sechzehn Farben an." },
      { titel: "Das Ende der Runde", text: "Füllt er den Bildschirm, beendet der nächste Tipp die Runde. Die besten fünf bleiben stehen (Premium).", bild: "bilder/app/neonpunkt-bestenliste-233.webp" }
    ],
    funktionen: [
      { gruppe: "Das Spiel", symbol: "ziel", liste: [
        { symbol: "punkt", name: "Der wachsende Punkt", text: "Von zwölf Punkt Radius bis bildschirmfüllend, gleichmäßig über 48 Stunden." },
        { symbol: "haken", name: "Treffer", text: "Zähler plus eins, nächste Farbe, neue zufällige Stelle, Uhr des Punkts auf null." },
        { symbol: "palette", name: "Sechzehn Neonfarben", text: "Immer der Reihe nach, nach der sechzehnten beginnt der Kreis von vorn." },
        { symbol: "telefon", name: "Großzügig treffbar", text: "Auch der kleinste Punkt hat einen großen Bereich, der auf den Finger reagiert." },
        { symbol: "sanduhr", name: "Ende der Runde", text: "Füllt der Punkt den Bildschirm, beendet der nächste Tipp die Runde." }
      ] },
      { gruppe: "Zählen und Listen", symbol: "pokal", liste: [
        { symbol: "uhr", name: "Klicks und Spielzeit", text: "Oben laufen Klickstand und Spielzeit in Wochen, Tagen, Stunden, Minuten und Sekunden." },
        { symbol: "pokal", name: "Bestenliste", text: "Die fünf besten beendeten Runden nach Klicks, jeweils mit ihrer Spieldauer." },
        { symbol: "blitz", name: "Meiste Klicks pro Sitzung", text: "Eine zweite Liste mit fünf Plätzen für die stärksten Sitzungen." },
        { symbol: "diagramm", name: "Durchschnitt", text: "Die Klicks je beendeter Runde im Schnitt, auf eine Nachkommastelle." },
        { symbol: "sanduhr", name: "Längste Geduld", text: "Wie lange ein Punkt höchstens gewachsen ist, bis zu 48 Stunden. Auch der letzte, verpasste zählt. Gratis." },
        { symbol: "stapel", name: "Gesamtzähler", text: "Alle Klicks über alle Runden hinweg." }
      ] },
      { gruppe: "Rund ums Spiel", symbol: "telefon", liste: [
        { symbol: "monitor", name: "Widget", text: "Der Punkt auf dem Startbildschirm — ein Tipp darauf zählt für die Runde, aber nicht für „Meiste Klicks pro Sitzung“." },
        { symbol: "download", name: "Nichts geht verloren", text: "Punkt, Klicks und Spielzeit bleiben nach dem Schließen genau erhalten." },
        { symbol: "globus", name: "16 Sprachen", text: "Deutsch, Englisch, Spanisch, Französisch, Italienisch, Portugiesisch, Niederländisch, Polnisch, Türkisch, Russisch, Ukrainisch, Arabisch, Hindi, Chinesisch, Japanisch und Koreanisch, wählbar auf einer eigenen Seite. Arabisch läuft ganz von rechts." },
        { symbol: "buch", name: "Einführung", text: "Zehn Seiten erklären beim ersten Start alles, jederzeit über den Knopf „Einführung“ wieder aufrufbar." },
        { symbol: "wiederholen", name: "Reset", text: "Pausiert die Runde ohne Premium bei 500 Klicks, trägt dieser Knopf sie in die Bestenliste ein und führt zurück zum Start." }
      ] }
    ],
    schritte: [
      { titel: "Einführung ansehen", text: "Zehn kurze Seiten — danach läuft sieben Tage lang der volle Umfang." },
      { titel: "Den Punkt treffen", text: "Antippen, bevor er zu groß wird: Er springt klein an eine neue Stelle, in der nächsten Farbe." },
      { titel: "Wiederkommen", text: "Der Punkt wächst weiter. Wer ihn klein halten will, kommt immer wieder zurück." }
    ],
    preise: {
      satz: "Erst spielen, dann entscheiden: Nach der Einführung gibt es sieben Tage lang den vollen Umfang — ohne Konto und ohne Kündigung.",
      karten: [
        { name: "Gratis", preis: "0 €", zusatz: "500 Klicks je Runde", punkte: [
          "Das ganze Spiel mit allen 16 Farben", "Zähler und Uhr", "Längste Geduld, Sitzungsanzeige und Gesamtzähler", "Widget und alle 16 Sprachen"
        ] },
        { name: "Premium", preis: "0,49 €", zusatz: "je 4 Wochen · oder 4,99 € im Jahr", punkte: [
          "Klicks ohne Limit", "Beide Bestenlisten", "Durchschnitt je Runde", "Gilt genauso im Widget"
        ] }
      ],
      fuss: "Nach 500 Klicks pausiert die Runde nur — Punkt, Klicks und Spielzeit bleiben erhalten. Es gilt der Preis, den der Store beim Kauf anzeigt."
    },
    neu: { version: "2.33", datum: "31.12.2026", punkte: [
      "Neues Aussehen auf allen Seiten, fotorealistisch statt gezeichnet",
      "Neue Startseite mit rundem Startknopf, Premium und Sprache direkt darunter",
      "Neu und gratis: die Längste Geduld",
      "Die Sprachauswahl hat eine eigene Seite, Arabisch läuft ganz von rechts",
      "Ohne Premium zeigt die Bestenliste ihre Plätze, die Werte bleiben gesperrt"
    ] },
    fragen: [
      { frage: "Was passiert, wenn ich nicht tippe?", antwort: "Nach 48 Stunden füllt der Punkt den Bildschirm. Der nächste Tipp beendet die Runde und bringt dich zum Startbildschirm; von dort startest du die nächste. In die Bestenliste kommt sie, wenn sie zu deinen besten fünf gehört." },
      { frage: "Was ist nach 500 Klicks?", antwort: "Ab 450 Klicks warnt dich die App, bei 500 pausiert die Runde ohne Premium. Nichts geht verloren — mit Premium geht es ohne Limit weiter." },
      { frage: "Brauche ich Internet oder ein Konto?", antwort: "Ein Konto gibt es nicht, Werbung auch nicht. Gespielt wird ohne Internet. Netz braucht nur Premium: für Preise, Kauf und die Abfrage deines Abos bei Google Play." },
      { frage: "Wie läuft das Abo?", antwort: "Premium verlängert sich automatisch, alle vier Wochen oder jährlich, und ist jederzeit bei Google Play kündbar. Die sieben Tage nach der Einführung gehören nicht zum Abo und enden von selbst. Bietet der Store zusätzlich eine kostenlose Probezeit an, steht sie vor dem Kauf in der App; sie geht in das bezahlte Abo über, wenn du nicht vorher kündigst." },
      { frage: "Welches Gerät brauche ich?", antwort: "Ein Android-Gerät ab Android 8.0. Gespielt wird im Hochformat." },
      { frage: "Wo bekomme ich NeonPunkt?", antwort: "Als Testfassung lädst du die APK hier auf der Seite. Im Store ist NeonPunkt noch nicht öffentlich, bei Google Play läuft ein geschlossener Test; eine iPhone-Fassung ist noch nicht im App Store." }
    ],
    abschluss: { titel: "Ein Punkt. 48 Stunden.", text: "Du kannst ihn nie aufhalten — nur hinauszögern.", stand: "Im Test — noch nicht öffentlich im Store." }
  },
  en: {
    bilder: [
      { datei: "bilder/app/neonpunkt-start-233-en.webp", b: 824, h: 1830 },
      { datei: "bilder/app/neonpunkt-spiel-233-en.webp", b: 824, h: 1830 },
      { datei: "bilder/app/neonpunkt-gross-233-en.webp", b: 824, h: 1830 },
      { datei: "bilder/app/neonpunkt-bestenliste-233-en.webp", b: 824, h: 1830 },
      { datei: "bilder/app/neonpunkt-gesperrt-233-en.webp", b: 824, h: 1830 },
      { datei: "bilder/app/neonpunkt-premium-233-en.webp", b: 824, h: 1830 }
    ],
    fakten: ["Android", "No account", "Plays offline"],
    blickSatz: "A neon dot grows for 48 hours until it fills the screen — tap it and it starts again small, in a new colour.",
    vorteile: [
      { symbol: "uhr", titel: "48 hours", text: "The dot keeps growing steadily, even while the app is closed." },
      { symbol: "ziel", titel: "One tap is enough", text: "Every hit shrinks the dot back to its starting size and restarts its clock." },
      { symbol: "pokal", titel: "Against yourself", text: "Your longest patience and two leaderboards on your device — no opponent, no online ranking." },
      { symbol: "schild", titel: "Nothing extra", text: "No account, no ads, and you play without internet." }
    ],
    erlebnis: { titel: "48 hours in twelve seconds", kurz: "Time-lapse", text: "This is how the dot really grows, only in time-lapse — and below sits a real dot to tap." },
    galerie: { text: "Six views from version 2.33 with invented scores.", bilder: [
      { titel: "The start", text: "The round button starts the game. Below it you see what is free, and guide, Premium and language wait at the bottom." },
      { titel: "The playfield", text: "The dot grows at a random spot. Clicks and play time in weeks, days, hours, minutes and seconds sit at the top centre, the current session and the total counter at the bottom." },
      { titel: "After a day", text: "The same dot, untouched for a long time. It keeps growing until it fills everything." },
      { titel: "The leaderboard", text: "The best rounds with clicks and duration, above them the average and your longest patience: the longest a dot has ever grown." },
      { titel: "Leaderboard without Premium", text: "The places are visible, their values are locked. Longest patience stays free." },
      { titel: "Premium", text: "Unlimited clicks, both leaderboards and the average, per four weeks or per year." }
    ] },
    szene: [
      { titel: "Hour zero", text: "The dot is small and sits somewhere in the black.", bild: "bilder/app/neonpunkt-start-233-en.webp" },
      { titel: "It grows", text: "Evenly, for 48 hours, even when the app is closed.", bild: "bilder/app/neonpunkt-spiel-233-en.webp" },
      { titel: "One tap", text: "The dot jumps to a new spot, small again, and takes the next of sixteen colours." },
      { titel: "The end of the round", text: "Once it fills the screen, the next tap ends the round. The best five stay on the list (Premium).", bild: "bilder/app/neonpunkt-bestenliste-233-en.webp" }
    ],
    funktionen: [
      { gruppe: "The game", symbol: "ziel", liste: [
        { symbol: "punkt", name: "The growing dot", text: "From a radius of twelve points to full screen, evenly over 48 hours." },
        { symbol: "haken", name: "Hit", text: "Counter plus one, next colour, new random spot, the dot’s clock back to zero." },
        { symbol: "palette", name: "Sixteen neon colours", text: "Always in order; after the sixteenth the cycle starts again." },
        { symbol: "telefon", name: "Easy to hit", text: "Even the smallest dot has a large area that reacts to your finger." },
        { symbol: "sanduhr", name: "End of a round", text: "Once the dot fills the screen, the next tap ends the round." }
      ] },
      { gruppe: "Counting and lists", symbol: "pokal", liste: [
        { symbol: "uhr", name: "Clicks and play time", text: "At the top run the click count and play time in weeks, days, hours, minutes and seconds." },
        { symbol: "pokal", name: "Leaderboard", text: "The five best finished rounds by clicks, each with its duration." },
        { symbol: "blitz", name: "Most clicks per session", text: "A second list with five places for the strongest sessions." },
        { symbol: "diagramm", name: "Average", text: "Average clicks per finished round, to one decimal place." },
        { symbol: "sanduhr", name: "Longest patience", text: "The longest a dot has ever grown, up to 48 hours. The last one you missed counts too. Free." },
        { symbol: "stapel", name: "Total counter", text: "All clicks across all rounds." }
      ] },
      { gruppe: "Around the game", symbol: "telefon", liste: [
        { symbol: "monitor", name: "Widget", text: "The dot on your home screen — a tap on it counts for the round, but not for “Most clicks per session”." },
        { symbol: "download", name: "Nothing gets lost", text: "Dot, clicks and play time are kept exactly when you close the app." },
        { symbol: "globus", name: "16 languages", text: "German, English, Spanish, French, Italian, Portuguese, Dutch, Polish, Turkish, Russian, Ukrainian, Arabic, Hindi, Chinese, Japanese and Korean, chosen on a page of their own. Arabic runs entirely from right to left." },
        { symbol: "buch", name: "Guide", text: "Ten pages explain everything on first start; reopen any time with the “Guide” button." },
        { symbol: "wiederholen", name: "Reset", text: "When a round without Premium pauses at 500 clicks, this button adds it to the leaderboard and takes you back to the start." }
      ] }
    ],
    schritte: [
      { titel: "Read the guide", text: "Ten short pages — after that you get the full package for seven days." },
      { titel: "Hit the dot", text: "Tap it before it grows too big: it jumps back small to a new spot, in the next colour." },
      { titel: "Come back", text: "The dot keeps growing. Keeping it small means coming back again and again." }
    ],
    preise: {
      satz: "Play first, then decide: after the guide you get the full package for seven days — no account, no cancelling.",
      karten: [
        { name: "Free", preis: "€0", zusatz: "500 clicks per round", punkte: [
          "The whole game with all 16 colours", "Counter and clock", "Longest patience, session display and total counter", "Widget and all 16 languages"
        ] },
        { name: "Premium", preis: "€0.49", zusatz: "per 4 weeks · or €4.99 a year", punkte: [
          "Unlimited clicks", "Both leaderboards", "Average per round", "Works the same in the widget"
        ] }
      ],
      fuss: "After 500 clicks the round only pauses — dot, clicks and play time are kept. The price shown by the store at purchase applies."
    },
    neu: { version: "2.33", datum: "31 Dec 2026", punkte: [
      "A new look on every page, photorealistic instead of drawn",
      "A new home screen with a round start button, Premium and language right below",
      "New and free: longest patience",
      "Language selection has a page of its own, Arabic runs entirely from right to left",
      "Without Premium the leaderboard shows its places while the values stay locked"
    ] },
    fragen: [
      { frage: "What happens if I don’t tap?", antwort: "After 48 hours the dot fills the screen. The next tap ends the round and takes you to the start screen, where you begin the next one. The round joins the leaderboard if it is among your best five." },
      { frage: "What happens after 500 clicks?", antwort: "From 450 clicks on the app warns you, at 500 the round pauses without Premium. Nothing is lost — with Premium it carries on without a limit." },
      { frage: "Do I need internet or an account?", antwort: "There is no account and no advertising. You play without internet. Only Premium needs a connection: for prices, the purchase and checking your subscription with Google Play." },
      { frage: "How does the subscription work?", antwort: "Premium renews automatically, every four weeks or yearly, and can be cancelled any time in Google Play. The seven days after the guide are not part of the subscription and end on their own. If the store also offers a free trial, the app shows it before you buy; it turns into the paid subscription unless you cancel first." },
      { frage: "Which device do I need?", antwort: "An Android device with Android 8.0 or later. The game runs in portrait mode." },
      { frage: "Where can I get NeonPunkt?", antwort: "You can download the test build as an APK here on this page. NeonPunkt is not public in any store yet, Google Play is running a closed test; an iPhone version is not in the App Store yet." }
    ],
    abschluss: { titel: "One dot. 48 hours.", text: "You can never stop it — only delay it.", stand: "In testing — not publicly in any store yet." }
  }
};
