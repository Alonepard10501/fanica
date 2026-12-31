/// Inhalte der Produktseite FaNiCa Fun.
window.PRODUKT_DATEN = {
  app: "fanica", seite: "fanica-fun", stil: "b-ripple",
  symbol: "bilder/marke/app-fanica.webp",
  bilder: [
    { datei: "bilder/app/fanica-start-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-tippen-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-ergebnisse-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-verlauf-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-weltrangliste-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-karriere-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-erfolge-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-gruppen-erfolge-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-chat-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-start-classic-1211.webp", b: 860, h: 1864 },
    { datei: "bilder/app/fanica-start-rennen-1211.webp", b: 860, h: 1864 }
  ],
  de: {
    fakten: ["Android · iOS", "Ohne Geldeinsatz", "Bis zu zehn Spieler je Runde"],
    blickSatz: "Eine private Tipprunde für Motorsport-Freunde: Vor jedem Rennen tippt ihr die ersten fünf Plätze, ab 2027 mit Fassung 1.212 je nach Gruppe auch zehn — um Punkte, Trophäen und Ehre.",
    vorteile: [
      { symbol: "auge", titel: "Kein Abschreiben", text: "Die Tipps der anderen siehst du erst, wenn du selbst final getippt hast — ohne eigenen Tipp erst zum Rennstart." },
      { symbol: "pokal", titel: "Klare Wertung", text: "Drei Punkte für den exakten Platz, einer für den richtigen Fahrer auf falschem Platz." },
      { symbol: "gruppe", titel: "Private Runden", text: "Bis zu zehn Spieler je Runde, hinein kommt nur, wen der Organisator hereinlässt." },
      { symbol: "sync", titel: "Ergebnis kommt selbst", text: "Die App holt Ergebnis und Startaufstellung aus öffentlichen Datenquellen und rechnet die Punkte aus." }
    ],
    erlebnis: { titel: "Rennkalender und eine echte Runde", kurz: "Live", text: "Der Countdown zum nächsten Lauf, in der Winterpause das letzte Rennen, und die Zahlen der Tipprunde, für die FaNiCa Fun gebaut wurde." },
    galerie: { text: "So sieht die App im neuen Aussehen aus, aufgenommen in Fassung 1.211. Bei Google Play gibt es sie seit 1.212, im App Store folgt sie; dort ist noch 1.210 zu haben. Die Mitspieler sind erfunden.", bilder: [
      { titel: "Start und Tabelle", text: "Der Countdown vor der Flagge des Gastgeberlands, die ersten drei als Wagen in ihrer Spielerfarbe, darunter die Rangliste mit Trophäen, Quoten und Punkten." },
      { titel: "Dein Tipp", text: "Fünf Lampen zählen bis zum Tippschluss, deine ersten fünf stehen in der Startaufstellung. Darunter wählst du die Fahrer in Teamfarben, hier in einer Gruppe mit zehn Plätzen." },
      { titel: "Das Ergebnis", text: "Das Treppchen des Tages mit den Helmen der Runde. Darunter liegt jeder Tipp offen, umschaltbar auf das Ergebnis, auf Welt und WM." },
      { titel: "Der Saisonverlauf", text: "Die Saison als räumliches Diagramm, ein Band je Spieler, dazu der Punkteschnitt der letzten vier Rennen (Premium)." },
      { titel: "Die Weltrangliste", text: "Spieler und Gruppen über die eigene Runde hinaus, gesamt oder je Rennen." },
      { titel: "Die Karriere", text: "Podeste, Tagessiege und Pokale über alle Saisons und Gruppen." },
      { titel: "Deine Erfolge", text: "Die Vitrine mit Sammler-Rang und den größten Stücken." },
      { titel: "Spieler im Vergleich", text: "Der Platzverlauf eines Spielers über die Saison, auf Wunsch neben den anderen der Gruppe (Premium)." },
      { titel: "Gruppenchat", text: "Nachrichten in der Farbe des Spielers, wichtige Infos oben angepinnt." },
      { titel: "Optik „Classic“", text: "Dieselbe Startseite in ruhigen Farben, mit der Strecke neben dem Countdown." },
      { titel: "Optik „Rennen“", text: "Drei Wagen im Tunnel, der Führende vorn. Zwischen den drei Optiken wechselst du im Profil." }
    ] },
    funktionenSatz: "Stand: Google Play 1.212, App Store 1.210. Wo sich beide unterscheiden, steht es dabei.",
    szene: [
      { titel: "Vor dem Rennen", text: "Bis acht Stunden vor dem Start gibst du deinen Tipp ab. Was die anderen getippt haben, siehst du erst danach.", bild: "bilder/app/fanica-tippen-1211.webp" },
      { titel: "Nach der Zielflagge", text: "Ergebnis und Punkte kommen von selbst, und jeder Tipp der Runde liegt offen.", bild: "bilder/app/fanica-ergebnisse-1211.webp" },
      { titel: "Über die Saison", text: "Rennen für Rennen verschiebt sich die Tabelle. Der Verlauf zeigt, wo jemand aufgeholt hat.", bild: "bilder/app/fanica-verlauf-1211.webp" },
      { titel: "Über die Jahre", text: "Podeste, Tagessiege und Pokale bleiben in deiner Karriere, auch wenn eine neue Saison beginnt.", bild: "bilder/app/fanica-karriere-1211.webp" }
    ],
    funktionen: [
      { gruppe: "Tippen", symbol: "ziel", liste: [
        { symbol: "liste", name: "Dein Tipp", text: "Fünf Fahrer in der Reihenfolge wählen, in der sie ins Ziel kommen. Ab 2027 legt der Organisator fest, ob ihr fünf oder zehn Plätze tippt; dafür braucht ihr Fassung 1.212." },
        { symbol: "kalender", name: "Ab dem Qualifying", text: "Die Tippliste öffnet mit dem Qualifying — mit den Fahrern dieses Wochenendes, Ersatzfahrer eingeschlossen." },
        { symbol: "stift", name: "Nur final", text: "Ein abgeschickter Tipp ist verbindlich; wann er abgegeben wurde, sieht jeder in der Runde." },
        { symbol: "haken", name: "Automatisch eintragen", text: "Ein Haken übernimmt die Quali-Top-5 oder die Startaufstellung: Liegt sie schon vor, fragt die App, sonst trägt sie vier Stunden vor Tippschluss ein. Der Haken gilt nur für das laufende Wochenende." },
        { symbol: "uhr", name: "Tippschluss", text: "Acht Stunden vor dem Rennstart ist Schluss, der Countdown zeigt die Restzeit." },
        { symbol: "blitz", name: "Sprint-Wochenenden", text: "Im Kalender mit einem Blitz markiert; getippt wird nur das Hauptrennen." },
        { symbol: "kalender", name: "Rennkalender", text: "Alle Rennen mit Countdown, Sessions, Streckenlänge und Rundenzahl; Quali, Tippschluss und Rennen lassen sich in den eigenen Kalender übernehmen." }
      ] },
      { gruppe: "Punkte", symbol: "pokal", liste: [
        { symbol: "rechner", name: "3 – 1 – 0", text: "Drei Punkte für den exakten Platz, einer für einen Fahrer aus den ersten Fünf auf falschem Platz, sonst null. Bei fünf Plätzen höchstens 15 je Rennen. Der Organisator kann die Werte für 2026 ändern, ab 2027 gelten in 1.212 überall 3 und 1." },
        { symbol: "stern", name: "Diamant", text: "Ab 15 Punkten im Rennen, also alle fünf exakt. Der Organisator kann die Schwelle nur für 2026 ändern, ab 2027 zählt immer die volle Punktzahl." },
        { symbol: "pokal", name: "Tagessieg und Podest", text: "Den Tagessieg holt, wer das Rennen allein mit den meisten Punkten beendet; das Podest geht an die ersten drei Plätze." },
        { symbol: "ziel", name: "GoldTipp", text: "Wenn du als Einziger der Runde einen Fahrer auf den richtigen Platz gesetzt hast." },
        { symbol: "plus", name: "Trophäen als Zusatzpunkte", text: "Auf Wunsch des Organisators: Diamant 1,5, Tagessieg 1, Podest 0,5 und GoldTipp 2 Punkte. Ab Werk ausgeschaltet." },
        { symbol: "duell", name: "Gleichstand", text: "Gleiche Punkte teilen den Platz. Nach dem letzten Rennen entscheiden Podeste, dann Tagessiege, GoldTipps und exakte Treffer." }
      ] },
      { gruppe: "Runde leiten", symbol: "gruppe", liste: [
        { symbol: "plus", name: "Runde gründen", text: "Kostenlos, auch mehrere. Wer eine Runde gründet, ist ihr Organisator." },
        { symbol: "schloss", name: "Einladen", text: "In 1.212 finden Mitspieler deine Gruppe über die Suche und fragen an, du nimmst sie auf. In 1.210 verschickst du einen Code je Mitspieler als Link oder per E-Mail." },
        { symbol: "zahnrad", name: "Spiel steuern", text: "Starten, pausieren und beenden — eine Pause verschiebt den Tippschluss um dieselbe Zeit." },
        { symbol: "rechner", name: "Eigene Punkteregeln", text: "Entscheiden, ob Trophäen als Punkte mitzählen; für 2026 auch die Punkte für exakt und dabei. Ab 2027 stehen die Regeln fest, sobald du die Saison startest." },
        { symbol: "auge", name: "Vergleichsplatz „Quali“", text: "Ein automatischer Mitspieler tippt immer die Quali-Top-5. Er belegt einen der zehn Plätze und lässt sich für einen echten Mitspieler freigeben." },
        { symbol: "person", name: "Nachzügler", text: "Wer später einsteigt, beginnt mit den Punkten des Letzten: in 1.212 ab dem dritten Rennen und nur mit dessen Tipp-Punkten." },
        { symbol: "stift", name: "Tipp nachtragen", text: "Zwischen Tippschluss und Rennstart trägt der Organisator für andere nach." },
        { symbol: "glocke", name: "Anstupsen", text: "Erinnert alle ohne finalen Tipp per Benachrichtigung, höchstens einmal pro Stunde." }
      ] },
      { gruppe: "Auswertung", symbol: "diagramm", liste: [
        { symbol: "sync", name: "Ergebnis automatisch", text: "Das amtliche Ergebnis kommt von selbst, bis dahin springt die Live-Zeitmessung ab der Zielflagge ein. Wird es berichtigt, rechnet die App neu." },
        { symbol: "chat", name: "Rennbericht", text: "Nach jedem Rennen steht im Gruppenchat ein Bericht mit Ergebnis, Punkten des Tages und Tabelle; in den letzten fünf Rennen kommt ein persönlicher Ausblick dazu." },
        { symbol: "export", name: "Wochenende als PDF", text: "Ein Blatt mit Ergebnis, Punkten und Bestenliste zum Teilen." },
        { symbol: "kurve", name: "Punkte- und Rangverlauf", text: "Zwei Diagramme über die Saison, im Querformat als Vollbild (Premium)." },
        { symbol: "ort", name: "Strecken", text: "Rekorde je Strecke, dazu dein Schnitt, dein bestes Rennen und der Vergleich mit deinen anderen Strecken (Premium)." },
        { symbol: "person", name: "Karriere und Rückblick", text: "Alle Saisons und Gruppen zusammen, mit Bestenliste je Jahr und dem Saison-Rückblick in Karten, die sich als Bild teilen lassen (Premium)." },
        { symbol: "wiederholen", name: "Neue Saison von selbst", text: "Zum Jahreswechsel lädt die App den neuen Kalender und legt die alte Saison ins Archiv." }
      ] },
      { gruppe: "Erfolge", symbol: "stern", liste: [
        { symbol: "ebenen", name: "Erfolge in fünf Stufen", text: "15 Erfolge je Strecke, 16 über die ganze Karriere und weitere je Fahrer, von Grau bis Orange, mit Sammler-Rang — ohne Einfluss auf die Runde (Premium)." },
        { symbol: "stern", name: "Triumphe", text: "Bis zu zehn eigene Erfolge mit einem Stern markieren (Premium); alle Mitspieler sehen sie in deiner Spieler-Ansicht." },
        { symbol: "gruppe", name: "Gruppen-Erfolge", text: "Wer in der Gruppe bei den Erfolgen vorn liegt, je Saison und mit Diagrammen (Premium)." },
        { symbol: "duell", name: "Kopf-an-Kopf", text: "Zwei oder drei Spieler im direkten Vergleich, mit Saison- und Rangverlauf (Premium)." },
        { symbol: "ziel", name: "Fahrer-Trefferquote", text: "Mit welchem Fahrer du am häufigsten richtig liegst, dazu je Fahrer Punkte, stärkste Strecken und Verlauf (Premium)." },
        { symbol: "wiederholen", name: "Was wäre wenn", text: "Nach dem eigenen finalen Tipp oder zu einem gefahrenen Rennen ein anderes Ergebnis durchspielen und die Tabelle dazu sehen — das echte bleibt unberührt (Premium)." }
      ] },
      { gruppe: "Chat", symbol: "chat", liste: [
        { symbol: "chat", name: "Gruppenchat", text: "Schreiben, antworten, Emojis einfügen und eigene Nachrichten bearbeiten. Nachrichten bleiben 14 Tage, vom Organisator angepinnte länger." },
        { symbol: "person", name: "Einzelchats", text: "Die Nachrichtenbox sammelt die Chats mit Mitspielern aus allen Gruppen und die Benachrichtigungen." },
        { symbol: "glocke", name: "Erinnerungen", text: "Zur Rennwoche, vor dem Qualifying und, wenn der Tipp fehlt, einen Tag und zwei Stunden vor Schluss — von 22 bis 8 Uhr deutscher Zeit ist Ruhe." },
        { symbol: "pokal", name: "Nach dem Rennen", text: "Eine Meldung nennt deine Punkte und deinen Platz. Alle Benachrichtigungen sind abschaltbar." },
        { symbol: "monitor", name: "Widgets", text: "Rangliste oder nächstes Rennen auf dem Startbildschirm; Antippen öffnet die Bestenliste (Android)." }
      ] },
      { gruppe: "Profil", symbol: "telefon", liste: [
        { symbol: "palette", name: "Farbe und Symbol", text: "Eigene Spielerfarbe und eines von 70 Symbolen je Gruppe. Gratis wählst du beides einmal aus 15 Farben, mit Premium jederzeit neu aus 59." },
        { symbol: "zahnrad", name: "Anzeige", text: "Dunkles Design, Schrift in drei Größen und Tastentöne zum Einschalten." },
        { symbol: "globus", name: "18 Sprachen", text: "Deutsch, Englisch, Französisch, Spanisch, Italienisch, Portugiesisch (Brasilien), Niederländisch, Ungarisch, Japanisch, Chinesisch (vereinfacht), Arabisch, Malaiisch und Aserbaidschanisch, in 1.212 dazu Polnisch, Türkisch, Indonesisch, Koreanisch und Chinesisch (traditionell)." },
        { symbol: "palette", name: "Drei Optiken", text: "Neon Hell, Classic oder Rennen, umschaltbar im Profil (ab 1.212)." },
        { symbol: "download", name: "Sicherung", text: "Ab 1.212 bei jedem Konto dabei: Auf einem neuen Handy genügt die Anmeldung. Dazu jederzeit als Datei, die Konto, Gruppen, Tipps und Punkte mitnimmt." },
        { symbol: "schild", name: "Konto löschen", text: "Direkt im Profil. In der Runde bleiben nur Spitzname und Punkte, damit die Tabelle der anderen stimmt." },
        { symbol: "buch", name: "Hilfe und Rückmeldung", text: "Rundgang durch die App, durchsuchbare Hilfe und eine Nachricht direkt an den Entwickler." },
        { symbol: "chip", name: "Voraussetzungen", text: "Android ab 7, iPhone und iPad ab Version 15; im App Store 32,5 MB groß." }
      ] }
    ],
    schritte: [
      { titel: "Profil anlegen", text: "E-Mail, Name, Spielername und Passwort, fertig. In 1.210 gibst du danach noch den Code aus der E-Mail ein." },
      { titel: "Runde gründen oder beitreten", text: "Eine eigene Runde gründen oder über „Gruppe suchen“ anfragen, in 1.210 mit dem Beitritts-Code des Organisators." },
      { titel: "Tippen und abwarten", text: "Bis acht Stunden vor dem Start tippen — Ergebnis, Punkte und Tabelle kommen von selbst." }
    ],
    neu: { version: "1.212.0", datum: "Google Play 31.12.2026 · der App Store folgt", punkte: [
      "Drei Optiken zur Wahl: Neon Hell, Classic und Rennen",
      "Premium ist zurzeit für alle kostenlos",
      "Die Weltrangliste startet mit der Saison 2027, wer dort erscheinen will, schaltet sie selbst ein",
      "Ab 2027 gelten in allen Gruppen 3 und 1 Punkte je Tipp; die übrigen Regeln sind wählbar, bis der Organisator die Saison startet",
      "Private Nachrichten laufen nur noch verschlüsselt, und die E-Mail-Adresse lässt sich selbst ändern"
    ] },
    preise: {
      satz: "Tippen kostet nichts, dauerhaft. Premium öffnet den Rückblick und ist in Fassung 1.212 zurzeit für alle kostenlos. Die Preise hier gelten für 1.210 im App Store.",
      karten: [
        { name: "Gratis", preis: "0 €", zusatz: "für immer", punkte: [
          "Mitspielen und tippen", "Eigene Runden gründen und leiten", "Punkte und Tabelle fortlaufend", "Aktuelles und letztes Rennen, Wochenende als PDF", "Chat, Erinnerungen und Kalender-Export", "15 Spielerfarben, Farbe und Symbol einmal wählbar", "Triumphe der Mitspieler ansehen"
        ] },
        { name: "Premium", preis: "1,99 €", zusatz: "je 4 Wochen · oder 14,99 € im Jahr, nur 1,15 € je 4 Wochen", punkte: [
          "Alle gefahrenen Rennen der Saison", "Saison- und Rangverlauf, Strecken und Rekorde", "Ewige, Saison- und Trophäen-Bestenliste",
          "Karriere und Erfolge über alle Saisons und Gruppen", "Gruppen-Erfolge je Saison und eigene Triumphe",
          "Kopf-an-Kopf, Fahrer-Trefferquote und Was wäre wenn", "Alle 59 Spielerfarben statt 15, Farbe, Symbol und Namen jederzeit änderbar"
        ] }
      ],
      fuss: "Mit dem Jahres-Abo bleibt die Historie des bezahlten Jahres sichtbar, auch wenn Premium endet; das 4-Wochen-Abo gilt nur, solange es läuft. Premium gilt in allen deinen Gruppen, verlängert sich automatisch und ist im Store-Konto kündbar."
    },
    fragen: [
      { frage: "Was kostet FaNiCa Fun?", antwort: "Tippen, Punkte, Tabelle und Chat sind dauerhaft kostenlos. Premium für den Rückblick ist in Fassung 1.212 zurzeit für alle kostenlos; in 1.210 im App Store kostet es 1,99 € je 4 Wochen oder 14,99 € im Jahr. Ein laufendes Abo endet nicht von selbst, du kündigst es im Store. Wer mag, gibt ein freiwilliges Trinkgeld (1,99, 4,99 oder 9,99 €); es schaltet nichts frei." },
      { frage: "Wird um Geld gespielt?", antwort: "Nein. Getippt wird ohne Geldeinsatz und ohne Gewinne, nur um Punkte und Trophäen. Gedacht ist die App ab 18 Jahren; die Store-Freigabe hängt vom Land ab, in Deutschland 16+ im App Store und USK ab 16 bei Google Play. Hilfe bei Glücksspielsucht gibt es unter check-dein-spiel.de." },
      { frage: "Was passiert, wenn ich einen Tipp vergesse?", antwort: "Ohne Tipp und ohne Haken gibt es für das Rennen null Punkte, Strafpunkte gibt es nicht. Zwischen Tippschluss und Rennstart kann der Organisator deinen Tipp noch nachtragen; Erinnerungen und der Haken für Quali oder Startaufstellung helfen, nichts zu verpassen." },
      { frage: "Gibt es einen Server?", antwort: "Ab Fassung 1.212 ja: Mein eigener Dienst bei Cloudflare, mit Datenbanken in der EU, führt Konto, Gruppen, Profilsicherung und auf Wunsch die Weltrangliste und liefert die Renndaten. Tipps und Chat gehen weiter von Gerät zu Gerät über die Weiterleitungen ntfy.sh und ntfy.envs.net — öffne die App am Rennwochenende einmal, damit alles ankommt. Fassung 1.210 kommt ohne eigenen Dienst aus. E-Mails, etwa bei „Passwort vergessen“, verschickt Google (Apps Script)." },
      { frage: "Wie nehme ich alles auf ein neues Handy mit?", antwort: "Ab Fassung 1.212 meldest du dich dort mit E-Mail und Passwort an, Gruppen, Tipps und Punkte kommen aus deiner Profilsicherung. In 1.210 speicherst du im Profil unter „Sicherung“ eine Datei und lädst sie auf dem neuen Handy über „Ich bin schon dabei“. Chat und Nachrichten ziehen nicht mit um." },
      { frage: "Kann jemand meine Nachrichten mitlesen?", antwort: "Ist deine Gruppe auf die neue Fassung umgezogen, sind Tipps und Chat verschlüsselt, den Schlüssel haben nur die Mitglieder; Einzelchats laufen über denselben Kanal. Solange eine Gruppe noch mit 1.210 spielt, liegen die Inhalte unverschlüsselt auf fremden Weiterleitungen, Einzelchats sind dort nur verschleiert. Schreib dann nichts Vertrauliches." },
      { frage: "Auf welchen Geräten läuft die App?", antwort: "Auf Android ab Version 7 sowie auf iPhone und iPad ab Version 15. Die Widgets für den Startbildschirm gibt es nur auf Android." },
      { frage: "Gehört die App zur Formel 1?", antwort: "Nein. FaNiCa Fun ist eine unabhängige Fan-App ohne Verbindung zur Formula One Group; die Rennergebnisse stammen aus öffentlichen Datenquellen." }
    ],
    abschluss: { titel: "Tippe jedes Rennen.", text: "Die anderen siehst du erst danach." }
  },
  en: {
    bilder: [
      { datei: "bilder/app/fanica-start-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-tippen-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-ergebnisse-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-verlauf-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-weltrangliste-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-karriere-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-erfolge-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-gruppen-erfolge-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-chat-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-start-classic-1211-en.webp", b: 860, h: 1864 },
      { datei: "bilder/app/fanica-start-rennen-1211-en.webp", b: 860, h: 1864 }
    ],
    fakten: ["Android · iOS", "No money involved", "Up to ten players per round"],
    blickSatz: "A private prediction game for motorsport friends: before every race you predict the top five, from 2027 with version 1.212 the top ten if your group chooses — for points, trophies and bragging rights.",
    vorteile: [
      { symbol: "auge", titel: "No copying", text: "You only see everyone else’s picks once you have made your own final pick — without one, not until the race starts." },
      { symbol: "pokal", titel: "Clear scoring", text: "Three points for the exact place, one for the right driver in the wrong place." },
      { symbol: "gruppe", titel: "Private rounds", text: "Up to ten players per round; only those the organizer lets in can join." },
      { symbol: "sync", titel: "Results arrive by themselves", text: "The app fetches the result and starting grid from public data sources and works out the points." }
    ],
    erlebnis: { titel: "Race calendar and a real round", kurz: "Live", text: "The countdown to the next race, during the winter break the last race, and the numbers of the prediction round FaNiCa Fun was built for." },
    galerie: { text: "This is the new design, captured in version 1.211. Google Play has it since 1.212, the App Store will follow; it still offers 1.210. The players are made up.", bilder: [
      { titel: "Home and table", text: "The countdown in front of the host country’s flag, the top three as cars in their player colour, and the table with trophies, rates and points below." },
      { titel: "Your pick", text: "Five lights count down to the deadline and your first five stand on the grid. Below you choose the drivers in team colours, here in a group that predicts ten places." },
      { titel: "The result", text: "The podium of the day with the helmets of the round. Every pick is open below, with switches to the result, the world and the championship." },
      { titel: "The season chart", text: "The season as a spatial chart with one band per player, plus the average points of the last four races (Premium)." },
      { titel: "The world ranking", text: "Players and groups beyond your own round, overall or race by race." },
      { titel: "The career", text: "Podiums, day wins and trophies across all seasons and groups." },
      { titel: "Your achievements", text: "The showcase with your collector rank and the biggest pieces." },
      { titel: "Players compared", text: "One player’s position over the season, next to the others in the group if you like (Premium)." },
      { titel: "Group chat", text: "Messages in the player’s colour, important info pinned at the top." },
      { titel: "The “Classic” look", text: "The same home screen in calm colours, with the track next to the countdown." },
      { titel: "The “Rennen” look", text: "Three cars in the tunnel, the leader in front. You switch between the three looks in your profile." }
    ] },
    funktionenSatz: "As of Google Play 1.212, App Store 1.210. Where the two differ, it says so.",
    szene: [
      { titel: "Before the race", text: "You hand in your pick until eight hours before the start. You only see what the others chose afterwards.", bild: "bilder/app/fanica-tippen-1211-en.webp" },
      { titel: "After the flag", text: "Result and points arrive by themselves, and every pick of the round is open.", bild: "bilder/app/fanica-ergebnisse-1211-en.webp" },
      { titel: "Over the season", text: "The table shifts race by race. The chart shows where someone caught up.", bild: "bilder/app/fanica-verlauf-1211-en.webp" },
      { titel: "Over the years", text: "Podiums, day wins and trophies stay in your career, even when a new season begins.", bild: "bilder/app/fanica-karriere-1211-en.webp" }
    ],
    funktionen: [
      { gruppe: "Predicting", symbol: "ziel", liste: [
        { symbol: "liste", name: "Your pick", text: "Choose five drivers in the order you expect them to finish. From 2027 the organizer decides whether you pick five or ten places; this needs version 1.212." },
        { symbol: "kalender", name: "From qualifying", text: "The pick list opens with qualifying — with the drivers of that weekend, reserve drivers included." },
        { symbol: "stift", name: "Final only", text: "A submitted pick is binding; everyone in the round sees when it was made." },
        { symbol: "haken", name: "Fill in automatically", text: "A tick takes over the qualifying top five or the starting grid: if it is already known the app asks, otherwise it fills in four hours before the deadline. The tick only applies to the current weekend." },
        { symbol: "uhr", name: "Deadline", text: "Picks close eight hours before the race start; the countdown shows the time left." },
        { symbol: "blitz", name: "Sprint weekends", text: "Marked with a flash in the calendar; you only predict the main race." },
        { symbol: "kalender", name: "Race calendar", text: "Every race with countdown, sessions, track length and number of laps; qualifying, deadline and race can be added to your own calendar." }
      ] },
      { gruppe: "Points", symbol: "pokal", liste: [
        { symbol: "rechner", name: "3 – 1 – 0", text: "Three points for the exact place, one for a top-five driver in the wrong place, otherwise none. With five places at most 15 per race. The organizer can change the values for 2026; from 2027, 3 and 1 apply everywhere in 1.212." },
        { symbol: "stern", name: "Diamond", text: "From 15 points in a race, meaning all five exact. The organizer can change the threshold for 2026 only; from 2027 it always takes the full score." },
        { symbol: "pokal", name: "Race win and podium", text: "The race win goes to the player who alone scores the most points in a race; the podium goes to the top three places." },
        { symbol: "ziel", name: "GoldTipp", text: "When you are the only one in the round to put a driver in the right place." },
        { symbol: "plus", name: "Trophies as extra points", text: "If the organizer wants: diamond 1.5, race win 1, podium 0.5 and GoldTipp 2 points. Switched off by default." },
        { symbol: "duell", name: "Ties", text: "Equal points share the place. After the last race, podiums decide, then race wins, GoldTipps and exact hits." }
      ] },
      { gruppe: "Running a round", symbol: "gruppe", liste: [
        { symbol: "plus", name: "Start a round", text: "Free, and you can start several. Whoever starts a round is its organizer." },
        { symbol: "schloss", name: "Invite", text: "In 1.212 players find your group through the search and ask to join, and you let them in. In 1.210 you send one code per player as a link or by e-mail." },
        { symbol: "zahnrad", name: "Control the game", text: "Start, pause and end — a pause moves the deadline by the same time." },
        { symbol: "rechner", name: "Own scoring rules", text: "Decide whether trophies count as points; for 2026 also the points for exact and in the top five. From 2027 the rules are fixed once you start the season." },
        { symbol: "auge", name: "“Quali” as a yardstick", text: "An automatic player always picks the qualifying top five. It takes one of the ten places and can be freed for a real player." },
        { symbol: "person", name: "Latecomers", text: "Anyone joining later starts with the points of the last player: in 1.212 from the third race on, and only with that player’s pick points." },
        { symbol: "stift", name: "Enter picks for others", text: "Between the deadline and the race start the organizer can fill in for others." },
        { symbol: "glocke", name: "Nudge", text: "Reminds everyone without a final pick by notification, at most once an hour." }
      ] },
      { gruppe: "Results", symbol: "diagramm", liste: [
        { symbol: "sync", name: "Automatic result", text: "The official result arrives by itself; until then live timing steps in from the chequered flag. If it is corrected, the app recalculates." },
        { symbol: "chat", name: "Race report", text: "After every race the group chat gets a report with result, points of the day and table; in the last five races you also get a personal outlook." },
        { symbol: "export", name: "Weekend as PDF", text: "One sheet with result, points and table to share." },
        { symbol: "kurve", name: "Points and rank over time", text: "Two charts across the season, full screen in landscape (Premium)." },
        { symbol: "ort", name: "Tracks", text: "Records for every track, plus your average, your best race and a comparison with your other tracks (Premium)." },
        { symbol: "person", name: "Career and review", text: "All seasons and groups together, with a table per year and the season review as cards you can share as images (Premium)." },
        { symbol: "wiederholen", name: "New season by itself", text: "At the turn of the year the app loads the new calendar and files the old season in the archive." }
      ] },
      { gruppe: "Achievements", symbol: "stern", liste: [
        { symbol: "ebenen", name: "Achievements in five tiers", text: "15 achievements per track, 16 across your career and more per driver, from grey to orange, with a collector rank — with no effect on the round (Premium)." },
        { symbol: "stern", name: "Triumphs", text: "Mark up to ten of your achievements with a star (Premium); all players see them in your player view." },
        { symbol: "gruppe", name: "Group achievements", text: "Who leads the group in achievements, per season and with charts (Premium)." },
        { symbol: "duell", name: "Head-to-head", text: "Two or three players compared directly, with season and rank charts (Premium)." },
        { symbol: "ziel", name: "Driver hit rate", text: "Which driver you most often get right, plus points, strongest tracks and history per driver (Premium)." },
        { symbol: "wiederholen", name: "What if", text: "After your own final pick, or for a past race, play through a different result and see the table for it — the real one stays untouched (Premium)." }
      ] },
      { gruppe: "Chat", symbol: "chat", liste: [
        { symbol: "chat", name: "Group chat", text: "Write, reply, add emojis and edit your own messages. Messages stay for 14 days, those pinned by the organizer longer." },
        { symbol: "person", name: "One-to-one chats", text: "The inbox collects your chats with players from all groups and the notifications." },
        { symbol: "glocke", name: "Reminders", text: "For race week, before qualifying and, if your pick is missing, one day and two hours before the deadline — quiet from 10 pm to 8 am German time." },
        { symbol: "pokal", name: "After the race", text: "A notification tells you your points and your place. All notifications can be switched off." },
        { symbol: "monitor", name: "Widgets", text: "Table or next race on your home screen; a tap opens the standings (Android)." }
      ] },
      { gruppe: "Profile", symbol: "telefon", liste: [
        { symbol: "palette", name: "Colour and symbol", text: "Your own player colour and one of 70 symbols per group. Free: choose both once, from 15 colours. Premium: change any time, from 59." },
        { symbol: "zahnrad", name: "Display", text: "Dark design, three text sizes and optional key sounds." },
        { symbol: "globus", name: "18 languages", text: "German, English, French, Spanish, Italian, Portuguese (Brazil), Dutch, Hungarian, Japanese, Chinese (simplified), Arabic, Malay and Azerbaijani; in 1.212 also Polish, Turkish, Indonesian, Korean and Chinese (traditional)." },
        { symbol: "palette", name: "Three looks", text: "Neon Hell, Classic or Rennen, switchable in the profile (from 1.212)." },
        { symbol: "download", name: "Backup", text: "From 1.212 included with every account: on a new phone, signing in is enough. Plus a file whenever you like, which takes account, groups, picks and points along." },
        { symbol: "schild", name: "Delete your account", text: "Right in your profile. Only your nickname and points stay in the round, so the others’ table remains correct." },
        { symbol: "buch", name: "Help and feedback", text: "A tour of the app, searchable help and a message straight to the developer." },
        { symbol: "chip", name: "Requirements", text: "Android 7 or later, iPhone and iPad from version 15; 32.5 MB on the App Store." }
      ] }
    ],
    schritte: [
      { titel: "Create your profile", text: "E-mail, name, player name and password, done. In 1.210 you then enter the code from the e-mail." },
      { titel: "Start or join a round", text: "Start your own round or ask to join through the group search, in 1.210 with the organizer’s join code." },
      { titel: "Predict and wait", text: "Pick until eight hours before the start — result, points and table follow by themselves." }
    ],
    neu: { version: "1.212.0", datum: "Google Play 31 Dec 2026 · App Store to follow", punkte: [
      "Three looks to choose from: Neon Hell, Classic and Rennen",
      "Premium is currently free for everyone",
      "The world ranking starts with the 2027 season; if you want to appear there, you switch it on yourself",
      "From 2027 every group plays with 3 and 1 points per pick; the other rules can be chosen until the organizer starts the season",
      "Private messages are always encrypted now, and you can change your e-mail address yourself"
    ] },
    preise: {
      satz: "Predicting is free, for good. Premium opens the look back and is currently free for everyone in version 1.212. The prices here apply to 1.210 on the App Store.",
      karten: [
        { name: "Free", preis: "€0", zusatz: "forever", punkte: [
          "Play along and predict", "Start and run your own rounds", "Points and table, always up to date", "Current and last race, weekend as PDF", "Chat, reminders and calendar export", "15 player colours, choose colour and symbol once", "View other players’ triumphs"
        ] },
        { name: "Premium", preis: "€1.99", zusatz: "per 4 weeks · or €14.99 a year, just €1.15 per 4 weeks", punkte: [
          "Every race of the season so far", "Season and rank charts, tracks and records", "All-time, season and trophy tables",
          "Career and achievements across all seasons and groups", "Group achievements per season and your own triumphs",
          "Head-to-head, driver hit rate and what if", "All 59 player colours instead of 15; change colour, symbol and names any time"
        ] }
      ],
      fuss: "With the yearly subscription, the history of the paid year stays visible even after Premium ends; the 4-week subscription only counts while it runs. Premium applies in all your groups, renews automatically and can be cancelled in your store account."
    },
    fragen: [
      { frage: "What does FaNiCa Fun cost?", antwort: "Predicting, points, table and chat are free for good. Premium for the look back is currently free for everyone in version 1.212; in 1.210 on the App Store it costs €1.99 per 4 weeks or €14.99 a year. A running subscription does not end by itself, you cancel it in the store. If you like, you can leave an optional tip (€1.99, €4.99 or €9.99); it unlocks nothing." },
      { frage: "Is money involved?", antwort: "No. You predict without any stake and without prizes, only for points and trophies. The app is meant for ages 18 and up; the store rating depends on the country; in Germany it is 16+ on the App Store and USK 16 on Google Play. Help with gambling addiction is available at check-dein-spiel.de." },
      { frage: "What if I forget a pick?", antwort: "Without a pick and without a tick the race scores zero; there are no penalty points. Between the deadline and the race start the organizer can still enter your pick; reminders and the tick for qualifying or starting grid help you not to miss one." },
      { frage: "Is there a server?", antwort: "From version 1.212, yes: my own service at Cloudflare, with databases in the EU, keeps account, groups, profile backup and, if you want, the world ranking, and it delivers the race data. Picks and chat still travel from device to device through the relays ntfy.sh and ntfy.envs.net — open the app once on race weekend so everything arrives. Version 1.210 works without a service of my own. E-mails, such as for a forgotten password, are sent by Google (Apps Script)." },
      { frage: "How do I move everything to a new phone?", antwort: "From version 1.212 you sign in there with e-mail and password; groups, picks and points come from your profile backup. In 1.210 you save a file under “Backup” in your profile and load it on the new phone via the option for returning players. Chat and messages do not move along." },
      { frage: "Can anyone read my messages?", antwort: "Once your group has moved to the new version, picks and chat are encrypted and only the members hold the key; one-to-one chats use the same channel. As long as a group still plays with 1.210, the contents sit unencrypted on third-party relays and one-to-one chats are only obfuscated. Don’t write anything confidential then." },
      { frage: "Which devices does the app run on?", antwort: "Android 7 or later, and iPhone and iPad from version 15. The home screen widgets are only available on Android." },
      { frage: "Is the app part of Formula 1?", antwort: "No. FaNiCa Fun is an independent fan app with no connection to the Formula One Group; race results come from public data sources." }
    ],
    abschluss: { titel: "Predict every race.", text: "You only see the others afterwards." }
  }
};
