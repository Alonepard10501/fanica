---
name: stand-entwickler-website
description: "Die eine Stand-Datei für die Entwickler-Website: aktueller Stand, geltende Regeln der Seite, echte offene Punkte."
tags: [projekt, webseite, stand]
stand: 2026-12-30
---

# STAND — Entwickler-Website

Hier steht nur, was heute gilt. Aufbau, Prüfweg, Veröffentlichen und alle Fallen stehen im
Skill `entwickler-website` (vor jeder Arbeit laden), die Lehren im Vault. Erledigtes wird
nicht hier gesammelt, sondern als Wissen abgelegt und von hier entfernt.
Projekt: Notiz `entwickler-website` im Vault. Die Notiznamen unten stehen ebenfalls dort.

## Grundsatz
Die Seite ist online und läuft. Geändert wird nur auf Falks Auftrag. Der Ordner IST das
Git-Repo; veröffentlicht wird per `git push`, GitHub Pages baut selbst neu (~1 Minute).
Geprüft wird nur über einen echten lokalen Server, nie per Datei-URL.

## Aktueller Stand

| Wo | Stand |
|---|---|
| Adresse | https://alonepard10501.github.io/fanica/ |
| Repo | `Alonepard10501/fanica`, Zweig `main`, Pages aus der Wurzel |
| Git | `origin/main` zeigt die Fassung mit vierzehn Projekten und „Topf & Teig“ als Hauptseite der beiden Bücher (mit neuem 3D-Symbol, veröffentlicht 25.12.2026) und Knöpfen „APK testen“ (26.12.2026). Die berichtigten Inhalte vom 30.12.2026 liegen als lokaler Commit bereit, noch nicht gepusht |
| Projekte | **vierzehn** Kapitel: FaNiCa Fun 01 · Instinct Scoring 02 · NeonPunkt 03 · SetUpLeiste 04 · Campus Clash 05 · YourFilm 06 · ZeitAnker 07 · Instinct Familie 08 · Tankspur 09 · ScheinBar 10 · AblesBar 11 · Grow All-In-One 12 · ScoreWerk 13 (Windows-Programm und Android-App 1.5.1, betitelt „Private Nutzung“) · Topf & Teig 14 (zwei Rezeptbücher und eine Android-App, mit den Unterseiten Backbuch und Kochbuch). Dazu **ungezählt** PROJECT EMPIRE: kein Projekt mehr, bleibt mit Seite und Stempel „Gescheitert“ sichtbar, steht überall als Letztes |
| Store-Wege (`BEZUG` in `inhalte.js`) | FaNiCa Play + Apple `live` · Instinct Apple `live`, Play `test` · NeonPunkt Play `test`, Apple `spaeter` (ruht nach Ablehnung) · SetUpLeiste GitHub-Release 1.0.0 |
| Test-APKs (`testapk` in `BEZUG`) | YourFilm 2.9.0 (Repo `yourfilm-releases`) · NeonPunkt 2.32 und ZeitAnker 1.1.0 (Releases im Repo `fanica`, bei ZeitAnker weiter unter der Kennung `zeitanker-test-1.0.0`) |
| Store-Gegenprobe 30.12.2026 | FaNiCa Play und Apple 1.210.0 · Instinct Apple 1.10.0 (seit 29.12.2026), Play 404 · NeonPunkt Play 404, Apple-Lookup `resultCount 0` · Campus Clash, YourFilm, ZeitAnker, Tankspur, ScheinBar, AblesBar in keinem Store · SetUpLeiste-Download erreichbar (2,5 MB), einziges Release `setupleiste-v1.0.0` |
| „Neu in der App“ (`daten/<app>.js`) | FaNiCa 1.210.0 · Campus Clash 4.22.0 · ScheinBar 1.0.22 · YourFilm 2.9.0 · ZeitAnker 1.1.0 · AblesBar 1.5.0 · Instinct 1.10.0 · ScoreWerk 1.5.1 · Topf & Teig 2.1.0 — `aufbau.js` zeigt höchstens fünf Punkte, DE und EN |
| Stand je Produkt | erhältlich: FaNiCa Fun, Instinct Scoring, SetUpLeiste · im Test (nicht in den Stores): NeonPunkt (Play-Test), YourFilm, ZeitAnker, Tankspur, ScheinBar, AblesBar, Grow All-In-One (Tankspur: Android im Test, iPhone geplant) · in Arbeit: Campus Clash, Instinct Familie · gescheitert (Stufe `gescheitert`, roter Stempel über Karte, Karussellkarte und Produktkopf): PROJECT EMPIRE · privat (Stufe `privat`): ScoreWerk (eigene Beschriftung `scorewerk.stufe`), Topf & Teig — steht als `data-stand` an jeder Finder-Zeile in `index.html` |

## So arbeitet die Seite heute (nicht brechen)

**Inhalt und Aufbau**
- Alle Texte DE + EN stehen in `texte.js` — nur dort Inhalte ändern, neuer Text immer in
  beiden Sprachblöcken.
- Startseite seit 23.12.2026: Hero mit Karussell → Finder „Was möchtest du machen?“ → Vergleich →
  Über mich → Fragen → Kontakt. Der Finder (`#produkte`) zeigt links die vierzehn Projekte und
  zuletzt PROJECT EMPIRE, nach
  Stand sortiert und nach Zweck filterbar, rechts die Tafel des gewählten Produkts: Aufnahmen,
  Kernsatz, Bezugswege aus `BEZUG`, Knopf mit Hover-Effekt, Werte und Vergleich mit einem zweiten
  Produkt. Bis 860 px klappt die Tafel in der Liste auf. Liste, Stand, Zweck und Tafelfarbe stehen
  in `index.html` (`data-stand`, `data-gruppen`, `--tief`), Aufnahmen und Knopf-Effekt in
  `PRODUKTE` in `start.js`, die Werte kommen aus `vergleich` in `texte.js`. Die alten Anker
  (`#fanica` …) wählen das Produkt aus; `#backbuch` und `#kochbuch` öffnen Topf & Teig (`ALTE_ANKER`).
- Bis 640 px ersetzt ein Menü-Knopf (`.kopf-menue`) die Sprungmarken im Kopf der Startseite.
- Neue Startseiten-Teile liegen in `start.css`/`start.js`, nicht in `style.css`/`app.js`.
- Kopf der Startseite seit 23.12.2026: eine Reihe aus FaNiCa-Logo, Schriftzug „STUDIO“ mit Unterzeile
  „Ein-Mann-Medienstudio · Nordfriesland“ (zusammen die H1) und Partnerlogo (~62 % Breite); bis 820 px
  stehen die Logos nebeneinander über dem Schriftzug. Der Schriftzug sind eigene Schablonenbuchstaben wie
  im Logo (Schwarz-Rot-Verlauf, weiße Kontur), als Punktlisten in `studio.js` auf
  `<canvas class="studio-wort">` gezeichnet, ohne Schein und ohne Bewegung. Hintergrund `.hero-grund`:
  Rot und Schwarz, schräg geteilt wie im Logo; die Unterseiten tragen
  denselben Hintergrund in ihrer Produktfarbe (`.seiten-grund` in `gemeinsam.css`). Canvas, weil Samsung Internet Seiten trotz `color-scheme: dark` nachdunkelt und eine
  Bildfläche nicht umfärbt. Stil-, Text- und Datendateien mit Versionszusatz (`?v=…`) laden und bei jeder
  Änderung hochzählen (GitHub Pages hält Dateien zehn Minuten). Kein Knopf und kein Satz im Kopf; der
  Leitsatz steht als Abschluss unter dem Finder (`start.leitsatz`).
- Private Produkte (ScoreWerk, Topf & Teig und seine beiden Buchseiten) tragen den goldenen Stempel „Privat“
  (`.stempel.privat` in `gemeinsam.css`): Karussellkarte (oben mittig über dem Symbol, die Karte hält dafür Platz frei),
  Kopfkarte und Finder. Rot bleibt „Gescheitert“ vorbehalten.
  Im Finder kommt er von selbst aus `data-stand="privat"`: bei Querbildern auf dem Bild, bei Telefonbildern unter dem Text.
- Große Schrift bis 200 % läuft auf den drei Seiten von Topf & Teig ab 320 px nicht aus dem Bild: `produkt.js` passt den
  Produktnamen (`--passend`) und den Stempel (`--stempel`) ein und zieht `--kopf-hoehe` mit, wenn die Kopfzeile umbricht.
  Der Umschalter bricht in ganze Einträge um. Kartennamen im Karussell passt `start.js` ein.
- Die Tabelle in `bildquellen.html` (`.quellen`) passt in die Textspalte und stapelt sich bis 640 px. Dateinamen tragen
  `<wbr>` nach jedem Schrägstrich.
- Karussell-Radius je Breite in `start.css`: Kartenbreite ÷ (2 × tan(180° ÷ Kartenzahl)) ist das Mindestmaß,
  darunter überdecken die Nachbarkarten die vordere. Es sind 15 Karten: 14 Projekte und PROJECT EMPIRE mit
  `data-ungezaehlt`; diese Karte zählt in der Ansage „vorn — 3 von 14“ nicht mit.
- Produktseiten (alle, auch die beiden Buchseiten) auf einem Gerüst: Kopfkarte (`produkt.css`, `wege.js`) und darunter
  alles aus EINER Vorlage `aufbau.js` + `aufbau.css`, befüllt aus `daten/<app>.js` (DE + EN,
  Symbole aus `symbole.js`). Reihenfolge: Auf einen Blick → Erlebnis (der app-eigene Block, steht
  als `<section class="erlebnis">` im HTML) → So sieht es aus (Galerie im Telefonrahmen, Pfeile,
  Wischen, Tastatur, Großansicht) → Funktionen (Reiter) → So funktioniert's (3 Schritte) → Neu in
  der App → Gratis und Premium → Häufige Fragen → Abschluss-Band mit Store-Knöpfen und
  vorige/nächste App. Ein Abschnitt ohne Daten entfällt; `worte` in der Datendatei ersetzt Überschriften. Inhalte ändern = nur die Datendatei;
  `texte.js` trägt nur noch Kopfkarte und Erlebnis-Texte. Leiste „Auf dieser Seite“ liest
  `data-kurztext`. Alte Seiten: `_ZUM_LOESCHEN\2026-10-01-webseite\produktseiten-vor-neuaufbau\`.
- App-Symbole in `bilder/marke/app-*.webp` sind die echten Launcher-Icons (FaNiCa, Instinct,
  Campus Clash, Tankspur am 01.10.2026 aus dem iOS-AppIcon 1024 übernommen, alte Fassungen in
  `_ZUM_LOESCHEN\2026-10-01-webseite\bilder-marke-alt\`).
- Seitenwechsel per View Transitions (`gemeinsam.css`, `uebergang.js`): das App-Symbol
  wandert zwischen Karte und Produktseite; ohne Browserunterstützung normaler Wechsel,
  bei reduzierter Bewegung aus.
- Jede Unterseite hat ein eigenes Kapitel-Erlebnis im ersten Bildschirm.
  → Notiz `kapitel-erlebnis-je-app-statt-gleicher-kopf`
- Vergleichstabelle „Welche App ist für dich?“ führt zehn Projekte und das gescheiterte PROJECT EMPIRE (`app-1` … `app-11`, PROJECT EMPIRE ist `app-11`) in voller Länge; die
  Instinct Familie steht bewusst nicht drin (keine einzelne App). Farbe und Breite hängen an
  der Spaltennummer `app-N`, nicht am Namen.
- Ein neues Produkt braucht die volle Checkliste im Skill.
  → Notiz `neue-app-auf-webseite-braucht-sechs-stellen`
- HTML ohne Kommentare.
- `texte.js` enthält nur Schlüssel, die eine Seite wirklich abruft (am 01.10.2026 per
  Laufzeitmessung über alle Seiten DE + EN von 682 auf 267 gekürzt). Ein neuer Schlüssel
  braucht immer einen Abruf (`data-t`, `T("…")`), sonst ist er tot.
- Die Zapfsäule auf `tankspur.html` (`TANKUNGEN` in `app.js`) zeigt erfundene Beispieldaten —
  nie Daten aus Falks Tankbuch, die sind privat.
- `einladung.html` heißt „Motorsport-Tipprunde“ — „F1“ ist keine Produktbezeichnung.
- Karussell: Finger laufen nur über `touchstart`/`touchend`, Maus und Stift über Pointer-Ereignisse
  (`pointerType "touch"` wird dort übergangen) — sonst dreht ein Wisch zwei Karten. Ein Maus-Zug
  über 40 px schluckt den folgenden Klick, damit keine Produktseite aufgeht.
- Sprachwahl: `localStorage` (`fanica_sprache`); ist der Speicher gesperrt, hält `window.name`
  die Wahl für den offenen Tab.

**Bezugswege**
- Alle Store- und App-Adressen stehen an EINER Stelle: `const BEZUG` in `inhalte.js`. Ein Weg
  wird erst bei `"live"` zum Link; vor dem Umstellen die Store-Adresse per `curl` bzw.
  iTunes-Lookup prüfen.
- Knopf „APK testen“ (Falk 26.12.2026): `testapk` in `BEZUG` mit `datei`, `version`, `groesse`, `geraet`,
  `sha256`, `selbst`. Daraus entstehen der Knopf (Finder und Produktkopf) und der Abschnitt „Testfassung
  ausprobieren“ mit Prüfsumme. Die Adresse nennt immer einen festen Release-Tag, nie `latest`, sonst passt die
  Prüfsumme nicht mehr. Neue Testfassung: zuerst das Release anlegen, dann alle Felder ersetzen.
  - Hinein darf nur eine Release-APK mit eigenem Schlüssel, nicht debuggable, geprüft
    nach dem Skill `entwickler-website`.
  - Kein Knopf: Grow All-In-One (kein Download-Link, KCanG § 6), Campus Clash (privat), Instinct Scoring (Store),
    ScheinBar, AblesBar und Tankspur (noch nicht freigegeben).
- Keine Browser-Fassung wird mehr verlinkt; die alten Web-Fassungen liegen nur unverlinkt
  online. → Notiz `browser-fassungen-nicht-mehr-verlinken`

**Zahlen und Aussagen**
- Tipprunden-Zahlen kommen aus `runde.js`, erzeugt von `_werkzeuge_runde_bauen.py` mit
  `ANONYM = False` (echte Profilnamen — Falks Entscheidung). `live.js` legt nächstes Rennen und
  Countdown aus Jolpica obendrauf, nach Saisonende das letzte Rennen mit den ersten Fünf; ohne Netz
  bleibt die Kachel unsichtbar. Der Satz über dem Block
  nennt sich „Momentaufnahme“ und setzt Rennen, Ort und Monat aus `runde.js` ein (`stand`, `zuletzt`).
- Instinct Scoring sichert seit 1.10.0 alles außer Profil und Passwort (Runden, Schützen, Parcours, Ausrüstung,
  Gruppen, Varianten, Turniere, Spine-Profile, Zielfotos). Sichern ist gratis, Einspielen gehört zu Premium.
- YourFilm schickt den Sammlungsauszug nur mit verbundenen Freunden; `texte.js` und `datenschutz.html` sagen dasselbe.
- Kostenlose Probe: bei Instinct Scoring, NeonPunkt und ScheinBar läuft sie in der App und endet von selbst;
  bei ZeitAnker gehört sie zum Store-Abo und wird ohne Kündigung kostenpflichtig. Nie in einem Satz vermischen.
- Instinct-Preise: App Store je Monat, Google Play je vier Wochen — immer beides nennen.
- Was eine App ins Netz schickt, steht je App in `datenschutz.html`; ändert sich das, dort mitziehen.
- Alle Zahlen und Preise aus dem App-Code, nie geschätzt. Jede Preis-, Versions- oder
  Kennzahländerung einer App ist auch eine Website-Aufgabe.
  → Notiz `preisaenderung-immer-auch-website-aufgabe`
- Keine Entwickler-Kennzahlen (Testzahlen) und kein „Ehrlicher Stand“ auf der Seite.
  → Notiz `kein-ehrlicher-stand-auf-der-website`

**Aussehen**
- Die Entwicklerseite bleibt ruhig: keine dauerhaft animierten Vollflächen-Hintergründe —
  die gehören auf die App-eigenen Seiten.
- Falks sechs Hover-Effekte sind alle im Einsatz, nach Bedeutung zugeordnet.
- Aufnahmen tragen die Fassung im Dateinamen (`campus-markt-4220.webp`), denn Bilder laden ohne `?v=`. ScheinBar 1.0.22,
  AblesBar 1.5.0 und Campus Clash 4.22.0 sind aus dem Code der ausgelieferten Fassung gerendert, mit Beispieldaten,
  nicht am Gerät aufgenommen. Instinct 1.10.0 stammt aus dem Store-Paket. Campus-Bilder sind 1169 px hoch, Instinct 1170 px
  (`start.js` nennt beide Höhen).
- App-Aufnahmen nur echt und im Dunkelmodus. → Notiz `app-aufnahmen-gehoeren-in-den-dunkelmodus`
- Fürs Handy gilt Fläche × Blur als Bremse, nicht die Zahl der Animationen.
  → Notiz `bewegte-weichzeichner-sind-die-bremse`

**Nachbarn**
- Eigene App-Webseiten gibt es nicht, jede App hat hier ihre Produktseite.

- Campus Clash wird nicht verlinkt — die GitHub-Fassung ist privat (Falk 01.10.2026).

- Grow All-In-One (`grow-all-in-one.html`, `daten/grow.js`, Grün `#2EB872`/`#1E8F55`, Knopf `b-grass`):
  Cannabis-Anbau → Werbeverbot (KCanG § 6). Darum (Falk 21.10.2026): neutrales, selbst gezeichnetes
  Keimling-Symbol statt des echten Icons mit Cannabisblatt, rein sachlich als Anbau-Tagebuch und
  Lernhilfe, Hinweis „Nur für Erwachsene, im Rahmen der geltenden Gesetze“, kein Download-Link, kein Preis,
  kein Konsum, keine Wirkungen.

- PROJECT EMPIRE (`project-empire.html`, `daten/empire.js`, Erlebnis `epochenlauf.js`/`.css`, Farbe
  Gold `#FFDE26`/`#E6C80B`, Knopf `b-heat`): kurz und knapp, KEIN anderes Spiel und keine Spielmarke
  nennen (Falk 21.10.2026, rechtlich) → Skill `entwickler-website`.
  Eingestellt: Stempel „Gescheitert“, kein Download, kein Preis, nirgends „in Arbeit“. Bilder nur echte Spielaufnahmen ohne private Daten
  (die Internet-Lobby-Aufnahme zeigt Falks IP-Adresse und bleibt draußen). Fakten aus den
  Spieldaten (`Content\Empire\Data`, `Core\data`), nie aus der Planung.

- Topf & Teig (`topf-und-teig.html`, `daten/topf-und-teig.js`, Schlüssel `topfteig`, Emailgrün `#0F5A48`,
  Buttergelb `#FFD166`, Knopf `b-lantern`, Filter „Kochen & Backen“): die EINE Hauptseite für beide Bücher und
  die App. Nur sie steht auf der Startseite, im Finder, im Karussell und in den Produktlisten.
  - Der Name steht immer auf einer Zeile: geschützte Leerzeichen (`&nbsp;` im HTML, `\u00a0` im JS).
  - `backbuch.html` (Dunkelrot `#B5342A`) und `kochbuch.html` (Orange `#D84C0C`) sind Unterseiten: Rückweg
    „← Topf & Teig“ im Kopf, Umschalter `.buchwechsel` in `topf-und-teig.css`, `teilVon` und `anderesBuch` in
    den Datendateien. Der Finder nennt beide Titel und verlinkt sie (`teile` in `start.js`).
  - Seiten-, Rezept- und Kapitelzahlen beider Bücher stehen nur in `daten/buecher.js`. Texte setzen sie über
    Platzhalter ein (`{backbuch.rezepte}`, `{kochbuch.seiten}`, `{app.rezepte}`). Auch die Rezeptzahl
    je Kapitel steht dort.
  - Die App führt eine eigene Zahl (`app.rezepte`, davon `app.ab18` nach Altersbestätigung), nicht die Summe der Bücher.
  - Alles zur App steht nur auf der Hauptseite. Die App kennt keine Buchwahl, das sagt die Seite auch so.
  - Hinweis „Nur für den privaten Gebrauch — nicht im Handel“, kein Kauf, kein Preis, kein Download, kein PDF.
  - Hauptseite und Finder zeigen Aufnahmen aus der App (`bilder/app/topfteig-*.webp`, 540 × 1200), die Buchseiten
    zeigen Umschlag und Doppelseiten (1600 × 1132). Vom Umschlag nur der Ausschnitt mit dem Titelband. Überall nur
    Rezepte mit Fotos von Pexels, die Wikimedia-Fotos brauchen eine Namensnennung. Fotografen stehen in `bildquellen.html`.
  - Bewusst ohne Vergleichsspalte, `vergleich.text` nennt den Grund.
  - Beim Backbuch keine Kapitelzahl nennen.
  - Geräte neutral benennen: „Küchenmaschine mit Kochfunktion“, „Kontaktgrill“, keine Gerätemarke.

- App-Name „AblesBar“ (Falks Entscheidung 01.10.2026); Datei `ablesbar.html`; `ablesebar.html` ist nur noch eine Weiterleitung für alte Links.

## Bekannt und bewusst belassen
- Karussell auf dem Handy: seit 01.10.2026 ohne Überlappung (eigener Radius in `start.css`, Winkel aus `--karten`, das setzt `app.js`); die hinteren Karten sind gedimmt, die vordere leuchtet.

## Offen
1. **Store-Wege freischalten**, sobald Instinct Play bzw. NeonPunkt (Play und Apple) live sind:
   `standAndroid`/`standApple` in `inhalte.js`, vorher die Adresse prüfen. Gegenprobe
   30.12.2026: Instinct Play 404, NeonPunkt Play 404, NeonPunkt Apple-Lookup
   `resultCount 0` — bleibt `test`/`spaeter`.
2. **Toter Code in `inhalte.js`:** die alten Bausteine (Funktionsblöcke, Umfang-Schleife,
   Bögen, Spine-Rechner, Trophäen, Bezugsleiste mit QR …) greifen auf Container, die es auf
   keiner Seite mehr gibt; ihre Texte sind aus `texte.js` entfernt. Beim nächsten Umbau
   mitentfernen.
3. **Galerien mit älterer Fassung** (die Galerie-Texte sagen das): NeonPunkt zeigt 2.30, YourFilm 2.8.0,
   ScoreWerk 1.5.0 (Oberfläche unverändert), PROJECT EMPIRE die Testfassung vom 11.10.2026.
4. **Zahlwörter** („Vierzehn Projekte“, „Zehn Projekte“ im Vergleich, „14“ bei „Über mich“, Vorschaubild
   `og-bild.png`) stehen in `index.html` und `texte.js` (DE + EN) — beim nächsten Projekt mitziehen.
5. **Grow All-In-One ergänzen:** jetzt Kapitel 12 (Falk: „Mache das fertig und Pushe“), ohne
   Vergleichsspalte, Erlebnis-Block und Galerie — `vergleich.text` sagt, dass Grow nicht in der Tabelle
   steht. Bei Gelegenheit Spalte `app-12` nachholen. AI-Instinct bleibt draußen, bis Falk es sagt.
6. **Tipprunden-Quelle veraltet:** `daten.json` der FaNiCa-Webversion endet nach Rennen 9
   (Silverstone, Juli 2026), ebenso `rundendaten.json` der App. Neue Zahlen erst, wenn eine
   aktuelle Quelle vorliegt; dann `_werkzeuge_runde_bauen.py` laufen lassen.
7. **Topf & Teig bei der nächsten App- oder Buchfassung:** „Neu in der App“ und App-Aufnahmen erneuern, Zahlen in
   `daten/buecher.js` und die Kapitellisten in `daten/backbuch.js` und `daten/kochbuch.js` nachziehen.

**Wissen:** Skill `entwickler-website` · Notiz `statische-website-bauen-und-veroeffentlichen`
