/// Inhalte der Produktseite Tankspur.
window.PRODUKT_DATEN = {
  app: "tankspur", seite: "tankspur", stil: "b-heat",
  symbol: "bilder/marke/app-tankspur.webp",
  bilder: [
    { datei: "bilder/app/tankspur-uebersicht.webp", b: 540, h: 1200 },
    { datei: "bilder/app/tankspur-eintraege.webp", b: 540, h: 1200 },
    { datei: "bilder/app/tankspur-jahre.webp", b: 540, h: 1200 },
    { datei: "bilder/app/tankspur-preis.webp", b: 540, h: 1200 },
    { datei: "bilder/app/tankspur-auto.webp", b: 540, h: 1200 }
  ],
  de: {
    fakten: ["Android · iPhone geplant", "Kostenlos, ohne Werbung", "Deutsch und Englisch"],
    blickSatz: "Ein Tankbuch, das mitrechnet: Betankung eintragen oder den Beleg fotografieren — Verbrauch, Kosten je 100 km und Jahresbilanz folgen von selbst.",
    vorteile: [
      { symbol: "rechner", titel: "Zwei Werte genügen", text: "Literpreis mal Menge ergibt den Gesamtpreis — und rückwärts. Den dritten Wert füllt die App." },
      { symbol: "kamera", titel: "Beleg fotografieren", text: "Die Texterkennung läuft auf dem Gerät und schlägt Datum, Tankstelle, Menge und Preis vor — jeder Wert wird bestätigt." },
      { symbol: "diagramm", titel: "Acht Auswertungen", text: "Jahre, Monate, Preis, Verbrauch, Rekorde, Vergleich, Tankstellen und Muster — Verläufe im Diagramm, Rekorde und Jahresvergleich als Übersicht." },
      { symbol: "schild", titel: "Nichts wird geschätzt", text: "Fehlt eine Angabe, bleibt das Feld leer. Die App rechnet nur mit dem, was eingetragen ist." }
    ],
    erlebnis: { titel: "Preis mal Liter", kurz: "Säule", text: "Der Literpreis steht fest, Menge und Betrag laufen mit — so berechnet Tankspur auch beim Beleg den Gesamtpreis." },
    galerie: { text: "Fünf Aufnahmen aus der internen Testfassung 1.0.0 im Dunkelmodus, mit den fünf Reitern der App. Die Betankungen darin sind erfundene Beispieldaten.", bilder: [
      { titel: "Die Übersicht", text: "Letzte Betankung, Preis-Trend gegen die letzten zwölf Betankungen und die Zahlen des Jahres: Ausgaben, Strecke, Getankt, Verbrauch." },
      { titel: "Die Einträge", text: "Jede Betankung mit Datum, Tankstelle, Literpreis, Menge und Strecke — rechts Gesamtpreis und Verbrauch auf 100 km." },
      { titel: "Ausgaben und Kilometer je Jahr", text: "Hier das Beispieljahr 2025, darunter der Verbrauch. Jedes weitere Jahr bekommt einen eigenen Balken." },
      { titel: "Literpreis im Verlauf", text: "Der Preis über alle Betankungen, darunter günstigster und teuerster Preis sowie der Mittelwert." },
      { titel: "Meine Fahrzeuge", text: "Das aktive Fahrzeug mit Kraftstoff, Fahrzeugdaten und letzter Tankfüllung — gewechselt wird per Knopf." }
    ] },
    funktionen: [
      { gruppe: "Erfassen", symbol: "zapfsaeule", liste: [
        { symbol: "zapfsaeule", name: "Betankung eintragen", text: "Datum, Tankstelle, Literpreis, Menge, Gesamtpreis, Strecke und Fahrtage in einem Formular." },
        { symbol: "rechner", name: "Dritter Wert rechnet sich", text: "Zwei von Literpreis, Menge und Gesamtpreis genügen; negative Eingaben werden abgewiesen." },
        { symbol: "schein", name: "Beleg lesen", text: "Liegen Preis und Menge vor, gilt ihr Produkt. Ein Rabatt oder Zusatzkauf auf dem Beleg wird nicht übernommen; den Betrag kannst du von Hand ändern." },
        { symbol: "ort", name: "Tankstelle erkannt", text: "Der Beleg-Leser kennt 24 Schreibweisen gängiger Tankstellen — von Aral bis Q1." },
        { symbol: "zaehler", name: "Tacho fotografieren", text: "Nach dem Beleg fragt die App nach der Strecke — Tacho fotografieren oder selbst eintragen." },
        { symbol: "kalender", name: "Fahrtage", text: "Aus dem Abstand zur letzten Betankung schlägt die App die Fahrtage vor." }
      ] },
      { gruppe: "Fahrzeuge", symbol: "werkzeug", liste: [
        { symbol: "liste", name: "Fahrzeugkatalog", text: "26 Hersteller mit ihren Modellen offline im Gerät — oder frei eintippen." },
        { symbol: "stapel", name: "Mehrere Fahrzeuge", text: "Jedes Auto mit eigenen Daten und eigenem Foto. Der Reiter „Auto“ wertet das aktive Fahrzeug einzeln aus; Übersicht und Statistik fassen alle Fahrzeuge zusammen." },
        { symbol: "tropfen", name: "Elf Kraftstoffe", text: "Von Super E5 bis Strom und Wasserstoff; eine Abweichung gilt nur für die eine Tankung." },
        { symbol: "ordner", name: "Archivieren statt löschen", text: "Ein abgegebenes Fahrzeug behält seine ganze Historie." }
      ] },
      { gruppe: "Auswertung", symbol: "diagramm", liste: [
        { symbol: "hoch", name: "Jahresübersicht", text: "Ausgaben, Strecke, getankte Liter und Verbrauch, jeweils mit dem Vergleich zum Vorjahr." },
        { symbol: "kurve", name: "Preis-Trend", text: "Der letzte Literpreis gegen das Mittel der letzten zwölf Betankungen." },
        { symbol: "uhr", name: "Hochrechnung", text: "Was das Jahr kostet, wenn es im gleichen Tempo weitergeht — ab drei Betankungen." },
        { symbol: "pokal", name: "Rekorde", text: "Günstigster und teuerster Literpreis, sparsamste und durstigste Strecke, größte Betankung." },
        { symbol: "duell", name: "Zwei Jahre vergleichen", text: "Zwei frei gewählte Jahre Zeile für Zeile nebeneinander." },
        { symbol: "ort", name: "Tankstellen und Wochentage", text: "Tankstellen nach mittlerem Literpreis und der Preis je Wochentag zeigen, wo und wann Tanken günstiger war." }
      ] },
      { gruppe: "Daten und Profil", symbol: "zahnrad", liste: [
        { symbol: "download", name: "CSV einlesen", text: "Vorhandene Aufzeichnungen übernehmen; Doppelte werden übersprungen." },
        { symbol: "export", name: "CSV ausgeben", text: "Alle Betankungen als Excel-taugliche CSV-Datei teilen." },
        { symbol: "globus", name: "Sprache, Einheit, Währung", text: "Deutsch oder Englisch, Kilometer oder Meilen, Liter oder Gallonen (UK und USA) und neun Währungen — getrennt einstellbar. Einige Diagramme zeigen immer Euro und Kilometer." },
        { symbol: "person", name: "Profil auf dem Gerät", text: "Mehrere Fahrer auf einem Handy, jeder mit eigenen Daten — oder erst mal ganz ohne Profil." },
        { symbol: "kreuz", name: "Konto und Daten löschen", text: "Ein Profil samt Betankungen, Fahrzeugen und Vorgaben lässt sich in der App löschen. Fahrzeugfotos entfernt erst das Löschen der App vom Gerät." }
      ] }
    ],
    schritte: [
      { titel: "Fahrzeug anlegen", text: "Hersteller und Modell aus dem Katalog wählen und den Kraftstoff ergänzen. Kilometerstand und Tankgröße trägst du danach beim Fahrzeug ein." },
      { titel: "Tanken eintragen", text: "Der Knopf „Tanken“ öffnet das Formular — von Hand ausfüllen oder den Beleg fotografieren." },
      { titel: "Auswertung ablesen", text: "Übersicht und Statistik zeigen Ausgaben, Verbrauch und Preise, Jahr für Jahr." }
    ],
    fragen: [
      { frage: "Kostet Tankspur etwas?", antwort: "Nein. Tankspur ist kostenlos, ohne Käufe und ohne Werbung." },
      { frage: "Brauche ich ein Konto?", antwort: "Nein. Ein Profil entsteht nur auf dem Gerät und trennt die Daten mehrerer Fahrer; einen Tankspur-Server gibt es nicht. Ausprobieren geht auch ganz ohne Profil." },
      { frage: "Werden Belege in eine Cloud geschickt?", antwort: "Nein. Die Texterkennung läuft auf dem Gerät, und erkannte Werte sind nur Vorschläge, die du bestätigst. Die App selbst geht nur ins Netz, wenn du im Profil auf „Auf Update prüfen“ tippst; Googles ML Kit, das die Erkennung mitbringt, kann technische Nutzungsdaten an Google senden — nie das Foto und nie den erkannten Text." },
      { frage: "Kann ich meine bisherigen Tankdaten übernehmen?", antwort: "Ja, als CSV-Datei über „Daten einführen“ im Profil. Beim Gerätewechsel nimmt die CSV die Betankungen mit, nicht aber Fahrzeuge, Kraftstoff, Fotos und Kilometerstand; die Betankungen landen beim gerade aktiven Fahrzeug. Stelle vor dem Ausgeben Liter und Kilometer ein." },
      { frage: "Was ist, wenn ich nicht volltanke?", antwort: "Die App rechnet jede Betankung so, als wäre der Tank danach voll. Nach einer Teilbetankung ist der Verbrauch dieser Strecke deshalb zu niedrig und der nächste zu hoch." },
      { frage: "Kann ich mein Passwort zurücksetzen?", antwort: "Nein. Das Profil liegt nur auf deinem Gerät, es gibt keinen Server, der es zurücksetzen könnte. Schreib dir das Passwort auf und gib deine Betankungen ab und zu als CSV aus; eine eigene automatische Sicherung hat die App nicht." },
      { frage: "Welches Handy brauche ich?", antwort: "Android 7.0 oder neuer. Eine Fassung für iPhones ab iOS 15.5 ist geplant. Für Beleg- und Tacho-Foto braucht die App die Kamera, alles andere geht ohne." },
      { frage: "Gibt es ein helles Design?", antwort: "Nein, die App ist durchgehend dunkel." },
      { frage: "Wann kommt die App in die Stores?", antwort: "Tankspur ist auf Android im Test, eine Fassung für das iPhone ist geplant. In Google Play und im App Store steht die App noch nicht." }
    ],
    abschluss: { titel: "Was das Auto wirklich kostet.", text: "Tanken, eintippen — den Rest rechnet die App.", stand: "Im Test — noch in keinem Store." }
  },
  en: {
    fakten: ["Android · iPhone planned", "Free, no ads", "German and English"],
    blickSatz: "A fuel log that does the maths: enter a fill-up or photograph the receipt — consumption, cost per 100 km and the yearly total follow by themselves.",
    vorteile: [
      { symbol: "rechner", titel: "Two values are enough", text: "Price per litre times quantity gives the total — and back. The app fills in the third value." },
      { symbol: "kamera", titel: "Photograph the receipt", text: "Text recognition runs on the device and suggests date, station, quantity and price — every value is confirmed." },
      { symbol: "diagramm", titel: "Eight analyses", text: "Years, months, price, consumption, records, comparison, stations and patterns — trends as charts, records and the year comparison as a summary." },
      { symbol: "schild", titel: "Nothing is guessed", text: "If a value is missing, the field stays empty. The app only works with what you entered." }
    ],
    erlebnis: { titel: "Price times litres", kurz: "Pump", text: "The price per litre is fixed, quantity and amount run along — this is also how Tankspur works out the total from a receipt." },
    galerie: { text: "Five screens from the internal test version 1.0.0 in dark mode, with the app’s five tabs. The fill-ups shown are made-up sample data.", bilder: [
      { titel: "The overview", text: "Last fill-up, price trend against the last twelve fill-ups and the year’s figures: spending, distance, fuel, consumption." },
      { titel: "The entries", text: "Every fill-up with date, station, price per litre, amount and distance — on the right total price and consumption per 100 km." },
      { titel: "Spending and kilometres per year", text: "Here the sample year 2025, with consumption below. Every further year gets a bar of its own." },
      { titel: "Price over time", text: "The price across all fill-ups, with cheapest and dearest price and the average below." },
      { titel: "My vehicles", text: "The active vehicle with fuel, vehicle data and last fill-up — switched with a button." }
    ] },
    funktionen: [
      { gruppe: "Logging", symbol: "zapfsaeule", liste: [
        { symbol: "zapfsaeule", name: "Log a fill-up", text: "Date, station, price per litre, quantity, total, distance and driving days in one form." },
        { symbol: "rechner", name: "Third value calculated", text: "Two of price per litre, quantity and total are enough; negative entries are rejected." },
        { symbol: "schein", name: "Read the receipt", text: "If price and quantity are known, their product counts. A discount or extra purchase on the receipt is not carried over; you can change the amount by hand." },
        { symbol: "ort", name: "Station recognised", text: "The receipt reader knows 24 spellings of common fuel stations — from Aral to Q1." },
        { symbol: "zaehler", name: "Photograph the odometer", text: "After the receipt the app asks for the distance — photograph the odometer or enter it yourself." },
        { symbol: "kalender", name: "Driving days", text: "The app suggests driving days from the gap since the last fill-up." }
      ] },
      { gruppe: "Vehicles", symbol: "werkzeug", liste: [
        { symbol: "liste", name: "Vehicle catalogue", text: "26 makes with their models offline on the device — or type your own." },
        { symbol: "stapel", name: "Several vehicles", text: "Each car with its own data and photo. The “Car” tab analyses the active vehicle on its own; overview and statistics combine all vehicles." },
        { symbol: "tropfen", name: "Eleven fuels", text: "From Super E5 to electricity and hydrogen; a deviation applies to that one fill-up only." },
        { symbol: "ordner", name: "Archive, don’t delete", text: "A vehicle you no longer drive keeps its full history." }
      ] },
      { gruppe: "Analysis", symbol: "diagramm", liste: [
        { symbol: "hoch", name: "Year overview", text: "Spending, distance, litres and consumption, each compared with the previous year." },
        { symbol: "kurve", name: "Price trend", text: "The latest price per litre against the average of the last twelve fill-ups." },
        { symbol: "uhr", name: "Projection", text: "What the year will cost at the same pace — from three fill-ups onwards." },
        { symbol: "pokal", name: "Records", text: "Cheapest and dearest price per litre, most frugal and thirstiest stretch, largest fill-up." },
        { symbol: "duell", name: "Compare two years", text: "Two freely chosen years side by side, row by row." },
        { symbol: "ort", name: "Stations and weekdays", text: "Stations by average price and the price per weekday show where and when fuel was cheaper." }
      ] },
      { gruppe: "Data and profile", symbol: "zahnrad", liste: [
        { symbol: "download", name: "Import CSV", text: "Bring in existing records; duplicates are skipped." },
        { symbol: "export", name: "Export CSV", text: "Share all fill-ups as an Excel-ready CSV file." },
        { symbol: "globus", name: "Language, units, currency", text: "German or English, kilometres or miles, litres or gallons (UK and US) and nine currencies — set separately. Some charts always show euros and kilometres." },
        { symbol: "person", name: "Profile on the device", text: "Several drivers on one phone, each with their own data — or start without a profile." },
        { symbol: "kreuz", name: "Delete account and data", text: "A profile with its fill-ups, vehicles and presets can be deleted inside the app. Vehicle photos are only removed when you uninstall the app." }
      ] }
    ],
    schritte: [
      { titel: "Add a vehicle", text: "Pick make and model from the catalogue and add the fuel type. Odometer reading and tank size are entered afterwards in the vehicle." },
      { titel: "Log a fill-up", text: "The “Fill up” button opens the form — fill it in by hand or photograph the receipt." },
      { titel: "Read the analysis", text: "Overview and statistics show spending, consumption and prices, year by year." }
    ],
    fragen: [
      { frage: "Does Tankspur cost anything?", antwort: "No. Tankspur is free, with no purchases and no ads." },
      { frage: "Do I need an account?", antwort: "No. A profile exists only on the device and keeps several drivers apart; there is no Tankspur server. You can also try it without a profile." },
      { frage: "Are receipts sent to a cloud?", antwort: "No. Text recognition runs on the device, and recognised values are only suggestions you confirm. The app itself only goes online when you tap “Check for update” in the profile; Google’s ML Kit, which provides the recognition, may send technical usage data to Google — never the photo and never the recognised text." },
      { frage: "Can I bring my existing fuel data?", antwort: "Yes, as a CSV file via “Import data” in the profile. When you change phones, the CSV carries your fill-ups but not vehicles, fuel type, photos or odometer reading; the fill-ups are assigned to the vehicle that is active. Switch to litres and kilometres before exporting." },
      { frage: "What if I don’t fill the tank completely?", antwort: "The app treats every fill-up as a full tank. After a partial fill, consumption for that stretch is therefore too low and the next one too high." },
      { frage: "Can I reset my password?", antwort: "No. The profile exists only on your device, and there is no server that could reset it. Write the password down and export your fill-ups as CSV from time to time; the app has no automatic backup of its own." },
      { frage: "Which phone do I need?", antwort: "Android 7.0 or later. A version for iPhones with iOS 15.5 or later is planned. Receipt and odometer photos need the camera; everything else works without it." },
      { frage: "Is there a light theme?", antwort: "No, the app is dark throughout." },
      { frage: "When will it be in the stores?", antwort: "Tankspur is in testing on Android, and an iPhone version is planned. It is not yet on Google Play or the App Store." }
    ],
    abschluss: { titel: "What your car really costs.", text: "Refuel, type it in — the app does the rest.", stand: "In testing — not in any store yet." }
  }
};
