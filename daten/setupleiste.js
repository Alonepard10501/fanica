/// Inhalte der Produktseite SetUpLeiste.
window.PRODUKT_DATEN = {
  app: "setupleiste", seite: "setupleiste", stil: "b-lantern",
  symbol: "bilder/marke/app-setupleiste.webp",
  bilder: [
    { datei: "bilder/app/setupleiste-bestwerte-100.webp", b: 1600, h: 900 },
    { datei: "bilder/app/setupleiste-leiste-100.webp", b: 1600, h: 900 },
    { datei: "bilder/app/setupleiste-zahnrad-100.webp", b: 1600, h: 900 }
  ],
  de: {
    fakten: ["Windows · 64 Bit", "Kostenlos", "Ohne Konto"],
    blickSatz: "Eine schmale Leiste mittig am oberen Bildschirmrand, die live zeigt, was der Rechner gerade tut — und nebenbei Bestwerte sammelt.",
    vorteile: [
      { symbol: "monitor", titel: "Immer im Blick", text: "Die Leiste bleibt über allen Fenstern — im Spiel, beim Rendern, beim Arbeiten." },
      { symbol: "zahnrad", titel: "Vierzehn Anzeigen", text: "Von Ping über Auslastung bis Watt, jede einzeln an- und abschaltbar. Ein weiteres Feld für FPS bleibt derzeit leer." },
      { symbol: "pokal", titel: "Bestwerte", text: "Elf Bestwerte für Heute, Woche, Monat, Jahr und gesamt — Höchst- und Tiefstwerte, dazu Datenmengen und die längste Laufzeit." },
      { symbol: "schild", titel: "Ehrlich beschriftet", text: "Die Prozessor-Watt sind geschätzt, der Akkustand in mAh ist umgerechnet. Das steht im Zahnrad-Menü; in der Leiste trägt nur der Akku ein Sternchen." }
    ],
    erlebnis: { titel: "So sieht die Leiste aus", kurz: "Leiste", text: "Nachgebaut im Hausstil, mit den wichtigsten Feldern des Programms und leicht gekürzten Beschriftungen." },
    galerie: { text: "Drei echte Aufnahmen aus Fassung 1.0.0 unter Windows, auf dunklem Grund.", bilder: [
      { titel: "Die Bestwerte", text: "Der Pokal öffnet die Liste mit Tiefst- und Höchstwerten für Heute, Woche, Monat, Jahr und gesamt." },
      { titel: "Die Leiste", text: "Eine Zeile am oberen Bildschirmrand, hier in der Größe Mittel." },
      { titel: "Das Zahnrad-Menü", text: "Jede Anzeige hat ihre Farbe und lässt sich einzeln abschalten." }
    ] },
    szene: [
      { titel: "Oben, ganz schmal", text: "Die Leiste sitzt mittig am Bildschirmrand und bleibt über allen Fenstern." },
      { titel: "Der Rechner arbeitet", text: "Ping, Prozessor, Grafikkarte, Speicher und Watt laufen live mit." },
      { titel: "Der Bestwert bleibt", text: "Elf Bestwerte sammelt die Leiste, für Tag, Woche, Monat, Jahr und gesamt." },
      { titel: "Nur was du brauchst", text: "Im Zahnrad-Menü schaltest du jede Anzeige einzeln ab und wählst eine von drei Größen." }
    ],
    funktionen: [
      { gruppe: "Live-Werte", symbol: "monitor", liste: [
        { symbol: "globus", name: "Ping und Netz", text: "Antwortzeit ins Internet, dazu was gerade empfangen und gesendet wird." },
        { symbol: "chip", name: "Prozessor und Arbeitsspeicher", text: "Auslastung, geschätzte Watt und belegter Arbeitsspeicher gegen die Gesamtgröße." },
        { symbol: "diagramm", name: "Grafikkarte", text: "Auslastung, Takt, Grafikspeicher und gemessene Watt einer NVIDIA-Karte." },
        { symbol: "thermometer", name: "Temperatur", text: "NVIDIA-Grafikkarte immer, Prozessor nur mit Administratorrechten und nur, wenn der Rechner den Wert meldet." },
        { symbol: "blitz", name: "Akku, Strom, Laufzeit, Auflösung", text: "Ladebalken, Leistung samt Verbrauch heute, Laufzeit seit dem Start und Bildwiederholrate." }
      ] },
      { gruppe: "Bestwerte", symbol: "pokal", liste: [
        { symbol: "pokal", name: "Elf Bestwerte", text: "Temperaturen, Leistungen, Ping und Leitung mit Höchst- und Tiefstwert, Datenmengen als Summe, Laufzeit als längster Wert." },
        { symbol: "kalender", name: "Sechs Spalten", text: "Heute, Woche, Monat, Jahr und Gesamt, dazu „Möglich“ — ein fester Richtwert für Temperatur und Watt." },
        { symbol: "download", name: "Leitung messen", text: "Ein Knopf lädt rund 25 MB Testdaten und führt das Ergebnis getrennt nach WLAN und Kabel, gedacht für Leitungen bis etwa 400 Mbit/s." },
        { symbol: "flamme", name: "Stromzähler", text: "Grafikkarte und Prozessor zusammen, aufsummiert für Tag, Woche, Monat, Jahr und gesamt; ohne NVIDIA-Karte nur der Prozessor." },
        { symbol: "auge", name: "Aufzeichnen und Anzeigen getrennt", text: "Zwei Schalter je Bestwert: Einer blendet den Wert in der Liste aus. Der andere setzt das Aufzeichnen bis zum nächsten Start aus und löscht die bisherigen Werte; Leitungsmessung und Datenmengen laufen trotzdem weiter." }
      ] },
      { gruppe: "Bedienung", symbol: "zahnrad", liste: [
        { symbol: "zahnrad", name: "Zahnrad", text: "Klappliste zum An- und Abwählen jeder Anzeige, dazu die Größe Klein, Mittel oder Groß." },
        { symbol: "pokal", name: "Pokal", text: "Öffnet die Bestwerte-Liste samt Stromverbrauch und Geschwindigkeitsmessung." },
        { symbol: "rechts", name: "Pfeil und X", text: "Der Pfeil klappt die Leiste ein und wieder aus, das X beendet sie." },
        { symbol: "ordner", name: "Bleibt nach dem Neustart", text: "Anzeigen, Größe, Stromzähler und Bestwerte liegen in drei Textdateien im Benutzerordner." }
      ] },
      { gruppe: "Einrichtung", symbol: "download", liste: [
        { symbol: "download", name: "Installer", text: "Deutschsprachiger Assistent mit Startmenü-Eintrag und wahlweise Desktop-Symbol." },
        { symbol: "uhr", name: "Autostart", text: "Auf Wunsch startet die Leiste beim Anmelden, als Administrator samt Prozessor-Temperatur." },
        { symbol: "kreuz", name: "Deinstallieren mit Rückfrage", text: "Die gesammelten Werte verschwinden nur, wenn du es bestätigst." }
      ] }
    ],
    schritte: [
      { titel: "Installieren", text: "Den Installer starten, auf Wunsch mit Desktop-Symbol und Autostart." },
      { titel: "Leiste erscheint oben", text: "Sie sitzt mittig am oberen Rand des Hauptbildschirms und zeigt sofort die wichtigsten Werte. Datenfluss und Laufzeit schaltest du über das Zahnrad dazu." },
      { titel: "Anzeigen wählen", text: "Über das Zahnrad Werte und Größe einstellen, über den Pokal die Bestwerte ansehen." }
    ],
    fragen: [
      { frage: "Was kostet die SetUpLeiste?", antwort: "Nichts. Die SetUpLeiste ist kostenlos, ohne Konto und ohne Werbung." },
      { frage: "Was brauche ich?", antwort: "Einen 64-Bit-Rechner mit Windows, für die Grafikkarten-Felder eine NVIDIA-Karte. Mit allen Feldern ist die Leiste je nach Größe rund 1.300 bis 2.100 Pixel breit; auf kleineren Bildschirmen wählst du die Größe Klein und schaltest Felder ab." },
      { frage: "Warum warnt Windows beim Installieren?", antwort: "Der Installer ist nicht mit einem bezahlten Zertifikat signiert. Windows kann deshalb „Unbekannter Herausgeber“ melden." },
      { frage: "In welcher Sprache läuft das Programm?", antwort: "Nur auf Deutsch, Installer eingeschlossen." },
      { frage: "Warum fehlen bei mir die Grafikkarten-Felder?", antwort: "Die vier GPU-Felder brauchen eine NVIDIA-Karte. Auf Rechnern mit AMD- oder nur Intel-Grafik blenden sie sich aus." },
      { frage: "Warum bleibt die Prozessor-Temperatur leer?", antwort: "Windows gibt sie nur mit Administratorrechten heraus, und manche Rechner melden sie gar nicht. Die Temperatur einer NVIDIA-Karte kommt immer." },
      { frage: "Sind alle Werte gemessen?", antwort: "Nein. Die Prozessor-Watt sind aus der Auslastung geschätzt, mit festen 12 bis 110 Watt für jeden Rechner; bei sparsamen Notebooks liegt der Wert zu hoch. Die Akku-mAh sind umgerechnet. Der Stromverbrauch zählt nur Grafikkarte und Prozessor, nicht den ganzen Rechner." },
      { frage: "Wo liegen meine Daten?", antwort: "In drei Textdateien unter %APPDATA%\\SetUpLeiste. Über dich wird nichts übertragen: Für den Ping fragt die Leiste etwa alle zwei Sekunden den Cloudflare-Server 1.1.1.1 an, und die Geschwindigkeitsmessung lädt nur auf Knopfdruck kurz Testdaten von Cloudflare." }
    ],
    abschluss: { titel: "Was dein Rechner gerade tut.", text: "Eine schmale Zeile, ganz oben." }
  },
  en: {
    fakten: ["Windows · 64-bit", "Free", "No account"],
    blickSatz: "A slim bar centred at the top of the screen that shows live what your machine is doing — and collects records along the way.",
    vorteile: [
      { symbol: "monitor", titel: "Always in view", text: "The bar stays above every window — while gaming, rendering or working." },
      { symbol: "zahnrad", titel: "Fourteen readings", text: "From ping to load to watts, each one can be switched on and off. A further field for FPS currently stays empty." },
      { symbol: "pokal", titel: "Records", text: "Eleven records for today, week, month, year and in total — highs and lows, plus data volumes and the longest uptime." },
      { symbol: "schild", titel: "Honestly labelled", text: "Processor watts are estimated, battery mAh is converted. The gear menu says so; in the bar itself only the battery carries an asterisk." }
    ],
    erlebnis: { titel: "What the bar looks like", kurz: "Bar", text: "Rebuilt in the house style with the program’s main fields. The labels are translated here; the program itself is in German." },
    galerie: { text: "Three real captures of version 1.0.0 on Windows, on a dark background. The program is in German.", bilder: [
      { titel: "The records", text: "The trophy opens the list with lows and highs for today, week, month, year and in total." },
      { titel: "The bar", text: "One line at the top of the screen, here in the medium size." },
      { titel: "The gear menu", text: "Every reading has its own colour and can be switched off separately." }
    ] },
    szene: [
      { titel: "At the top, very slim", text: "The bar sits in the middle of the screen edge and stays above all windows." },
      { titel: "The computer at work", text: "Ping, processor, graphics card, memory and watts run along live." },
      { titel: "The record stays", text: "The bar collects eleven records, for the day, week, month, year and overall." },
      { titel: "Only what you need", text: "In the gear menu you switch off each reading and pick one of three sizes." }
    ],
    funktionen: [
      { gruppe: "Live readings", symbol: "monitor", liste: [
        { symbol: "globus", name: "Ping and network", text: "Response time to the internet, plus what is being received and sent right now." },
        { symbol: "chip", name: "Processor and memory", text: "Load, estimated watts and memory in use against the total." },
        { symbol: "diagramm", name: "Graphics card", text: "Load, clock, video memory and measured watts of an NVIDIA card." },
        { symbol: "thermometer", name: "Temperature", text: "NVIDIA graphics card always, processor only with administrator rights and only if the machine reports it." },
        { symbol: "blitz", name: "Battery, power, uptime, resolution", text: "Charge bar, power with today’s consumption, uptime since boot and refresh rate." }
      ] },
      { gruppe: "Records", symbol: "pokal", liste: [
        { symbol: "pokal", name: "Eleven records", text: "Temperatures, power, ping and line speed with high and low, data volumes as a total, uptime as the longest value." },
        { symbol: "kalender", name: "Six columns", text: "Today, week, month, year and total, plus “possible” — a fixed guide value for temperature and watts." },
        { symbol: "download", name: "Measure your line", text: "One button loads about 25 MB of test data and keeps the result separately for Wi-Fi and cable, meant for lines up to roughly 400 Mbit/s." },
        { symbol: "flamme", name: "Power meter", text: "Graphics card and processor together, summed up for day, week, month, year and total; without an NVIDIA card the processor only." },
        { symbol: "auge", name: "Recording and showing apart", text: "Two switches per record: one hides the value in the list. The other pauses recording until the next start and deletes the values so far; line test and data volumes keep recording regardless." }
      ] },
      { gruppe: "Controls", symbol: "zahnrad", liste: [
        { symbol: "zahnrad", name: "Gear", text: "Drop-down to pick every reading, plus the size small, medium or large." },
        { symbol: "pokal", name: "Trophy", text: "Opens the records list with power consumption and the speed test." },
        { symbol: "rechts", name: "Arrow and X", text: "The arrow folds the bar in and out, the X closes it." },
        { symbol: "ordner", name: "Survives a restart", text: "Readings, size, power meter and records sit in three text files in your user folder." }
      ] },
      { gruppe: "Setup", symbol: "download", liste: [
        { symbol: "download", name: "Installer", text: "German-language wizard with a Start menu entry and an optional desktop icon." },
        { symbol: "uhr", name: "Autostart", text: "If you like, the bar starts at sign-in, as administrator including the processor temperature." },
        { symbol: "kreuz", name: "Uninstall with a question", text: "Your collected values are only removed if you confirm it." }
      ] }
    ],
    schritte: [
      { titel: "Install", text: "Run the installer, with a desktop icon and autostart if you like." },
      { titel: "The bar appears at the top", text: "It sits centred at the top edge of the main screen and shows the main readings straight away. Turn on network traffic and uptime via the gear." },
      { titel: "Choose your readings", text: "Set readings and size via the gear, see the records via the trophy." }
    ],
    fragen: [
      { frage: "What does SetUpLeiste cost?", antwort: "Nothing. SetUpLeiste is free, with no account and no ads." },
      { frage: "Is it available in English?", antwort: "No. The program and its installer are in German only." },
      { frage: "What do I need?", antwort: "A 64-bit Windows machine, and an NVIDIA card for the graphics fields. With every field on, the bar is about 1,300 to 2,100 pixels wide depending on its size; on smaller screens choose the small size and turn fields off." },
      { frage: "Why does Windows warn during installation?", antwort: "The installer is not signed with a paid certificate, so Windows may report an “unknown publisher”." },
      { frage: "Why are the graphics card fields missing?", antwort: "The four GPU fields need an NVIDIA card. On machines with AMD or Intel-only graphics they hide themselves." },
      { frage: "Why does the processor temperature stay empty?", antwort: "Windows only reveals it with administrator rights, and some machines do not report it at all. The temperature of an NVIDIA card always shows." },
      { frage: "Are all values measured?", antwort: "No. Processor watts are estimated from the load, using a fixed 12 to 110 watts for every machine; on low-power laptops the figure is too high. Battery mAh is converted. Power consumption counts only graphics card and processor, not the whole machine." },
      { frage: "Where is my data stored?", antwort: "In three text files under %APPDATA%\\SetUpLeiste. Nothing about you is sent: for the ping the bar contacts Cloudflare’s server 1.1.1.1 about every two seconds, and the speed test only briefly loads test data from Cloudflare at the push of a button." }
    ],
    abschluss: { titel: "What your machine is doing.", text: "One slim line, right at the top." }
  }
};
