/// Texte der Bedienung und der Instrumente in Deutsch und Englisch.
(function () {
  "use strict";

  const DE = {
    ort: "de-DE",
    stand: { live: "Erhältlich", test: "Im Test", bau: "In Arbeit", privat: "Privat", probe: "Privates Projekt zum Ausprobieren", gescheitert: "Gescheitert" },
    nav: { apps: "Die Apps", vergleich: "Vergleich", ueber: "Über mich", fragen: "Fragen", kontakt: "Kontakt", name: "Hauptnavigation", menue: "Alle Apps", startseite: "Zur Startseite", sprache: "Switch to English", kuerzel: "EN" },
    wege: {
      apk: "APK testen", play: "Google Play", apple: "App Store", windows: "Für Windows laden",
      fassung: "Fassung {v}", playSatz: "Laden für Android", appleSatz: "Laden für iPhone und iPad", erwachsene: "Nur für Erwachsene", aufnahmen: "Aufnahmen aus der kommenden Fassung {v}",
      ansehen: "{name} ansehen", ansehenKurz: "Ansehen", wartet: { test: "{wo}: im Test", spaeter: "{wo}: kommt später" },
      bekommen: "So bekommst du {name}", ohne: { privat: "Nur für den privaten Gebrauch, kein Download.", gescheitert: "Eingestellt, kein Download.", bau: "In Arbeit, noch kein Download.", test: "Im Test, noch kein Download.", live: "" }
    },
    buehne: { name: "Die Projekte auf der Bühne", ring: "Rondell mit den Telefonen, mit den Pfeiltasten drehen", zurueck: "Vorheriges Projekt", vor: "Nächstes Projekt", dock: "Projekt nach vorn holen", vorn: "{name} vorn", weiter: "Zu allen Projekten", oeffnen: "{name} öffnen" },
    wand: { titel: "Fass an, was ich gebaut habe.", filter: "Nach Zweck filtern", gezeigt: "{n} Projekte" },
    vergleich: { links: "Linke App", rechts: "Rechte App", hinweise: "Hinweise zu Preisen und Umfang" },
    ueber: { ablauf: "Wie ein Projekt entsteht" },
    seite: {
      bilder: "So sieht es aus", kern: "Auf einen Blick", schritte: "So funktioniert’s", neu: "Neu in Fassung {v}", preise: "Gratis und Premium", fragen: "Häufige Fragen",
      kann: "Was {name} kann", sollte: "Was {name} können sollte", familie: "Die zehn Apps und ihr Dach", buecher: "Die beiden Bücher",
      vorige: "Vorige App", naechste: "Nächste App", alle: "Alle Projekte", gross: "Groß ansehen", schliessen: "Schließen", zurueck: "Vorheriges Bild", weiter: "Nächstes Bild", von: "{a} von {b}",
      kopieren: "Prüfsumme kopieren", kopiert: "Kopiert", uebersicht: "Zur Übersicht", anderesBuch: "Das andere Buch", kapitel: "Inhalt"
    },
    inst: {
      fanica: { titel: "Tippe die ersten Fünf", farben: ["Rot", "Türkis", "Gelb", "Blau", "Orange", "Weiß"], steht: "Dein Tipp steht. Die anderen siehst du erst danach.", neu: "Neu tippen", frei: ["Noch 1 Platz frei", "Noch {n} Plätze frei"] },
      instinct: { titel: "Triff die Scheibe", bild: "Zielscheibe mit drei Zonen", wertung: "Wertung", start: "Tippe auf eine Zone. Gezählt wird der erste Pfeil.", neu: "{s}: neue Runde.", treffer: "Ziel {z}: {zone}, <b>{p}</b> Punkte. Summe <b>{s}</b>", schuss: "Pfeil schießen" },
      neonpunkt: { punkt: "Den Punkt antippen", satz: "<b class=\"uhr\">00:00</b> Stunden gewachsen, <b class=\"klick\">0</b> Mal angetippt" },
      setupleiste: { titel: "Felder ein- und ausblenden", satz: "Beispielwerte. Die echte Leiste misst deinen Rechner." },
      campus: { titel: "Wohin zuerst?", raeume: { schulhof: "Schulhof", klassenzimmer: "Klassenzimmer", markthalle: "Markthalle", sporthalle: "Sporthalle", zimmer: "Eigenes Zimmer" } },
      yourfilm: { filme: ["Das Licht von Varnholm", "Planet Kobalt", "Der Fuchs im Postamt", "Die letzte Überfahrt", "Nachtzug nach Orlenau"], scannen: "Barcode scannen", leeren: "Regal leeren", start: "Drei erfundene Filme stehen schon da.", leer: "Regal leer geräumt.", steht: "„{f}“ steht im Regal." },
      zeitwissen: { heute: "heute gearbeitet", soll: "Soll", saldo: "Saldo heute", nacht: "Ab 0 Uhr", pause: "Pause", weiter: "Weiter", satz: "Zeitraffer, eine Sekunde sind fünf Minuten." },
      familie: { mitte: "Zehn Apps", tippe: "Tippe eine an" },
      tankspur: { titel: "Was hat die letzte Füllung gekostet?", getankt: "Getankt", gefahren: "Gefahren", preis: "Preis je Liter", liter: "Liter auf 100 km", euro: "Euro auf 100 km", einheiten: ["{n} Liter", "{n} Kilometer", "{n} Euro je Liter"] },
      scheinbar: { titel: "Beispielschein, 6 aus 49", start: "Beispielziehung starten", satz: "Zufallszahlen, keine echte Ziehung.", keiner: "Kein Richtiger. Die App sagt es ohne Umweg.", richtig: ["1 Richtiger, sofort markiert.", "{n} Richtige, sofort markiert."] },
      ablesbar: { arten: ["Gas", "Wasser", "Strom"], tage: "Tage seit der letzten Ablesung", wert: ["{n} Tag", "{n} Tage"], stand: "Zählerstand {n} {e}", satz: "{n} {e} verbraucht (Beispielwerte)" },
      grow: { tag: "Tag {n}", regler: "Tag im Tagebuch", seiten: ["Eingepflanzt. Erde feucht, Licht an.", "Der Keimling ist da.", "Zwei Keimblätter offen, 80 ml gegossen.", "Erstes echtes Blattpaar. Foto gemacht.", "Sechs Zentimeter hoch. Umtopfen geplant."] },
      scorewerk: { titel: "Erfundener Kurs, 90 Tage", bild: "Kursverlauf mit gleitendem Durchschnitt", satz: "Tag {n}: Kurs <b>{k}</b>, {l} dem Durchschnitt", ueber: "über", unter: "unter" },
      topfteig: { titel: "Pfannkuchen, ein Beispiel", weniger: "Weniger", mehr: "Mehr", personen: "{n} Personen", prisen: "Prisen", zutaten: [["Mehl", 250, "g"], ["Milch", 500, "ml"], ["Eier", 4, ""], ["Butter", 40, "g"], ["Salz", 1, "Prise"]] },
      empire: { titel: "So weit wäre es gegangen", satz: "Geplante Truppen: {t}" },
      buch: { titel: "Blättere durch das Buch", zurueck: "Zurückblättern", weiter: "Umblättern" }
    }
  };

  const EN = {
    ort: "en-GB",
    stand: { live: "Available", test: "In testing", bau: "In progress", privat: "Private", probe: "Private project, open to try", gescheitert: "Failed" },
    nav: { apps: "The apps", vergleich: "Compare", ueber: "About me", fragen: "Questions", kontakt: "Contact", name: "Main navigation", menue: "All apps", startseite: "To the home page", sprache: "Auf Deutsch umschalten", kuerzel: "DE" },
    wege: {
      apk: "Test the APK", play: "Google Play", apple: "App Store", windows: "Download for Windows",
      fassung: "Version {v}", playSatz: "Get it for Android", appleSatz: "Get it for iPhone and iPad", erwachsene: "Adults only", aufnahmen: "Screenshots from the upcoming version {v}",
      ansehen: "See {name}", ansehenKurz: "See more", wartet: { test: "{wo}: in testing", spaeter: "{wo}: coming later" },
      bekommen: "How to get {name}", ohne: { privat: "For private use only, no download.", gescheitert: "Discontinued, no download.", bau: "In progress, no download yet.", test: "In testing, no download yet.", live: "" }
    },
    buehne: { name: "The projects on stage", ring: "Carousel with the phones, turn it with the arrow keys", zurueck: "Previous project", vor: "Next project", dock: "Bring a project to the front", vorn: "{name} in front", weiter: "To all projects", oeffnen: "Open {name}" },
    wand: { titel: "Get your hands on what I’ve built.", filter: "Filter by purpose", gezeigt: "{n} projects" },
    vergleich: { links: "Left app", rechts: "Right app", hinweise: "Notes on prices and scope" },
    ueber: { ablauf: "How a project comes about" },
    seite: {
      bilder: "What it looks like", kern: "At a glance", schritte: "How it works", neu: "New in version {v}", preise: "Free and Premium", fragen: "Frequently asked questions",
      kann: "What {name} can do", sollte: "What {name} was meant to do", familie: "The ten apps and their roof", buecher: "The two books",
      vorige: "Previous app", naechste: "Next app", alle: "All projects", gross: "View large", schliessen: "Close", zurueck: "Previous image", weiter: "Next image", von: "{a} of {b}",
      kopieren: "Copy checksum", kopiert: "Copied", uebersicht: "To the overview", anderesBuch: "The other book", kapitel: "Contents"
    },
    inst: {
      fanica: { titel: "Predict the first five", farben: ["Red", "Teal", "Yellow", "Blue", "Orange", "White"], steht: "Your prediction is in. You only see the others afterwards.", neu: "Start again", frei: ["1 place left", "{n} places left"] },
      instinct: { titel: "Hit the target", bild: "Target with three zones", wertung: "Scoring", start: "Tap a zone. The first arrow counts.", neu: "{s}: new round.", treffer: "Target {z}: {zone}, <b>{p}</b> points. Total <b>{s}</b>", schuss: "Shoot an arrow" },
      neonpunkt: { punkt: "Tap the dot", satz: "<b class=\"uhr\">00:00</b> hours grown, tapped <b class=\"klick\">0</b> times" },
      setupleiste: { titel: "Show and hide fields", satz: "Sample values. The real bar measures your own PC." },
      campus: { titel: "Where to first?", raeume: { schulhof: "Schoolyard", klassenzimmer: "Classroom", markthalle: "Market hall", sporthalle: "Sports hall", zimmer: "Your own room" } },
      yourfilm: { filme: ["The Light of Varnholm", "Planet Cobalt", "The Fox at the Post Office", "The Last Crossing", "Night Train to Orlenau"], scannen: "Scan a barcode", leeren: "Clear the shelf", start: "Three made-up films are already there.", leer: "The shelf is empty.", steht: "“{f}” is on the shelf." },
      zeitwissen: { heute: "worked today", soll: "Target", saldo: "Balance today", nacht: "From midnight", pause: "Take a break", weiter: "Carry on", satz: "Time lapse, one second is five minutes." },
      familie: { mitte: "Ten apps", tippe: "Tap one" },
      tankspur: { titel: "What did the last tank cost?", getankt: "Filled up", gefahren: "Driven", preis: "Price per litre", liter: "Litres per 100 km", euro: "Euros per 100 km", einheiten: ["{n} litres", "{n} kilometres", "{n} euros per litre"] },
      scheinbar: { titel: "Sample ticket, 6 out of 49", start: "Start a sample draw", satz: "Random numbers, not a real draw.", keiner: "No match. The app tells you straight.", richtig: ["1 match, marked at once.", "{n} matches, marked at once."] },
      ablesbar: { arten: ["Gas", "Water", "Power"], tage: "Days since the last reading", wert: ["{n} day", "{n} days"], stand: "Meter reading {n} {e}", satz: "{n} {e} used (sample values)" },
      grow: { tag: "Day {n}", regler: "Day in the diary", seiten: ["Planted. Soil moist, light on.", "The seedling is up.", "Two seed leaves open, 80 ml of water.", "First true pair of leaves. Photo taken.", "Six centimetres tall. Repotting planned."] },
      scorewerk: { titel: "Made-up price, 90 days", bild: "Price chart with a moving average", satz: "Day {n}: price <b>{k}</b>, {l} the average", ueber: "above", unter: "below" },
      topfteig: { titel: "Pancakes, an example", weniger: "Fewer", mehr: "More", personen: "{n} people", prisen: "pinches", zutaten: [["Flour", 250, "g"], ["Milk", 500, "ml"], ["Eggs", 4, ""], ["Butter", 40, "g"], ["Salt", 1, "pinch"]] },
      empire: { titel: "How far it would have gone", satz: "Planned troops: {t}" },
      buch: { titel: "Leaf through the book", zurueck: "Turn back", weiter: "Turn the page" }
    }
  };

  window.WORTE = { de: DE, en: EN };
})();
