/* ============================================================
   texte.js — ALLE Texte der Seite an EINER Stelle.
   Übersetzen = hier den EN-Block füllen, kein Umbau nötig.
   Sprache umschalten: window.SPRACHE = 'de' | 'en'
   ============================================================ */

const TEXTE = {

/* ---------------------------------------------------------- DEUTSCH */
de: {

  meta: {
    kapitelWort: "Kapitel",
    titel: "FaNiCa — Falk Carstensen · Apps aus einem Ein-Mann-Studio",
    beschreibung: "Vierzehn Projekte aus einem Ein-Mann-Medienstudio, dazu ein gescheitertes: FaNiCa Fun, Instinct Scoring, NeonPunkt, die SetUpLeiste für Windows sowie Campus Clash, YourFilm, ZeitAnker, Tankspur, ScheinBar, AblesBar, die Instinct Familie, Grow All-In-One, das private Aktienprogramm ScoreWerk und Topf & Teig mit Backbuch, Kochbuch und App. Eingestellt ist das PC-Strategiespiel PROJECT EMPIRE.",
    sprachknopf: "EN",
    sprachtitel: "Switch to English"
  },

  nav: {
    apps: "Die Apps",
    vergleich: "Vergleich",
    ueber: "Über mich",
    kontakt: "Kontakt",
    menue: "Menü",
    sprung: "Zum Inhalt springen",
    name: "Hauptnavigation"
  },

  hero: {
    augenbraue: "Ein-Mann-Medienstudio",
    ort: "Nordfriesland",
    karussellHinweis: "Wischen oder die Pfeile drehen das Karussell — Antippen öffnet das Produkt."
  },

  /* ====================== KAPITEL 1 — INSTINCT SCORING ================ */
  instinct: {
    untertitel: "Die Scoring-App für Bogensport",
    karteKurz: "Bogenrunden werten auf 3D- und Feldparcours",
    statusPille: "Im App Store · bei Play im Test",
    kooperation: "by Bogensport Instinct · in Kooperation mit FaNiCa Fun",
    claimDeutsch: "Dein Parcours. Deine Leistung. Dein Fortschritt.",
    positionierung: "Die Scoring-App für traditionelles und instinktives Bogenschießen auf 3D- und Feldparcours. Sie ersetzt den Papierzettel. Gewertet wird ohne Internet. Sie bewertet nichts und korrigiert nichts — sie dokumentiert.",

    scheibeSpalte: "Zone",
    scheibeFussnote: "Werte des ersten Pfeils in der App. „Freizeit 3D“ ist eine Vereinsvariante und kennt außerdem 20, 14 und 8 Punkte; WA 3D zusätzlich 5.",
    scheibeZonen: [
      { name: "Spot", farbe: "#A7BC55",
        punkte: { "IFAA Hunter": 20, "IFAA Animal": 20, "Scheibe": 5, "WA 3D": 11, "Freizeit 3D": 18 } },
      { name: "Kill", farbe: "#8DA046",
        punkte: { "IFAA Hunter": 16, "IFAA Animal": 16, "Scheibe": 4, "WA 3D": 10, "Freizeit 3D": 16 } },
      { name: "Körper", farbe: "#5E6B33",
        punkte: { "IFAA Hunter": 12, "IFAA Animal": 12, "Scheibe": 3, "WA 3D": 8, "Freizeit 3D": 10 } },
      { name: "Vorbei", farbe: "#2A2E24",
        punkte: { "IFAA Hunter": 0, "IFAA Animal": 0, "Scheibe": 0, "WA 3D": 0, "Freizeit 3D": 0 } }
    ],
    scheibeSysteme: ["IFAA Hunter", "IFAA Animal", "Scheibe", "WA 3D", "Freizeit 3D"],

    mehrKnopf: "Alles über Instinct Scoring"
  },

  /* ====================== KAPITEL 2 — FANICA FUN ====================== */
  fanica: {
    merksatzKeiner: "In <b>{n}</b> abgegebenen Tippreihen lag noch <b>kein einziges Mal</b> jemand auf allen fünf Plätzen richtig.",
    merksatzTreffer: "In {n} Tippreihen gab es {t}× alle fünf Plätze richtig.",
    karteKurz: "Mit Freunden auf jedes Rennen tippen",
    statusPille: "Live bei Google Play & im App Store",
    untertitel: "Die Tipprunde für Motorsport-Freunde",
    claim: "Tippe jedes Rennen.",
    claimZwei: "Die anderen siehst du erst danach.",
    positionierung: "Getippt wird auf die ersten fünf Plätze jedes Rennens, ab 2027 mit einer neueren Fassung je nach Gruppe auch auf zehn — ohne Geldeinsatz, nur um Punkte, Pokale und Ehre. Du kannst allein gegen deine eigene Bestleistung antreten oder eine private Runde mit Freunden eröffnen, zu der die anderen per Code dazukommen. Ein Profil legst du einmal an, danach zählt jeder Tipp auf deine Karriere ein.",

    mehrKnopf: "Alles über FaNiCa Fun",
    rundeTitel: "Wie es wirklich aussieht",
    rundeQuelle: "Momentaufnahme nach Rennen {n} der Saison {saison} ({ort}, {stand}): echte Zahlen einer Runde, mit den Profilnamen der Mitspieler. Der automatische Vergleichsplatz „Quali“ ist mitgezählt.",

    rundeZahlen: [
      { einheit: "Jahre",   text: "läuft die Runde schon" },
      { einheit: "Tipps",   text: "auf einzelne Fahrer" },
      { einheit: "Spieler", text: "2026, mit „Quali“" },
      { einheit: "Punkt",   text: "trennt Platz 1 von Platz 2" }
    ],
    rundeBilanz: ["exakt richtig", "Fahrer richtig, Platz daneben", "daneben"],
    rundePunkte: "Punkte",
    rundeLaeuftNoch: "Stand Juli",
    rundeTrefferTitel: "Wie oft trifft man überhaupt?",

    rundeSiegerTitel: "Fünf Jahre, fünf Geschichten"
  },

  /* ====================== KAPITEL 3 — NEONPUNKT ======================= */
  neonpunkt: {
    rafferStunden: "{h} Std {m} Min",
    karteKurz: "Ein Punkt, 48 Stunden, sonst nichts",
    statusPille: "Im Store-Test",
    untertitel: "Das minimalistischste Spiel der Welt",
    claim: "Ein Punkt. 48 Stunden.",
    claimZwei: "Du kannst ihn nie aufhalten.",
    positionierung: "Ein Neon-Punkt wächst achtundvierzig Stunden lang, bis er den ganzen Bildschirm füllt. Tippst du ihn an, beginnt er klein von vorn — in der nächsten von sechzehn Neonfarben. Aufhalten kannst du ihn nicht. Nur hinauszögern.",

    /* --- Zeitraffer: die 48 Stunden in 12 Sekunden (Falk 30.07.) --- */
    rafferTitel: "48 Stunden in zwölf Sekunden",
    rafferText: "So läuft es wirklich ab — nur im Zeitraffer. Der Punkt wächst, die Uhr läuft mit. Tipp ihn an, dann beginnt er klein von vorn und wechselt die Farbe.",
    rafferKnopfStart: "▶ Zeitraffer starten",
    rafferKnopfStopp: "■ Anhalten",
    rafferZeit: "Vergangen",
    rafferGroesse: "Größe",
    rafferHinweis: "Tipp den Punkt an, während er läuft",
    rafferStatisch: "Der Punkt wächst gleichmäßig über 48 Stunden, bis er den Bildschirm füllt.",

    spielKlicks: "Klicks",
    spielFarbe: "Farbe",
    spielVon: "von 16",
    spielHinweis: "Tipp den Punkt an",

    mehrKnopf: "Alles über NeonPunkt"
  },

  /* ============ KAPITEL 4 — SETUPLEISTE (Windows-Programm) ============
     Alle Angaben aus dem Quellcode und der LIESMICH.txt des Programms:
     KI-Workflow\Programme\SetUpLeiste     Messwerte-Liste = enum RekordId in sensoren.h (11 Eintraege),
     Version + Herausgeber aus installer.iss. ============================ */
  setupleiste: {
    vorschauText: "Akku und FPS sind hier nicht abgebildet.",
    vorschauFelder: [{ name: "PING", wert: "18 ms" }, { name: "NETZ ↓↑", wert: "94 / 41" }, { name: "RAM", wert: "18,4 / 32 GB" }, { name: "CPU", wert: "23 %" }, { name: "CPU-W", wert: "46 W" }, { name: "GPU", wert: "67 %" }, { name: "TAKT", wert: "2 610 MHz" }, { name: "VRAM", wert: "7,1 / 12 GB" }, { name: "GPU-W", wert: "184 W" }, { name: "TEMP", wert: "62 / 51 °C" }, { name: "STROM", wert: "230 W · 1,84 kWh" }, { name: "LAUFZEIT", wert: "4:12 h" }, { name: "AUFLÖSUNG", wert: "2560×1440 · 165 Hz" }],
    karteKurz: "Sehen, was der Rechner gerade tut",
    statusPille: "Fertig · Gratis-Download für Windows",
    untertitel: "Die Leistungsanzeige für den Bildschirmrand",
    claim: "Was dein Rechner gerade tut.",
    claimZwei: "Eine schmale Zeile, ganz oben.",
    positionierung: "Kein Fenster, kein Programm im Vordergrund — eine schmale Leiste am oberen Bildschirmrand, die dir zeigt, was gerade wirklich läuft: Auslastung, Temperatur, Watt, Ping, Datenfluss, Akku. Sie sitzt immer mittig oben, klappt auf Wunsch ein und sammelt nebenbei deine Bestwerte.",

    mehrKnopf: "Alles über die SetUpLeiste"
  },

  /* ============ KAPITEL 5 — CAMPUS CLASH (IN BEARBEITUNG) ============
     Alle Zahlen aus dem Projekt (docs/01_PRODUCT.md, 02_FEATURES.md,
     15_CURRENT_STATUS.md, skill_catalog.dart 27 Fächer, allianz_rolle.dart
     4 Rollen/13 Rechte). 🔴 KEIN Preis nennen — es existiert noch keine
     Bezahlfunktion (nur beschrifteter Testmodus). ===================== */
  campus: {
    planTitel: "Dein Stundenplan läuft weiter",
    planFachEins: "Deutsch",
    planFachZwei: "Chemie",
    planFachDrei: "Kraftraum",
    planStufe: "Level {n}",
    planAbholen: "Fertig · abholen",
    planStd: "{h} h {m} min",
    planMin: "{m} min {s} s",
    planSek: "{s} s",
    planFuss: "Läuft weiter, auch wenn die App zu ist — Stufe für Stufe.",
    planRuhig: "Standbild: Stand nach zweieinhalb Stunden Abwesenheit.",

    karteKurz: "Endlos aufsteigen im Schulspiel",
    statusPille: "In Arbeit — spielbar gebaut",
    untertitel: "Das endlose Schulspiel",
    claim: "Deine Schulzeit läuft weiter.",
    claimZwei: "Auch wenn du das Handy weglegst.",
    positionierung: "Ein endloses Schul-Aufstiegsspiel: Du entwickelst einen Schüler über Jahre — lernst Fächer, verdienst mit Jobs Geld, steigst Level um Level auf. Trainiert wird mit echter Zeit, und das Training läuft weiter, wenn die App geschlossen ist. Das Einzelspiel läuft offline, ohne Konto und ohne eigenen Server.",

    mehrKnopf: "Alles über Campus Clash"
  },

  yourfilm: {
    scanTitel: "Eine Zahl, drei Ebenen",
    scanPruefungGut: "{art} · Prüfziffer {ziffer} stimmt",
    scanEbeneFilm: "Film — das Werk",
    scanEbeneAusgabe: "Veröffentlichung — die Ausgabe",
    scanEbeneExemplar: "Exemplar — dein Stück",
    scanScheiben: [
      {
        code: "402356712088", art: "EAN-13", format: "4K UHD",
        film: "Nachtblende", filmZusatz: "1987 · Thriller · 118 Min · FSK 16",
        ausgabe: "4K UHD Blu-ray · Steelbook", ausgabeZusatz: "2 Discs · Dolby Atmos · UVP 34,99 €",
        exemplar: "Sehr gut · gekauft 12.03.2026", exemplarZusatz: "24,90 € bezahlt · noch nicht gesehen",
        regal: "Wohnzimmer › Schrank links › Regal 2 › Fach C"
      },
      {
        code: "507103364117", art: "EAN-13", format: "Blu-ray",
        film: "Der lange Zug", filmZusatz: "2004 · Drama · 141 Min · FSK 12",
        ausgabe: "Blu-ray · Mediabook", ausgabeZusatz: "1 Disc · DTS-HD · UVP 24,99 €",
        exemplar: "Gut · verliehen an Marek", exemplarZusatz: "zurück erwartet am 19.09.2026",
        regal: "Arbeitszimmer › Regal Fenster › Fach 4"
      },
      {
        code: "88857420311", art: "UPC-A", format: "DVD",
        film: "Salzwind", filmZusatz: "1996 · Doku · 92 Min · FSK 0",
        ausgabe: "DVD · Standard Edition", ausgabeZusatz: "1 Disc · Stereo · UVP 12,99 €",
        exemplar: "Neu / versiegelt · Favorit", exemplarZusatz: "9,50 € bezahlt · gesehen 04.08.2026",
        regal: "Keller › Filmschrank › Regal 1 › Fach A"
      }
    ],
    karteKurz: "Filmsammlung scannen und ordnen",
    statusPille: "Im Test — noch nicht in den Stores",
    untertitel: "Deine Filmsammlung im Griff",
    claim: "Scannen. Einsortieren. Fertig.",
    claimZwei: "Deine Sammlung, sauber geordnet.",
    positionierung: "Eine Filmsammlungs-App für DVDs und Blu-rays: Barcode scannen, die App schlägt den Film vor, du bestätigst — das Werk, die Ausgabe, dein Exemplar. Vier getrennte Preise zeigen, was deine Sammlung gekostet hat und was sie heute wert ist. Die Sammlung liegt auf dem Gerät, ohne Konto; ein Auszug ohne Preise, Standort und Notizen geht für Freunde über öffentliche Weiterleitungs-Server.",

    mehrKnopf: "Alles über YourFilm"
  },

  zeitwissen: {
    kontoUeber: "Dein Zeitkonto",
    kontoLaeuft: "Arbeitszeit läuft",
    kontoSoll: "Soll",
    kontoIst: "Ist",
    kontoOffen: "läuft noch",
    kontoFehlt: "noch offen bis Soll",
    kontoPlus: "So viele Überstunden hast du angesammelt.",
    kontoMinus: "So viel Zeit fehlt dir noch.",
    kontoNull: "Du bist genau im Soll.",
    kontoHeute: "Heute läuft noch — das Soll wird erst nach Mitternacht abgezogen.",
    kontoFuss: "Jeder abgeschlossene Tag rechnet gearbeitet minus Soll. Heute zählt bis Mitternacht nur die geleistete Zeit — sonst stündest du jeden Morgen im Minus.",
    kontoTage: ["Mo", "Di", "Mi", "Do", "Fr"],
    karteKurz: "Arbeitszeit mit Zeitkonto",
    statusPille: "Im Test — noch nicht in den Stores",
    untertitel: "Arbeitszeit, die sich selbst erklärt",
    claim: "Einstempeln. Fertig.",
    claimZwei: "Den Rest rechnet die App.",
    positionierung: "Eine Arbeitszeit-App mit Zeitkonto: einstempeln, ausstempeln — Über- und Fehlstunden laufen von allein mit. Wer will, teilt die Zeit auf Projekte und Aufgaben auf und holt am Monatsende einen Bericht als Excel, PDF oder HTML heraus. Komplett auf dem Gerät, ohne Konto.",

    mehrKnopf: "Alles über ZeitAnker"
  },
  familie: {
    drehDaten: [
      { id: "weather",   zahl: 26,   von: 0,  bis: 20,  skalaVon: 0, skalaBis: 40,  einheit: "km/h" },
      { id: "range",     zahl: 54,   von: 60, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "" },
      { id: "builder",   zahl: 7.4,  von: 8,  bis: 12,  skalaVon: 6, skalaBis: 14,  einheit: "gr/lbs" },
      { id: "coach",     zahl: 140,  von: 0,  bis: 0,   einheit: "" },
      { id: "tune",      zahl: 2,    von: 0,  bis: 0,   einheit: "" },
      { id: "scoring",   zahl: 86,   von: 80, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "%" },
      { id: "pack",      zahl: 96,   von: 90, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "%" },
      { id: "community", zahl: null, von: 0,  bis: 0,   einheit: "" },
      { id: "trade",     zahl: null, von: 0,  bis: 0,   einheit: "" }
    ],
    drehTitel: "Die Drehscheibe, live",
    drehMitte: "Drehscheibe",
    drehSammelt: "sammelt ein",
    drehBewertet: "bewertet",
    drehSchickt: "empfiehlt",
    drehBand: "Zielbereich",
    drehUrteilGut: "im Band",
    drehUrteilKnapp: "knapp",
    drehUrteilRaus: "außerhalb",
    drehStatisch: "Wind 26 km/h liegt außerhalb von 0–20 km/h, der Eye Score bei 54 von 100. Der Coach verbindet beides und rät für Instinct Range: Distanzschätzen heute verschieben.",
    drehWerte: [
      { id: "weather",   app: "Instinct Weather",   kurz: "Weather",   label: "Wind",               wert: "26 km/h" },
      { id: "range",     app: "Instinct Range",     kurz: "Range",     label: "Eye Score",          wert: "54 von 100" },
      { id: "builder",   app: "Instinct Builder",   kurz: "Builder",   label: "Grain je Pfund",     wert: "7,4 gr/lbs" },
      { id: "coach",     app: "Instinct Coach",     kurz: "Coach",     label: "Pfeile diese Woche", wert: "140" },
      { id: "tune",      app: "Instinct Tune",      kurz: "Tune",      label: "Fällige Wartungen",  wert: "2" },
      { id: "scoring",   app: "Instinct Scoring",   kurz: "Scoring",   label: "Trefferquote",       wert: "86 %" },
      { id: "pack",      app: "Instinct Pack",      kurz: "Pack",      label: "Pack Score",         wert: "96 %" },
      { id: "community", app: "Instinct Community", kurz: "Community", label: "Nächstes Event",     wert: "in 6 Tagen" },
      { id: "trade",     app: "Instinct Trade",     kurz: "Trade",     label: "Anzeigen",           wert: "1" }
    ],
    drehRat: [
      { anId: "range",   stufe: "Hinweis",  titel: "Distanzschätzen heute verschieben", grund: "Bei 26 km/h Wind trennt keine Schätzung mehr, ob der Fehler vom Auge oder vom Abdrift kommt. Übe an einem ruhigen Tag." },
      { anId: "builder", stufe: "Dringend", titel: "Pfeilgewicht erhöhen",              grund: "Bei 7,4 gr/lbs bleibt Energie in den Wurfarmen statt im Pfeil. Schwerere Spitzen sind billiger als Wurfarme." },
      { anId: "tune",    stufe: "Dringend", titel: "Wartung nachholen",                 grund: "Zwei Wartungen offen, das Training läuft weiter. Verschleiß wächst mit jedem Schuss, nicht mit der Zeit." }
    ],
    karteKurz: "Zehn Apps rund um den Bogensport",
    statusPille: "In Arbeit — die Apps entstehen gerade",
    untertitel: "Aus einer App wird eine Familie",
    claim: "Zehn Apps. Ein Bogensport.",
    claimZwei: "Jede für sich. Alle zusammen.",
    positionierung: "Instinct Scoring deckt eine Sache ab: die Runde werten. Aber zum Bogenschießen gehört mehr — Training, Material, Wetter, Ausrüstung, Gemeinschaft. Daraus wird eine Familie eigenständiger Apps, die dieselbe Sprache sprechen und einzelne Einträge voneinander übernehmen können. Wer nur werten will, nimmt weiter nur Instinct Scoring.",

    apps: [
      { bild: "scoring", name: "Instinct Scoring", rolle: "Der Kern — im App Store", text: "Runden werten auf 3D- und Feldparcours. Die einzige App der Familie, die schon im Store steht." },
      { bild: "coach", name: "Instinct Coach", rolle: "In Arbeit", text: "Trainingseinheiten in 13 Modi, Tagebuch, Mentaltraining, Challenges und Fortschritt. Umfang und Schwierigkeit folgen deinen letzten Einheiten." },
      { bild: "builder", name: "Instinct Builder", rolle: "In Arbeit", text: "Pfeile Bauteil für Bauteil zusammenstellen: Gewicht, FOC, Grain je Pfund und Spine-Empfehlung, Setups speichern und vergleichen." },
      { bild: "tune", name: "Instinct Tune", rolle: "In Arbeit", text: "Werkstattbuch je Bogen: Setups in Versionen, Zeitleiste der Änderungen, Wartungsliste und Fotovergleich." },
      { bild: "weather", name: "Instinct Weather", rolle: "In Arbeit", text: "Shoot Score von 0 bis 100 aus Wind, Böen, Regen, Temperatur und Licht, beste Zeit des Tages und Hinweise zur Ausrüstung." },
      { bild: "pack", name: "Instinct Pack", rolle: "In Arbeit", text: "Inventar mit Fotos, Packlisten je Anlass und für mehrere Personen, dazu eine Auswertung, was oft fehlt." },
      { bild: "range", name: "Instinct Range", rolle: "In Arbeit", text: "Entfernungen schätzen in zehn Umgebungen und acht Spielmodi, mit Eye Score je Distanz und Gelände." },
      { bild: "community", name: "Instinct Community", rolle: "In Arbeit", text: "Gedacht für den Austausch mit anderen Schützen: Beiträge, Parcours und Termine. Zurzeit eine Vorschau auf dem eigenen Gerät, ohne Verbindung zu anderen." },
      { bild: "trade", name: "Instinct Trade", rolle: "In Arbeit", text: "Gedacht als Markt für gebrauchtes Bogensport-Material. Zurzeit eine Vorschau mit Beispielanzeigen, ohne Kauf und Verkauf." },
      { bild: "ai", name: "AI-Instinct", rolle: "In Arbeit", text: "Fachberatung zum traditionellen Bogenschießen — fragen statt suchen." },
      { bild: "familie", name: "Instinct Familie", rolle: "Die Dach-App", text: "Führt zusammen, was in den einzelnen Apps liegt: ein Blick auf alle Schützen, alle Ergebnisse, das Zusammenspiel." }
    ],

    mehrKnopf: "Alles über die Instinct Familie"
  },
  tankspur: {
    saeuleZapft: "Zapfsäule · zählt mit",
    saeuleBetrag: "Zu zahlen",
    saeuleWaehrung: "€",
    saeuleLiter: "Liter",
    saeulePreis: "Preis je Liter",
    saeuleMal: "mal",
    saeuleErgibt: "ergibt",
    saeuleGeprueft: "nachgerechnet",
    saeuleLaeuft: "Der Preis je Liter steht fest — Menge und Betrag laufen mit.",
    saeuleNochmal: "Noch einmal",
    karteKurz: "Was das Auto wirklich kostet",
    statusPille: "Im Test — noch nicht in den Stores",
    untertitel: "Was das Auto wirklich kostet",
    claim: "Tanken. Eintippen.",
    claimZwei: "Den Rest rechnet die App.",
    positionierung: "Ein Tankbuch, das mitdenkt: Preis je Liter und Liter eintragen — den Gesamtpreis füllt die App selbst aus. Aus Kilometern und Litern wird der Verbrauch, aus Verbrauch und Preis werden die Kosten je 100 Kilometer. Am Jahresende steht da, was das Fahren wirklich gekostet hat. Komplett auf dem Gerät.",

    mehrKnopf: "Alles über Tankspur"
  },

  scheinbar: {
    trommelGezogen: "Gezogen",
    trommelReihen: "Volle Reihen",
    trommelVon: "{a} von {b}",
    trommelLeer: "—",
    trommelBingo: "Bingo!",
    trommelDoppelt: "Doppelt-Bingo!",
    trommelJackpot: "Jackpot!",
    trommelKnopf: "Neue Ziehung",
    trommelKnopfLaeuft: "Läuft …",
    trommelText: "22 von 75 Zahlen fallen — und die App zählt mit, welche der zwölf Reihen dabei voll wird: fünf quer, fünf längs, zwei diagonal. Genau diese Rechnung steckt hinter jedem BINGO!-Schein.",

    karteKurz: "Schein fotografieren, Gewinn sehen",
    statusPille: "Im Test — Testfassung außerhalb der Stores",
    untertitel: "Schein fotografieren, Gewinn sehen",
    claim: "Fotografieren.",
    claimZwei: "Nachrechnen übernimmt die App.",
    positionierung: "Ein Begleiter für BINGO!, Lotto 6aus49 und Eurojackpot: Spielschein abfotografieren, Zahlen kurz prüfen, fertig. Die Ziehungen holt sich die App selbst — beim ersten Start die letzten zwölf Monate, danach laufend die neuen. Sie sagt dir, ob und in welcher Gewinnklasse etwas dabei ist. Die Texterkennung läuft auf dem Gerät, dort liegen auch deine Scheine.",

    mehrKnopf: "Alles über ScheinBar"
  },

  ablesbar: {
    zaehlerwerkStand: "Zählerstand",
    zaehlerwerkVerbrauch: "Verbrauch im Monat",
    zaehlerwerkVormonat: "Stand im Vormonat",
    zaehlerwerkSaldo: "Gegen die Abschläge",
    zaehlerwerkBereich: "Bereich wählen",
    zaehlerwerkGas: "Gas",
    zaehlerwerkWasser: "Wasser",
    zaehlerwerkStrom: "Strom",
    zaehlerwerkVorlesen: "{bereich}: Zählerstand {stand}, Verbrauch im Monat {verbrauch}.",

    karteKurz: "Ablesen, fotografieren, abrechnen",
    statusPille: "Im Test — Testfassung außerhalb der Stores",
    untertitel: "Zählerstände ablesen, Betriebskosten prüfen",
    claim: "Ablesen. Abrechnen. Fertig.",
    claimZwei: "Einmal im Monat jeden Zähler fotografieren — den Rest rechnet die App.",
    positionierung: "Am Monatsende ein Foto je Zähler — Gas, Wasser, Strom. Die App liest die Ziffern, rechnet den Verbrauch je Monat und je Abrechnungsperiode und stellt die Kosten den gezahlten Abschlägen gegenüber. So steht jederzeit da, ob eine Nachzahlung oder ein Guthaben aufläuft.",
    mehrKnopf: "Alles über AblesBar"
  },

  empire: {
    zaehlung: "Eingestelltes Projekt",
    laufEpoche: "Epoche {n} von {von}",
    laufTruppen: "Neu ausgebildet",
    laufRohstoffe: "Rohstoffe",
    laufWahl: "Epoche wählen",
    laufFuss: "Tippe eine Epoche an, um sie dir anzusehen.",
    laufStoffe: ["Nahrung", "Holz", "Stein", "Gold", "Öl", "Daten"],
    epochen: [
      { name: "Stammeszeit", truppen: "Keulenkrieger · Speerträger · Schleuderer" },
      { name: "Antike", truppen: "Schildkämpfer · Bogenschütze · Schwerer Reiter" },
      { name: "Mittelalter", truppen: "Waffenknecht · Armbrustschütze · Ritter" },
      { name: "Renaissance", truppen: "Musketier · Pikenier-Regiment · Kürassier" },
      { name: "Industriezeitalter", truppen: "Linieninfanterie · Feldgeschütz · Kampfpanzer" },
      { name: "Maschinen- und Atomzeitalter", truppen: "Soldat · Jagdflugzeug · Flak" },
      { name: "Informations- und KI-Zeitalter", truppen: "Moderne Infanterie · Kampfdrohne · Vernetzter Kampfpanzer" },
      { name: "Zukunftszeitalter", truppen: "Exo-Soldat · Schwebepanzer · Energiewaffen-Plattform" }
    ],

    karteKurz: "Ein Reich durch acht Epochen führen",
    statusPille: "Gescheitert — Entwicklung eingestellt",
    untertitel: "Echtzeitstrategie für den PC",
    claim: "Eine Welt. Acht Epochen.",
    claimZwei: "Deine Strategie.",
    positionierung: "Ein Echtzeit-Strategiespiel für Windows: Du führst ein Volk von der Stammeszeit bis ins Zukunftszeitalter. Allein gegen den Computer oder mit bis zu drei Mitspielern, ohne Anmeldung.",
    mehrKnopf: "Alles über PROJECT EMPIRE"
  },

  grow: {
    karteKurz: "Anbau-Tagebuch und Lernhilfe",
    statusPille: "Im Test — in keinem Store",
    untertitel: "Anbau-Tagebuch und Lernhilfe für Erwachsene",
    claim: "Festhalten. Planen. Lernen.",
    claimZwei: "Nur für Erwachsene, im Rahmen der geltenden Gesetze.",
    positionierung: "Ein Anbau-Tagebuch mit Planung und Lernteil für Erwachsene, im Rahmen der geltenden Gesetze. Profil und Daten liegen auf dem Gerät, ein Online-Konto gibt es nicht.",
    mehrKnopf: "Alles über Grow All-In-One"
  },

  scorewerk: {
    karteKurz: "Aktien nach Punkteregeln bewerten",
    stufe: "Private Nutzung",
    statusPille: "Private Nutzung — kein Download",
    untertitel: "Private Nutzung: Aktien und Depot nach festen Regeln",
    claim: "Punkte statt Bauchgefühl.",
    claimZwei: "Ein privates Werkzeug, das nur ich nutze.",
    positionierung: "Bewertet Aktien mit drei Regelwerken, erkennt Zonen und Flaggen im Chart und zeigt das eigene Depot in 3D-Diagrammen. Am PC und als App auf dem Handy, nur für die private Nutzung.",
    mehrKnopf: "Alles über ScoreWerk"
  },

  topfteig: {
    karteKurz: "Backbuch, Kochbuch und eine App für beide",
    finderKurz: "Das große Back- & Konditorbuch, Das große Kochbuch und die App",
    statusPille: "Nur für den privaten Gebrauch — nicht im Handel",
    untertitel: "Zwei Rezeptbücher und eine App für Android",
    claim: "Was kommt heute auf den Tisch?",
    claimZwei: "Gebacken oder gekocht: In der App steht alles zusammen.",
    positionierung: "Zu Topf\u00a0&\u00a0Teig gehören zwei Rezeptbücher in A4 und eine App. Die App enthält beide Bücher zusammen: {app.rezepte} Rezepte und Grundrezepte, davon {app.ab18} erst nach Altersbestätigung, mit einer Suche und einer Einkaufsliste. Nur für den privaten Gebrauch, nicht im Handel.",
    mehrKnopf: "Alles über Topf\u00a0&\u00a0Teig",
    wechselName: "Topf & Teig und seine Bücher",
    kurzBack: "Backbuch",
    kurzKoch: "Kochbuch",
    buch1: "Buch 1",
    buch2: "Buch 2",
    teile: [
      { seite: "backbuch.html", name: "Das große Back- & Konditorbuch" },
      { seite: "kochbuch.html", name: "Das große Kochbuch" }
    ]
  },

  backbuch: {
    statusPille: "Nur für den privaten Gebrauch — nicht im Handel",
    untertitel: "Rezeptbuch in A4 für Kuchen, Torten, Gebäck und Brot",
    claim: "Links die Zutaten, rechts die Schritte.",
    claimZwei: "Ein Rezept, eine Doppelseite.",
    positionierung: "Ein Backbuch in A4 mit {backbuch.rezepte} Rezepten und Grundzubereitungen auf {backbuch.seiten} Seiten: Kuchen, Torten, Weihnachtsgebäck, Kekse, Brot, Cremes und Waffeln. Nur für den privaten Gebrauch, nicht im Handel."
  },

  kochbuch: {
    statusPille: "Nur für den privaten Gebrauch — nicht im Handel",
    untertitel: "Rezeptbuch in A4 mit {kochbuch.kapitel} Kapiteln",
    claim: "Was koche ich heute?",
    claimZwei: "Hier stehen {kochbuch.rezepte} Antworten.",
    positionierung: "Ein Kochbuch in A4 mit {kochbuch.rezepte} Rezepten und Grundrezepten auf {kochbuch.seiten} Seiten: Suppen, Salate, Fleisch, Geflügel, Fisch, Nudeln, Gemüse, Saucen, Festessen und Rezepte für den Kontaktgrill. Gerechnet für vier Personen, die Einkaufsliste steht beim Rezept. Nur für den privaten Gebrauch, nicht im Handel."
  },

  /* ============ LIVE — automatisch geladene Renndaten ============ */
  produkt: {
    inhaltName: "Auf dieser Seite",
    alleZeigen: "Alle {anzahl} anzeigen",
    weniger: "Weniger anzeigen"
  },

  start: {
    leitsatz: "Von der ersten Idee bis in Google Play und den App Store. Ohne Team, ohne Agentur, ohne Buzzwords.",
    karussellName: "Die Produkte als Karussell",
    karussellLinks: "Nach links drehen",
    karussellRechts: "Nach rechts drehen",
    karussellWahl: "Produkt nach vorn holen",
    karussellStand: "{name} vorn — {nr} von {anzahl}",
    karussellOhneZahl: "{name} vorn — gescheitert, nicht mitgezählt",
    finderTitel: "Was möchtest du machen?",
    finderName: "Produkte nach Zweck filtern",
    gruppen: { alle: "Alles zeigen", freunde: "Mit Freunden", sport: "Sport", spielen: "Spielen", alltag: "Alltag ordnen", backen: "Kochen & Backen", windows: "Windows" },
    vergleichenMit: "Vergleichen mit",
    vergleichWahl: "Produkt wählen",
    bildZeigen: "Bild {nr} zeigen",
    aufnahme: "{name}: Aufnahme aus dem Programm",
    filterLive: "Erhältlich",
    filterTest: "Im Test",
    filterBau: "In Arbeit",
    filterPrivat: "Privat",
    filterGescheitert: "Gescheitert",
    stempel: "Gescheitert",
    wegWindows: "Download für Windows · {groesse}"
  },

  live: {
    naechstesTitel: "Das nächste Rennen",
    lauf: "Lauf",
    von: "von",
    pauseTitel: "Winterpause — das letzte Rennen der Saison",
    datum: "Datum",
    sieger: "Sieger",
    ersteFuenf: "Die ersten Fünf",
    start: "Start",
    uhr: "Uhr",
    rest: "Noch",
    laeuft: "läuft gerade",
    tag: "Tag",
    tage: "Tage",
    quelle: "Automatisch geladen — dieselbe öffentliche Quelle, aus der sich auch die App versorgt. Kalender, Ergebnisse und Countdown aktualisieren sich von selbst."
  },

  /* ====================== TESTFASSUNG ================================= */
  testapk: {
    knopf: "APK testen",
    hilfe: "So geht’s",
    titel: "Testfassung ausprobieren",
    kurz: "Testen",
    satz: "Jeder kann mitmachen: laden, installieren, ausprobieren.",
    schritte: [
      { titel: "APK laden", text: "Tippe am besten gleich auf dem Android-Handy auf „APK testen“." },
      { titel: "Installation erlauben", text: "Android fragt einmal, ob dein Browser Apps installieren darf. Danach kannst du die Erlaubnis wieder abschalten." },
      { titel: "Ausprobieren und melden", text: "Sag mir, was hakt oder fehlt. Die Mailadresse steht auf der Startseite unter „Kontakt“." }
    ],
    fassung: "Fassung", groesse: "Größe", geraet: "Gerät", pruefsumme: "Prüfsumme (SHA-256)",
    hinweis: "Eine Testfassung kann Fehler haben, deshalb nichts Wichtiges nur darin aufbewahren. Käufe sind darin nicht möglich. Für einen späteren Wechsel zur Store-Fassung musst du die Testfassung vielleicht erst deinstallieren; dabei gehen die Daten der App auf dem Gerät verloren.",
    updateSelbst: "Neue Testfassungen findet die App selbst, sobald du in ihr nach Updates suchst.",
    updateHier: "Neue Testfassungen gibt es hier auf der Seite; einfach laden und über die alte installieren."
  },

  /* ====================== AKTIONEN / STORE ============================ */
  aktion: {
    androidUnter: "Google Play",
    appleUnter: "App Store",
    webseiteKnopf: "Website",
    zurWebseite: "Zur App-Webseite ↗",
    standTest: "im Test",
    standPruefung: "in Prüfung",
    standSpaeter: "kommt später"
  },

  /* ====================== ÜBER DEN ENTWICKLER ========================= */
  ueber: {
    kennung: "Über mich",
    titel: "Ein Mensch, ein Studio",
    text: "Ich bin aus Nordfriesland und arbeite allein. Kein Team, kein Büro, kein Investor. Was ich habe, ist eine klare Vorstellung davon, wie eine App sich anfühlen soll — und KI als Werkzeugkasten, der mir die Arbeit abnimmt, für die früher fünf Leute nötig waren.",

    ablaufTitel: "Wie ein Projekt entsteht",
    ablauf: [
      { nr: "01", titel: "Idee", text: "Meist ein Ärgernis aus dem Alltag. Instinct Scoring entstand, weil der Papierzettel im Regen aufweicht." },
      { nr: "02", titel: "Spezifikation", text: "Alles wird aufgeschrieben, bevor eine Zeile Code entsteht. Was die App NICHT kann, steht genauso drin." },
      { nr: "03", titel: "Bau", text: "Flutter für alles, was auf Android und iPhone gleich aussehen soll, Kotlin dort, wo es näher ans Gerät geht. KI schreibt mit, ich entscheide." },
      { nr: "04", titel: "Test", text: "Auf echten Geräten, draußen, mit Handschuh. Was am Schreibtisch gut aussieht, versagt oft im Wald." },
      { nr: "05", titel: "Store", text: "Google Play und App Store, beide Prüfungen, alle Formulare. Der langweiligste und lehrreichste Teil." }
    ],

    zahlen: [
      { zahl: "14", text: "Projekte" },
      { zahl: "2", text: "Stores" },
      { zahl: "16", text: "Sprachen" }
    ]
  },

  /* ====================== VERGLEICH & FRAGEN ========================= */
  vergleich: {
    kennung: "Auf einen Blick",
    titel: "Welche App ist für dich?",
    tabelleName: "Vergleich der Produkte, waagerecht scrollbar",
    text: "Zehn Projekte, zehn völlig verschiedene Zwecke — drei zu haben, sechs im Test, eins noch im Bau. Dazu steht das gescheiterte PROJECT EMPIRE in der Tabelle. Was sie verbindet: Ihr Kern läuft ohne Netz, sie werten dich nicht aus, und ein Konto bei uns gibt es nicht — Profile wie bei FaNiCa Fun liegen auf dem Gerät. An mich geht nur, was du selbst auslöst: eine Rückmeldung, eine Diagnose oder bei FaNiCa Fun die E-Mail-Adressen für Codes und Einladungen. Die Instinct Familie steht hier nicht mit drin — sie ist keine einzelne App, sondern zehn, und außer Instinct Scoring ist noch keine davon zu haben. Grow All-In-One fehlt in der Tabelle ebenfalls; es ist eine Testfassung für Erwachsene, mit Profil und Daten auf dem Gerät. ScoreWerk steht auch nicht drin: Es ist nur für die private Nutzung gebaut. Auch Topf\u00a0&\u00a0Teig mit Backbuch, Kochbuch und App ist nur für den privaten Gebrauch und fehlt deshalb hier.",
    spalten: ["", "FaNiCa Fun", "Instinct Scoring", "NeonPunkt", "SetUp­Leiste", "Campus Clash", "YourFilm", "ZeitAnker", "Tankspur", "ScheinBar", "AblesBar", "PROJECT EMPIRE"],
    zeilen: [
      { name: "Wofür",        werte: ["Mit Freunden tippen", "Bogensport dokumentieren", "Nichts. Genau das ist der Reiz.", "Sehen, was der Rechner gerade tut", "Endlos aufsteigen im Schulspiel", "Filmsammlung ordnen und bewerten", "Eigene Arbeitszeit erfassen", "Spritkosten im Blick behalten", "Spielscheine prüfen und auswerten", "Zählerstände ablesen, Nebenkosten prüfen", "Ein Reich durch acht Epochen führen"] },
      { name: "Stand",        werte: ["Live in beiden Stores", "Im App Store · Play im Test", "Im Store-Test", "Fertig zum Download", "In Arbeit", "Im Test · noch nicht im Store", "Im Test · noch nicht im Store", "Im Test · noch nicht im Store", "Testfassung außerhalb der Stores", "Testfassung außerhalb der Stores", "Gescheitert · eingestellt"] },
      { name: "Allein oder zu mehreren", werte: ["Beides — allein oder in der Gruppe", "Beides", "Allein", "Allein", "Beides — mit Freunden & Allianz", "Beides — mit Freunden & Ausleihe", "Allein", "Allein", "Allein", "Allein", "Beides — bis zu vier Spieler"] },
      { name: "Internet nötig", werte: ["Nur für Anmeldecode, Renndaten, Abgleich", "Nur für Turniere, Parcours-Suche, Updates", "Nur für den Premium-Kauf", "Nur für Ping und Leitungs­messung", "Nur für Freunde, Allianz und Updates", "Nur für Filmdaten, Freunde und Updates", "Nur für den Premium-Kauf", "Nur für die Update-Prüfung", "Nur für Ziehungen, Abo und Update-Prüfung", "Nur für die Update-Prüfung", "Nur fürs Spiel übers Internet"] },
      { name: "Profil nötig",  werte: ["Ja — einmal anlegen", "Nein", "Nein", "Nein", "Nein", "Nein", "Nein", "Profil oder Gast — beides geht", "Nein — freiwillig", "Konto oder Gast — beides geht", "Nein"] },
      { name: "Umfang",        werte: ["über 20 Ansichten", "23 Bildschirme", "1 Bildschirm", "11 Messwerte", "11 Bereiche · 27 Fächer", "26 Bildschirme", "14 Bildschirme", "5 Reiter · 8 Auswertungen", "12 Bildschirme · 3 Spiele", "23 Bildschirme", "8 Epochen · 2 Völker spielbar"] },
      { name: "Sprachen",      werte: ["13", "2", "16", "1", "1", "2", "1", "2", "2", "2", "1"] },
      { name: "Kostenlos nutzbar", werte: ["Tippen — aktuelles und letztes Rennen", "Runden schießen & werten", "500 Klicks je Runde", "Alles — das ganze Programm", "Alles — es gibt noch nichts zu kaufen", "Bis 40 Exemplare", "Stempeln, Zeitkonto, Tag bis Monat", "Alles — die ganze App", "10 Scheine · letzte 10 Ziehungen", "Alles — es gibt noch nichts zu kaufen", "Nicht erhältlich"] },
      { name: "Premium ab",    werte: ["1,99 € / 4 Wochen", "1,99 € / Monat — Plus 2,99 €", "0,49 € / 4 Wochen", "—", "noch offen", "0,99 € / 4 Wochen", "0,49 € / 4 Wochen", "—", "0,49 € / 4 Wochen", "noch offen", "—"] },
      { name: "Plattform",     werte: ["Android · iOS", "Android · iOS", "Android · iPhone später", "Windows", "Android · iOS geplant", "Android · iOS vorbereitet", "Android · iOS", "Android · iPhone geplant", "Android", "Android", "Windows"] }
    ],
    fuss: "Preise gelten für die Apps mit Premium. Instinct Scoring, NeonPunkt und ScheinBar lassen sich in der App sieben Tage kostenlos testen, diese Probe endet von selbst. Bei ZeitAnker sind die ersten sieben Tage des Abos kostenlos; wer nicht spätestens 24 Stunden vor Ablauf im Store kündigt, zahlt danach. FaNiCa Fun hat keine Probezeit, bei YourFilm sind stattdessen 40 Exemplare frei. Noch in keinem Store zu kaufen sind die Abos von NeonPunkt (bei Google Play erst im Test), YourFilm, ZeitAnker und ScheinBar. Die SetUpLeiste ist ganz kostenlos; bei Campus Clash und AblesBar steht noch nicht fest, ob und was etwas kosten wird. PROJECT EMPIRE ist gescheitert und eingestellt."
  },

  fragen: {
    kennung: "Häufige Fragen",
    titel: "Was oft gefragt wird",
    liste: [
      { f: "Brauche ich für die Apps ein Konto?",
        a: "Bei den meisten nicht — du installierst und legst los. Ein Profil brauchen nur FaNiCa Fun (mehrere Leute tippen in derselben Runde) und Grow All-In-One (für Pflanzen, Zelt und Auswertung). Tankspur und AblesBar bieten eins an, damit mehrere Fahrer oder Haushalte auf einem Gerät getrennte Daten haben — beide gehen auch ohne Profil. Bei ScheinBar ist das Profil freiwillig und trennt keine Daten. Diese Profile liegen auf dem Gerät, nicht bei uns." },
      { f: "Funktionieren die Apps ohne Internet?",
        a: "Der Kern jeder App läuft ohne Verbindung, und alle Daten liegen auf dem Gerät. Netz braucht nur, was von außen kommt: die Rennergebnisse, der Abgleich mit den Mitspielern und beim Anlegen des Profils der Bestätigungscode bei FaNiCa Fun, Turniere und Parcours-Suche bei Instinct Scoring, Freunde und Allianz bei Campus Clash, die Filmdaten und der Freunde-Abgleich bei YourFilm, das Nachladen der Ziehungen bei ScheinBar, das Wetter in der Instinct Familie, Kurse und Kennzahlen bei ScoreWerk sowie Ping und Leitungsmessung bei der SetUpLeiste. ZeitAnker und NeonPunkt brauchen Netz nur für das Premium-Abo im Store. Campus Clash, YourFilm, Tankspur, ScheinBar und AblesBar fragen in der Testfassung außerdem auf Knopfdruck nach Updates. Grow All-In-One braucht Netz nur für die freiwillige Bildanalyse und die Update-Prüfung." },
      { f: "Was passiert mit meinen Daten?",
        a: "Sie liegen auf deinem Gerät. Keine der Apps hat Werbung oder eigene Analyse-Werkzeuge, und Daten werden nicht verkauft — Einnahmen kommen ausschließlich aus Käufen in den Apps: den Abos und bei FaNiCa Fun einem freiwilligen Trinkgeld. Das Wichtigste, was doch hinausgeht: FaNiCa Fun, Campus Clash und YourFilm gleichen Tipprunden, Freunde und Allianzen über die Weiterleitungs-Server ntfy.sh und ntfy.envs.net ab; YourFilm schickt dafür einen Auszug deiner Sammlung dorthin, aber nur, wenn du Freunde verbunden hast. Campus Clash meldet Spielername und Spielstand dorthin, ohne dass du Freunde hast. FaNiCa Fun schickt außerdem deine E-Mail-Adresse für Bestätigungs- und Passwort-Codes an meinen Mail-Dienst bei Google (Apps Script), bei Einladungen auch die Adresse des Eingeladenen; Rückmeldungen kommen per Mail und über ntfy bei mir an, die Diagnose auf Knopfdruck über ntfy. Die Parcours-Suche von Instinct Scoring schickt die Postleitzahl an Nominatim und die Koordinaten an Overpass (beides Dienste für OpenStreetMap-Daten). Die Instinct Familie schickt für das Wetter die Koordinaten des gewählten Orts und den Suchtext an Open-Meteo, eine Postleitzahl an zippopotam.us. YourFilm fragt außerdem Barcodes bei UPCitemdb und Filmtitel bei Wikidata und Cinemeta ab. Die SetUpLeiste fragt für ihre Ping-Anzeige laufend 1.1.1.1 bei Cloudflare an und lädt für die Leitungsmessung nur auf Knopfdruck Testdaten von dort. Grow All-In-One schickt Fotos und die Angaben zum Durchgang nur, wenn du die freiwillige Bildanalyse einrichtest: mit eigenem Schlüssel an Anthropic oder an deinen eigenen Rechner. Wo die Kamera Text oder Codes liest — Campus Clash, YourFilm, Tankspur, ScheinBar und AblesBar —, sendet eine mitgelieferte Komponente aus Googles ML Kit technische Nutzungsdaten an Google. Die Android-Sicherung (in deinem Google-Konto, sofern eingeschaltet, und beim Umzug auf ein neues Gerät) nimmt die Daten von FaNiCa Fun, Instinct Scoring, der Instinct Familie, ZeitAnker, Tankspur, ScheinBar, AblesBar und Grow All-In-One mit, bei NeonPunkt Spielstand, Kauf- und Probestand und Sprache; Campus Clash und YourFilm sind davon ausgenommen. Alles Weitere steht in der Datenschutzerklärung jeder App.",
        l: "Datenschutz und die Erklärungen aller Apps" },
      { f: "Was kostet mich das?",
        a: "Jede App ist kostenlos nutzbar. Premium schaltet Zusatzfunktionen frei und beginnt bei 0,49 € je vier Wochen. Instinct Scoring, NeonPunkt und ScheinBar kannst du in der App sieben Tage kostenlos testen; diese Probe endet von selbst, kündigen musst du nichts. ZeitAnker startet das Abo mit sieben kostenlosen Tagen: Es verlängert sich danach kostenpflichtig, wenn du nicht spätestens 24 Stunden vor Ablauf im Store kündigst. Dasselbe gilt für jede Probezeit, die der Store beim Abschluss eines Abos anbietet. FaNiCa Fun hat keine Probezeit. Die SetUpLeiste kostet gar nichts, YourFilm ist bis 40 Exemplare kostenlos, und bei Campus Clash und AblesBar steht noch nicht fest, ob und was etwas kosten wird. PROJECT EMPIRE ist gescheitert und eingestellt." },
      { f: "Verliere ich meine Daten, wenn ich nicht bezahle?",
        a: "Nein. Ohne Abo werden nur Funktionen gesperrt, nichts gelöscht. Bei NeonPunkt pausiert das Spiel nach 500 Klicks — Zähler und Bestenlisten bleiben erhalten." },
      { f: "Wer steckt hinter den Apps?",
        a: "Ich, Falk Carstensen. Keine Firma, kein Team, kein Investor. Wenn du eine Mail schreibst, lese und beantworte ich sie selbst." },
      { f: "Kann ich meine Daten mitnehmen?",
        a: "Bei mehreren Apps ja. Instinct Scoring sichert Runden, Schützen, Parcours, Ausrüstung, Gruppen, Turniere und Zielfotos in einer Datei, dazu CSV-Export und Rundenberichte als PDF; ein Backup wird vor dem Einspielen geprüft. FaNiCa Fun, YourFilm, ZeitAnker, AblesBar und ScheinBar legen eine Sicherungsdatei an und spielen sie wieder ein, Campus Clash sichert den Spielstand als Text, Tankspur teilt die Tankungen als CSV." },
      { f: "Kommen noch Updates?",
        a: "Ja, die Apps werden weiterentwickelt; nur PROJECT EMPIRE ist eingestellt. Updates laufen über den Store, aus dem du die App installiert hast; Campus Clash, YourFilm, Tankspur, ScheinBar und AblesBar prüfen in ihrer Testfassung außerhalb der Stores auf Knopfdruck selbst, ob es eine neue Fassung gibt. Für NeonPunkt und ZeitAnker liegt die neueste Testfassung auf ihrer Seite." }
    ]
  },

  /* ====================== KONTAKT & FUSS ============================== */
  kontakt: {
    titel: "Schreib mir",
    text: "Fragen zu einer App, ein Fehler gefunden, eine Idee? Ich lese jede Mail selbst — es gibt ja niemand anderen.",
    knopf: "fanicafuntipp@gmail.com",

    /* --- Aufklappbarer Kontaktbereich (Falk 30.07.) --- */
    klappTitel: "Nachricht schreiben",
    klappText: "Wähle ein Thema, trag deinen Namen und deine E-Mail ein und schreib, worum es geht. Beim Absenden öffnet sich dein E-Mail-Programm mit der fertigen Nachricht — du musst sie nur noch abschicken.",

    /* --- Formularfelder --- */
    formThema: "Worum geht es?",
    formThemen: [
      "Fehler in einer App",
      "Wunsch für eine Funktion",
      "Frage zum Abo",
      "Frage zu einer App",
      "Etwas anderes"
    ],
    formName: "Dein Name",
    formNamePlatz: "Vorname genügt",
    formMail: "Deine E-Mail",
    formMailPlatz: "damit ich antworten kann",
    formText: "Deine Nachricht",
    formTextPlatz: "Schreib einfach los …",
    formKnopf: "Nachricht schreiben",
    formHinweis: "Es öffnet sich dein E-Mail-Programm mit allem schon eingetragen. Nichts wird von dieser Seite aus verschickt oder gespeichert.",
    formFehlt: "Bitte fülle Thema, Name und Nachricht aus.",
    formZuLang: "Die Nachricht ist zu lang für dein E-Mail-Programm. Kürze sie bitte oder schreib direkt an die Adresse oben.",
    wobei: [
      { was: "Fehler gefunden", text: "Schreib mir, welche App, welches Gerät und was passiert ist. Ein Screenshot hilft sehr." },
      { was: "Funktion gewünscht", text: "Sag mir, was dir fehlt und warum. Vieles ist schneller gebaut, als man denkt." },
      { was: "Frage zum Abo", text: "Abos laufen über Google Play bzw. den App Store — kündigen kannst du dort jederzeit selbst." },
      { was: "Etwas anderes", text: "Auch gut. Ich freue mich über jede Rückmeldung." }
    ],
    antwortzeit: "Ich bin kein Support-Team, sondern eine Person — an Wochenenden kann es also mal einen Tag dauern."
  },

  fuss: {
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    bildquellen: "Bildquellen",
    kooperation: "Instinct Scoring ist eine Kooperation mit Bogensport Instinct.",
    kein: "Diese Seite setzt keine Cookies und misst nichts. Verbindung nach außen gibt es nur auf der FaNiCa-Fun-Seite: die öffentlichen Renndaten.",
    zurueck: "Nach oben",
    rechtliches: "Rechtliches"
  },

  startseiteKurz: "← Startseite",
  startseiteFuss: "Startseite"
},

/* ---------------------------------------------------------- ENGLISCH
   Gerüst steht — zum Übersetzen einfach die Werte füllen.
   Solange 'en' unvollständig ist, greift automatisch 'de'.       */
en: {

  meta: {
    kapitelWort: "Chapter",
    titel: "FaNiCa — Falk Carstensen · Apps from a one-man studio",
    beschreibung: "Fourteen projects from a one-man media studio, plus one that failed: FaNiCa Fun, Instinct Scoring, NeonPunkt, the SetUpLeiste for Windows, plus Campus Clash, YourFilm, ZeitAnker, Tankspur, ScheinBar, AblesBar, the Instinct family, Grow All-In-One, the private share program ScoreWerk and Topf & Teig with a baking book, a cookbook and an app. The PC strategy game PROJECT EMPIRE has been discontinued.",
    sprachknopf: "DE",
    sprachtitel: "Auf Deutsch umschalten"
  },

  nav: {
    menue: "Menu",
    apps: "The apps",
    vergleich: "Compare",
    ueber: "About me",
    kontakt: "Contact",
    sprung: "Skip to content",
    name: "Main navigation"
  },

  hero: {
    augenbraue: "One-man media studio",
    ort: "Northern Germany",
    karussellHinweis: "Swipe or use the arrows to turn the carousel — tap to open a product."
  },

  /* ====================== CHAPTER 1 — INSTINCT SCORING ================ */
  instinct: {
    untertitel: "The scoring app for archery",
    karteKurz: "Scoring rounds on 3D and field courses",
    statusPille: "On the App Store · Play in testing",
    kooperation: "by Bogensport Instinct · in cooperation with FaNiCa Fun",
    claimDeutsch: "Your course. Your performance. Your progress.",
    positionierung: "The scoring app for traditional and instinctive archery on 3D and field courses. It replaces the paper scorecard. Scoring works without internet. It doesn't judge and it doesn't correct — it records.",

    scheibeSpalte: "Zone",
    scheibeFussnote: "First-arrow values in the app. “Leisure 3D” is a club variant and also has 20, 14 and 8 points; WA 3D also has 5.",
    scheibeZonen: [
      { name: "Spot", farbe: "#A7BC55",
        punkte: { "IFAA Hunter": 20, "IFAA Animal": 20, "Target face": 5, "WA 3D": 11, "Leisure 3D": 18 } },
      { name: "Kill", farbe: "#8DA046",
        punkte: { "IFAA Hunter": 16, "IFAA Animal": 16, "Target face": 4, "WA 3D": 10, "Leisure 3D": 16 } },
      { name: "Body", farbe: "#5E6B33",
        punkte: { "IFAA Hunter": 12, "IFAA Animal": 12, "Target face": 3, "WA 3D": 8, "Leisure 3D": 10 } },
      { name: "Miss", farbe: "#2A2E24",
        punkte: { "IFAA Hunter": 0, "IFAA Animal": 0, "Target face": 0, "WA 3D": 0, "Leisure 3D": 0 } }
    ],
    scheibeSysteme: ["IFAA Hunter", "IFAA Animal", "Target face", "WA 3D", "Leisure 3D"],

    mehrKnopf: "Everything about Instinct Scoring"
  },

  /* ====================== CHAPTER 2 — FANICA FUN ====================== */
  fanica: {
    merksatzKeiner: "Across <b>{n}</b> predictions submitted, <b>not once</b> has anyone got all five places right.",
    merksatzTreffer: "Across {n} predictions, all five places came out right {t}×.",
    karteKurz: "Predict every race with friends",
    statusPille: "Live on Google Play & the App Store",
    untertitel: "The prediction game for motorsport friends",
    claim: "Predict every race.",
    claimZwei: "You only see the others afterwards.",
    positionierung: "You predict the top five of each race, from 2027 with a newer version the top ten if your group chooses — no money involved, just points, trophies and bragging rights. Play solo against your own best score, or open a private round your friends join with a code. You create a profile once; from then on every prediction counts towards your career.",

    mehrKnopf: "Everything about FaNiCa Fun",
    rundeTitel: "What it actually looks like",
    rundeQuelle: "Snapshot after race {n} of the {saison} season ({ort}, {stand}): real figures from a round, with the players’ profile names. The automatic player “Quali” is included.",

    rundeZahlen: [
      { einheit: "years",   text: "the round has been running" },
      { einheit: "picks",   text: "on single drivers" },
      { einheit: "players", text: "2026, incl. “Quali”" },
      { einheit: "point",   text: "separates first from second" }
    ],
    rundeBilanz: ["exactly right", "right driver, wrong place", "wide of the mark"],
    rundePunkte: "points",
    rundeLaeuftNoch: "as of July",
    rundeTrefferTitel: "How often do you actually get it right?",

    rundeSiegerTitel: "Five years, five stories"
  },

  /* ====================== CHAPTER 3 — NEONPUNKT ======================= */
  neonpunkt: {
    rafferStunden: "{h} hr {m} min",
    karteKurz: "One dot, 48 hours, nothing else",
    statusPille: "In store testing",
    untertitel: "The world's most minimal game",
    claim: "One dot. 48 hours.",
    claimZwei: "You can never stop it.",
    positionierung: "A neon dot grows for forty-eight hours until it fills the whole screen. Tap it and it starts small again — in the next of sixteen neon colours. You can't stop it. Only delay it.",

    rafferTitel: "48 hours in twelve seconds",
    rafferText: "This is how it really goes — just sped up. The dot grows, the clock runs along. Tap it and it starts small again in a new colour.",
    rafferKnopfStart: "▶ Play the time-lapse",
    rafferKnopfStopp: "■ Pause",
    rafferZeit: "Elapsed",
    rafferGroesse: "Size",
    rafferHinweis: "Tap the dot while it runs",
    rafferStatisch: "The dot grows steadily across 48 hours until it fills the screen.",

    spielKlicks: "Taps",
    spielFarbe: "Colour",
    spielVon: "of 16",
    spielHinweis: "Tap the dot",

    mehrKnopf: "Everything about NeonPunkt"
  },

  /* ====================== ACTIONS / STORES ============================ */
  /* ============ CHAPTER 4 — SETUPLEISTE (Windows program) ============ */
  setupleiste: {
    vorschauText: "Battery and FPS are not shown here.",
    vorschauFelder: [{ name: "PING", wert: "18 ms" }, { name: "NET ↓↑", wert: "94 / 41" }, { name: "RAM", wert: "18.4 / 32 GB" }, { name: "CPU", wert: "23 %" }, { name: "CPU-W", wert: "46 W" }, { name: "GPU", wert: "67 %" }, { name: "CLOCK", wert: "2 610 MHz" }, { name: "VRAM", wert: "7.1 / 12 GB" }, { name: "GPU-W", wert: "184 W" }, { name: "TEMP", wert: "62 / 51 °C" }, { name: "POWER", wert: "230 W · 1.84 kWh" }, { name: "UPTIME", wert: "4:12 h" }, { name: "RESOLUTION", wert: "2560×1440 · 165 Hz" }],
    karteKurz: "See what your PC is doing",
    statusPille: "Done · free Windows download",
    untertitel: "The performance bar for your screen edge",
    claim: "What your machine is doing.",
    claimZwei: "One slim line, right at the top.",
    positionierung: "No window, no program in the foreground — a slim bar along the top edge of your screen showing what is really going on: load, temperature, watts, ping, throughput, battery. It always sits centred at the top, folds away when you want it to, and quietly collects your best values.",

    mehrKnopf: "Everything about SetUpLeiste"
  },

  /* ============ CHAPTER 5 — CAMPUS CLASH (IN PROGRESS) ============ */
  campus: {
    planTitel: "Your timetable keeps running",
    planFachEins: "German",
    planFachZwei: "Chemistry",
    planFachDrei: "Weight room",
    planStufe: "Level {n}",
    planAbholen: "Done · collect",
    planStd: "{h} h {m} min",
    planMin: "{m} min {s} s",
    planSek: "{s} s",
    planFuss: "Keeps running even when the app is closed — level after level.",
    planRuhig: "Still image: state after two and a half hours away.",

    karteKurz: "Rise endlessly in the school game",
    statusPille: "In progress — built and playable",
    untertitel: "The endless school game",
    claim: "Your school days keep running.",
    claimZwei: "Even when you put the phone down.",
    positionierung: "An endless school progression game: you develop a student over the years — learning subjects, earning money with jobs, climbing level by level. Training runs on real time and keeps going while the app is closed. The single-player game runs offline, with no account and no server of our own.",

    mehrKnopf: "Everything about Campus Clash"
  },

  yourfilm: {
    scanTitel: "One number, three layers",
    scanPruefungGut: "{art} · check digit {ziffer} matches",
    scanEbeneFilm: "Film — the work",
    scanEbeneAusgabe: "Release — the edition",
    scanEbeneExemplar: "Copy — your own",
    scanScheiben: [
      {
        code: "402356712088", art: "EAN-13", format: "4K UHD",
        film: "Night Aperture", filmZusatz: "1987 · thriller · 118 min · age 16",
        ausgabe: "4K UHD Blu-ray · steelbook", ausgabeZusatz: "2 discs · Dolby Atmos · RRP €34.99",
        exemplar: "Very good · bought 12 Mar 2026", exemplarZusatz: "€24.90 paid · not watched yet",
        regal: "Living room › left cabinet › shelf 2 › slot C"
      },
      {
        code: "507103364117", art: "EAN-13", format: "Blu-ray",
        film: "The Long Haul", filmZusatz: "2004 · drama · 141 min · age 12",
        ausgabe: "Blu-ray · mediabook", ausgabeZusatz: "1 disc · DTS-HD · RRP €24.99",
        exemplar: "Good · on loan to Marek", exemplarZusatz: "due back 19 Sep 2026",
        regal: "Study › window shelf › slot 4"
      },
      {
        code: "88857420311", art: "UPC-A", format: "DVD",
        film: "Salt Wind", filmZusatz: "1996 · documentary · 92 min · age 0",
        ausgabe: "DVD · standard edition", ausgabeZusatz: "1 disc · stereo · RRP €12.99",
        exemplar: "New / sealed · favourite", exemplarZusatz: "€9.50 paid · watched 4 Aug 2026",
        regal: "Basement › film cabinet › shelf 1 › slot A"
      }
    ],
    karteKurz: "Scan and sort your film collection",
    statusPille: "In testing — not in the stores yet",
    untertitel: "Your film collection, under control",
    claim: "Scan. Shelve. Done.",
    claimZwei: "Your collection, neatly organised.",
    positionierung: "A collection app for DVDs and Blu-rays: scan the barcode and the app suggests the film, you confirm — the work, the edition, your copy. Four separate prices show what your collection cost and what it is worth today. Your collection is stored on your device, no account; an excerpt without prices, location or notes goes to public relay servers for friends.",

    mehrKnopf: "Everything about YourFilm"
  },

  zeitwissen: {
    kontoUeber: "Your time account",
    kontoLaeuft: "Clocked in",
    kontoSoll: "Target",
    kontoIst: "Actual",
    kontoOffen: "still running",
    kontoFehlt: "still to go until target",
    kontoPlus: "That is how much overtime you have built up.",
    kontoMinus: "That is how much time you still owe.",
    kontoNull: "You are exactly on target.",
    kontoHeute: "Today is still running — the target is only deducted after midnight.",
    kontoFuss: "Every finished day counts worked minus target. Until midnight, today only counts the time worked — otherwise you would start every morning in the red.",
    kontoTage: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    karteKurz: "Working hours with a running balance",
    statusPille: "In testing — not in the stores yet",
    untertitel: "Working hours that explain themselves",
    claim: "Clock in. Done.",
    claimZwei: "The app does the rest of the maths.",
    positionierung: "A working-hours app with a running balance: clock in, clock out — overtime and shortfall are tracked for you. If you want, split your time across projects and tasks and export a report as Excel, PDF or HTML at the end of the month. Entirely on your device, no account.",

    mehrKnopf: "All about ZeitAnker"
  },
  familie: {
    drehDaten: [
      { id: "weather",   zahl: 26,   von: 0,  bis: 20,  skalaVon: 0, skalaBis: 40,  einheit: "km/h" },
      { id: "range",     zahl: 54,   von: 60, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "" },
      { id: "builder",   zahl: 7.4,  von: 8,  bis: 12,  skalaVon: 6, skalaBis: 14,  einheit: "gr/lbs" },
      { id: "coach",     zahl: 140,  von: 0,  bis: 0,   einheit: "" },
      { id: "tune",      zahl: 2,    von: 0,  bis: 0,   einheit: "" },
      { id: "scoring",   zahl: 86,   von: 80, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "%" },
      { id: "pack",      zahl: 96,   von: 90, bis: 100, skalaVon: 0, skalaBis: 100, einheit: "%" },
      { id: "community", zahl: null, von: 0,  bis: 0,   einheit: "" },
      { id: "trade",     zahl: null, von: 0,  bis: 0,   einheit: "" }
    ],
    drehTitel: "The hub, live",
    drehMitte: "Hub",
    drehSammelt: "collecting",
    drehBewertet: "judging",
    drehSchickt: "advising",
    drehBand: "Target range",
    drehUrteilGut: "in range",
    drehUrteilKnapp: "borderline",
    drehUrteilRaus: "out of range",
    drehStatisch: "Wind at 26 km/h sits outside 0–20 km/h, the Eye Score at 54 out of 100. The Coach connects the two and advises for Instinct Range: leave distance estimation for another day.",
    drehWerte: [
      { id: "weather",   app: "Instinct Weather",   kurz: "Weather",   label: "Wind",             wert: "26 km/h" },
      { id: "range",     app: "Instinct Range",     kurz: "Range",     label: "Eye Score",        wert: "54 out of 100" },
      { id: "builder",   app: "Instinct Builder",   kurz: "Builder",   label: "Grain per pound",  wert: "7.4 gr/lbs" },
      { id: "coach",     app: "Instinct Coach",     kurz: "Coach",     label: "Arrows this week", wert: "140" },
      { id: "tune",      app: "Instinct Tune",      kurz: "Tune",      label: "Maintenance due",  wert: "2" },
      { id: "scoring",   app: "Instinct Scoring",   kurz: "Scoring",   label: "Hit rate",         wert: "86 %" },
      { id: "pack",      app: "Instinct Pack",      kurz: "Pack",      label: "Pack Score",       wert: "96 %" },
      { id: "community", app: "Instinct Community", kurz: "Community", label: "Next event",       wert: "in 6 days" },
      { id: "trade",     app: "Instinct Trade",     kurz: "Trade",     label: "Listings",         wert: "1" }
    ],
    drehRat: [
      { anId: "range",   stufe: "Note",   titel: "Leave distance estimation for today", grund: "At 26 km/h no estimate can tell your eye from the arrow drifting. Practise on a calm day." },
      { anId: "builder", stufe: "Urgent", titel: "Increase arrow weight",               grund: "At 7.4 gr/lbs energy stays in the limbs instead of the arrow. Heavier points are cheaper than limbs." },
      { anId: "tune",    stufe: "Urgent", titel: "Catch up on maintenance",             grund: "Two services overdue while training continues. Wear grows with every shot, not with time." }
    ],
    karteKurz: "Ten apps around archery",
    statusPille: "In progress — the apps are being built",
    untertitel: "One app becomes a family",
    claim: "Ten apps. One sport.",
    claimZwei: "Each on its own. All together.",
    positionierung: "Instinct Scoring covers one thing: scoring the round. But archery is more than that — training, arrows, weather, kit, community. That is becoming a family of standalone apps that speak the same language and can take over individual entries from each other. If all you want is scoring, you still just take Instinct Scoring.",

    apps: [
      { bild: "scoring", name: "Instinct Scoring", rolle: "The core — on the App Store", text: "Scoring rounds on 3D and field courses. The only app in the family already in a store." },
      { bild: "coach", name: "Instinct Coach", rolle: "In progress", text: "Training sessions in 13 modes, diary, mental training, challenges and progress. Volume and difficulty follow your recent sessions." },
      { bild: "builder", name: "Instinct Builder", rolle: "In progress", text: "Build arrows part by part: weight, FOC, grain per pound and spine advice, save and compare setups." },
      { bild: "tune", name: "Instinct Tune", rolle: "In progress", text: "A workshop log per bow: versioned setups, a timeline of changes, a maintenance list and photo comparison." },
      { bild: "weather", name: "Instinct Weather", rolle: "In progress", text: "A Shoot Score from 0 to 100 based on wind, gusts, rain, temperature and light, the best time of day and kit advice." },
      { bild: "pack", name: "Instinct Pack", rolle: "In progress", text: "An inventory with photos, packing lists per occasion and for several people, plus a look at what is often missing." },
      { bild: "range", name: "Instinct Range", rolle: "In progress", text: "Judging distances in ten settings and eight game modes, with an Eye Score by distance and terrain." },
      { bild: "community", name: "Instinct Community", rolle: "In progress", text: "Meant for exchange with other archers: posts, courses and dates. Currently a preview on your own device, not connected to others." },
      { bild: "trade", name: "Instinct Trade", rolle: "In progress", text: "Meant as a market for used archery gear. Currently a preview with example listings, without buying or selling." },
      { bild: "ai", name: "AI-Instinct", rolle: "In progress", text: "Expert advice on traditional archery — ask instead of search." },
      { bild: "familie", name: "Instinct Family", rolle: "The parent app", text: "Brings together what sits in the individual apps: one view of all archers, all results, how it fits together." }
    ],

    mehrKnopf: "All about the Instinct Family"
  },
  tankspur: {
    saeuleZapft: "Pump · counting",
    saeuleBetrag: "To pay",
    saeuleWaehrung: "€",
    saeuleLiter: "Litres",
    saeulePreis: "Price per litre",
    saeuleMal: "times",
    saeuleErgibt: "makes",
    saeuleGeprueft: "recalculated",
    saeuleLaeuft: "The price per litre is fixed — volume and amount count along.",
    saeuleNochmal: "Again",
    karteKurz: "What the car actually costs",
    statusPille: "In testing — not in the stores yet",
    untertitel: "What the car actually costs",
    claim: "Fill up. Type it in.",
    claimZwei: "The app does the rest of the maths.",
    positionierung: "A fuel log that thinks along: enter price per litre and litres — the app fills in the total itself. Kilometres and litres become consumption; consumption and price become cost per 100 kilometres. At the end of the year it tells you what driving really cost. Entirely on your device.",

    mehrKnopf: "All about Tankspur"
  },

  scheinbar: {
    trommelGezogen: "Drawn",
    trommelReihen: "Full lines",
    trommelVon: "{a} of {b}",
    trommelLeer: "—",
    trommelBingo: "Bingo!",
    trommelDoppelt: "Double Bingo!",
    trommelJackpot: "Jackpot!",
    trommelKnopf: "New draw",
    trommelKnopfLaeuft: "Drawing …",
    trommelText: "22 of 75 numbers come up — and the app keeps count of which of the twelve lines fills up: five across, five down, two diagonal. That is exactly the calculation behind every BINGO! ticket.",

    karteKurz: "Photograph the ticket, see the win",
    statusPille: "In testing — test build outside the stores",
    untertitel: "Photograph the ticket, see the win",
    claim: "Take a photo.",
    claimZwei: "The app does the checking.",
    positionierung: "A companion for BINGO!, Lotto 6aus49 and Eurojackpot: photograph the ticket, check the numbers, done. The app fetches the draws itself — the past twelve months on first start, the new ones from then on. It tells you whether anything came up and in which prize tier. Text recognition runs on the device, and your tickets are stored there too.",

    mehrKnopf: "All about ScheinBar"
  },

  ablesbar: {
    zaehlerwerkStand: "Meter reading",
    zaehlerwerkVerbrauch: "Consumption this month",
    zaehlerwerkVormonat: "Last month's reading",
    zaehlerwerkSaldo: "Against the instalments",
    zaehlerwerkBereich: "Choose area",
    zaehlerwerkGas: "Gas",
    zaehlerwerkWasser: "Water",
    zaehlerwerkStrom: "Electricity",
    zaehlerwerkVorlesen: "{bereich}: meter reading {stand}, consumption this month {verbrauch}.",

    karteKurz: "Read, photograph, settle up",
    statusPille: "In testing — test build outside the stores",
    untertitel: "Read your meters, check your utility bill",
    claim: "Read it. Settle it. Done.",
    claimZwei: "Photograph each meter once a month — the app works out the rest.",
    positionierung: "One photo per meter at the end of the month — gas, water, electricity. The app reads the digits, works out consumption per month and per billing period, and sets the costs against the instalments you have paid. So you always know whether a top-up payment or a refund is building up.",
    mehrKnopf: "All about AblesBar"
  },

  empire: {
    zaehlung: "Discontinued project",
    laufEpoche: "Era {n} of {von}",
    laufTruppen: "Newly trained",
    laufRohstoffe: "Resources",
    laufWahl: "Choose an era",
    laufFuss: "Tap an era to take a look.",
    laufStoffe: ["Food", "Wood", "Stone", "Gold", "Oil", "Data"],
    epochen: [
      { name: "Tribal Age", truppen: "Club warrior · Spearman · Slinger" },
      { name: "Antiquity", truppen: "Shield fighter · Archer · Heavy rider" },
      { name: "Middle Ages", truppen: "Man-at-arms · Crossbowman · Knight" },
      { name: "Renaissance", truppen: "Musketeer · Pike regiment · Cuirassier" },
      { name: "Industrial Age", truppen: "Line infantry · Field gun · Battle tank" },
      { name: "Machine and Atomic Age", truppen: "Soldier · Fighter plane · Flak" },
      { name: "Information and AI Age", truppen: "Modern infantry · Combat drone · Networked battle tank" },
      { name: "Future Age", truppen: "Exo soldier · Hover tank · Energy weapon platform" }
    ],

    karteKurz: "Lead an empire through eight eras",
    statusPille: "Failed — development discontinued",
    untertitel: "Real-time strategy for the PC",
    claim: "One world. Eight eras.",
    claimZwei: "Your strategy.",
    positionierung: "Real-time strategy for Windows: lead a nation from the Tribal Age to the Future Age, alone against the computer or with up to three others. No sign-up.",
    mehrKnopf: "All about PROJECT EMPIRE"
  },

  grow: {
    karteKurz: "Growing diary and learning aid",
    statusPille: "In testing — in no store",
    untertitel: "Growing diary and learning aid for adults",
    claim: "Record. Plan. Learn.",
    claimZwei: "Adults only, within the applicable laws.",
    positionierung: "A growing diary with planning and a learning section for adults, within the applicable laws. Profile and data are kept on the device; there is no online account.",
    mehrKnopf: "All about Grow All-In-One"
  },

  scorewerk: {
    karteKurz: "Rating shares by point rules",
    stufe: "Private use",
    statusPille: "Private use — no download",
    untertitel: "Private use: shares and portfolio by fixed rules",
    claim: "Points, not gut feeling.",
    claimZwei: "A private tool that only I use.",
    positionierung: "Rates shares with three sets of rules, detects zones and flags in the chart and shows your own portfolio in 3D charts. On the PC and as an app on the phone, for private use only.",
    mehrKnopf: "All about ScoreWerk"
  },

  topfteig: {
    karteKurz: "Baking book, cookbook and one app for both",
    finderKurz: "Das große Back- & Konditorbuch, Das große Kochbuch and the app",
    statusPille: "For private use only — not for sale",
    untertitel: "Two recipe books and an Android app, in German",
    claim: "What’s on the table today?",
    claimZwei: "Baked or cooked: the app keeps it all together.",
    positionierung: "Topf\u00a0&\u00a0Teig (“pot and dough”) is two A4 recipe books and one app. The app holds both books together: {app.rezepte} recipes and basics, {app.ab18} of them only after confirming your age, with one search and one shopping list. For private use only, not for sale.",
    mehrKnopf: "All about Topf\u00a0&\u00a0Teig",
    wechselName: "Topf & Teig and its books",
    kurzBack: "Baking",
    kurzKoch: "Cooking",
    buch1: "Book 1",
    buch2: "Book 2"
  },

  backbuch: {
    statusPille: "For private use only — not for sale",
    untertitel: "A4 recipe book for cakes, pastry and bread, in German",
    claim: "Ingredients on the left, steps on the right.",
    claimZwei: "One recipe, one double page.",
    positionierung: "An A4 baking book with {backbuch.rezepte} recipes and basic preparations on {backbuch.seiten} pages: cakes, layer cakes, Christmas baking, cookies, bread, creams and waffles. For private use only, not for sale."
  },

  kochbuch: {
    statusPille: "For private use only — not for sale",
    untertitel: "A4 recipe book with {kochbuch.kapitel} chapters, in German",
    claim: "What shall I cook today?",
    claimZwei: "Here are {kochbuch.rezepte} answers.",
    positionierung: "An A4 cookbook with {kochbuch.rezepte} recipes and basics on {kochbuch.seiten} pages: soups, salads, meat, poultry, fish, pasta, vegetables, sauces, festive meals and recipes for the contact grill. Written for four people, with a shopping list next to the recipe. For private use only, not for sale."
  },

  /* ============ LIVE — automatically loaded race data ============ */
  produkt: {
    inhaltName: "On this page",
    alleZeigen: "Show all {anzahl}",
    weniger: "Show less"
  },

  start: {
    leitsatz: "From the first idea all the way into Google Play and the App Store. No team, no agency, no buzzwords.",
    karussellName: "The products as a carousel",
    karussellLinks: "Turn left",
    karussellRechts: "Turn right",
    karussellWahl: "Bring a product to the front",
    karussellStand: "{name} in front — {nr} of {anzahl}",
    karussellOhneZahl: "{name} in front — failed, not counted",
    finderTitel: "What would you like to do?",
    finderName: "Filter products by purpose",
    gruppen: { alle: "Show all", freunde: "With friends", sport: "Sports", spielen: "Play", alltag: "Everyday life", backen: "Cooking & baking", windows: "Windows" },
    vergleichenMit: "Compare with",
    vergleichWahl: "Choose a product",
    bildZeigen: "Show picture {nr}",
    aufnahme: "{name}: screenshot of the program",
    filterLive: "Available",
    filterTest: "In testing",
    filterBau: "In progress",
    filterPrivat: "Private",
    filterGescheitert: "Failed",
    stempel: "Failed",
    wegWindows: "Windows download · {groesse}"
  },

  live: {
    naechstesTitel: "The next race",
    lauf: "Round",
    von: "of",
    pauseTitel: "Winter break — the last race of the season",
    datum: "Date",
    sieger: "Winner",
    ersteFuenf: "The top five",
    start: "Start",
    uhr: "",
    rest: "In",
    laeuft: "under way",
    tag: "day",
    tage: "days",
    quelle: "Loaded automatically — the same public source the app itself uses. Calendar, results and countdown keep themselves up to date."
  },

  testapk: {
    knopf: "Test the APK",
    hilfe: "How it works",
    titel: "Try the test build",
    kurz: "Test",
    satz: "Anyone can join in: download, install, try it out.",
    schritte: [
      { titel: "Download the APK", text: "Tap “Test the APK”, ideally right on your Android phone." },
      { titel: "Allow the installation", text: "Android asks once whether your browser may install apps. You can switch that permission off again afterwards." },
      { titel: "Try it and report back", text: "Tell me what is stuck or missing. The mail address is on the start page under “Contact”." }
    ],
    fassung: "Version", groesse: "Size", geraet: "Device", pruefsumme: "Checksum (SHA-256)",
    hinweis: "A test build can have bugs, so do not keep anything important only in there. Purchases are not possible in it. To switch to a store version later you may have to uninstall the test build first; the app’s data on the device is lost in the process.",
    updateSelbst: "The app finds new test builds itself as soon as you search for updates in it.",
    updateHier: "New test builds appear here on the page; just download and install them over the old one."
  },

  aktion: {
    androidUnter: "Google Play",
    appleUnter: "App Store",
    webseiteKnopf: "Website",
    zurWebseite: "Visit the app website ↗",
    standTest: "in testing",
    standPruefung: "in review",
    standSpaeter: "coming later"
  },

  /* ====================== COMPARISON & QUESTIONS ====================== */
  vergleich: {
    kennung: "At a glance",
    titel: "Which app is for you?",
    tabelleName: "Comparison of the products, scrolls sideways",
    text: "Ten projects, ten entirely different purposes — three available, six in testing, one still being built. The table also lists PROJECT EMPIRE, which failed. What they share: their core works offline, they don’t profile you, and there is no account with us — profiles such as in FaNiCa Fun live on the device. I only receive what you trigger yourself: feedback, diagnostics or, in FaNiCa Fun, the e-mail addresses for codes and invitations. The Instinct Family is not listed here: it is not a single app but ten, and apart from Instinct Scoring none of them is available yet. Grow All-In-One is not in the table either; it is a test build for adults, with profile and data kept on the device. ScoreWerk is not listed either: it was built for private use only. Topf\u00a0&\u00a0Teig with its baking book, cookbook and app is for private use only as well, so it isn’t listed here either.",
    spalten: ["", "FaNiCa Fun", "Instinct Scoring", "NeonPunkt", "SetUp­Leiste", "Campus Clash", "YourFilm", "ZeitAnker", "Tankspur", "ScheinBar", "AblesBar", "PROJECT EMPIRE"],
    zeilen: [
      { name: "What for",       werte: ["Predicting with friends", "Recording archery", "Nothing. That's the appeal.", "Seeing what your PC is doing", "Endless school progression", "Organise and value a film collection", "Recording your own working hours", "Keeping fuel costs in view", "Checking and analysing lottery tickets", "Reading meters, checking utility bills", "Leading an empire through eight eras"] },
      { name: "Status",         werte: ["Live in both stores", "On the App Store · Play in testing", "In store testing", "Finished, ready to download", "In progress", "In testing · not in a store yet", "In testing · not in a store yet", "In testing · not in a store yet", "Test build outside the stores", "Test build outside the stores", "Failed · discontinued"] },
      { name: "Alone or together", werte: ["Both — solo or in a group", "Both", "Alone", "Alone", "Both — friends & alliance", "Both — friends & lending", "Alone", "Alone", "Alone", "Alone", "Both — up to four players"] },
      { name: "Internet needed", werte: ["Only for sign-up code, race results, sync", "Only for tournaments, course search, updates", "Only to buy Premium", "Only for ping and the line test", "Only for friends, alliance and updates", "Only for film data, friends and updates", "Only to buy Premium", "Only for the update check", "Only for draws, subscription and update check", "Only for the update check", "Only to play over the internet"] },
      { name: "Profile needed", werte: ["Yes — created once", "No", "No", "No", "No", "No", "No", "Profile or guest — both work", "No — optional", "Account or guest — both work", "No"] },
      { name: "Size",           werte: ["over 20 views", "23 screens", "1 screen", "11 readings", "11 areas · 27 subjects", "26 screens", "14 screens", "5 tabs · 8 analyses", "12 screens · 3 games", "23 screens", "8 eras · 2 nations playable"] },
      { name: "Languages",      werte: ["13", "2", "16", "1", "1", "2", "1", "2", "2", "2", "1"] },
      { name: "Free to use",    werte: ["Predicting — current and last race", "Shooting & scoring rounds", "500 clicks per round", "Everything — the whole program", "Everything — nothing to buy yet", "Up to 40 copies", "Clocking, time account, day to month", "Everything — the whole app", "10 tickets · last 10 draws", "Everything — nothing to buy yet", "Not available"] },
      { name: "Premium from",   werte: ["€1.99 / 4 weeks", "€1.99 / month — Plus €2.99", "€0.49 / 4 weeks", "—", "not decided yet", "€0.99 / 4 weeks", "€0.49 / 4 weeks", "—", "€0.49 / 4 weeks", "not decided yet", "—"] },
      { name: "Platform",       werte: ["Android · iOS", "Android · iOS", "Android · iPhone later", "Windows", "Android · iOS planned", "Android · iOS in preparation", "Android · iOS", "Android · iPhone planned", "Android", "Android", "Windows"] }
    ],
    fuss: "Prices apply to the apps with Premium. Instinct Scoring, NeonPunkt and ScheinBar can be tried inside the app free for seven days, and that trial ends on its own. With ZeitAnker the first seven days of the subscription are free; unless you cancel in the store at least 24 hours before they end, you will be charged. FaNiCa Fun has no trial, and YourFilm is free up to 40 copies instead. The subscriptions of NeonPunkt (only in testing on Google Play so far), YourFilm, ZeitAnker and ScheinBar cannot be bought in any store yet. SetUpLeiste is entirely free; for Campus Clash and AblesBar it is not yet decided whether anything will cost money. PROJECT EMPIRE failed and has been discontinued."
  },

  fragen: {
    kennung: "Common questions",
    titel: "What people usually ask",
    liste: [
      { f: "Do I need an account for the apps?",
        a: "For most of them, no — you install them and start. A profile is only needed for FaNiCa Fun (several people predict in the same group) and Grow All-In-One (for plants, tent and evaluation). Tankspur and AblesBar offer one so that several drivers or households on one device keep their data apart — both also work without a profile. In ScheinBar the profile is optional and keeps no data apart. Those profiles live on the device, not with us." },
      { f: "Do the apps work without internet?",
        a: "The core of every app works without a connection, and all data sits on your device. A connection is only needed for what comes from outside: race results, syncing other players and the confirmation code when creating a profile in FaNiCa Fun, tournaments and the course search in Instinct Scoring, friends and alliance in Campus Clash, film data and syncing with friends in YourFilm, downloading draws in ScheinBar, the weather in the Instinct Family, prices and key figures in ScoreWerk, and ping and the line test in SetUpLeiste. ZeitAnker and NeonPunkt only need a connection for the Premium subscription in the store. Campus Clash, YourFilm, Tankspur, ScheinBar and AblesBar also check for updates in their test builds at the push of a button. Grow All-In-One only needs a connection for the optional image analysis and the update check." },
      { f: "What happens to my data?",
        a: "It is kept on your device. None of the apps has ads or analytics of its own, and no data is sold — the income comes purely from in-app purchases: the subscriptions and, in FaNiCa Fun, an optional tip. The main things that do leave the device: FaNiCa Fun, Campus Clash and YourFilm sync prediction rounds, friends and alliances via the relay servers ntfy.sh and ntfy.envs.net; YourFilm sends an excerpt of your collection there, but only once you have connected friends. Campus Clash reports your player name and progress there, even if you have no friends in the game. FaNiCa Fun also sends your e-mail address for confirmation and password codes to my mail service at Google (Apps Script), and for invitations the invitee’s address too; feedback reaches me by e-mail and via ntfy, diagnostics via ntfy at the press of a button. The course search in Instinct Scoring sends the postcode to Nominatim and the coordinates to Overpass (both services for OpenStreetMap data). For the weather, the Instinct Family sends the coordinates of the chosen place and the search text to Open-Meteo, and a postcode to zippopotam.us. YourFilm also looks up barcodes at UPCitemdb and film titles at Wikidata and Cinemeta. SetUpLeiste contacts Cloudflare’s 1.1.1.1 continuously for its ping reading and only loads test data from there for the line test at the push of a button. Grow All-In-One only sends photos and the details of the run if you set up the optional image analysis: with your own key to Anthropic, or to your own computer. Where the camera reads text or codes — Campus Clash, YourFilm, Tankspur, ScheinBar and AblesBar — a bundled component of Google’s ML Kit sends technical usage data to Google. Android’s backup (in your Google account, if switched on, and when moving to a new device) takes along the data of FaNiCa Fun, Instinct Scoring, the Instinct Family, ZeitAnker, Tankspur, ScheinBar, AblesBar and Grow All-In-One, and, for NeonPunkt, the game state, purchase and trial status and language; Campus Clash and YourFilm are excluded from it. Everything else is in each app’s privacy policy.",
        l: "Privacy and the statements of every app" },
      { f: "What does it cost me?",
        a: "Every app is free to use. Premium unlocks extra features and starts at €0.49 per four weeks. Instinct Scoring, NeonPunkt and ScheinBar can be tried inside the app free for seven days; that trial ends on its own, with nothing to cancel. ZeitAnker starts the subscription with seven free days: after that it renews at the regular price unless you cancel in the store at least 24 hours before the end. The same goes for any free trial the store offers when you take out a subscription. FaNiCa Fun has no trial. SetUpLeiste costs nothing at all, YourFilm is free up to 40 copies, and for Campus Clash and AblesBar it is not yet decided whether anything will cost money. PROJECT EMPIRE failed and has been discontinued." },
      { f: "Do I lose my data if I don't pay?",
        a: "No. Without a subscription features are locked, nothing is deleted. In NeonPunkt the game pauses after 500 taps — counters and leaderboards stay intact." },
      { f: "Who is behind the apps?",
        a: "Me, Falk Carstensen. No company, no team, no investor. If you write an email, I read and answer it myself." },
      { f: "Can I take my data with me?",
        a: "In several apps, yes. Instinct Scoring backs up rounds, archers, courses, gear, groups, tournaments and target photos in one file, plus CSV export and round reports as PDF; a backup is verified before it is restored. FaNiCa Fun, YourFilm, ZeitAnker, AblesBar and ScheinBar create a backup file and restore it, Campus Clash saves the game state as text, and Tankspur shares fill-ups as CSV." },
      { f: "Will there be more updates?",
        a: "Yes, the apps are still being developed; only PROJECT EMPIRE has been discontinued. Updates come through the store you installed the app from; in their test builds outside the stores, Campus Clash, YourFilm, Tankspur, ScheinBar and AblesBar check for a new version themselves at the push of a button. For NeonPunkt and ZeitAnker, the latest test build is on their page." }
    ]
  },

  /* ====================== ABOUT THE DEVELOPER ========================= */
  ueber: {
    kennung: "About me",
    titel: "One person, one studio",
    text: "I'm from Northern Germany and I work alone. No team, no office, no investor. What I do have is a clear idea of how an app should feel — and AI as a toolbox that takes on the work that used to need five people.",

    ablaufTitel: "How a project comes about",
    ablauf: [
      { nr: "01", titel: "Idea", text: "Usually an everyday annoyance. Instinct Scoring exists because paper scorecards go soggy in the rain." },
      { nr: "02", titel: "Specification", text: "Everything gets written down before a line of code exists. What the app will NOT do is in there too." },
      { nr: "03", titel: "Building", text: "Flutter for anything that should look the same on Android and iPhone, Kotlin where it needs to sit closer to the device. AI writes alongside me, I decide." },
      { nr: "04", titel: "Testing", text: "On real devices, outdoors, wearing a glove. What looks good at a desk often fails in the woods." },
      { nr: "05", titel: "Store", text: "Google Play and the App Store, both reviews, every form. The dullest and most instructive part." }
    ],

    zahlen: [
      { zahl: "14", text: "projects" },
      { zahl: "2", text: "stores" },
      { zahl: "16", text: "languages" }
    ]
  },

  /* ====================== CONTACT & FOOTER ============================ */
  kontakt: {
    titel: "Write to me",
    text: "Questions about an app, found a bug, got an idea? I read every email myself — there's nobody else.",
    knopf: "fanicafuntipp@gmail.com",

    klappTitel: "Write a message",
    klappText: "Pick a topic, enter your name and email and write what it's about. When you send, your email program opens with the message ready — you just hit send.",

    formThema: "What's it about?",
    formThemen: [
      "A bug in an app",
      "A feature request",
      "Question about the subscription",
      "Question about an app",
      "Something else"
    ],
    formName: "Your name",
    formNamePlatz: "first name is enough",
    formMail: "Your email",
    formMailPlatz: "so I can reply",
    formText: "Your message",
    formTextPlatz: "Just start writing …",
    formKnopf: "Write the message",
    formHinweis: "Your email program opens with everything filled in. Nothing is sent or stored from this page.",
    formFehlt: "Please fill in topic, name and message.",
    formZuLang: "The message is too long for your email program. Please shorten it or write directly to the address above.",
    wobei: [
      { was: "Found a bug", text: "Tell me which app, which device and what happened. A screenshot helps a lot." },
      { was: "Want a feature", text: "Tell me what's missing and why. Plenty of things are quicker to build than you'd think." },
      { was: "Question about the subscription", text: "Subscriptions run through Google Play or the App Store — you can cancel there yourself at any time." },
      { was: "Something else", text: "Also good. I'm glad of any feedback." }
    ],
    antwortzeit: "I'm not a support team but one person — at weekends it can take a day."
  },

  fuss: {
    impressum: "Legal notice",
    datenschutz: "Privacy",
    bildquellen: "Image credits",
    kooperation: "Instinct Scoring is a cooperation with Bogensport Instinct.",
    kein: "This site sets no cookies and measures nothing. The only outside connection is the public race data on the FaNiCa Fun page.",
    zurueck: "Back to top",
    rechtliches: "Legal"
  },

  startseiteKurz: "← Home",
  startseiteFuss: "Home"
}
};

window.zahlenEinsetzen?.(TEXTE);

/* Sprache bestimmen und Rückfall auf Deutsch, wenn eine Übersetzung fehlt. */
window.SPRACHE = (function () {
  let wahl = null;
  try { wahl = localStorage.getItem("fanica_sprache"); }
  catch (e) { wahl = (/^fanica_sprache=(en|de)$/.exec(window.name) || [])[1]; }
  return wahl === "en" ? "en" : "de";
})();

function T(pfad) {
  const teile = pfad.split(".");
  let a = TEXTE[window.SPRACHE], b = TEXTE.de;
  for (const t of teile) {
    a = (a && a[t] !== undefined) ? a[t] : undefined;
    b = (b && b[t] !== undefined) ? b[t] : undefined;
  }
  return (a !== undefined && a !== null && a !== "") ? a : b;
}
