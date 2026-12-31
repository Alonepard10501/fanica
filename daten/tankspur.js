/// Inhalte der Produktseite Tankspur.
window.PRODUKT_DATEN = {
  app: "tankspur", seite: "tankspur", stil: "b-heat",
  symbol: "bilder/marke/app-tankspur.webp",
  bilder: [
    { datei: "bilder/app/tankspur-strecke-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-mehr-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-eingabe-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-uebersicht-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-eintraege-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-jahre-111.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-preis-111.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-vergleich-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-stellen-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-auto-110.webp", b: 860, h: 1865 },
    { datei: "bilder/app/tankspur-kosten-110.webp", b: 860, h: 1865 }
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
    galerie: { text: "Elf Ansichten aus den Testfassungen 1.1.0 und 1.1.1. Die Betankungen darin sind erfundene Beispieldaten.", bilder: [
      { titel: "Deine Strecke", text: "Die Hauptseite: letzte Betankung, Preis, Verbrauch und Ausgaben als Wegpunkte an einer Nachtstraße, oben die Kilometer des Jahres." },
      { titel: "Mehr", text: "Ein Tipp öffnet alle übrigen Bereiche." },
      { titel: "Die Übersicht", text: "Letzte Betankung, Preis-Trend gegen die letzten zwölf Betankungen und die Zahlen des Jahres für das gewählte Auto, verglichen mit demselben Tag im Vorjahr." },
      { titel: "Tanken erfassen", text: "Preis und Menge genügen, den Gesamtpreis rechnet die App. Das Häkchen „Nicht vollgetankt“ gilt für Teilfüllungen, oben rechts startet der Beleg-Scan." },
      { titel: "Die Einträge", text: "Jede Betankung mit Datum, Tankstelle, Literpreis, Menge, Strecke und Verbrauch auf 100 km — rechts der Gesamtpreis." },
      { titel: "Jahr für Jahr", text: "Die Ausgaben als Balken, die Kilometer als Linie davor. Darunter folgen der Verbrauch je Jahr und alle Werte als Tabelle." },
      { titel: "Literpreis im Verlauf", text: "Der Preis über alle Betankungen, darunter günstigster und teuerster Preis sowie der Mittelwert." },
      { titel: "Zwei Jahre im Vergleich", text: "Betankungen, Ausgaben, Strecke, Verbrauch und Kosten je 100 km Zeile für Zeile." },
      { titel: "Tankstellen im Vergleich", text: "Sortiert nach dem mittleren Literpreis, dazu, was du dort insgesamt bezahlt hast." },
      { titel: "Meine Fahrzeuge", text: "Das aktive Fahrzeug mit Kraftstoff und Fahrzeugdaten — gewechselt wird per Knopf." },
      { titel: "Autokosten", text: "Versicherung, Steuer, Reifen und Prüfung neben dem Tanken: was das Auto im Jahr zusammen kostet." }
    ] },
    szene: [
      { titel: "An der Säule", text: "Preis und Menge eintippen oder den Beleg fotografieren. Den Gesamtpreis rechnet die App.", bild: "bilder/app/tankspur-eingabe-110.webp" },
      { titel: "Auf der Straße", text: "Aus der Strecke bis zum nächsten Tanken wird der Verbrauch, auch wenn der Tank einmal nicht voll wurde.", bild: "bilder/app/tankspur-eintraege-110.webp" },
      { titel: "Am Monatsende", text: "Der Preis-Trend zeigt, ob du zuletzt günstiger oder teurer getankt hast als sonst.", bild: "bilder/app/tankspur-uebersicht-110.webp" },
      { titel: "Nach ein paar Jahren", text: "Zwei Jahre nebeneinander zeigen, was sich bei Kosten, Strecke und Verbrauch verändert hat.", bild: "bilder/app/tankspur-vergleich-110.webp" }
    ],
    funktionen: [
      { gruppe: "Erfassen", symbol: "zapfsaeule", liste: [
        { symbol: "zapfsaeule", name: "Betankung eintragen", text: "Datum, Tankstelle, Literpreis, Menge, Gesamtpreis, Strecke und Fahrtage in einem Formular." },
        { symbol: "rechner", name: "Dritter Wert rechnet sich", text: "Zwei von Literpreis, Menge und Gesamtpreis genügen; negative Eingaben werden abgewiesen." },
        { symbol: "tropfen", name: "Nicht vollgetankt", text: "Ein Häkchen genügt, und die Teilfüllung zählt beim Verbrauch der nächsten Volltankung mit." },
        { symbol: "schein", name: "Beleg lesen", text: "Liegen Preis und Menge vor, gilt ihr Produkt. Ein Rabatt oder Zusatzkauf auf dem Beleg wird nicht übernommen; den Betrag kannst du von Hand ändern." },
        { symbol: "ort", name: "Tankstelle erkannt", text: "Der Beleg-Leser kennt 24 Schreibweisen gängiger Tankstellen — von Aral bis Q1." },
        { symbol: "zaehler", name: "Tacho fotografieren", text: "Nach dem Beleg fragt die App nach der Strecke — Tacho fotografieren oder selbst eintragen." },
        { symbol: "kalender", name: "Fahrtage", text: "Aus dem Abstand zur letzten Betankung schlägt die App die Fahrtage vor." }
      ] },
      { gruppe: "Fahrzeuge", symbol: "werkzeug", liste: [
        { symbol: "liste", name: "Fahrzeugkatalog", text: "26 Hersteller mit ihren Modellen offline im Gerät — oder frei eintippen." },
        { symbol: "stapel", name: "Mehrere Fahrzeuge", text: "Jedes Auto mit eigenen Daten und eigenem Foto. Strecke, Übersicht und Statistik zeigen das aktive Fahrzeug; bei mehreren wählst du ein anderes, in Übersicht und Statistik auch „Alle Fahrzeuge“." },
        { symbol: "tropfen", name: "Elf Kraftstoffe", text: "Von Super E5 bis Strom und Wasserstoff; eine Abweichung gilt nur für die eine Tankung. Strom zählt in kWh, Erdgas und Wasserstoff in kg." },
        { symbol: "euro", name: "Autokosten", text: "Versicherung, Steuer, Werkstatt, Reifen, Prüfung, Pflege und Parken je Auto eintragen. Die Tankstatistik bleibt davon getrennt." },
        { symbol: "ordner", name: "Archivieren statt löschen", text: "Ein abgegebenes Fahrzeug behält seine ganze Historie." }
      ] },
      { gruppe: "Auswertung", symbol: "diagramm", liste: [
        { symbol: "hoch", name: "Jahresübersicht", text: "Ausgaben, Strecke, getankte Menge und Verbrauch. Das laufende Jahr wird mit demselben Tag im Vorjahr verglichen." },
        { symbol: "kurve", name: "Preis-Trend", text: "Der letzte Literpreis gegen das Mittel der letzten zwölf Betankungen." },
        { symbol: "uhr", name: "Hochrechnung", text: "Was das Jahr kostet, wenn es im gleichen Tempo weitergeht — ab drei Betankungen." },
        { symbol: "pokal", name: "Rekorde", text: "Günstigster und teuerster Literpreis, sparsamste und durstigste Strecke, größte Betankung." },
        { symbol: "duell", name: "Zwei Jahre vergleichen", text: "Zwei frei gewählte Jahre Zeile für Zeile nebeneinander." },
        { symbol: "ort", name: "Tankstellen und Wochentage", text: "Tankstellen nach mittlerem Literpreis und der Preis je Wochentag zeigen, wo und wann Tanken günstiger war." }
      ] },
      { gruppe: "Daten und Profil", symbol: "zahnrad", liste: [
        { symbol: "download", name: "CSV einlesen", text: "Vorhandene Aufzeichnungen übernehmen; Doppelte werden übersprungen." },
        { symbol: "export", name: "CSV ausgeben", text: "Alle Betankungen mit Fahrzeug und Kraftstoff als Excel-taugliche CSV-Datei teilen, in Kilometern und Litern, bei Strom und Gas in kWh oder kg." },
        { symbol: "stapel", name: "Sicherung als Datei", text: "Betankungen, Autokosten, Fahrzeuge mit Fotos, Vorgaben und Einstellungen in einer Datei sichern und wieder einspielen. Was nur auf dem Gerät steht, bleibt erhalten." },
        { symbol: "schloss", name: "Wiederherstellungscode", text: "Mit einem Code aus 16 Zeichen setzt du ein vergessenes Passwort neu." },
        { symbol: "globus", name: "Sprache, Einheit, Währung", text: "Deutsch oder Englisch, Kilometer oder Meilen, Liter oder Gallonen (UK und USA) und neun Währungen — getrennt einstellbar." },
        { symbol: "person", name: "Profil auf dem Gerät", text: "Mehrere Fahrer auf einem Handy, jeder mit eigenen Daten — oder erst mal ganz ohne Profil." },
        { symbol: "kreuz", name: "Konto und Daten löschen", text: "Ein Profil samt Betankungen, Autokosten, Fahrzeugen, Fahrzeugfotos und Vorgaben lässt sich in der App löschen." }
      ] }
    ],
    schritte: [
      { titel: "Fahrzeug anlegen", text: "Hersteller und Modell aus dem Katalog wählen und den Kraftstoff ergänzen. Kilometerstand und Tankgröße trägst du danach beim Fahrzeug ein." },
      { titel: "Tanken eintragen", text: "Der Knopf „Tanken eintragen“ öffnet das Formular — von Hand ausfüllen oder den Beleg fotografieren." },
      { titel: "Auswertung ablesen", text: "Die Startseite zeigt das Wichtigste, Übersicht und Statistik zeigen Ausgaben, Verbrauch und Preise, Jahr für Jahr." }
    ],
    neu: { version: "1.1.1", datum: "Testfassung vom 01.01.2027", punkte: [
      "Der Reiter „Muster“ friert nicht mehr ein, wenn der Preis immer gleich ist",
      "Die Diagramme der Statistik haben gleichmäßig geteilte Achsen",
      "Im Jahresbild liegt die Kilometerlinie vor den Balken",
      "Seit 1.1.0: Neue Hauptseite „Deine Strecke“ und ein Nachtlook auf allen Seiten",
      "Strom in kWh, Erdgas und Wasserstoff in kg; frühere Werte prüft die App einmal mit dir",
      "Autokosten: Versicherung, Steuer, Werkstatt, Reifen und mehr je Auto",
      "Gelöschtes lässt sich zurückholen, das laufende Jahr wird mit demselben Tag im Vorjahr verglichen"
    ] },
    fragen: [
      { frage: "Kostet Tankspur etwas?", antwort: "Nein. Tankspur ist kostenlos, ohne Käufe und ohne Werbung." },
      { frage: "Brauche ich ein Konto?", antwort: "Nein. Ein Profil entsteht nur auf dem Gerät und trennt die Daten mehrerer Fahrer; einen Tankspur-Server gibt es nicht. Ausprobieren geht auch ganz ohne Profil." },
      { frage: "Werden Belege in eine Cloud geschickt?", antwort: "Nein. Die Texterkennung läuft auf dem Gerät, und erkannte Werte sind nur Vorschläge, die du bestätigst. Die App selbst geht nur ins Netz, wenn du im Profil auf „Auf Update prüfen“ tippst; Googles ML Kit, das die Erkennung mitbringt, kann technische Nutzungsdaten an Google senden — nie das Foto und nie den erkannten Text." },
      { frage: "Kann ich meine bisherigen Tankdaten übernehmen?", antwort: "Ja, als CSV-Datei über „Daten einführen“ im Profil. Zahlen, die nicht lesbar oder unwahrscheinlich hoch sind, meldet die App mit Datum." },
      { frage: "Was mache ich beim Handywechsel?", antwort: "Unter „Sicherung“ im Profil speicherst du eine Datei mit Betankungen, Autokosten, Fahrzeugen samt Fotos, Vorgaben und Einstellungen und spielst sie auf dem neuen Handy ein. Vorher siehst du, was darin steht. Die Datei ist nicht verschlüsselt, bewahre sie also sicher auf." },
      { frage: "Was ist, wenn ich nicht volltanke?", antwort: "Dann setzt du das Häkchen „Nicht vollgetankt“. Menge und Strecke zählen beim Verbrauch der nächsten Volltankung mit." },
      { frage: "Kann ich mein Passwort zurücksetzen?", antwort: "Ja, mit dem Wiederherstellungscode. Die App zeigt ihn dir nach dem Anlegen des Profils; schreib ihn auf und bewahre ihn getrennt vom Handy auf. Über „Passwort vergessen?“ setzt du damit ein neues, danach bekommst du einen neuen Code. Ohne Passwort und ohne Code kommst du nicht mehr an die Daten, denn einen Server gibt es nicht." },
      { frage: "Welches Handy brauche ich?", antwort: "Android 7.0 oder neuer. Eine Fassung für iPhones ab iOS 15.5 ist geplant. Für Beleg- und Tacho-Foto braucht die App die Kamera, alles andere geht ohne." },
      { frage: "Gibt es ein helles Design?", antwort: "Nein, die App ist durchgehend dunkel." },
      { frage: "Wann kommt die App in die Stores?", antwort: "Tankspur ist auf Android im Test, die APK zum Ausprobieren gibt es hier auf der Seite. Neue Fassungen findet danach „Auf Update prüfen“ im Profil. Eine Fassung für das iPhone ist geplant. In Google Play und im App Store steht die App noch nicht." }
    ],
    abschluss: { titel: "Was das Auto wirklich kostet.", text: "Tanken, eintippen — den Rest rechnet die App.", stand: "Im Test — die Testfassung kann jeder laden, in keinem Store." }
  },
  en: {
    bilder: [
      { datei: "bilder/app/tankspur-strecke-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-mehr-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-eingabe-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-uebersicht-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-eintraege-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-jahre-111-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-preis-111-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-vergleich-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-stellen-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-auto-110-en.webp", b: 860, h: 1865 },
      { datei: "bilder/app/tankspur-kosten-110-en.webp", b: 860, h: 1865 }
    ],
    fakten: ["Android · iPhone planned", "Free, no ads", "German and English"],
    blickSatz: "A fuel log that does the maths: enter a fill-up or photograph the receipt — consumption, cost per 100 km and the yearly total follow by themselves.",
    vorteile: [
      { symbol: "rechner", titel: "Two values are enough", text: "Price per litre times quantity gives the total — and back. The app fills in the third value." },
      { symbol: "kamera", titel: "Photograph the receipt", text: "Text recognition runs on the device and suggests date, station, quantity and price — every value is confirmed." },
      { symbol: "diagramm", titel: "Eight analyses", text: "Years, months, price, consumption, records, comparison, stations and patterns — trends as charts, records and the year comparison as a summary." },
      { symbol: "schild", titel: "Nothing is guessed", text: "If a value is missing, the field stays empty. The app only works with what you entered." }
    ],
    erlebnis: { titel: "Price times litres", kurz: "Pump", text: "The price per litre is fixed, quantity and amount run along — this is also how Tankspur works out the total from a receipt." },
    galerie: { text: "Eleven views from test versions 1.1.0 and 1.1.1. The fill-ups shown are made-up sample data.", bilder: [
      { titel: "Your road", text: "The home screen: last fill-up, price, consumption and spending as waypoints on a road at night, with the year’s distance at the top." },
      { titel: "More", text: "One tap opens all other areas." },
      { titel: "The overview", text: "Last fill-up, price trend against the last twelve fill-ups and the year’s figures for the chosen car, compared with the same day last year." },
      { titel: "Record a fill-up", text: "Price and volume are enough, the app works out the total. The “Not filled up” tick box is for partial fills; the receipt scan starts at the top right." },
      { titel: "The entries", text: "Every fill-up with date, station, price per litre, amount, distance and consumption per 100 km — on the right the total price." },
      { titel: "Year by year", text: "Spending as bars, with distance as a line in front. Consumption per year and all figures as a table follow below." },
      { titel: "Price over time", text: "The price across all fill-ups, with cheapest and dearest price and the average below." },
      { titel: "Two years compared", text: "Fill-ups, spending, distance, consumption and cost per 100 km, row by row." },
      { titel: "Stations compared", text: "Sorted by average price per litre, plus what you have paid there in total." },
      { titel: "My vehicles", text: "The active vehicle with fuel and vehicle data — switched with a button." },
      { titel: "Car costs", text: "Insurance, tax, tyres and inspection next to fuel: what the car costs in a year altogether." }
    ] },
    szene: [
      { titel: "At the pump", text: "Type in price and volume or photograph the receipt. The app works out the total.", bild: "bilder/app/tankspur-eingabe-110-en.webp" },
      { titel: "On the road", text: "The distance to the next fill-up becomes your consumption, even if the tank was not full once.", bild: "bilder/app/tankspur-eintraege-110-en.webp" },
      { titel: "At the end of the month", text: "The price trend shows whether you recently paid less or more than usual.", bild: "bilder/app/tankspur-uebersicht-110-en.webp" },
      { titel: "After a few years", text: "Two years side by side show what changed in cost, distance and consumption.", bild: "bilder/app/tankspur-vergleich-110-en.webp" }
    ],
    funktionen: [
      { gruppe: "Logging", symbol: "zapfsaeule", liste: [
        { symbol: "zapfsaeule", name: "Log a fill-up", text: "Date, station, price per litre, quantity, total, distance and driving days in one form." },
        { symbol: "rechner", name: "Third value calculated", text: "Two of price per litre, quantity and total are enough; negative entries are rejected." },
        { symbol: "tropfen", name: "Not filled up", text: "One tick is enough, and the partial fill counts towards the consumption of the next full one." },
        { symbol: "schein", name: "Read the receipt", text: "If price and quantity are known, their product counts. A discount or extra purchase on the receipt is not carried over; you can change the amount by hand." },
        { symbol: "ort", name: "Station recognised", text: "The receipt reader knows 24 spellings of common fuel stations — from Aral to Q1." },
        { symbol: "zaehler", name: "Photograph the odometer", text: "After the receipt the app asks for the distance — photograph the odometer or enter it yourself." },
        { symbol: "kalender", name: "Driving days", text: "The app suggests driving days from the gap since the last fill-up." }
      ] },
      { gruppe: "Vehicles", symbol: "werkzeug", liste: [
        { symbol: "liste", name: "Vehicle catalogue", text: "26 makes with their models offline on the device — or type your own." },
        { symbol: "stapel", name: "Several vehicles", text: "Each car with its own data and photo. “Your road”, overview and statistics show the active vehicle; with several, you choose another one, and “All vehicles” in overview and statistics." },
        { symbol: "tropfen", name: "Eleven fuels", text: "From Super E5 to electricity and hydrogen; a deviation applies to that one fill-up only. Electricity counts in kWh, natural gas and hydrogen in kg." },
        { symbol: "euro", name: "Car costs", text: "Enter insurance, tax, repairs, tyres, inspection, care and parking per car. The fuel statistics stay separate." },
        { symbol: "ordner", name: "Archive, don’t delete", text: "A vehicle you no longer drive keeps its full history." }
      ] },
      { gruppe: "Analysis", symbol: "diagramm", liste: [
        { symbol: "hoch", name: "Year overview", text: "Spending, distance, volume and consumption. The current year is compared with the same day last year." },
        { symbol: "kurve", name: "Price trend", text: "The latest price per litre against the average of the last twelve fill-ups." },
        { symbol: "uhr", name: "Projection", text: "What the year will cost at the same pace — from three fill-ups onwards." },
        { symbol: "pokal", name: "Records", text: "Cheapest and dearest price per litre, most frugal and thirstiest stretch, largest fill-up." },
        { symbol: "duell", name: "Compare two years", text: "Two freely chosen years side by side, row by row." },
        { symbol: "ort", name: "Stations and weekdays", text: "Stations by average price and the price per weekday show where and when fuel was cheaper." }
      ] },
      { gruppe: "Data and profile", symbol: "zahnrad", liste: [
        { symbol: "download", name: "Import CSV", text: "Bring in existing records; duplicates are skipped." },
        { symbol: "export", name: "Export CSV", text: "Share all fill-ups with vehicle and fuel as an Excel-ready CSV file, in kilometres and litres, or kWh and kg for electricity and gas." },
        { symbol: "stapel", name: "Backup as a file", text: "Save fill-ups, car costs, vehicles with photos, presets and settings in one file and restore them. Anything found only on the device is kept." },
        { symbol: "schloss", name: "Recovery code", text: "A 16-character code lets you set a new password if you forget yours." },
        { symbol: "globus", name: "Language, units, currency", text: "German or English, kilometres or miles, litres or gallons (UK and US) and nine currencies — set separately." },
        { symbol: "person", name: "Profile on the device", text: "Several drivers on one phone, each with their own data — or start without a profile." },
        { symbol: "kreuz", name: "Delete account and data", text: "A profile with its fill-ups, car costs, vehicles, vehicle photos and presets can be deleted inside the app." }
      ] }
    ],
    schritte: [
      { titel: "Add a vehicle", text: "Pick make and model from the catalogue and add the fuel type. Odometer reading and tank size are entered afterwards in the vehicle." },
      { titel: "Log a fill-up", text: "The “Add fill-up” button opens the form — fill it in by hand or photograph the receipt." },
      { titel: "Read the analysis", text: "The home screen shows what matters most, overview and statistics show spending, consumption and prices, year by year." }
    ],
    neu: { version: "1.1.1", datum: "Test build of 1 Jan 2027", punkte: [
      "The “Patterns” tab no longer freezes when the price is always the same",
      "The charts in the statistics have evenly spaced axes",
      "In the yearly chart, the distance line lies in front of the bars",
      "Since 1.1.0: A new home screen, “Your road”, and a night look on every page",
      "Electricity in kWh, natural gas and hydrogen in kg; the app checks earlier values with you once",
      "Car costs: insurance, tax, repairs, tyres and more for each car",
      "Deleted items can be restored, and the current year is compared with the same day last year"
    ] },
    fragen: [
      { frage: "Does Tankspur cost anything?", antwort: "No. Tankspur is free, with no purchases and no ads." },
      { frage: "Do I need an account?", antwort: "No. A profile exists only on the device and keeps several drivers apart; there is no Tankspur server. You can also try it without a profile." },
      { frage: "Are receipts sent to a cloud?", antwort: "No. Text recognition runs on the device, and recognised values are only suggestions you confirm. The app itself only goes online when you tap “Check for update” in the profile; Google’s ML Kit, which provides the recognition, may send technical usage data to Google — never the photo and never the recognised text." },
      { frage: "Can I bring my existing fuel data?", antwort: "Yes, as a CSV file via “Import data” in the profile. The app reports numbers that are unreadable or implausibly high, with the date." },
      { frage: "What do I do when I change phones?", antwort: "Under “Backup” in the profile you save a file with fill-ups, car costs, vehicles including photos, presets and settings and restore it on the new phone. You see what is in it first. The file is not encrypted, so keep it somewhere safe." },
      { frage: "What if I don’t fill the tank completely?", antwort: "Then you tick “Not filled up”. Volume and distance count towards the consumption of the next full fill-up." },
      { frage: "Can I reset my password?", antwort: "Yes, with the recovery code. The app shows it after you create the profile; write it down and keep it away from your phone. Under “Forgot password?” you use it to set a new one and then receive a new code. Without the password and without the code the data is out of reach, because there is no server." },
      { frage: "Which phone do I need?", antwort: "Android 7.0 or later. A version for iPhones with iOS 15.5 or later is planned. Receipt and odometer photos need the camera; everything else works without it." },
      { frage: "Is there a light theme?", antwort: "No, the app is dark throughout." },
      { frage: "When will it be in the stores?", antwort: "Tankspur is in testing on Android; the APK to try out is here on the page. After that, “Check for update” in the profile finds new versions. An iPhone version is planned. It is not yet on Google Play or the App Store." }
    ],
    abschluss: { titel: "What your car really costs.", text: "Refuel, type it in — the app does the rest.", stand: "In testing — anyone can download the test build, not in any store yet." }
  }
};
