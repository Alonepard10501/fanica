/// Kinoszene ScoreWerk: Eine Sternwarte öffnet sich, Sterne ordnen sich zum Kurs, die Kamera fliegt an den Wertungen entlang.
(function () {
  "use strict";
  const PFAD = "bilder/szene/scorewerk/";
  const WORTE = {
    de: { titel: "Ordnung im<br>Sternenmeer.", unter: "Vier Blicke auf ein Depot aus erfundenen Firmen.", regeln: ["Levermann", "Piotroski", "Trend-Template"], stimmen: ["Levermann", "Piotroski", "Trend", "Chartmuster", "Zone"], oben: "Widerstand", unten: "Unterstützung", signal: "Ein Signal", ende: "Punkte statt<br>Bauchgefühl.", fuss: "Firmen, Kurse und Wertungen in dieser Szene sind erfunden. Keine Anlageberatung." },
    en: { titel: "Order in a<br>sea of stars.", unter: "Four views of a portfolio of invented companies.", regeln: ["Levermann", "Piotroski", "Trend Template"], stimmen: ["Levermann", "Piotroski", "Trend", "Chart pattern", "Zone"], oben: "Resistance", unten: "Support", signal: "One signal", ende: "Points, not<br>gut feeling.", fuss: "The companies, prices and ratings in this scene are invented. Not investment advice." }
  };
  const HANDY = { 0: "handy-bewertung-160.webp", 1: "handy-chart-160.webp", 3: "handy-uebersicht-160.webp" };
  const TAGE = 260, SCHRITT = 25, LANG = TAGE * SCHRITT;
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mische = (a, b, t) => a + (b - a) * t;
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weich = (x) => { x = klemme(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const fenster = (p, a, b, c, d) => Math.min(sanft((p - a) / (b - a)), 1 - sanft((p - c) / (d - c)));
  const zufall = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  /// Erfundener Kursverlauf als Kerzen.
  function kurs() {
    const r = zufall(77), k = []; let w = 0;
    for (let i = 0; i < TAGE; i++) {
      const u = i / TAGE, ziel = 60 * Math.sin(u * 15) + 520 * u + (u > .42 && u < .52 ? 170 * Math.sin((u - .42) / .1 * Math.PI) : 0), auf = w;
      w += (ziel - w) * .32 + (r() - .5) * 62;
      k.push({ x: i * SCHRITT, auf, zu: w, hoch: Math.max(auf, w) + r() * 34, tief: Math.min(auf, w) - r() * 34, z: 150 * Math.sin(u * 7) });
    }
    return k;
  }

  /// Kamera: Scrollstand, Tag auf der Kurve, Abstand, Höhe über dem Kurs, Blick nach rechts, Neigung, Rollen.
  const QUER = [[0, 40, 1500, 60, 0, 0, 0], [.30, 40, 1500, 60, 0, 0, 0], [.40, 58, 880, -40, 22, 1, -2], [.505, 66, 840, -50, 18, 0, -1], [.545, 122, 900, -20, 24, 2, 2], [.645, 128, 860, -40, 20, 2, 1], [.685, 168, 820, 10, -16, 0, -2], [.785, 176, 800, 20, -12, 0, -1], [.825, 214, 1150, 30, 10, 2, 0], [.905, 220, 1120, 20, 6, 1, 0], [1, 122, 3500, -330, 0, 1, 0]];
  const HOCH = [[0, 26, 1500, 60, 0, 0, 0], [.30, 26, 1500, 60, 0, 0, 0], [.40, 58, 1050, -190, 16, 3, -2], [.505, 66, 1000, -190, 14, 2, -1], [.545, 108, 900, -160, 34, 6, 3], [.645, 118, 860, -160, 30, 6, 2], [.685, 168, 980, -70, -14, -2, -2], [.785, 176, 980, -80, -10, -1, -1], [.825, 214, 1150, -190, 8, 2, 0], [.905, 220, 1120, -190, 6, 1, 0], [1, 128, 6900, 40, 0, 2, 0]];
  const ZEIT = [[.375, .415, .50, .535], [.535, .575, .64, .675], [.675, .715, .78, .815], [.815, .855, .90, .935]];

  window.STUDIO.szene("scorewerk", (el, { sprache, ruhig, sicher }) => {
    const W = WORTE[sprache] || WORTE.de, stationen = window.STUDIO.feld("scorewerk", "szene") || [], still = ruhig;
    el.classList.add("sw"); el.classList.toggle("sw-still", still);
    el.innerHTML = `<div class="sw-weg"><div class="sw-buehne">
      <div class="sw-himmel"><img src="${PFAD}himmel.webp" alt="" decoding="async"></div>
      <canvas aria-hidden="true"></canvas>
      <div class="sw-raum" aria-hidden="true"><div class="sw-welt">${stationen.map((x, i) => `<div class="sw-schirm" data-i="${i}"><img alt="" decoding="async"></div>`).join("")}</div></div>
      <div class="sw-marken" aria-hidden="true">${[...W.regeln, W.oben, W.unten, ...W.stimmen, W.signal].map((x) => `<span>${x}</span>`).join("")}</div>
      <div class="sw-warte" aria-hidden="true"><div class="sw-tor"><img class="sw-l" src="${PFAD}tor.webp" alt=""><img class="sw-r" src="${PFAD}tor.webp" alt=""></div><img class="sw-wand" src="${PFAD}wand.webp" alt=""></div>
      <div class="sw-nacht"></div>
      <div class="sw-text sw-kopf"><h2>${W.titel}</h2><p>${W.unter}</p></div>
      ${stationen.map((x, i) => `<div class="sw-text sw-station" data-i="${i}">${still ? `<img src="${sicher(x.bild)}" alt="" width="1200" height="712" loading="lazy">` : ""}<h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></div>`).join("")}
      <div class="sw-text sw-ende"><h2>${W.ende}</h2><p>${W.fuss}</p></div>
    </div></div>`;
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
    const weg = q(".sw-weg"), buehne = q(".sw-buehne"), leinwand = q("canvas"), stift = leinwand.getContext("2d"), welt = q(".sw-welt"), raum = q(".sw-raum"), schirme = alle(".sw-schirm"), texte = alle(".sw-station"), marken = alle(".sw-marken span"), kopf = q(".sw-kopf"), ende = q(".sw-ende"), himmel = q(".sw-himmel"), warte = q(".sw-warte"), links = q(".sw-l"), rechts = q(".sw-r"), nacht = q(".sw-nacht");
    const K = kurs(), r = zufall(5), sterne = [];
    const hoehe = (tag) => { const i = klemme(tag, 0, TAGE - 1), a = Math.floor(i), b = Math.min(TAGE - 1, a + 1); return mische(K[a].zu, K[b].zu, i - a); };
    for (let i = 0; i < TAGE; i++) { const k = K[i]; for (const y of [k.zu, k.auf, k.hoch, k.tief, mische(k.auf, k.zu, r()), mische(k.hoch, k.tief, r())]) sterne.push({ b: [k.x, -y, k.z + (r() - .5) * 8], g: r(), v: r(), w: r() * 6.28, hell: y === k.zu, tag: i }); }
    for (let i = 0; i < 620; i++) sterne.push({ fern: [(r() - .15) * LANG * 1.25, (r() - .62) * 3400, -500 - r() * 3600], g: r() ** 2, v: r(), w: r() * 6.28 });
    let b = 0, h = 0, f = 0, u = 1, hoch = false, dpr = 1, ziel = 0, jetzt = -1, laeuft = false, sicht = false, uhr = 0, scheine = [];

    /// Malt einen weichen Lichtpunkt als Vorlage.
    function schein(farbe) {
      const c = document.createElement("canvas"); c.width = c.height = 64; const s = c.getContext("2d"), v = s.createRadialGradient(32, 32, 0, 32, 32, 32);
      v.addColorStop(0, "#fff"); v.addColorStop(.12, "rgba(255,255,255,.95)"); v.addColorStop(.24, farbe + ".42)"); v.addColorStop(.5, farbe + ".10)"); v.addColorStop(1, farbe + "0)"); s.fillStyle = v; s.fillRect(0, 0, 64, 64); return c;
    }
    scheine = ["rgba(205,222,255,", "rgba(255,226,190,", "rgba(150,186,255,"].map(schein);

    const kam = { c: [0, 0, 0], yc: 1, ys: 0, xc: 1, xs: 0, rc: 1, rs: 0, gier: 0, neig: 0, roll: 0 };
    function kamera(p) {
      const T = hoch ? HOCH : QUER; let i = 1; while (i < T.length - 1 && p > T[i][0]) i++;
      const A = T[i - 1], B = T[i], t = weich((p - A[0]) / (B[0] - A[0])), m = (k) => mische(A[k], B[k], t), tag = m(1), z = m(2);
      const flach = klemme((z - 1500) / 2000), g = m(4) * Math.PI / 180, n = m(5) * Math.PI / 180, o = m(6) * Math.PI / 180;
      kam.c = [tag * SCHRITT, -mische((hoehe(tag - 8) + hoehe(tag) + hoehe(tag + 8)) / 3, 250, flach) - m(3), z]; kam.yc = Math.cos(g); kam.ys = Math.sin(g); kam.xc = Math.cos(n); kam.xs = Math.sin(n); kam.rc = Math.cos(o); kam.rs = Math.sin(o); kam.gier = g; kam.neig = n; kam.roll = o;
    }
    /// Projiziert einen Weltpunkt auf die Bühne.
    function sehen(P, aus) {
      const x = P[0] - kam.c[0], y = P[1] - kam.c[1], z = P[2] - kam.c[2], x1 = x * kam.yc + z * kam.ys, z1 = -x * kam.ys + z * kam.yc, y2 = y * kam.xc - z1 * kam.xs, z2 = y * kam.xs + z1 * kam.xc;
      const tiefe = -z2; if (tiefe < 40) return false;
      const s = f / tiefe / u, x3 = x1 * kam.rc - y2 * kam.rs, y3 = x1 * kam.rs + y2 * kam.rc; aus[0] = b / 2 + x3 * s * u; aus[1] = h / 2 + y3 * s * u; aus[2] = s; aus[3] = tiefe; return true;
    }
    /// Legt einen Punkt vor die Kamera und gibt seinen Ort in der Welt zurück.
    function vorKamera(x, y, t) {
      const x1 = x * kam.rc + y * kam.rs, y1 = -x * kam.rs + y * kam.rc, z1 = -t, y2 = y1 * kam.xc + z1 * kam.xs, z2 = -y1 * kam.xs + z1 * kam.xc;
      return [x1 * kam.yc - z2 * kam.ys + kam.c[0], y2 + kam.c[1], x1 * kam.ys + z2 * kam.yc + kam.c[2]];
    }

    const PLATZ = { quer: [[.175, .03, -14, .50], [-.185, .035, 12, .50], [.19, .055, -11, .49], [0, -.03, 0, .60]], hoch: [[0, -.045, -9, .80], [0, -.16, 9, .80], [0, .015, -4, .88], [0, -.17, 0, .80]] };
    function messen() {
      const flaeche = still ? leinwand : buehne; b = flaeche.clientWidth; h = flaeche.clientHeight; if (!b || !h) return; hoch = b / h < .85;
      if (el.dataset.art !== (hoch ? "hoch" : "quer")) { el.dataset.art = hoch ? "hoch" : "quer"; schirme.forEach((s, i) => { s.firstChild.src = hoch && HANDY[i] ? PFAD + HANDY[i] : stationen[i].bild; }); } u = 1; f = hoch ? h * 1.15 : Math.max(h * 1.25, b * .72);
      dpr = Math.min(devicePixelRatio || 1, 1.5); leinwand.width = b * dpr; leinwand.height = h * dpr; raum.style.perspective = f + "px";
      const T = ZEIT.map((z) => (z[1] + z[2]) / 2);
      schirme.forEach((s, i) => {
        const [x, y, dr, br] = PLATZ[hoch ? "hoch" : "quer"][i] || PLATZ.quer[0]; kamera(T[i]);
        const breit = hoch ? (i === 2 ? b * br : Math.min(b * br, h * (i ? .60 : .50) * .46)) : Math.min(b * br, h * .66 * 1.685), P = vorKamera(x * b, y * h, f);
        s.style.width = breit + "px"; s.style.transform = `translate3d(${P[0].toFixed(1)}px, ${P[1].toFixed(1)}px, ${P[2].toFixed(1)}px) rotateY(${(-kam.gier * 180 / Math.PI + dr).toFixed(2)}deg) rotateX(${(-kam.neig * 180 / Math.PI).toFixed(2)}deg) translate(-50%, -50%)`; s.P = P;
      });
    }

    const o = [0, 0, 0, 0], o2 = [0, 0, 0, 0], P = [0, 0, 0];
    function marke(i, x, y, a) { const m = marken[i]; if (a < .01) { if (m.style.visibility !== "hidden") m.style.visibility = "hidden"; return; } m.style.visibility = "visible"; m.style.opacity = a.toFixed(3); m.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 0)`; }
    function stern(x, y, gr, a, art) { stift.globalAlpha = a > 1 ? 1 : a; stift.drawImage(scheine[art], x - gr / 2, y - gr / 2, gr, gr); }

    function malen(p, zeit) {
      kamera(p); stift.setTransform(dpr, 0, 0, dpr, 0, 0); stift.clearRect(0, 0, b, h); stift.globalCompositeOperation = "lighter";
      const da = sanft((p - .06) / .08), ordnen = (p - .235) / .125, linie = sanft((p - .33) / .06), gross = klemme((kam.c[2] - 1500) / 2000), mass = h / 900;
      const drift = p < .3 ? (.3 - p) * 260 : 0;
      for (const s of sterne) {
        let e = 1;
        if (s.fern) { P[0] = s.fern[0]; P[1] = s.fern[1]; P[2] = s.fern[2]; }
        else {
          e = weich((ordnen - s.tag / TAGE * .28 - s.v * .22) / .5);
          if (e < 1) {
            const a = s.w + (1 - e) * 1.9, R = (.18 + s.v * .95) * 1500 * (b / h > 1 ? 1 : .8), k = Math.sin(e * Math.PI) * 170;
            P[0] = mische(1000 + Math.cos(a) * R * 1.25, s.b[0], e) + Math.cos(a + 2) * k; P[1] = mische(-60 + Math.sin(a) * R * .72, s.b[1], e) + Math.sin(a + 2) * k; P[2] = mische(-260 - s.g * 900, s.b[2], e);
          } else { P[0] = s.b[0]; P[1] = s.b[1]; P[2] = s.b[2]; }
        }
        P[0] += drift * (s.fern ? .4 : 0);
        if (!sehen(P, o)) continue;
        if (o[0] < -30 || o[0] > b + 30 || o[1] < -30 || o[1] > h + 30) continue;
        const fern = klemme(1.25 - o[3] / 5200, .12, 1), blink = s.g > .8 ? .82 + .18 * Math.sin(zeit * 1.6 + s.w * 9) : 1;
        const gr = (s.fern ? 7 + s.g * 24 : s.hell ? 30 : 12 + s.g * 12) * mass * klemme(o[2] * 1.25, s.fern ? .8 : .42, 2.1);
        stern(o[0], o[1], gr, da * blink * (s.fern ? .5 + s.g * .5 : mische(.6 + s.g * .4, s.hell ? 1 : .62, e)) * fern, s.fern ? (s.v > .85 ? 1 : 2) : s.v > .9 ? 1 : 0);
      }
      if (linie > 0) kerzen(linie, gross, mass);
      return zeit;
    }
    /// Zeichnet Kerzen, Kurslinie und Zonen zwischen die Sterne.
    function kerzen(a, gross, mass) {
      stift.lineCap = "round";
      for (let i = 0; i < TAGE; i++) {
        const k = K[i]; P[0] = k.x; P[1] = -k.hoch; P[2] = k.z; if (!sehen(P, o) || o[0] < -60 || o[0] > b + 60) continue; P[1] = -k.tief; if (!sehen(P, o2)) continue;
        const n = klemme(1.9 - o[3] / 1500) * a * .9; if (n > .02) {
          stift.globalAlpha = n; stift.strokeStyle = k.zu > k.auf ? "#dfe9ff" : "#6f8fd6"; stift.lineWidth = Math.max(.6, 1.1 * o[2]); stift.beginPath(); stift.moveTo(o[0], o[1]); stift.lineTo(o2[0], o2[1]); stift.stroke();
          P[1] = -k.auf; sehen(P, o); P[1] = -k.zu; sehen(P, o2); stift.globalAlpha = n * .75; stift.lineWidth = Math.max(2, 13 * o[2]); stift.lineCap = "butt"; stift.beginPath(); stift.moveTo(o[0], o[1]); stift.lineTo(o2[0], o2[1] + 1); stift.stroke();
        }
      }
      stift.strokeStyle = "#cdd8f0"; stift.lineJoin = "round"; stift.beginPath(); let neu = true;
      for (let i = 0; i < TAGE; i++) { const k = K[i]; P[0] = k.x; P[1] = -k.zu; P[2] = k.z; if (!sehen(P, o) || o[0] < -300 || o[0] > b + 300) { neu = true; continue; } neu ? stift.moveTo(o[0], o[1]) : stift.lineTo(o[0], o[1]); neu = false; }
      for (const [w, d] of [[14, .07], [5, .16], [1.8, .8]]) { stift.lineWidth = w * mische(.8, 1.3, gross) * mass; stift.globalAlpha = a * d * mische(.6, 1, gross); stift.stroke(); }
    }
    /// Spannt eine Zone als leuchtendes Band in den Raum.
    function zone(von, bis, y, dicke, farbe, a) {
      const e = []; for (const [t, d] of [[von, 0], [bis, 0], [bis, dicke], [von, dicke]]) { P[0] = t * SCHRITT; P[1] = -(y + d); P[2] = K[Math.round(klemme(t, 0, TAGE - 1))].z; if (!sehen(P, o)) return null; e.push([o[0], o[1]]); }
      const v = stift.createLinearGradient(e[0][0], 0, e[1][0], 0); v.addColorStop(0, farbe + "0)"); v.addColorStop(.3, farbe + ".34)"); v.addColorStop(.8, farbe + ".34)"); v.addColorStop(1, farbe + "0)");
      stift.globalAlpha = a; stift.fillStyle = v; stift.beginPath(); e.forEach((x, i) => (i ? stift.lineTo(x[0], x[1]) : stift.moveTo(x[0], x[1]))); stift.fill(); return e;
    }
    function strich(x, y, x2, y2, a) { const v = stift.createLinearGradient(x, y, x2, y2); v.addColorStop(0, "rgba(205,216,240,.9)"); v.addColorStop(1, "rgba(205,216,240,.15)"); stift.globalAlpha = a; stift.strokeStyle = v; stift.lineWidth = 1.2; stift.beginPath(); stift.moveTo(x, y); stift.lineTo(x2, y2); stift.stroke(); }

    function stationenMalen(p) {
      ZEIT.forEach((z, i) => {
        const s = schirme[i], t = texte[i]; if (!s) return; const a = fenster(p, ...z), nah = fenster(p, z[0] - .012, z[1] - .006, z[2] + .006, z[3] + .012);
        s.style.visibility = nah > .01 ? "visible" : "hidden"; s.style.opacity = nah.toFixed(3); t.style.visibility = a > .01 ? "visible" : "hidden"; t.style.opacity = sanft(a * 1.6 - .6).toFixed(3); t.style.transform = `translate3d(0, ${((1 - a) * (p < z[1] ? 26 : -26)).toFixed(1)}px, 0)`;
      });
      const [A, B, C] = ZEIT.map((z) => fenster(p, ...z)), m = h / 900;
      for (let i = 0; i < 3; i++) {
        const e = sanft(A * 1.5 - i * .2), x = hoch ? b * (.20 + i * .30) : b * (.09 + i * .115), y = hoch ? h * (.085 - (i === 1 ? .022 : 0)) : h * (.29 - (i === 1 ? .08 : i === 2 ? .03 : 0));
        if (e > .01) { sehen(schirme[0].P, o); strich(x, y, mische(x, o[0] - (hoch ? 0 : schirme[0].offsetWidth * .30), e), mische(y, o[1] - (hoch ? schirme[0].offsetHeight * .3 : 0), e), e * .8); stern(x, y, 90 * m * (.6 + .4 * e), e, i === 1 ? 1 : 0); }
        marke(i, x, y + 18 * m, hoch && i === 1 ? e : e);
      }
      if (B > .01) {
        const t0 = 118, ob = Math.max(...K.slice(124, 158).map((k) => k.hoch)) + 6, un = Math.min(...K.slice(120, 158).map((k) => k.tief)) - 40, e1 = zone(t0, 172, ob, 34, "rgba(255,186,120,", B), e2 = zone(t0, 172, un, 34, "rgba(120,190,255,", B);
        const fest = (e, i) => { if (!e) return marke(i, 0, 0, 0); const x = b * (i === 3 ? .80 : .715), k = klemme((x - e[0][0]) / (e[1][0] - e[0][0] || 1)), y = i === 3 ? mische(e[3][1], e[2][1], k) - 34 : mische(e[0][1], e[1][1], k) + 12; marke(i, x, y, y > 60 && y < h - 40 && !hoch ? B : 0); }; fest(e1, 3); fest(e2, 4);
      } else { marke(3, 0, 0, 0); marke(4, 0, 0, 0); }
      const mx = hoch ? b * .5 : b * .20, my = hoch ? h * .245 : h * .385, eins = sanft((p - ZEIT[2][1] - .012) / .035) * (C > 0 ? 1 : 0);
      for (let i = 0; i < 5; i++) {
        const e = sanft(C * 1.7 - i * .14), w = Math.PI * (1.08 + i * .21), x = hoch ? b * (.13 + i * .185) : mx + Math.cos(w) * b * .145, y = hoch ? h * (.11 + (i % 2) * .035) : my + Math.sin(w) * h * .215;
        if (e > .01) { strich(x, y, mische(x, mx, eins), mische(y, my, eins), e * .85); stern(x, y, 84 * m, e, i % 2); }
        marke(5 + i, x, y - 34 * Math.max(.8, m), e);
      }
      if (C > .01) { stern(mx, my, (150 + 150 * eins) * m, C * eins, 1); stern(mx, my, 70 * m, C * eins, 0); }
      marke(10, mx, my + 26 * m, C * eins);
    }

    /// Führt Sternwarte, Himmel und Titel.
    function kulisse(p) {
      const auf = weich((p - .045) / .10), rein = klemme((p - .12) / .13), k = rein * rein * (3 - 2 * rein), s = 1 + k * 5, a = 1 - sanft((rein - .52) / .2);
      links.style.transform = `translate3d(${(-auf * 32).toFixed(2)}%, 0, 0)`; rechts.style.transform = `translate3d(${(auf * 32).toFixed(2)}%, 0, 0)`;
      warte.style.visibility = a > .005 ? "visible" : "hidden"; warte.style.transform = `translate(-50%, -50%) scale(${s.toFixed(4)})`; warte.style.opacity = a.toFixed(3);
      nacht.style.opacity = (.52 * (1 - auf)).toFixed(3);
      const zu = sanft((p - .27) / .1), los = sanft((p - .92) / .06); himmel.style.opacity = (sanft((p - .04) / .05) * mische(1, mische(.34, .62, los), zu)).toFixed(3); himmel.style.transform = `scale(${(1.16 + p * .34).toFixed(4)}) rotate(${(p * -9).toFixed(2)}deg)`;
      const t = 1 - sanft((p - .13) / .05); kopf.style.opacity = t.toFixed(3); kopf.style.visibility = t > .01 ? "visible" : "hidden"; kopf.style.transform = `translate3d(0, ${((1 - t) * -30).toFixed(1)}px, 0)`;
      const e = sanft((p - .95) / .035); ende.style.opacity = e.toFixed(3); ende.style.visibility = e > .01 ? "visible" : "hidden"; ende.style.transform = `translate3d(0, ${((1 - e) * 24).toFixed(1)}px, 0)`;
    }
    function bild(p, zeit) {
      malen(p, zeit); kulisse(p); stationenMalen(p);
      welt.style.transform = `translateZ(${f}px) rotateZ(${kam.roll}rad) rotateX(${kam.neig}rad) rotateY(${kam.gier}rad) translate3d(${-kam.c[0]}px, ${-kam.c[1]}px, ${-kam.c[2]}px)`;
      stift.globalAlpha = 1;
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - h)); }
    function schritt(t) {
      const dt = Math.min(.05, (t - uhr) / 1000 || .016); uhr = t; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      bild(jetzt, t / 1000); laeuft = sicht; if (laeuft) requestAnimationFrame(schritt);
    }

    messen();
    if (still) { bild(1, 0); new ResizeObserver(() => { messen(); bild(1, 0); }).observe(buehne); return; }
    new ResizeObserver(() => { messen(); lesen(); bild(jetzt < 0 ? ziel : jetzt, uhr / 1000); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; if (sicht && !laeuft) { lesen(); laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) lesen(); }, { passive: true });
    lesen(); jetzt = ziel; bild(jetzt, 0);
  });
})();
