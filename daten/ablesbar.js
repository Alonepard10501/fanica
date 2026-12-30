/// Inhalte der Produktseite AblesBar.
window.PRODUKT_DATEN = {
  app: "ablesbar", seite: "ablesbar", stil: "b-lantern",
  symbol: "bilder/marke/app-ablesbar.webp",
  bilder: [
    { datei: "bilder/app/ablesbar-hauptseite-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-eingabe-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-uebersicht-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-gas-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-statistik-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-kosten-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-rechnung-150.webp", b: 810, h: 1800 },
    { datei: "bilder/app/ablesbar-pruefung-150.webp", b: 810, h: 1800 }
  ],
  de: {
    fakten: ["Android", "Gas · Wasser · Strom", "Ohne Server"],
    blickSatz: "Einmal im Monat jeden Zähler ablesen — die App rechnet Verbrauch und Kosten je Abrechnungsperiode und stellt sie den gezahlten Abschlägen gegenüber.",
    vorteile: [
      { symbol: "kamera", titel: "Foto statt Abschreiben", text: "Die Texterkennung auf dem Gerät schlägt die Ziffern vor, bestätigt wird in der Korrektur-Ansicht." },
      { symbol: "euro", titel: "Guthaben oder Nachzahlung", text: "Monat für Monat stehen die Kosten gegen die anteiligen Abschläge — die Differenz ist jederzeit sichtbar." },
      { symbol: "rechner", titel: "Auf den Cent gerechnet", text: "Stände in Tausendstel, Beträge in Cent. Jahresbeträge verteilt die App auf zwölf Monate und rundet dabei je Monat auf den Cent." },
      { symbol: "schloss", titel: "Bleibt auf dem Gerät", text: "Kein Server, kein fremdes Konto — die App selbst geht nur für den Update-Knopf ins Netz." }
    ],
    erlebnis: { titel: "Ein Zählerwerk zum Ausprobieren", kurz: "Zähler", text: "Die Rollen drehen vom Stand des Vormonats auf den neuen — daraus werden Monatsverbrauch und Stand gegen die Abschläge. Die Werte sind Beispiele." },
    galerie: { text: "Acht Ansichten aus Fassung 1.5.0 im Dunkelmodus. Adresse, Zählerstände und Beträge darin sind Beispiele.", bilder: [
      { titel: "Die Hauptseite", text: "Das Haus, der Zählerraum und die drei Verbräuche auf einen Blick." },
      { titel: "Die Eingabe", text: "Ein Ablesedatum, darunter jeder aktive Zähler mit seinem letzten Stand und einem Feld für den neuen — oder dem Kamera-Knopf." },
      { titel: "Die Übersicht", text: "Gas, Wasser, Strom und Nebenkosten mit Verbrauch und Kosten der laufenden Periode." },
      { titel: "Die Bereichsseite", text: "Gas einzeln betrachtet, mit Monatsverbrauch und Vergleich der Jahre." },
      { titel: "Die Statistik", text: "Der Verbrauch Monat für Monat über mehrere Jahre, darunter die Jahressummen." },
      { titel: "Die Nebenkosten", text: "Kosten und Abschläge der Periode, die Differenz bis heute und die Hochrechnung zum Stichtag." },
      { titel: "Die Rechnung", text: "Gesamtwerte der Periode mit Guthaben oder Nachzahlung, dazu die einzelnen Monate." },
      { titel: "Die Prüfung", text: "Die Beträge des Vermieters neben deiner eigenen Rechnung, mit der Abweichung je Posten." }
    ] },
    szene: [
      { titel: "Einmal im Monat in den Keller", text: "Ein Datum gilt für alle Zähler. Du tippst die Stände ein oder fotografierst sie.", bild: "bilder/app/ablesbar-eingabe-150.webp" },
      { titel: "Aus Ständen wird Verbrauch", text: "Gas, Wasser und Strom stehen getrennt, jeder Monat neben denen der Vorjahre.", bild: "bilder/app/ablesbar-statistik-150.webp" },
      { titel: "Kosten gegen Abschläge", text: "Schon vor dem Stichtag siehst du, ob eine Erstattung oder eine Nachzahlung aufläuft.", bild: "bilder/app/ablesbar-kosten-150.webp" },
      { titel: "Dann kommt der Brief", text: "Du trägst die Beträge des Vermieters ein, die App zeigt die Abweichung je Posten.", bild: "bilder/app/ablesbar-pruefung-150.webp" }
    ],
    funktionen: [
      { gruppe: "Ablesen", symbol: "zaehler", liste: [
        { symbol: "kamera", name: "Foto-Ablesung", text: "Zähler fotografieren oder ein Bild aus der Galerie wählen — erkannt wird auf dem Gerät." },
        { symbol: "auge", name: "Korrektur-Ansicht", text: "Jeder erkannte Wert muss bestätigt werden, bevor er in die Daten wandert." },
        { symbol: "suche", name: "Kluge Ziffernwahl", text: "Seriennummer, Baujahr und Eichdatum werden übergangen; gewählt wird der Wert nahe dem letzten Stand." },
        { symbol: "liste", name: "Alle Zähler auf einer Seite", text: "Ein gemeinsames Ablesedatum, darunter jeder aktive Zähler mit eigenem Feld." },
        { symbol: "kalender", name: "Eine Ablesung im Monat", text: "Je Zähler und Monat gilt ein Stand; ein zweiter ersetzt den ersten." },
        { symbol: "glocke", name: "Warnung bei Sprüngen", text: "Ist der Verbrauch mindestens fünfmal so hoch wie im Schnitt der letzten Monate, fragt die App vor dem Speichern nach." },
        { symbol: "uhr", name: "Erinnerung", text: "Auf Wunsch eine Mitteilung am letzten Tag des Monats, nur wenn noch Zähler offen sind. Die Uhrzeit stellst du ein." },
        { symbol: "wiederholen", name: "Zählerwechsel", text: "Fällt der Stand unter den alten, fragt die App nach dem Anfangsstand des neuen Zählers und, wenn du ihn kennst, nach dem letzten Stand des alten. Lässt du den weg, fehlt der Verbrauch bis zum Tausch." }
      ] },
      { gruppe: "Objekt", symbol: "haus", liste: [
        { symbol: "stift", name: "Erstanlage in fünf Schritten", text: "Art, Adresse, Wohnung, Mietvertrag mit Stichtag und Zähler — Pflicht ist nur die Bezeichnung." },
        { symbol: "haus", name: "Wohnsituation", text: "Mietwohnung, Zweifamilienhaus mit eigener Wohnung oder Mehrfamilienhaus — das Zähler-Set passt sich an." },
        { symbol: "ebenen", name: "Wohnung und Haus", text: "Wohnungs- und Hauszähler getrennt, eigene Zähler lassen sich ergänzen oder abschalten." },
        { symbol: "kalender", name: "Eigener Stichtag", text: "Die Abrechnungsperiode endet zum Kalenderjahr (31.12.) oder an einem anderen Monatsende, etwa dem 31. Mai laut Mietvertrag. Gerechnet wird in ganzen Monaten." },
        { symbol: "ordner", name: "Mehrere Objekte", text: "„Neues Objekt (Umzug)“ legt einen eigenen Datenraum an, das alte bleibt einsehbar." }
      ] },
      { gruppe: "Kosten", symbol: "euro", liste: [
        { symbol: "liste", name: "Kostensätze je Periode", text: "Grundsteuer, Versicherung, Müll, Zählermieten, Preise je Einheit und die Jahresabschläge." },
        { symbol: "haus", name: "Gebäude oder Wohnung", text: "Je Posten wählbar — Gebäudekosten zählen mit dem eigenen Flächenanteil. Dafür müssen die eigene und die übrige Wohnfläche eingetragen sein." },
        { symbol: "plus", name: "Eigene Posten", text: "Zusätzliche Kosten mit Namen und Jahresbetrag frei je Periode anlegen." },
        { symbol: "flamme", name: "Heizkosten nach Fläche und Verbrauch", text: "Mit Zustandszahl und Brennwert gerechnet; die App warnt, wenn der Verbrauchsanteil von 50–70 % abweicht; im selbst bewohnten Zweifamilienhaus bleibt es beim Hinweis." },
        { symbol: "euro", name: "Die Rechnung", text: "Betriebs- und Heizkosten getrennt, die Abschläge dagegen, dazu jede Monatszeile einzeln." },
        { symbol: "haken", name: "Abrechnung prüfen", text: "Trag die Beträge des Vermieters ein. Die App stellt sie deiner eigenen Rechnung gegenüber, zeigt die Abweichung je Posten und teilt das Ergebnis als PDF." },
        { symbol: "hoch", name: "Hochrechnung", text: "Aus den bisherigen Monaten schätzt die App, was am Ende der Periode herauskommt. Am genauesten ist das bei monatlicher Ablesung." },
        { symbol: "duell", name: "Perioden-Vergleich", text: "Die gewählte Periode neben der vorigen: Kosten, Differenz und Verbrauch je Bereich." }
      ] },
      { gruppe: "Auswertung und Daten", symbol: "diagramm", liste: [
        { symbol: "kurve", name: "Drei Diagramme", text: "Monatsverbrauch je Jahr, Jahressummen und Kostenverlauf." },
        { symbol: "wiederholen", name: "Vorjahr im Blick", text: "Die Übersicht stellt den Verbrauch dem Vorjahr gegenüber." },
        { symbol: "diagramm", name: "Bereichsseiten", text: "Gas, Wasser und Strom einzeln, mit Monatsverbrauch und Jahresvergleich." },
        { symbol: "download", name: "CSV-Einfuhr und -Ausfuhr", text: "Ablesungen, Kostensätze und Stammdaten einlesen und ausgeben; jede übersprungene Zeile wird mit Grund gemeldet. Eigene Posten gehören zu den Kostensätzen." },
        { symbol: "export", name: "Sicherung", text: "Alle Daten des gewählten Objekts als Datei sichern und in dasselbe Objekt wieder einspielen, bei mehreren Objekten je eine Sicherung. Prüfe vor dem Einspielen, welches Objekt gewählt ist." },
        { symbol: "palette", name: "Farben und Sprache", text: "Bereichsfarben aus gedeckten Tönen, hell oder dunkel, Deutsch oder Englisch." }
      ] }
    ],
    schritte: [
      { titel: "Objekt anlegen", text: "Der Assistent fragt Art, Adresse, Wohnung, Stichtag und Zähler ab — alles lässt sich später ändern." },
      { titel: "Zähler ablesen", text: "Am Monatsende und am Stichtag jeden Stand eintippen oder fotografieren und den Vorschlag bestätigen." },
      { titel: "Kosten eintragen", text: "Kostensätze und Abschläge je Periode pflegen — die Übersicht zeigt, ob Guthaben oder Nachzahlung aufläuft." }
    ],
    neu: { version: "1.5.1", datum: "30.12.2026", punkte: [
      "Mehr Sicherheit bei der Anmeldung; Konten und Daten auf dem Handy bleiben erhalten",
      "Seit 1.5.0: Neue Gestaltung mit neuer Hauptseite: Haus, Zählerraum und die drei Verbräuche",
      "Abrechnung des Vermieters prüfen und das Ergebnis als PDF teilen",
      "Erinnerung ans Ablesen, anfangs ausgeschaltet, mit einstellbarer Uhrzeit",
      "Bessere Darstellung bei großer Schrift und auf schmalen Geräten",
      "Fehler in einzelnen Texten behoben"
    ] },
    fragen: [
      { frage: "Kostet AblesBar etwas?", antwort: "Die Testfassung ist kostenlos; eine Bezahlfunktion gibt es in der App nicht." },
      { frage: "Muss ich jeden Zähler fotografieren?", antwort: "Nein. Die Eingabe von Hand ist gleichwertig. Ein Foto liefert nur einen Vorschlag, den du bestätigst oder korrigierst." },
      { frage: "Kann ich damit für Mieter abrechnen?", antwort: "Noch nicht. Die App rechnet die eigene Wohnung; Kosten auf weitere Wohneinheiten verteilt sie bisher nicht." },
      { frage: "Welche Angaben brauchen die Heizkosten?", antwort: "Zustandszahl, Brennwert und Flächen trägst du selbst ein; sie stehen auf der Gasrechnung und im Mietvertrag. Ohne sie bleiben die Heizkosten unvollständig. Gibt es keinen Gaszähler für das ganze Haus, zählt dein eigener Gasverbrauch von selbst zu 100 %." },
      { frage: "Ersetzt das die Abrechnung vom Vermieter?", antwort: "Nein. Die App rechnet mit den Werten, die du einträgst. „Abrechnung prüfen“ zeigt, wo die Beträge deines Vermieters davon abweichen; eine Rechtsberatung ist das nicht. Verbindlich ist die Abrechnung von Vermieter oder Versorger." },
      { frage: "Was brauche ich dafür?", antwort: "Ein 64-Bit-Handy ab Android 7.0, für die Foto-Ablesung mit Kamera. Die App gibt es auf Deutsch und Englisch. Du kannst ein Profil anlegen oder als Gast starten." },
      { frage: "Wo liegen meine Daten?", antwort: "Auf dem Gerät — ohne Server und ohne externes Konto, und jedes Profil wie auch der Gast hat einen eigenen Datenraum. Die App selbst geht nur für den Update-Knopf ins Netz. Googles ML Kit, das die Texterkennung mitbringt, kann technische Nutzungsdaten an Google senden, nie das Foto und nie die Ziffern; und ist die Android-Sicherung ins Google-Konto eingeschaltet, nimmt Android die App-Daten darin auf." },
      { frage: "Wann kommt die App in die Stores?", antwort: "AblesBar ist im Test. Die APK für Android lädst du hier auf der Seite, neue Fassungen holt danach der Update-Knopf in der App. Ein Store-Eintrag steht noch aus." }
    ],
    abschluss: { titel: "Jeder Zähler, jeder Monat.", text: "Ablesen genügt — den Rest rechnet die App.", stand: "Im Test — die Testfassung kann jeder laden, zu kaufen gibt es nichts." }
  },
  en: {
    fakten: ["Android", "Gas · water · electricity", "No server"],
    blickSatz: "Read every meter once a month — the app works out consumption and costs per billing period and sets them against the instalments you have paid.",
    vorteile: [
      { symbol: "kamera", titel: "Photo, not copying", text: "On-device text recognition suggests the digits; you confirm them in the correction view." },
      { symbol: "euro", titel: "Refund or top-up", text: "Month by month, costs stand against the share of instalments — the difference is always visible." },
      { symbol: "rechner", titel: "Calculated to the cent", text: "Readings in thousandths, amounts in cents. Annual amounts are spread over twelve months and rounded to the cent each month." },
      { symbol: "schloss", titel: "Stays on the device", text: "No server, no outside account — the app itself only goes online for the update button." }
    ],
    erlebnis: { titel: "A meter to try", kurz: "Meter", text: "The wheels turn from last month’s reading to the new one — that gives the monthly consumption and the balance against the instalments. The values are examples." },
    galerie: { text: "Eight views of version 1.5.0 in dark mode, shown in German. Address, readings and amounts in them are examples.", bilder: [
      { titel: "The home screen", text: "The house, the meter room and the three consumptions at a glance." },
      { titel: "The entry page", text: "One reading date, below it every active meter with its last reading and a field for the new one — or the camera button." },
      { titel: "The overview", text: "Gas, water, electricity and service costs with consumption and costs of the current period." },
      { titel: "One area", text: "Gas on its own, with monthly consumption and a comparison of the years." },
      { titel: "The statistics", text: "Consumption month by month over several years, with the yearly totals below." },
      { titel: "The service costs", text: "Costs and instalments of the period, the difference so far and the projection to the closing date." },
      { titel: "The bill", text: "Totals of the period with credit or back payment, plus the individual months." },
      { titel: "The check", text: "The landlord’s amounts next to your own calculation, with the difference per item." }
    ] },
    szene: [
      { titel: "Down to the cellar once a month", text: "One date covers all meters. You type the readings in or photograph them.", bild: "bilder/app/ablesbar-eingabe-150.webp" },
      { titel: "Readings become consumption", text: "Gas, water and electricity stay apart, every month next to those of earlier years.", bild: "bilder/app/ablesbar-statistik-150.webp" },
      { titel: "Costs against instalments", text: "Well before the closing date you see whether a refund or a back payment is building up.", bild: "bilder/app/ablesbar-kosten-150.webp" },
      { titel: "Then the letter arrives", text: "You enter the landlord’s amounts, and the app shows the difference per item.", bild: "bilder/app/ablesbar-pruefung-150.webp" }
    ],
    funktionen: [
      { gruppe: "Reading", symbol: "zaehler", liste: [
        { symbol: "kamera", name: "Photo reading", text: "Photograph the meter or pick an image from the gallery — recognition runs on the device." },
        { symbol: "auge", name: "Correction view", text: "Every recognised value has to be confirmed before it goes into your data." },
        { symbol: "suche", name: "Smart digit picking", text: "Serial number, build year and calibration date are skipped; the value near the last reading is picked." },
        { symbol: "liste", name: "Every meter on one page", text: "One shared reading date, then every active meter with its own field." },
        { symbol: "kalender", name: "One reading a month", text: "One reading counts per meter and month; a second one replaces the first." },
        { symbol: "glocke", name: "Jump warning", text: "If consumption is at least five times the average of recent months, the app asks before saving." },
        { symbol: "uhr", name: "Reminder", text: "If you like, a notification on the last day of the month, only when meters are still open. You set the time." },
        { symbol: "wiederholen", name: "Meter replacement", text: "If the reading falls below the old one, the app asks for the starting value of the new meter and, if you know it, the last reading of the old one. If you leave that out, the consumption up to the change is missing." }
      ] },
      { gruppe: "Property", symbol: "haus", liste: [
        { symbol: "stift", name: "Set-up in five steps", text: "Type, address, flat, tenancy with cut-off date and meters — only the name is required." },
        { symbol: "haus", name: "Living situation", text: "Rented flat, two-family house you live in or apartment building — the meter set adapts." },
        { symbol: "ebenen", name: "Flat and building", text: "Flat and building meters kept apart; add your own meters or switch some off." },
        { symbol: "kalender", name: "Your own cut-off date", text: "The billing period ends with the calendar year (31 December) or at the end of another month, such as 31 May from the lease. The app works in whole months." },
        { symbol: "ordner", name: "Several properties", text: "“New property (move)” creates its own data space; the old one stays viewable." }
      ] },
      { gruppe: "Costs", symbol: "euro", liste: [
        { symbol: "liste", name: "Cost rates per period", text: "Property tax, insurance, refuse, meter rentals, unit prices and the annual instalments." },
        { symbol: "haus", name: "Building or flat", text: "Chosen per item — building costs count with your own share of the floor area. This needs both your own and the remaining floor area." },
        { symbol: "plus", name: "Your own items", text: "Add extra costs with a name and annual amount freely per period." },
        { symbol: "flamme", name: "Heating by area and use", text: "Calculated with the gas correction factor and calorific value; the app warns if the usage share leaves 50–70 %; in a two-family house you live in, it only shows a note." },
        { symbol: "euro", name: "The settlement", text: "Running and heating costs apart, the instalments against them, plus every monthly line on its own." },
        { symbol: "haken", name: "Check the statement", text: "Enter your landlord’s amounts. The app sets them against your own calculation, shows the difference per item and shares the result as a PDF." },
        { symbol: "hoch", name: "Projection", text: "From the months so far, the app estimates the result at the end of the period. It is most accurate with monthly readings." },
        { symbol: "duell", name: "Period comparison", text: "The chosen period next to the previous one: costs, difference and consumption per area." }
      ] },
      { gruppe: "Analysis and data", symbol: "diagramm", liste: [
        { symbol: "kurve", name: "Three charts", text: "Monthly consumption per year, annual totals and cost history." },
        { symbol: "wiederholen", name: "Last year in view", text: "The overview sets consumption against the previous year." },
        { symbol: "diagramm", name: "Area pages", text: "Gas, water and electricity on their own, with monthly consumption and year comparison." },
        { symbol: "download", name: "CSV import and export", text: "Import and export readings, cost rates and base data; every skipped line is reported with its reason. Your own items are part of the cost rates." },
        { symbol: "export", name: "Backup", text: "Save all data of the selected property as a file and restore it into the same property, with one backup each for several properties. Check which property is selected before restoring." },
        { symbol: "palette", name: "Colours and language", text: "Area colours from muted tones, light or dark, German or English." }
      ] }
    ],
    schritte: [
      { titel: "Set up the property", text: "The assistant asks for type, address, flat, cut-off date and meters — everything can be changed later." },
      { titel: "Read the meters", text: "At the end of the month and on the cut-off date, type in each reading or photograph it and confirm the suggestion." },
      { titel: "Enter the costs", text: "Maintain cost rates and instalments per period — the overview shows whether a refund or a top-up is building up." }
    ],
    neu: { version: "1.5.1", datum: "30 Dec 2026", punkte: [
      "Safer sign-in; accounts and data on the phone are kept",
      "Since 1.5.0: New design with a new main page: house, meter room and the three consumptions",
      "Check your landlord’s statement and share the result as a PDF",
      "Reading reminder, off at first, with a time you can set",
      "Better display with large text and on narrow devices",
      "Errors in individual texts fixed"
    ] },
    fragen: [
      { frage: "Does AblesBar cost anything?", antwort: "The test build is free; the app has no payment function." },
      { frage: "Do I have to photograph every meter?", antwort: "No. Typing by hand is just as good. A photo only gives a suggestion that you confirm or correct." },
      { frage: "Can I bill tenants with it?", antwort: "Not yet. The app calculates your own flat; it does not yet split costs across further units." },
      { frage: "Which details do the heating costs need?", antwort: "You enter the correction factor, calorific value and floor areas yourself; they are on the gas bill and in the lease. Without them the heating costs stay incomplete. If there is no gas meter for the whole building, your own gas use counts at 100 % automatically." },
      { frage: "Does it replace the landlord’s statement?", antwort: "No. The app calculates with the values you enter. The statement check shows where your landlord’s amounts differ; it is not legal advice. The statement from your landlord or supplier is the binding one." },
      { frage: "What do I need?", antwort: "A 64-bit phone with Android 7.0 or later, with a camera for photo readings. The app comes in German and English. You can create a profile or start as a guest." },
      { frage: "Where is my data?", antwort: "On the device — no server and no outside account, and every profile as well as the guest has a data space of its own. The app itself only goes online for the update button. Google’s ML Kit, which provides the text recognition, may send technical usage data to Google, never the photo and never the digits; and if Android backup to your Google account is switched on, Android includes the app data in it." },
      { frage: "When will it be in the stores?", antwort: "AblesBar is in testing. You download the APK for Android here on the page; after that, the update button inside the app fetches new versions. A store listing is still to come." }
    ],
    abschluss: { titel: "Every meter, every month.", text: "Just read it — the app works out the rest.", stand: "In testing — anyone can download the test build, nothing to buy." }
  }
};
