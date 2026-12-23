/// Produktseite FaNiCa Fun: nächstes Rennen mit Countdown, nach Saisonende das letzte Rennen mit den ersten Fünf.
(function () {
  "use strict";

  const QUELLE = "https://api.jolpi.ca/ergast/f1";
  const JAHR = new Date().getFullYear();

  const HALTBAR = 6 * 60 * 60 * 1000;

  /* ---------- kleiner Zwischenspeicher (überlebt Seitenwechsel) ---------- */
  function ausSpeicher(name) {
    try {
      const roh = localStorage.getItem("fanica_live_" + name);
      if (!roh) return null;
      const p = JSON.parse(roh);
      if (Date.now() - p.zeit > HALTBAR) return null;
      return p.wert;
    } catch (e) { return null; }
  }
  function inSpeicher(name, wert) {
    try {
      localStorage.setItem("fanica_live_" + name,
        JSON.stringify({ zeit: Date.now(), wert: wert }));
    } catch (e) { }
  }

  /* ---------- Abruf mit Zeitlimit ---------- */
  async function hole(weg) {
    const zwischen = ausSpeicher(weg);
    if (zwischen) return zwischen;

    const abbruch = new AbortController();
    const uhr = setTimeout(() => abbruch.abort(), 6000);
    try {
      const antwort = await fetch(QUELLE + weg, { signal: abbruch.signal });
      if (!antwort.ok) return null;
      const daten = await antwort.json();
      inSpeicher(weg, daten);
      return daten;
    } catch (e) {
      return null;
    } finally {
      clearTimeout(uhr);
    }
  }

  /* ---------- Ländernamen auf Deutsch (wie in der App) ---------- */
  const LAND = {
    Australia: "Australien", China: "China", Japan: "Japan", USA: "USA",
    Bahrain: "Bahrain", "Saudi Arabia": "Saudi-Arabien", Canada: "Kanada",
    Spain: "Spanien", Monaco: "Monaco", Austria: "Österreich",
    UK: "Großbritannien", Belgium: "Belgien", Hungary: "Ungarn",
    Netherlands: "Niederlande", Italy: "Italien", Azerbaijan: "Aserbaidschan",
    Singapore: "Singapur", Mexico: "Mexiko", Brazil: "Brasilien",
    Qatar: "Katar", UAE: "V. A. Emirate", France: "Frankreich",
    Portugal: "Portugal", Germany: "Deutschland"
  };
  const land = (s) =>
    (window.SPRACHE === "en") ? s : (LAND[s] || s);

  /* ---------- Countdown bis zum nächsten Rennen ---------- */
  function countdownStarten(kachel, ziel, texte) {
    const zahl = kachel.querySelector("[data-countdown]");
    if (!zahl) return;

    function tick() {
      const rest = ziel - Date.now();
      if (rest <= 0) {
        zahl.textContent = texte.laeuft;
        return;
      }
      const tage = Math.floor(rest / 86400000);
      const std  = Math.floor((rest % 86400000) / 3600000);
      const min  = Math.floor((rest % 3600000) / 60000);
      zahl.textContent = tage > 0
        ? tage + " " + (tage === 1 ? texte.tag : texte.tage) + "  " + std + " h"
        : std + " h " + String(min).padStart(2, "0") + " min";
    }
    tick();
    setInterval(tick, 60000);
  }

  /* ---------- Rennkachel ---------- */
  const erstesRennen = (daten) => daten?.MRData?.RaceTable?.Races?.[0];

  async function letztesRennen() {
    for (const jahr of [JAHR, JAHR - 1]) {
      const rennen = erstesRennen(await hole("/" + jahr + "/last/results.json?limit=5"));
      if (rennen && rennen.Results) return rennen;
    }
    return null;
  }

  function zeitText(rennen, mitUhrzeit) {
    const deutsch = window.SPRACHE !== "en";
    const start = new Date(rennen.date + "T" + (rennen.time || "12:00:00Z"));
    const code = deutsch ? "de-DE" : "en-GB";
    const tag = start.toLocaleDateString(code, { day: "numeric", month: "long" });
    if (!mitUhrzeit) return tag;
    return tag + ", " + start.toLocaleTimeString(code, { hour: "2-digit", minute: "2-digit" })
      + (deutsch ? " " + hol("live.uhr", "Uhr") : "");
  }

  function kachelFuellen(kachel, rennen, titel, felder, zusatz) {
    const ort = rennen.Circuit.Location;
    kachel.innerHTML = `
      <div class="live-rennen">
        <div class="live-kopf">
          <span class="live-punkt" aria-hidden="true"></span>
          <span>${esc(titel)}</span>
        </div>
        <b class="live-ort">${esc(ort.locality)}</b>
        <span class="live-land">${esc(land(ort.country))}</span>
        <div class="live-zahlen">
          ${felder.map(([name, wert, merkmal]) =>
            `<div><em>${esc(name)}</em><b${merkmal || ""}>${esc(wert)}</b></div>`).join("")}
        </div>
        ${zusatz ? `<p class="live-fuenf">${esc(zusatz)}</p>` : ""}
        <p class="live-quelle">${esc(hol("live.quelle", "Automatisch geladen — dieselbe Quelle wie in der App."))}</p>
      </div>`;
    kachel.classList.add("live-da");
  }

  async function rennenZeigen() {
    const kachel = document.getElementById("naechstes-rennen");
    if (!kachel) return;

    const naechstes = erstesRennen(await hole("/current/next.json"));
    if (naechstes) {
      const saison = await hole("/" + naechstes.season + ".json?limit=1");
      const gesamt = saison?.MRData?.total;
      kachelFuellen(kachel, naechstes, hol("live.naechstesTitel", "Das nächste Rennen"), [
        [hol("live.lauf", "Lauf"), naechstes.round + (gesamt ? " " + hol("live.von", "von") + " " + gesamt : "")],
        [hol("live.start", "Start"), zeitText(naechstes, true)],
        [hol("live.rest", "Noch"), "—", " data-countdown"]
      ]);
      countdownStarten(kachel, Date.parse(naechstes.date + "T" + (naechstes.time || "12:00:00Z")), {
        laeuft: hol("live.laeuft", "läuft gerade"),
        tag: hol("live.tag", "Tag"),
        tage: hol("live.tage", "Tage")
      });
      return;
    }

    const letztes = await letztesRennen();
    if (!letztes) return;
    const fahrer = letztes.Results.map(r => r.Driver.givenName + " " + r.Driver.familyName);
    kachelFuellen(kachel, letztes, hol("live.pauseTitel", "Winterpause — das letzte Rennen der Saison") + " " + letztes.season, [
      [hol("live.lauf", "Lauf"), letztes.round],
      [hol("live.datum", "Datum"), zeitText(letztes, false)],
      [hol("live.sieger", "Sieger"), fahrer[0]]
    ], hol("live.ersteFuenf", "Die ersten Fünf") + ": " + fahrer.map((f, i) => (i + 1) + ". " + f).join(" · "));
  }

  /* ---------- Hilfen ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hol(weg, ersatz) {
    try {
      const teile = weg.split(".");
      let a = TEXTE[window.SPRACHE], b = TEXTE.de;
      for (const t of teile) {
        a = a && a[t] !== undefined ? a[t] : undefined;
        b = b && b[t] !== undefined ? b[t] : undefined;
      }
      return (a !== undefined ? a : (b !== undefined ? b : ersatz));
    } catch (e) { return ersatz; }
  }

  /* ---------- Start ---------- */
  function los() {
    rennenZeigen();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", los);
  } else {
    los();
  }
})();
