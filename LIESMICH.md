# FaNiCa — Entwickler-Website

**https://alonepard10501.github.io/fanica/**

Statische Seite aus HTML, CSS und JavaScript, ohne Baukasten und ohne Bauschritt.
Deutsch und Englisch, umschaltbar oben rechts auf jeder Seite.

## Aufbau

| Seite | Inhalt |
|---|---|
| `index.html` | Bühne mit Rondell, darunter die Wand mit allen Projekten, Vergleich, Über mich, Fragen, Kontakt |
| `<app>.html` | je App: Auftritt mit Download, eigene Kinoszene, Aufnahmen, Funktionen, Ablauf, Neuerungen, Testfassung, Fragen, Nachbar-Apps |
| `backbuch.html` · `kochbuch.html` | Unterseiten von `topf-und-teig.html` |
| `impressum.html` · `datenschutz.html` · `bildquellen.html` | Rechtsseiten |
| `einladung.html` | Einladung in eine Tipprunde, wird aus der App FaNiCa Fun geöffnet; Adresse nicht ändern |
| `404.html` | erscheint bei unbekannten Adressen |
| `ablesebar.html` | leitet auf `ablesbar.html` weiter |

## Was wo steht

| Datei | Inhalt |
|---|---|
| `studio/bezug.js` | alle Download- und Store-Adressen, Fassung, Größe, Prüfsumme je App |
| `texte-de.js`, `texte-en.js` | Texte der Startseite, Über mich, Fragen, Kontakt, Vergleich |
| `daten/<app>.js` | Inhalt jeder Produktseite, Deutsch und Englisch |
| `daten/buecher.js` | Seiten-, Rezept- und Kapitelzahlen beider Bücher |
| `studio/worte.js` | Beschriftungen der Bedienung und der Instrumente, Deutsch und Englisch |
| `studio/kern.js` | Projektliste mit Stand und Filtergruppen, Kopf, Fuß, Bezugsknöpfe, Seitenwechsel |
| `studio/instrumente.js` | das kleine bedienbare Teil je App |
| `studio/welten.css` | Farben, Schrift und Instrumente je App |
| `studio/start.js` · `start.css` | nur Startseite |
| `studio/seite.js` · `seite.css` | nur Produktseiten |
| `studio/szenen/<id>.js` · `.css` | eigene Kinoszene einer App |
| `studio/licht.css` | Lichttisch mit den Aufnahmen und Vollbild |
| `studio/funktionen.css` | Reiter und Funktionslisten, je App eigene Darstellung |
| `studio/recht.css` · `recht.js` | Rechtsseiten und `404.html`, Deutsch und Englisch in derselben Datei |
| `studio/schrift/` | mitgelieferte Schriften samt Lizenz |
| `runde.js` · `live.js` | Zahlen der echten Tipprunde, nächstes oder letztes Rennen |
| `bilder/welt/` | Breitbilder je App in 900, 1600 und 2560 Pixel, `og-<id>.jpg` für Vorschauen beim Teilen |
| `bilder/app/` | Aufnahmen aus den Apps |

## Häufige Handgriffe

**Neue Testfassung:** in `studio/bezug.js` bei der App `datei`, `version`, `groesse` und
`sha256` ersetzen. Bühne, Wand, Vergleich und Produktseite ziehen nach.

**App ist im Store:** in `studio/bezug.js` `standAndroid` oder `standApple` auf `"live"` setzen,
in `studio/kern.js` den Stand der App anpassen (`live`, `test`, `bau`, `privat`, `gescheitert`).

**Neue Aufnahmen:** Dateien nach `bilder/app/`, Eintrag in `daten/<app>.js`. Das erste Bild
läuft auf dem Telefon in der Bühne.

**Neue App:** Zeile in `studio/kern.js`, Eintrag in `studio/bezug.js`, `daten/<app>.js`, Welt in
`studio/welten.css`, Instrument in `studio/instrumente.js` samt Texten in `studio/worte.js`,
Breitbilder in `bilder/welt/`, Kachelform in `studio/start.js`, Seite nach dem Muster einer
vorhandenen Produktseite, Adresse in `sitemap.xml`.

**Kinoszene:** in `studio/szenen/<id>.js` anmelden. Ohne Anmeldung bleibt der Platz unsichtbar.

```js
window.STUDIO.szene("tankspur", (element, { sprache, daten, app, ruhig, sicher, schleife }) => {
  element.innerHTML = "…";
  schleife((sekunden) => { /* Bild für Bild */ }, element);
});
```

`schleife` läuft mit dem Element als zweitem Wert nur, solange es im Bild ist. Bei `ruhig`
gibt es keine Bewegung.

**Nach jeder Änderung an CSS oder JS** die Kennung `?v=…` in allen HTML-Dateien erhöhen,
sonst zeigen Browser die alte Fassung.

## Ansehen

```bash
python -m http.server 8899
```

Dann `http://127.0.0.1:8899` öffnen.

## Veröffentlichen

GitHub Pages liefert den Zweig `main` direkt aus; nach dem Hochladen ist die Seite in etwa
einer Minute da. `.nojekyll` muss liegen bleiben.
