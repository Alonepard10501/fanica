/// Inhalte der Produktseite ZeitAnker.
window.PRODUKT_DATEN = {
  app: "zeitwissen", seite: "zeitwissen", stil: "b-heat",
  symbol: "bilder/marke/app-zeitwissen.webp",
  bilder: [
    { datei: "bilder/app/zeitanker-1-heute.webp", b: 540, h: 1200 },
    { datei: "bilder/app/zeitanker-2-zeitraum.webp", b: 540, h: 1200 },
    { datei: "bilder/app/zeitanker-3-projekte.webp", b: 540, h: 1200 },
    { datei: "bilder/app/zeitanker-4-mehr.webp", b: 540, h: 1200 }
  ],
  de: {
    fakten: ["Android · iOS vorbereitet", "Ohne Konto", "Erfassen ohne Netz"],
    blickSatz: "Eine Arbeitszeit-App mit Zeitkonto: einstempeln, ausstempeln — Über- und Fehlstunden laufen von allein mit.",
    vorteile: [
      { symbol: "uhr", titel: "Ein Knopf", text: "Ein Tipp startet die Uhr, ein zweiter beendet sie. Alles andere ist freiwillig." },
      { symbol: "sanduhr", titel: "Zeitkonto", text: "Plus- und Minusstunden laufen fortlaufend gegen dein Soll zusammen, mit Startsaldo und Korrekturen." },
      { symbol: "ordner", titel: "Projekte und Aufgaben", text: "Aufgaben teilen die Arbeitszeit nur auf, sie verlängern sie nie; das Projekt-Soll bleibt vom eigenen getrennt." },
      { symbol: "kalender", titel: "Über Mitternacht", text: "Schichten über Mitternacht teilt die App auf beide Tage auf; der Beginn wird auf die Sekunde gespeichert, das Ende auf die Minute." }
    ],
    erlebnis: { titel: "Die Woche gegen das Soll", kurz: "Konto", text: "Jeder abgeschlossene Tag rechnet gearbeitet minus Soll. Heute zählt bis Mitternacht nur, was du schon geschafft hast; das Soll kommt erst danach dazu." },
    galerie: { text: "Vier Aufnahmen aus Fassung 1.1.0 im Dunkelmodus. Die Zeiten darin sind Beispiele.", bilder: [
      { titel: "Die Stempeluhr", text: "Die laufende Zeit, dein Zeitkonto und die zuletzt genutzten Projekte auf einem Schirm, mit „Pause“ und „Ausstempeln“." },
      { titel: "Tag, Woche, Monat, Jahr", text: "Gearbeitet, Soll und Differenz oben, darunter jeder Tag mit seinem eigenen Saldo." },
      { titel: "Projekte und Aufgaben", text: "Zeiten unter Projekten bündeln, je Projekt mit eigenen Aufgaben — ohne Premium sind es drei Projekte." },
      { titel: "Mehr", text: "Sollzeit und Pausen, Zeitkonto, Feiertage, Premium, Bericht und Sicherung an einem Ort." }
    ] },
    szene: [
      { titel: "Morgens ein Tipp", text: "Projekt wählen, einstempeln. Mehr braucht der Tag nicht.", bild: "bilder/app/zeitanker-1-heute.webp" },
      { titel: "Dazwischen", text: "„Pause“ hält die Uhr an. Aufgaben teilen die Arbeitszeit auf, sie verlängern sie nicht.", bild: "bilder/app/zeitanker-3-projekte.webp" },
      { titel: "Am Ende der Woche", text: "Gearbeitet, Soll und Differenz stehen Tag für Tag untereinander.", bild: "bilder/app/zeitanker-2-zeitraum.webp" },
      { titel: "Über das Jahr", text: "Startsaldo, Korrekturen und Feiertage fließen in das Zeitkonto. Gesichert wird in eine Datei.", bild: "bilder/app/zeitanker-4-mehr.webp" }
    ],
    funktionen: [
      { gruppe: "Erfassen", symbol: "uhr", liste: [
        { symbol: "uhr", name: "Ein- und ausstempeln", text: "Ein Fingertipp startet die laufende Uhr, ein zweiter beendet sie." },
        { symbol: "liste", name: "Aufgaben je Projekt", text: "Aufgaben laufen innerhalb der Arbeitszeit mit; eine neue kann die vorige automatisch pausieren." },
        { symbol: "sanduhr", name: "Pause auf Knopfdruck", text: "Die Arbeitszeit steht still, die Pause läuft sichtbar mit, „Weiter“ setzt fort. Mehrere Pausen je Eintrag sind möglich." },
        { symbol: "sanduhr", name: "Pausen automatisch", text: "Auf Wunsch zieht die App beim Ausstempeln ab einer eingestellten Dauer eine feste Pause ab, mit einer zweiten Stufe für lange Tage. Bei Einträgen von Hand ist diese Pause vorausgewählt, du kannst sie ändern." },
        { symbol: "kreuz", name: "Überschneidungen", text: "Zwei Einträge zur selben Zeit meldet die App, bevor sie gespeichert werden." },
        { symbol: "stift", name: "Zwei Notizfelder", text: "Je Eintrag eine Arbeitsnotiz für den Kunden und eine Notiz für dich." }
      ] },
      { gruppe: "Soll und Konto", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Sollzeit frei wählbar", text: "Feste Zeit je Wochentag, Wochen-, Monats- oder Jahresstunden. Bei einer Änderung wählst du, ab welchem Tag sie gilt, auf Wunsch auch rückwirkend." },
        { symbol: "sanduhr", name: "Zeitkonto", text: "Über- und Fehlstunden mit Startsaldo und Korrekturen von Hand." },
        { symbol: "kalender", name: "Vier Zeiträume", text: "Tag, Woche, Monat und — mit Premium — Jahr zeigen dieselben Zeiten in vier Zoomstufen." },
        { symbol: "ordner", name: "Eigenes Projekt-Soll", text: "Jedes Projekt kann eigene Stunden und ein eigenes Zeitkonto führen, getrennt vom persönlichen." },
        { symbol: "export", name: "Sicherung als Datei", text: "Alle Daten in eine Datei schreiben, auf einem neuen Gerät einspielen und das Einspielen einmal zurücknehmen — ohne Premium." },
        { symbol: "glocke", name: "Erinnerungen", text: "Bei laufender Uhr eine Meldung, wenn Tages-, Wochen- oder Monatssoll erreicht ist, auch bei geschlossener App. Dazu eine tägliche Erinnerung ans Einstempeln zur gewählten Uhrzeit." }
      ] },
      { gruppe: "Premium", symbol: "stern", liste: [
        { symbol: "export", name: "Bericht", text: "Der gewählte Zeitraum als Excel, PDF oder HTML zum Weitergeben." },
        { symbol: "euro", name: "Verdienst", text: "Stunden-, Wochen- oder Monatssatz je Projekt, mit Verdienst je Tag, Woche und Monat." },
        { symbol: "diagramm", name: "Jahresübersicht", text: "Das ganze Jahr auf einen Blick, mit Soll und Differenz je Monat." },
        { symbol: "kalender", name: "Urlaub und Krankheit", text: "Freie Tage zählen mit den eingetragenen Stunden als geleistete Zeit, das Zeitkonto bleibt unverändert." },
        { symbol: "kalender", name: "Feiertage nach Bundesland", text: "Bundesland wählen und die gesetzlichen Feiertage auf einmal eintragen oder wieder entfernen." },
        { symbol: "ebenen", name: "Beliebig viele Projekte", text: "Statt drei Projekten so viele, wie du brauchst." },
        { symbol: "telefon", name: "Startbildschirm-Widget", text: "Auf Android ein- und ausstempeln, ohne die App zu öffnen: ein Kreis je Projekt, höchstens fünf." }
      ] }
    ],
    schritte: [
      { titel: "Einrichten", text: "Arbeitstage, Stunden, Wochenbeginn, Pausen und Erinnerungen — fünf Fragen beim ersten Start." },
      { titel: "Einstempeln", text: "Auf „Heute“ ein Projekt antippen und einstempeln. Die Uhr läuft sichtbar mit, „Pause“ hält sie an." },
      { titel: "Ausstempeln", text: "Am Feierabend ein Tipp — Saldo und Zeitkonto rechnet die App, auf Wunsch zieht sie auch die Pause ab." }
    ],
    neu: { version: "1.1.0", datum: "28.12.2026", punkte: [
      "Neue Hauptseite mit deinen zuletzt genutzten Projekten, dazu ein ruhiger blauer Look in der ganzen App",
      "Pause auf Knopfdruck, Sicherung als Datei und gesetzliche Feiertage nach Bundesland",
      "Das Android-Widget zeigt je Projekt einen Kreis, höchstens fünf",
      "Behoben: Nach der Einrichtung öffnet sich die Hauptseite von selbst",
      "Behoben: Erinnerungen bleiben nach einem Update oder Neustart erhalten"
    ] },
    fragen: [
      { frage: "Was ist kostenlos?", antwort: "Stempeln, Aufgaben, Pausen, Zeitkonto, Sicherung, Tages-, Wochen- und Monatsansicht sowie drei Projekte. Premium öffnet Bericht, Verdienst, Jahresübersicht, Urlaub, Feiertage, beliebig viele Projekte und auf Android das Widget." },
      { frage: "Kann ich Premium schon kaufen?", antwort: "Nein. ZeitAnker steht noch in keinem Store; in der Testfassung lässt sich nichts kaufen. Geplant sind 0,49 € je vier Wochen oder 4,99 € im Jahr. Die ersten sieben Tage sind kostenlos; danach verlängert sich das Abo kostenpflichtig, wenn du nicht spätestens 24 Stunden vorher im Store kündigst. Verbindlich ist der Preis im Store." },
      { frage: "Brauche ich ein Konto oder Internet?", antwort: "Ein Konto gibt es nicht. Das Erfassen läuft ohne Verbindung; die Daten liegen auf dem Gerät und verlassen es nur mit der Gerätesicherung deines Systems oder wenn du selbst eine Datei weitergibst. Netz nutzt nur das Abo: für den Kauf und die Abfrage beim Start." },
      { frage: "Wie zählt der heutige Tag?", antwort: "Nur mit der Zeit, die du schon gearbeitet hast. Das Soll wird erst nach Mitternacht abgezogen — sonst stündest du jeden Morgen im Minus. Nach vier von acht Stunden steht also bis Mitternacht ein Plus und am nächsten Tag ein Minus." },
      { frage: "Kann ich vergessene Zeiten nachtragen?", antwort: "Ja. Einträge lassen sich von Hand anlegen, ändern und löschen, auch für vergangene Tage. Pausen wählst du dabei in festen Stufen von 15 bis 60 Minuten." },
      { frage: "Was passiert beim Handywechsel?", antwort: "Unter „Mehr“ erstellst du eine Sicherungsdatei, legst sie ab, wo du willst, und spielst sie auf dem neuen Handy ein. Sie ersetzt dort den vorhandenen Stand; das lässt sich einmal zurücknehmen. Der Premium-Bericht als Excel, PDF oder HTML ist zum Weitergeben da und lässt sich nicht wieder einlesen." },
      { frage: "Was passiert, wenn mein Premium endet?", antwort: "Deine Daten bleiben. Bericht, Verdienst, Jahresübersicht, neue freie Tage und Widget sind dann gesperrt; mehr als drei vorhandene Projekte behältst du, es kommen nur keine neuen dazu." },
      { frage: "Welches Handy brauche ich?", antwort: "Ein Android-Handy mit Android 7.0 oder neuer. Die Fassung für iPhone und iPad ab iOS 15 ist vorbereitet, lässt sich aber noch nicht laden. Auf Tablets passt sich die Ansicht an. Das Widget gibt es nur auf Android." },
      { frage: "Gibt es Dienstpläne, mehrere Mitarbeiter oder einen Abgleich zwischen Geräten?", antwort: "Nein. ZeitAnker ist für die eigene Arbeitszeit auf einem Gerät gedacht." },
      { frage: "Gibt es die App auf Englisch?", antwort: "Nein, die Oberfläche ist bisher nur auf Deutsch." }
    ],
    abschluss: { titel: "Einstempeln. Fertig.", text: "Den Rest rechnet die App.", stand: "Im Test — noch in keinem Store und nichts zu kaufen." }
  },
  en: {
    fakten: ["Android · iOS in preparation", "No account", "Tracking works offline"],
    blickSatz: "A working-time app with a time account: clock in, clock out — overtime and shortfall add up on their own.",
    vorteile: [
      { symbol: "uhr", titel: "One button", text: "One tap starts the clock, a second one stops it. Everything else is optional." },
      { symbol: "sanduhr", titel: "Time account", text: "Plus and minus hours add up against your target, with an opening balance and corrections." },
      { symbol: "ordner", titel: "Projects and tasks", text: "Tasks only split your working time, they never extend it; the project target stays separate from yours." },
      { symbol: "kalender", titel: "Past midnight", text: "Shifts past midnight are split across both days; the start is stored to the second, the end to the minute." }
    ],
    erlebnis: { titel: "The week against the target", kurz: "Account", text: "Every finished day counts worked minus target. Until midnight, today only counts what you have already worked; the target is deducted afterwards." },
    galerie: { text: "Four screens from version 1.1.0 in dark mode. The times shown are examples. The app itself is in German.", bilder: [
      { titel: "The time clock", text: "The running time, your time account and your most recent projects on one screen, with “Pause” and “Ausstempeln” (clock out)." },
      { titel: "Day, week, month, year", text: "Worked, target and difference at the top, below each day with its own balance." },
      { titel: "Projects and tasks", text: "Group times under projects, each with its own tasks — three projects without Premium." },
      { titel: "More", text: "Target time and breaks, time account, public holidays, Premium, report and backup in one place." }
    ] },
    szene: [
      { titel: "One tap in the morning", text: "Pick a project, clock in. The day needs nothing more.", bild: "bilder/app/zeitanker-1-heute.webp" },
      { titel: "In between", text: "“Pause” stops the clock. Tasks divide your working time, they never extend it.", bild: "bilder/app/zeitanker-3-projekte.webp" },
      { titel: "At the end of the week", text: "Worked, target and difference are listed day by day.", bild: "bilder/app/zeitanker-2-zeitraum.webp" },
      { titel: "Across the year", text: "Opening balance, corrections and public holidays feed into the time account. The backup is a file.", bild: "bilder/app/zeitanker-4-mehr.webp" }
    ],
    funktionen: [
      { gruppe: "Tracking", symbol: "uhr", liste: [
        { symbol: "uhr", name: "Clock in and out", text: "One tap starts the running clock, a second one stops it." },
        { symbol: "liste", name: "Tasks per project", text: "Tasks run inside your working time; a new one can pause the previous one automatically." },
        { symbol: "sanduhr", name: "Break at the push of a button", text: "Working time stops, the break runs visibly, and one tap resumes. Several breaks per entry are possible." },
        { symbol: "sanduhr", name: "Automatic breaks", text: "If you want, the app deducts a fixed break when you clock out after a set duration, with a second level for long days. For manual entries this break is preselected, and you can change it." },
        { symbol: "kreuz", name: "Overlaps", text: "Two entries at the same time are flagged before they are saved." },
        { symbol: "stift", name: "Two note fields", text: "Per entry a work note for the client and a note for yourself." }
      ] },
      { gruppe: "Target and account", symbol: "ziel", liste: [
        { symbol: "ziel", name: "Flexible target", text: "Fixed time per weekday, or weekly, monthly or yearly hours. When you change it, you choose the day it applies from, including the past if you like." },
        { symbol: "sanduhr", name: "Time account", text: "Overtime and shortfall with an opening balance and manual corrections." },
        { symbol: "kalender", name: "Four periods", text: "Day, week, month and — with Premium — year show the same times at four zoom levels." },
        { symbol: "ordner", name: "Own project target", text: "Each project can keep its own hours and time account, separate from your personal one." },
        { symbol: "export", name: "Backup file", text: "Write all data to a file, restore it on a new device and undo the restore once — no Premium needed." },
        { symbol: "glocke", name: "Reminders", text: "While the clock is running, an alert when the daily, weekly or monthly target is reached, even with the app closed. Plus a daily reminder to clock in at a time you choose." }
      ] },
      { gruppe: "Premium", symbol: "stern", liste: [
        { symbol: "export", name: "Report", text: "The chosen period as Excel, PDF or HTML to pass on." },
        { symbol: "euro", name: "Earnings", text: "Hourly, weekly or monthly rate per project, with earnings per day, week and month." },
        { symbol: "diagramm", name: "Year overview", text: "The whole year at a glance, with target and difference per month." },
        { symbol: "kalender", name: "Holiday and sick days", text: "Days off count as time worked with the hours you enter, so your time account stays unchanged." },
        { symbol: "kalender", name: "Public holidays by federal state", text: "Pick your German federal state and add its public holidays in one go, or remove them again." },
        { symbol: "ebenen", name: "Unlimited projects", text: "As many projects as you need instead of three." },
        { symbol: "telefon", name: "Home screen widget", text: "Clock in and out on Android without opening the app: one circle per project, five at most." }
      ] }
    ],
    schritte: [
      { titel: "Set up", text: "Working days, hours, start of the week, breaks and reminders — five questions on first launch." },
      { titel: "Clock in", text: "Tap a project on “Today” and clock in. The clock runs visibly, and “Pause” stops it." },
      { titel: "Clock out", text: "One tap at the end of the day — the app works out balance and time account, and deducts the break if you switch that on." }
    ],
    neu: { version: "1.1.0", datum: "28 Dec 2026", punkte: [
      "New main screen with your most recent projects and a calm blue look throughout the app",
      "Breaks at the push of a button, backup as a file and German public holidays by federal state",
      "The Android widget shows one circle per project, five at most",
      "Fixed: the main screen now opens by itself after setup",
      "Fixed: reminders are kept after an update or restart"
    ] },
    fragen: [
      { frage: "What is free?", antwort: "Clocking, tasks, breaks, time account, backup, day, week and month views and three projects. Premium unlocks the report, earnings, year overview, holidays, public holidays, unlimited projects and the widget on Android." },
      { frage: "Can I buy Premium yet?", antwort: "No. ZeitAnker is not in any store yet; nothing can be bought in the test build. Planned are €0.49 per four weeks or €4.99 per year. The first seven days are free; after that the subscription renews at the regular price unless you cancel in the store at least 24 hours beforehand. The store price is binding." },
      { frage: "Do I need an account or internet?", antwort: "There is no account. Tracking works without a connection; the data is stored on the device and only leaves it with your system’s device backup or when you share a file yourself. Only the subscription uses a connection: to buy it and to check it at start." },
      { frage: "How does today count?", antwort: "Only with the time you have already worked. The target is deducted after midnight — otherwise you would start every morning in the minus. After four of eight hours you see a plus until midnight and a minus the next day." },
      { frage: "Can I add times I forgot?", antwort: "Yes. You can create, change and delete entries by hand, including for past days. Breaks are chosen in fixed steps from 15 to 60 minutes." },
      { frage: "What happens when I change phones?", antwort: "Under “Mehr” you create a backup file, store it wherever you like and restore it on the new phone. It replaces the data there; you can undo that once. The Premium report as Excel, PDF or HTML is for sharing and cannot be imported again." },
      { frage: "What happens when my Premium ends?", antwort: "Your data stays. Report, earnings, year overview, new days off and the widget are locked; you keep more than three existing projects but cannot add new ones." },
      { frage: "Which phone do I need?", antwort: "An Android phone with Android 7.0 or later. The version for iPhone and iPad from iOS 15 is prepared but cannot be downloaded yet. The layout adapts to tablets. The widget is available on Android only." },
      { frage: "Are there shift plans, several employees or syncing between devices?", antwort: "No. ZeitAnker is meant for your own working time on one device." },
      { frage: "Is the app available in English?", antwort: "No, the interface is in German only so far." }
    ],
    abschluss: { titel: "Clock in. Done.", text: "The app does the maths.", stand: "In testing — not in any store yet and nothing to buy." }
  }
};
