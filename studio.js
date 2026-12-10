/// Startseite: Schriftzug STUDIO als Canvas — schwarze Buchstaben mit rotem Neonrand, rotem Schein und Schlagschatten.
(function () {
  "use strict";

  const BREITE = 1600, HOEHE = 1000, GRUNDLINIE = 600, WORT = "STUDIO", WORTBREITE = 864;
  const FAMILIE = '"Saira", "Bahnschrift", "DIN Alternate", "Segoe UI", system-ui, sans-serif';
  const ENG = 0.025;
  const FARBE = { rand: "#FF2A3D", schein: "#E4192B", tief: "#7A0C16", deck: "#0A080C", schatten: "rgba(0,0,0,.85)" };

  function zeichnen(leinwand) {
    const ctx = leinwand.getContext("2d");
    if (!ctx) return;
    const anzeige = leinwand.getBoundingClientRect().width || BREITE;
    const dpr = Math.min(3, window.devicePixelRatio || 1) * Math.min(2, Math.max(0.4, anzeige / BREITE));
    leinwand.width = Math.round(BREITE * dpr);
    leinwand.height = Math.round(HOEHE * dpr);

    ctx.font = "800 100px " + FAMILIE;
    const roh = [...WORT].reduce((a, z) => a + ctx.measureText(z).width, 0);
    const groesse = WORTBREITE / (roh / 100 + ENG * (WORT.length - 1));
    const k = groesse / 104;
    const abstand = groesse * ENG;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = "800 " + groesse.toFixed(1) + "px " + FAMILIE;
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";
    const breiten = [...WORT].map(z => ctx.measureText(z).width);
    const gesamt = breiten.reduce((a, b) => a + b, 0) + abstand * (WORT.length - 1);
    let x = (BREITE - gesamt) / 2;
    const buchstaben = [...WORT].map((z, i) => {
      const b = { z, x };
      x += breiten[i] + abstand;
      return b;
    });
    const alle = (f) => buchstaben.forEach(b => f(b.z, b.x, GRUNDLINIE));

    ctx.clearRect(0, 0, BREITE, HOEHE);
    ctx.save();
    ctx.shadowColor = FARBE.schatten;
    ctx.shadowBlur = 18 * k * dpr;
    ctx.shadowOffsetY = 14 * k * dpr;
    ctx.shadowOffsetX = 6 * k * dpr;
    ctx.fillStyle = FARBE.deck;
    alle((z, bx, by) => ctx.fillText(z, bx, by));
    ctx.restore();

    ctx.lineWidth = 7 * k;
    [[FARBE.tief, 60], [FARBE.schein, 28], [FARBE.rand, 10]].forEach(([farbe, unschaerfe]) => {
      ctx.save();
      ctx.shadowColor = farbe;
      ctx.shadowBlur = unschaerfe * k * dpr;
      ctx.strokeStyle = FARBE.rand;
      alle((z, bx, by) => ctx.strokeText(z, bx, by));
      ctx.restore();
    });
    ctx.fillStyle = FARBE.deck;
    alle((z, bx, by) => ctx.fillText(z, bx, by));
  }

  function start() {
    const leinwand = document.querySelector("canvas.studio-neon");
    if (!leinwand) return;
    const los = () => zeichnen(leinwand);
    window.studioNeu = los;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(los, los);
    else los();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
