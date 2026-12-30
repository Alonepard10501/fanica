/// Inhalte der Produktseite Grow All-In-One.
window.PRODUKT_DATEN = {
  app: "grow", seite: "grow-all-in-one", stil: "b-grass",
  symbol: "bilder/marke/app-grow.webp",
  bilder: [
    { datei: "bilder/app/grow-start-130.webp", b: 540, h: 1200 },
    { datei: "bilder/app/grow-zelt-130.webp", b: 540, h: 1200 },
    { datei: "bilder/app/grow-wasser-130.webp", b: 540, h: 1200 },
    { datei: "bilder/app/grow-verlauf-130.webp", b: 540, h: 1200 }
  ],
  de: {
    fakten: ["Android ab 7.0", "Nur auf Deutsch", "Ohne Online-Konto", "Nur für Erwachsene"],
    blickSatz: "Ein Anbau-Tagebuch und eine Lernhilfe für Erwachsene, im Rahmen der geltenden Gesetze.",
    vorteile: [
      { symbol: "buch", titel: "Tagebuch", text: "Pflanzen, Durchgänge, Werte und Fotos an einem Ort." },
      { symbol: "kalender", titel: "Planen", text: "Wochenplan und Zielbereiche für jede Phase." },
      { symbol: "hut", titel: "Lernen", text: "Grundlagen in einem eigenen Lernteil." },
      { symbol: "schloss", titel: "Auf dem Gerät", text: "Kein Online-Konto: Profil und Daten liegen auf dem Handy. Ist die Android-Sicherung eingeschaltet, kommen sie auch in dein Google-Konto." }
    ],
    galerie: { text: "Vier Aufnahmen aus Fassung 1.3.0 im Dunkelmodus. Die Einträge darin sind Beispiele.", bilder: [
      { titel: "Der Start", text: "Das Zelt mit den wichtigsten Werten, darunter die Bereiche der App." },
      { titel: "Das Zelt", text: "Töpfe mit Name, Farbe und Größe. Ein Tipp öffnet den Topf zum Ändern und Gießen." },
      { titel: "Wasser", text: "Gesamtmenge, Durchschnitt und letzte Gabe für jeden Topf." },
      { titel: "Verlauf", text: "Jede Gabe mit Zeit und Menge, dazu das Diagramm." }
    ] },
    szene: [
      { titel: "Anlegen", text: "Pflanze und Durchgang bekommen ihren Platz im Tagebuch." },
      { titel: "Festhalten", text: "Werte, Notizen und Fotos stehen in zeitlicher Folge." },
      { titel: "Nachsehen", text: "Wochenplan, Zielbereiche und Lernteil helfen beim Einordnen." },
      { titel: "Vergleichen", text: "Fotos und abgeschlossene Durchgänge liegen nebeneinander, gespeichert auf dem Gerät." }
    ],
    funktionen: [
      { gruppe: "Tagebuch", symbol: "buch", liste: [
        { symbol: "liste", name: "Einträge", text: "Pflanzen und Durchgänge mit Werten, Notizen und Fotos." },
        { symbol: "suche", name: "Diagnose", text: "Ein Regelwerk prüft Werte und Beobachtungen und nennt mögliche Ursachen." },
        { symbol: "auge", name: "Bildanalyse (freiwillig)", text: "Nur mit eigenem Zugangsschlüssel bei Anthropic oder eigenem Rechner im Heimnetz. Gesendet werden das Foto ohne Ortsangabe und die Angaben zum Durchgang; Kosten beim Anbieter trägst du selbst." },
        { symbol: "kamera", name: "Fortschritt", text: "Fotos eines Durchgangs nebeneinander vergleichen." },
        { symbol: "diagramm", name: "Auswertung", text: "Abgeschlossene Durchgänge im Vergleich: Laufzeit, Menge und Stromverbrauch." }
      ] },
      { gruppe: "Planen", symbol: "kalender", liste: [
        { symbol: "kalender", name: "Wochenplan", text: "Was in welcher Woche ansteht." },
        { symbol: "ziel", name: "Zielbereiche", text: "Richtwerte je Phase zum Abgleichen." },
        { symbol: "rechner", name: "Rechner", text: "Hilfen zum Nachrechnen, etwa für Luftfeuchte, Licht und Abluft." },
        { symbol: "werkzeug", name: "Ausrüstung", text: "Ausrüstung im Überblick, etwa Zelt und Abluft." }
      ] },
      { gruppe: "Lernen", symbol: "hut", liste: [
        { symbol: "hut", name: "Lernteil", text: "Grundlagen zu Licht, Klima, Erde und Ablauf." }
      ] }
    ],
    schritte: [
      { titel: "Anlegen", text: "Pflanze und Durchgang eintragen." },
      { titel: "Festhalten", text: "Werte, Notizen und Fotos ergänzen." },
      { titel: "Nachlesen", text: "Plan, Diagnose und Lernteil nutzen." }
    ],
    fragen: [
      { frage: "Für wen ist die App?", antwort: "Nur für Erwachsene, im Rahmen der geltenden Gesetze. Sie dokumentiert und erklärt, sie wirbt für nichts." },
      { frage: "Wo bekomme ich sie?", antwort: "Grow All-In-One ist im Test und in keinem Store. Auf dieser Seite gibt es keinen Download." },
      { frage: "Kann ich meine Daten sichern?", antwort: "Ja. Eine Datei nimmt alle Daten deines Profils aus allen Bereichen samt Fotos auf, nur nicht das Passwort und den Schlüssel für die Bildanalyse. Du kannst sie wieder einlesen." },
      { frage: "Können zwei Personen die App auf einem Gerät nutzen?", antwort: "Ja, jede mit einem eigenen Profil. Die Daten eines Profils sehen andere Profile auf dem Gerät nicht." },
      { frage: "Brauche ich ein Konto oder Internet?", antwort: "Kein Online-Konto. Für Pflanzen, Zelt und Auswertung legst du ein Profil mit E-Mail und Passwort an, das auf dem Gerät liegt. Merk dir das Passwort, zurücksetzen lässt es sich nicht. Netz brauchen nur die freiwillige Bildanalyse (mit eigenem Schlüssel bei Anthropic oder auf einem eigenen Rechner) und die Update-Prüfung bei GitHub auf Knopfdruck." }
    ],
    abschluss: { titel: "Festhalten. Planen. Lernen.", text: "Nur für Erwachsene, im Rahmen der geltenden Gesetze.", stand: "Im Test — nur für Erwachsene, in keinem Store, hier kein Download." }
  },
  en: {
    fakten: ["Android 7.0 or later", "In German only", "No online account", "Adults only"],
    blickSatz: "A growing diary and learning aid for adults, within the applicable laws.",
    vorteile: [
      { symbol: "buch", titel: "Diary", text: "Plants, runs, values and photos in one place." },
      { symbol: "kalender", titel: "Planning", text: "A weekly plan and target ranges for every phase." },
      { symbol: "hut", titel: "Learning", text: "The basics in a learning section of its own." },
      { symbol: "schloss", titel: "On the device", text: "No online account: profile and data are kept on the phone. If Android’s backup is switched on, they are also saved to your Google account." }
    ],
    galerie: { text: "Four screens from version 1.3.0 in dark mode, shown in German. The entries in them are examples.", bilder: [
      { titel: "The start", text: "The tent with the main readings, below it the sections of the app." },
      { titel: "The tent", text: "Pots with name, colour and size. A tap opens the pot to change or water it." },
      { titel: "Water", text: "Total, average and last watering for every pot." },
      { titel: "History", text: "Every watering with time and amount, plus the chart." }
    ] },
    szene: [
      { titel: "Set up", text: "Plant and run get their place in the diary." },
      { titel: "Record", text: "Readings, notes and photos are kept in order of time." },
      { titel: "Look up", text: "Weekly plan, target ranges and the learning section help you put things in context." },
      { titel: "Compare", text: "Photos and finished runs sit side by side, stored on the device." }
    ],
    funktionen: [
      { gruppe: "Diary", symbol: "buch", liste: [
        { symbol: "liste", name: "Entries", text: "Plants and runs with values, notes and photos." },
        { symbol: "suche", name: "Diagnosis", text: "A rule set checks values and observations and names possible causes." },
        { symbol: "auge", name: "Image analysis (optional)", text: "Only with your own Anthropic access key or your own computer on the home network. It sends the photo without location data plus the details of the run; any provider charges are yours." },
        { symbol: "kamera", name: "Progress", text: "Compare photos of a run side by side." },
        { symbol: "diagramm", name: "Evaluation", text: "Finished runs compared: duration, amount and power use." }
      ] },
      { gruppe: "Planning", symbol: "kalender", liste: [
        { symbol: "kalender", name: "Weekly plan", text: "What is due in which week." },
        { symbol: "ziel", name: "Target ranges", text: "Reference values per phase to compare against." },
        { symbol: "rechner", name: "Calculators", text: "Helpers for the maths, such as humidity, light and exhaust." },
        { symbol: "werkzeug", name: "Equipment", text: "Equipment at a glance, such as tent and exhaust." }
      ] },
      { gruppe: "Learning", symbol: "hut", liste: [
        { symbol: "hut", name: "Learning section", text: "Basics on light, climate, soil and the process." }
      ] }
    ],
    schritte: [
      { titel: "Create", text: "Enter the plant and the run." },
      { titel: "Record", text: "Add values, notes and photos." },
      { titel: "Look up", text: "Use the plan, the diagnosis and the learning section." }
    ],
    fragen: [
      { frage: "Who is the app for?", antwort: "Adults only, within the applicable laws. It records and explains; it promotes nothing." },
      { frage: "Where can I get it?", antwort: "Grow All-In-One is in testing and in no store. There is no download on this page." },
      { frage: "Can I back up my data?", antwort: "Yes. One file holds all the data of your profile from every section, including photos, but not the password or the key for the image analysis. You can restore it." },
      { frage: "Can two people use the app on one device?", antwort: "Yes, each with a profile of their own. Other profiles on the device do not see its data." },
      { frage: "Do I need an account or internet?", antwort: "No online account. For plants, tent and evaluation you create a profile with e-mail and password that is kept on the device. Remember the password, it cannot be reset. Only the optional image analysis (with your own key at Anthropic or on your own computer) and the update check at GitHub, at the push of a button, need a connection." }
    ],
    abschluss: { titel: "Record. Plan. Learn.", text: "Adults only, within the applicable laws.", stand: "In testing — adults only, in no store, no download here." }
  }
};
