/// Kinoszene Tankspur: Beleg an der Säule, Nachtfahrt, Verbrauchskurve, Preis-Trend und zwei Jahre im Vergleich.
(function () {
  "use strict";
  const ORT = new URL("../../bilder/", document.currentScript.src);
  /// Straßenverlauf im Luftbild mit 1600 mal 900 Punkten.
  const WEG = [[826, 912], [850, 874], [867, 850], [883, 826], [898, 802], [911, 778], [921, 754], [928, 730], [932, 706], [934, 682], [932, 658], [926, 634], [916, 610], [904, 586], [889, 562], [874, 538], [861, 514], [852, 490], [847, 466], [846, 442], [850, 418], [864, 394], [887, 370], [915, 346], [946, 322], [965, 298], [971, 274], [965, 250], [947, 226], [928, 202], [909, 178], [893, 154], [884, 130], [893, 106], [921, 82], [945, 58], [941, 34], [948, 18]];
  /// Preislinie im Bildschirmfoto der Übersicht, Anteile von Breite und Höhe.
  const TREND = [[.0733, .6469], [.0942, .652], [.1163, .6568], [.1372, .6609], [.1581, .6619], [.1802, .6625], [.2012, .6627], [.2221, .6633], [.2442, .6595], [.2651, .6507], [.286, .6421], [.3081, .6373], [.3291, .6378], [.3512, .6381], [.3721, .6386], [.393, .6365], [.4151, .6252], [.436, .6134], [.457, .6048], [.4791, .6062], [.5, .6091], [.5209, .6121], [.543, .6145], [.564, .6265], [.5849, .6432], [.607, .6582], [.6279, .6555], [.6488, .6373], [.6709, .6155], [.6919, .6019], [.7128, .6048], [.7349, .6113], [.7558, .619], [.7779, .6295], [.7988, .6448], [.8198, .6601], [.8419, .6721], [.8628, .6708], [.8837, .6633], [.9058, .6534], [.9267, .644]];
  const FAHRTEN = [["2026-09-18", 5], ["2026-09-21", 5.7], ["2026-10-08", 5.4], ["2026-10-18", 5.1], ["2026-11-15", 6], ["2026-11-18", 5.2], ["2026-12-22", 5.8]];
  const WORTE = {
    de: { beleg: "Tankbeleg", zeilen: [["Super E10", ""], ["Menge", "24,50 L"], ["Preis je Liter", "1,679 €"], ["Gesamtpreis", "41,14 €"]], strecke: "Strecke", menge: "Menge", verbrauch: "Verbrauch", einheit: "L/100 km", ort: "de-DE",
      jahre: [["Ausgaben", "801,54 €", "762,72 €", 801.54, 762.72], ["Strecke", "7.737 km", "7.863 km", 7737, 7863], ["Verbrauch", "6,0 L/100 km", "5,7 L/100 km", 6, 5.7]] },
    en: { beleg: "Fuel receipt", zeilen: [["Super E10", ""], ["Volume", "24.50 L"], ["Price per litre", "1.679 €"], ["Total price", "41.14 €"]], strecke: "Distance", menge: "Volume", verbrauch: "Consumption", einheit: "L/100 km", ort: "en-GB",
      jahre: [["Spending", "801.54 €", "762.72 €", 801.54, 762.72], ["Distance", "7,737 km", "7,863 km", 7737, 7863], ["Consumption", "6.0 L/100 km", "5.7 L/100 km", 6, 5.7]] }
  };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const teil = (p, a, b) => klemme((p - a) / (b - a));
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const weich = (x) => { x = klemme(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const misch = (a, b, t) => a + (b - a) * t;
  const fenster = (p, a, b, r = .02) => Math.min(sanft((p - a) / r), 1 - sanft((p - b + r) / r));

  /// Verteilt n Punkte gleichmäßig über eine geglättete Linie.
  function glatt(P, n) {
    const F = [], L = [0];
    for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 12; k++) {
      const t = k / 12, [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]];
      F.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
    F.push(P[P.length - 1]);
    for (let i = 1; i < F.length; i++) L.push(L[i - 1] + Math.hypot(F[i][0] - F[i - 1][0], F[i][1] - F[i - 1][1]));
    const R = []; let j = 1;
    for (let i = 0; i < n; i++) { const s = L[L.length - 1] * i / (n - 1); while (j < L.length - 1 && L[j] < s) j++; const t = klemme((s - L[j - 1]) / (L[j] - L[j - 1] || 1)); R.push([misch(F[j - 1][0], F[j][0], t), misch(F[j - 1][1], F[j][1], t)]); }
    return R;
  }
  const N = 150, STRASSE = glatt(WEG, N), PREIS = glatt(TREND.map(([x, y]) => [x, y * 2.167]), N).map(([x, y]) => [x, y / 2.167]);
  const KURVE = glatt(FAHRTEN.map(([, v], i) => [i / 6 * 2.4, (v - 5) / 1]), N).map(([x, y]) => [x / 2.4, y]);

  window.STUDIO.szene("tankspur", (element, { sprache, daten, ruhig, sicher }) => {
    const L = sprache === "en" ? "en" : "de", W = WORTE[L], S = daten[L].szene, zahl = (n, k) => n.toLocaleString(W.ort, { minimumFractionDigits: k, maximumFractionDigits: k });
    const tag = (d) => new Date(d + "T12:00:00Z").toLocaleDateString(W.ort, { day: "numeric", month: "short" });
    const bild = (n, k = "") => `<img src="${new URL(`szene/tankspur/${n}-1600.webp`, ORT)}" srcset="${new URL(`szene/tankspur/${n}-1600.webp`, ORT)} 1600w, ${new URL(`szene/tankspur/${n}-2400.webp`, ORT)} 2400w" sizes="(max-aspect-ratio: 1/1) 178vh, 130vw" class="${k}" alt="" decoding="async">`;
    const tel = (i, innen = "") => `<div class="ts-glas wisch"><img src="${sicher(S[i].bild)}" width="860" height="1865" alt="" decoding="async">${innen}</div>`;
    element.classList.add("ts");
    if (ruhig) {
      element.innerHTML = `<div class="ts-still"><div class="ts-stillbild"><img src="${new URL("welt/tankspur-1600.webp", ORT)}" alt="" loading="lazy"></div><ol>${S.map((s, i) => `<li><div class="ts-tel">${tel(i)}</div><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></li>`).join("")}</ol></div>`;
      return;
    }
    const ziffer = `<span class="ts-walze"><i>${[..."01234567890"].map((z) => `<b>${z}</b>`).join("")}</i></span>`;
    element.innerHTML = `<div class="ts-weg"><div class="ts-buehne">
      <div class="ts-saeule">${bild("saeule")}</div>
      <div class="ts-land">${bild("strasse")}</div><div class="ts-nacht"></div>
      <div class="ts-beleg" aria-hidden="true"><h3>${W.beleg}</h3><p><span>${tag("2026-12-31")}</span></p>${W.zeilen.map(([a, b], i) => `<p data-z="${i}"><span>${a}</span><b>${b}</b></p>`).join("")}<div class="ts-striche"></div><i class="ts-strahl"></i></div>
      <div class="ts-tel" aria-hidden="true">${tel(0, '<u style="--x:51.2%;--y:51.6%;--b:45%"></u><u style="--x:3.8%;--y:51.6%;--b:45%"></u><u style="--x:3.8%;--y:59.2%;--b:92.4%"></u>')}${[1, 2, 3].map((i) => tel(i)).join("")}</div>
      <canvas aria-hidden="true"></canvas>
      <div class="ts-uhr" aria-hidden="true"><div><small>${W.strecke}</small><p class="ts-zaehler">${ziffer.repeat(3)}<em>${L === "en" ? "." : ","}</em>${ziffer}<span>km</span></p></div><div class="ts-ergebnis"><small>${W.verbrauch}</small><p><b></b><span>${W.einheit}</span></p></div></div>
      ${FAHRTEN.map(([d, v]) => `<p class="ts-punkt" aria-hidden="true"><b>${zahl(v, 1)}</b><span>${tag(d)}</span></p>`).join("")}
      <div class="ts-jahre" aria-hidden="true"><p class="ts-wahl"><b>2025</b><b>2026</b></p>${W.jahre.map((j) => `<div><small>${j[0]}</small><p><b>${j[1]}</b><i></i></p><p><b>${j[2]}</b><i></i></p></div>`).join("")}</div>
      ${S.map((s, i) => `<div class="ts-text t${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`).join("")}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".ts-weg"), buehne = q(".ts-buehne"), saeule = q(".ts-saeule"), land = q(".ts-land"), nacht = q(".ts-nacht"), beleg = q(".ts-beleg"), strahl = q(".ts-strahl"), telefon = q(".ts-tel"), glas = alle(".ts-glas"), felder = alle(".ts-glas u"), zeilen = alle(".ts-beleg [data-z]"), uhr = q(".ts-uhr"), walzen = alle(".ts-walze i"), ergebnis = q(".ts-ergebnis"), ergebnisZahl = q(".ts-ergebnis b"), punkte = alle(".ts-punkt"), jahre = q(".ts-jahre"), reihen = alle(".ts-jahre > div"), texte = alle(".ts-text"), flaeche = q("canvas"), stift = flaeche.getContext("2d");
    let B = 0, H = 0, hoch = false, dichte = 1, telB = 0, telH = 0;
    const zeig = (el, o, t) => { const an = o > .004; if (el.dataset.an !== String(an)) { el.dataset.an = an; el.style.visibility = an ? "visible" : "hidden"; } if (an) { el.style.opacity = o.toFixed(3); if (t) el.style.transform = t; } };

    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .85; element.dataset.art = hoch ? "hoch" : "quer";
      dichte = Math.min(devicePixelRatio || 1, 1.6, 2200 / B); flaeche.width = Math.round(B * dichte); flaeche.height = Math.round(H * dichte);
      telB = telefon.offsetWidth; telH = telefon.offsetHeight;
    }
    /// Füllt ein Band entlang einer Punktreihe mit wechselnder Breite.
    function band(P, breite, farbe, versatz = 0) {
      if (P.length < 2) return;
      const l = [], r = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = P[i][2] * breite / 2, o = P[i][2] * versatz;
        l.push([P[i][0] + nx * (o + w), P[i][1] + ny * (o + w)]); r.push([P[i][0] + nx * (o - w), P[i][1] + ny * (o - w)]);
      }
      stift.beginPath(); l.forEach((p, i) => (i ? stift.lineTo(p[0], p[1]) : stift.moveTo(p[0], p[1]))); r.reverse().forEach((p) => stift.lineTo(p[0], p[1])); stift.closePath(); stift.fillStyle = farbe; stift.fill();
    }
    const leucht = (P, rgb, o, kern = "255,244,226") => { [[13, .035], [8, .06], [4.6, .11], [2.4, .24]].forEach(([w, a]) => band(P, w, `rgba(${rgb},${a * o})`)); band(P, 1.15, `rgba(${rgb},${.95 * o})`); band(P, .42, `rgba(${kern},${.95 * o})`); };
    function schein(x, y, r, rgb, o) { const g = stift.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,250,240,${o})`); g.addColorStop(.12, `rgba(${rgb},${.75 * o})`); g.addColorStop(.4, `rgba(${rgb},${.16 * o})`); g.addColorStop(1, `rgba(${rgb},0)`); stift.fillStyle = g; stift.fillRect(x - r, y - r, r * 2, r * 2); }

    /// Kamera über dem Luftbild: Mitte in Bildpunkten und Vergrößerung.
    function kamera(p, kopf) {
      const k = Math.max(B / 1600, H / 900), auf = sanft(teil(p, .24, .30)), raus = weich(teil(p, .46, .585));
      const z = misch(misch(2.05, 1.62, auf), hoch ? 1.02 : 1.05, raus) + .05 * teil(p, .585, 1), hb = B / 2 / k / z, hh = H / 2 / k / z;
      const cx = klemme(misch(kopf[0] + (hoch ? 0 : 175), hoch ? 900 : 800, raus), hb, 1600 - hb), cy = klemme(misch(kopf[1] + 70 / z, 450, raus), hh, 900 - hh);
      return { s: k * z, x: B / 2 - cx * k * z, y: H / 2 - cy * k * z };
    }
    const kurvenOrt = (u, v) => (hoch ? [B * (.10 + .80 * u), H * (.60 - .15 * v)] : [B * (.08 + .82 * u), H * (.80 - .26 * v)]);
    /// Setzt das Telefon: Mitte, Breite, Drehung.
    const setzeTel = (x, y, b, ry, rz, o) => zeig(telefon, o, `translate3d(${(x - telB / 2).toFixed(1)}px,${(y - telH / 2).toFixed(1)}px,0) perspective(1800px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(b / telB).toFixed(4)})`);
    const stufen = (p, liste) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const a = liste[i - 1], b = liste[i], t = weich(teil(p, a[0], b[0])); return a.map((x, k) => misch(x, b[k], t)); };

    function male(p) {
      stift.setTransform(dichte, 0, 0, dichte, 0, 0); stift.clearRect(0, 0, B, H); stift.globalCompositeOperation = "lighter";
      const los = teil(p, .205, .265), da = sanft(teil(p, .225, .265));
      zeig(saeule, 1 - da, `translate3d(${(-4 * teil(p, 0, .2) - 10 * los * los).toFixed(2)}%,0,0) scale(${(1.10 + .10 * teil(p, 0, .22) + .35 * los * los).toFixed(4)})`);
      const scan = teil(p, .045, .15), bx = hoch ? B * .285 : B * .565, by = hoch ? H * .60 : H * .50, kommt = weich(teil(p, -.05, .03)), geht = weich(teil(p, .185, .225));
      zeig(beleg, 1 - geht, `translate3d(${bx.toFixed(1)}px,${(by + (1 - kommt) * H * .1 - geht * H * .25).toFixed(1)}px,0) translate(-50%,-50%) perspective(1300px) rotateX(${(10 - 5 * scan).toFixed(2)}deg) rotateY(${(-13 + 8 * scan).toFixed(2)}deg) rotateZ(${(-4 + 2 * scan).toFixed(2)}deg)`);
      strahl.style.transform = `translate3d(0,${(scan * beleg.offsetHeight).toFixed(1)}px,0)`; strahl.style.opacity = fenster(p, .035, .158, .012);
      zeilen.forEach((z, i) => z.classList.toggle("an", scan > .40 + i * .105));
      felder.forEach((f, i) => { const e = sanft(teil(scan, .52 + i * .12, .66 + i * .12)); f.style.opacity = e * (1 - teil(p, .19, .21)); f.style.transform = `scale(${(1.25 - .25 * e).toFixed(3)})`; });

      const fahrt = weich(teil(p, .235, .56)), kopfI = klemme(fahrt * (N - 1), 0, N - 1), kopf = STRASSE[Math.round(kopfI)], hebt = teil(p, .565, .635), kam = kamera(p, kopf);
      zeig(land, da, `translate3d(${kam.x.toFixed(2)}px,${kam.y.toFixed(2)}px,0) scale(${kam.s.toFixed(5)})`);
      zeig(nacht, da * (.10 + .56 * sanft(teil(p, .54, .62))));

      const unten = Math.max(H * 1.02, H * .685 + B * .30 * telH / telB), tief = Math.max(H, jahre.offsetTop + jahre.offsetHeight + 14 + B * .30 * telH / telB), t = hoch
        ? [[0, B * .74, H * .66, B * .47, -12, 3, 1], [.17, B * .73, H * .65, B * .49, -7, 2, 1], [.23, B * 1.4, H * .60, B * .49, -30, 6, 0], [.575, B * .5, H * 1.35, B * .56, 0, 0, 0], [.655, B * .5, unten, B * .60, 0, 0, 1], [.69, B * .5, unten, B * .60, 0, 0, 1], [.745, B * .5, H * .86, B * .90, 0, 0, 1], [.83, B * .5, H * .86, B * .90, 0, 0, 1], [.885, B * .5, tief + H * .02, B * .60, 0, 0, 1], [1, B * .5, tief, B * .60, 0, 0, 1]]
        : [[0, B * .83, H * .56, H * .375, -20, 3, 1], [.17, B * .82, H * .54, H * .385, -11, 1.5, 1], [.23, B * 1.25, H * .5, H * .39, -34, 6, 0], [.665, B * .70, H * 1.72, H * .70, 0, 0, 1], [.69, B * .69, H * 1.64, H * .72, 0, 0, 1], [.745, B * .69, H * .86, H * .72, 0, 0, 1], [.83, B * .69, H * .84, H * .72, 0, 0, 1], [.885, B * .82, H * .55, H * .385, -14, 0, 1], [1, B * .82, H * .53, H * .39, -10, 0, 1]];
      const s = stufen(p, t); setzeTel(...s.slice(1));
      [0, .29, .70, .862].forEach((a, i) => glas[i].classList.toggle("an", p >= a));

      if (los > 0 && los < 1) {
        const y = H * .58, l = weich(los), a = Math.sin(Math.PI * los); [[-.035, "255,58,26"], [.03, "255,58,26"], [0, "255,150,60"]].forEach(([d, rgb]) => { const P = []; for (let i = 0; i <= 24; i++) { const u = i / 24; P.push([B * (l * 2.1 - 1.1 + u * 1.1), y + H * d * (1 + u) + H * .05 * u * u, H * .010 * (.2 + u) * Math.min(1, (1 - u) * 7)]); } leucht(P, rgb, a); });
      }
      const j = sanft(teil(p, .865, .885)); zeig(jahre, j); if (da <= 0) punkte.forEach((k) => zeig(k, 0));
      if (da > 0) {
        const wohin = teil(p, .70, .745), zurueck = teil(p, .835, .885), r = glas[2].getBoundingClientRect(), o0 = buehne.getBoundingClientRect(), breit = Math.max(2.2, H * .0042), P = [], ende = hebt > 0 ? N - 1 : kopfI, ew = weich(wohin);
        for (let i = 0; i <= ende; i++) {
          const u = i / (N - 1), a = STRASSE[i], tief = klemme((a[1] - 10) / 890), m = weich(klemme(hebt * 1.5 - .5 * (1 - u)));
          let x = kam.x + a[0] * kam.s, y = kam.y + a[1] * kam.s, w = kam.s * (1.6 + 5.6 * tief);
          if (m > 0) { const [kx, ky] = kurvenOrt(KURVE[i][0], KURVE[i][1]); x = misch(x, kx, m); y = misch(y, ky, m) - Math.sin(m * Math.PI) * H * .05; w = misch(w, breit, m); }
          if (ew > 0) { x = misch(x, r.left - o0.left + PREIS[i][0] * r.width, ew); y = misch(y, r.top - o0.top + PREIS[i][1] * r.height, ew) - Math.sin(ew * Math.PI) * H * .06; w = misch(w, breit * .9, ew); }
          P.push([x, y, w]);
        }
        const o = da * (1 - sanft(teil(p, .83, .85))), kuehl = ew;
        if (o > 0) {
          const f = `${misch(255, 245, kuehl) | 0},${misch(112, 168, kuehl) | 0},${misch(26, 78, kuehl) | 0}`;
          if (hebt < 1) { const e = 1 - weich(hebt); band(P, 30, `rgba(255,120,40,${.030 * o * e})`); band(P, 18, `rgba(255,110,34,${.045 * o * e})`); band(P, .5, `rgba(255,36,18,${.9 * o * e})`, 1.15); band(P, 1.5, `rgba(255,40,16,${.24 * o * e})`, 1.15); }
          leucht(P, f, o);
          const k = P[P.length - 1]; if (k) schein(k[0], k[1], Math.max(26, k[2] * 9) * (1 + hebt * .3), f, o * (1 - .35 * hebt));
        }
        FAHRTEN.forEach((x, i) => {
          const e = Math.min(sanft((p - .612 - i * .006) / .02), 1 - sanft(teil(p, .70, .715))), k = P[Math.round(i / 6 * (N - 1))]; zeig(punkte[i], e);
          if (e > 0 && k) { const oben = x[1] >= 5.35, rand = klemme(k[0], B * .04 + 24, B * .96 - 24); schein(k[0], k[1], breit * 8, "255,150,60", e); punkte[i].style.transform = `translate3d(${rand.toFixed(1)}px,${(k[1] + (oben ? -1 : 1) * breit * 5).toFixed(1)}px,0) translate(${i === 3 ? "-4%" : i === 2 ? "-22%" : "-50%"},${oben ? "-100%" : "0"})`; }
        });
        if (j > 0) reihen.forEach((el, i) => { const g = Math.max(W.jahre[i][3], W.jahre[i][4]); [...el.querySelectorAll("i")].forEach((z, k) => { const e = weich(teil(p, .87 + i * .018 + k * .008, .945 + i * .012)), r2 = z.getBoundingClientRect(), x0 = r2.left - o0.left, y0 = r2.top - o0.top + r2.height / 2, l = r2.width * (W.jahre[i][3 + k] / g) * e, rgb = k ? "190,202,211" : "245,168,78"; if (l < 4) return; const Q = []; for (let n = 0; n <= 20; n++) Q.push([x0 + l * n / 20, y0, breit * (.35 + .65 * n / 20)]); leucht(Q, rgb, 1); schein(x0 + l, y0, breit * 9, rgb, 1); }); });
      }
      const ab = Math.min(sanft(teil(p, .275, .30)), 1 - sanft(teil(p, .555, .575))); zeig(uhr, ab, `translate3d(0,${((1 - ab) * 24).toFixed(1)}px,0)`);
      if (ab > 0) {
        const km = 663 * fahrt; let rest = km * 10; const st = [1, 10, 100, 1000].map((g) => { const x = rest / g, f = x - Math.floor(x), lang = g === 1 ? f : klemme((((rest % g) / g) - (1 - 1 / g)) * g); return (Math.floor(x) % 10) + lang; }); [3, 2, 1, 0].forEach((g, i) => { walzen[i].style.transform = `translate3d(0,${(-st[g] * 100 / 11).toFixed(3)}%,0)`; });
        ergebnis.style.opacity = sanft(teil(p, .49, .51)); ergebnisZahl.textContent = zahl(5.8, 1);
      }
      [[-.02, .20], [.285, .465], [.60, .845], [.865, 1.2]].forEach(([a, b], i) => { const e = fenster(p, i ? a : -1, b, .022); zeig(texte[i], e, `translate3d(0,${((1 - e) * (p > (a + b) / 2 ? -26 : 26)).toFixed(1)}px,0)`); });
    }

    let ziel = 0, jetzt = -1, sicht = false, laeuft = false, uhrzeit = 0;
    const lesen = () => { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); };
    function schritt(z) { const dt = Math.min(.05, (z - uhrzeit) / 1000 || .016); uhrzeit = z; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel; male(jetzt); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt); }
    const los = () => { if (!laeuft && sicht) { laeuft = true; uhrzeit = performance.now(); requestAnimationFrame(schritt); } };
    messen(); lesen(); jetzt = ziel; male(jetzt);
    new ResizeObserver(() => { messen(); lesen(); jetzt = ziel; male(jetzt); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(element);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
  });
})();
