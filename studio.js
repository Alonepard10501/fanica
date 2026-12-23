/// Startseite: Schriftzug STUDIO als Canvas in Schablonenbuchstaben wie im FaNiCa-Logo.
(function () {
  "use strict";

  const BREITE = 756, HOEHE = 141, RAND = 8, ABSTAND = 22, STRECKUNG = 1.25;

  const BUCHSTABEN = {
    S: { breite: 120, teile: [
      [14,0, 120,0, 110,25, 30,25, 30,38, 64,38, 52,62, 14,62, 0,48, 0,14],
      [72,38, 106,38, 120,52, 120,86, 106,100, 0,100, 10,75, 90,75, 90,62, 60,62]] },
    T: { breite: 116, teile: [
      [10,0, 116,0, 106,25, 0,25],
      [43,33, 73,33, 73,100, 43,100]] },
    U: { breite: 120, teile: [
      [0,0, 30,0, 30,75, 62,75, 52,100, 14,100, 0,86],
      [90,0, 120,0, 120,86, 106,100, 60,100, 70,75, 90,75]] },
    D: { breite: 120, teile: [
      [0,0, 60,0, 50,25, 30,25, 30,75, 46,75, 36,100, 0,100],
      [68,0, 98,0, 120,22, 120,78, 98,100, 44,100, 54,75, 90,75, 90,25, 58,25]] },
    I: { breite: 30, teile: [
      [0,0, 30,0, 30,100, 0,100]] },
    O: { breite: 124, teile: [
      [16,0, 60,0, 50,25, 30,25, 30,75, 46,75, 36,100, 16,100, 0,84, 0,16],
      [68,0, 108,0, 124,16, 124,84, 108,100, 44,100, 54,75, 94,75, 94,25, 58,25]] }
  };

  function zeichnen(leinwand) {
    const ctx = leinwand.getContext("2d");
    if (!ctx) return;
    const anzeige = leinwand.getBoundingClientRect().width || BREITE;
    const dichte = Math.min(3, window.devicePixelRatio || 1) * Math.max(.5, anzeige / BREITE);
    leinwand.width = Math.round(BREITE * dichte);
    leinwand.height = Math.round(HOEHE * dichte);
    ctx.scale(dichte, dichte);
    ctx.translate(RAND, RAND);

    const verlauf = ctx.createLinearGradient(0, HOEHE - 2 * RAND, BREITE - 2 * RAND, 0);
    [[0, "#0A0000"], [.42, "#3B0000"], [.75, "#8E0303"], [1, "#C40808"]]
      .forEach(([stelle, farbe]) => verlauf.addColorStop(stelle, farbe));
    ctx.fillStyle = verlauf;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 6;
    ctx.lineJoin = "round";

    let links = 0;
    for (const zeichen of "STUDIO") {
      const { breite, teile } = BUCHSTABEN[zeichen];
      for (const punkte of teile) {
        ctx.beginPath();
        for (let i = 0; i < punkte.length; i += 2) {
          ctx.lineTo(links + punkte[i], punkte[i + 1] * STRECKUNG);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fill();
      }
      links += breite + ABSTAND;
    }
  }

  function start() {
    const leinwand = document.querySelector("canvas.studio-wort");
    if (!leinwand) return;
    let warten = 0;
    zeichnen(leinwand);
    addEventListener("resize", () => {
      clearTimeout(warten);
      warten = setTimeout(() => zeichnen(leinwand), 150);
    }, { passive: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
