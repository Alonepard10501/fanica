/// Kinoszene Campus Clash: ein Schultag vom Morgen bis in die Nacht, die Kamera zieht durch das aufgeschnittene Schulhaus.
(function () {
  "use strict";
  if (!window.STUDIO) return;
  window.STUDIO.szene("campus", (el, { sprache, daten, sicher, ruhig }) => {
    const O = "bilder/szene/campus/", W = "bilder/welt/", d = daten || {}, S = (d[sprache] || {}).szene || (d.de || {}).szene || [];
    if (S.length < 4) return;
    const galerie = ((d[sprache] || {}).galerie || {}).bilder || [], markt = (d.bilder || []).findIndex((b) => /campus-markt/.test(b.datei));
    const M = markt < 0 ? null : { ...galerie[markt], bild: d.bilder[markt].datei };
    const HAUS = [1400, 1590], HOF = { x: 700, y: 706 };
    /// Räume mit Ausschnitt im Haus, Wandbild und davor stehenden Dingen.
    const RAEUME = [
      { id: "klasse", von: [568, 697, 264, 263], wand: "campus-klassenzimmer", s: S[1], dinge: ["pult-l", "pult-r", "lampe"], mass: [1300, 1758, .53] },
      { id: "sport", von: [855, 985, 272, 250], wand: "campus-sporthalle", s: S[2], dinge: ["traverse", "ring", "strahler-l", "strahler-r"], mass: [1300, 1927, .74] },
      { id: "markt", von: [283, 980, 262, 255], wand: "campus-markthalle", s: M || S[2], dinge: ["markise", "kisten-l", "kisten-r"], mass: [1300, 2018, .62] },
      { id: "zimmer", von: [562, 392, 276, 276], wand: "campus-zimmer", s: S[3], dinge: ["podest", "bett-l", "bett-r"], mass: [1300, 2086, .34] }
    ];
    const ZEITEN = [[0, 7.6], [.085, 8], [.17, 9.4], [.31, 12.1], [.43, 15], [.56, 16.6], [.67, 18], [.765, 19], [.885, 21], [1, 22.3]];
    const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
    const zwischen = (liste, p) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const [a, u] = liste[i - 1], [b, v] = liste[i]; return u + (v - u) * klemme((p - a) / (b - a)); };
    const telefon = (s) => `<div class="ca-telefon"><img src="${sicher(s.bild)}" alt="" width="860" height="1861" decoding="sync"></div>`;
    const wort = (s) => `<div class="ca-wort"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`;
    const bild = (n, k = n) => `<img class="ca-${k}" src="${O}${n}.webp" alt="" decoding="async">`;

    if (ruhig) {
      el.classList.add("still");
      el.innerHTML = `<div class="ca-still"><div class="ca-stillhof" style="background-image:url(${O}himmel-abend.webp)"><div style="background-image:url(${O}rasen.webp)"></div>${bild("haus")}</div><ol>${[S[0], S[1], S[2], M, S[3]].filter(Boolean).map((s) => `<li>${telefon(s)}${wort(s)}</li>`).join("")}</ol></div>`;
      return;
    }

    el.innerHTML = `<div class="ca-buehne">
      <div class="ca-himmel">${["nacht", "abend", "tag", "morgen"].map((n) => `<img src="${O}himmel-${n}.webp" alt="" decoding="async">`).join("")}</div><i class="ca-sonne"></i>
      <div class="ca-welt"><i class="ca-rasen" style="background-image:url(${O}rasen.webp)"></i><i class="ca-rasen tag" style="background-image:url(${O}rasen-tag.webp)"></i>${bild("haus")}${bild("haus-tag")}<svg class="ca-uhr" viewBox="-40 -40 80 80" aria-hidden="true"><path class="ca-stunde" d="M0 5V-19"/><path class="ca-minute" d="M0 6V-28"/><circle r="3.4"/></svg></div>
      ${RAEUME.map((r) => `<div class="ca-raum r-${r.id}"><div class="ca-innen"><img class="ca-wand" src="${W}${r.wand}.webp" alt="" decoding="async"><i class="ca-licht"></i>${r.dinge.map((n) => bild(n)).join("")}</div><i class="ca-glut"></i></div>`).join("")}
      <div class="ca-nacht"></div><div class="ca-staub"><i></i></div><div class="ca-lese"></div>
      <div class="ca-hof">${bild("hof-l")}${bild("hof-r")}</div>
      <div class="ca-halt h-hof">${telefon(S[0])}${wort(S[0])}</div>
      ${RAEUME.map((r) => `<div class="ca-halt h-${r.id}">${telefon(r.s)}${wort(r.s)}</div>`).join("")}</div>`;
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
    const buehne = q(".ca-buehne"), welt = q(".ca-welt"), himmel = q(".ca-himmel"), [, abend, tag, morgen] = himmel.children, haustag = q(".ca-haus-tag"), rasentag = q(".ca-rasen.tag"), sonne = q(".ca-sonne"), hof = q(".ca-hof"), nacht = q(".ca-nacht"), lese = q(".ca-lese");
    const raeume = alle(".ca-raum").map((e) => ({ e, innen: e.firstElementChild, glut: e.lastElementChild, wand: e.querySelector(".ca-wand"), licht: e.querySelector(".ca-licht"), dinge: [...e.firstElementChild.children].slice(2) })), halte = alle(".ca-halt").map((e) => ({ e, telefon: e.querySelector(".ca-telefon"), wort: e.querySelector(".ca-wort") }));
    const stunde = q(".ca-stunde"), minute = q(".ca-minute");
    let B = 0, H = 0, hoch = false, wege = [], jetzt = -1, ziel = 0, sicht = false, laeuft = false, uhr = 0;

    /// Kameraweg in Hauskoordinaten: Mitte und Vergrößerung.
    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .8; el.dataset.art = hoch ? "hoch" : "quer";
      const s0 = hoch ? B / 940 : Math.max(H / 1400, B / 2700), raum = RAEUME.map(({ von: [x, y, w, h] }) => ({ x: x + w / 2, y: y + h / 2, s: Math.max(B / w, H / h) }));
      const hofbild = { x: HOF.x - (hoch ? 0 : .05 * B / s0), y: hoch ? 700 + .06 * H / s0 : HOF.y, s: s0 }, mitte = (a, b, k) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, s: s0 * k });
      wege = [[0, hofbild], [.085, { ...hofbild, s: s0 * 1.07 }], [.17, raum[0]], [.31, raum[0]], [.37, mitte(raum[0], raum[1], 1.7)], [.43, raum[1]], [.56, raum[1]], [.615, mitte(raum[1], raum[2], 1.5)], [.67, raum[2]], [.765, raum[2]], [.825, mitte(raum[2], raum[3], 1.55)], [.885, raum[3]], [1, raum[3]]];
      wege.s0 = s0; wege.raum = raum;
      raeume.forEach((r, i) => {
        const [, , w, h] = RAEUME[i].von, [mb, mh, lage] = RAEUME[i].mass, ob = w * raum[i].s, oh = h * raum[i].s, wb = Math.max(B, H * mb / mh), wh = wb * mh / mb;
        Object.assign(r.e.style, { width: `${ob}px`, height: `${oh}px`, left: `${(B - ob) / 2}px`, top: `${(H - oh) / 2}px` });
        Object.assign(r.innen.style, { width: `${B}px`, height: `${H}px`, left: `${(ob - B) / 2}px`, top: `${(oh - H) / 2}px` });
        Object.assign(r.wand.style, { width: `${wb}px`, height: `${wh}px`, left: `${(B - wb) / 2}px`, top: `${(H - wh) * lage}px` });
        const oben = (oh - H) / 2 + (H - wh) * lage; r.oben = (oh - H) / 2; r.deckt = Math.max(1, ob / wb, (oh / 2) / Math.max(1, oh / 2 - oben), (oh / 2) / Math.max(1, oben + wh - oh / 2));
      });
    }
    function kamera(p) {
      let i = 1; while (i < wege.length - 1 && p > wege[i][0]) i++;
      const [a, u] = wege[i - 1], [b, v] = wege[i], t = klemme((p - a) / (b - a)), e = i === 1 ? t : sanft(t), s = Math.exp(Math.log(u.s) + (Math.log(v.s) - Math.log(u.s)) * e);
      const k = Math.abs(v.s / u.s - 1) > .01 ? (s - u.s) / (v.s - u.s) * (v.s > u.s ? u.s ? v.s / s : 1 : v.s / s) : e;
      return { x: u.x + (v.x - u.x) * k, y: u.y + (v.y - u.y) * k, s };
    }
    const AN = [[-1, .1], [.155, .325], [.415, .575], [.655, .78], [.87, 2]];
    function male() {
      if (!H) return;
      const p = jetzt, k = kamera(p), t = zwischen(ZEITEN, p), tief = Math.log(k.s / wege.s0);
      welt.style.transform = `translate3d(${(B / 2 - k.x * k.s).toFixed(2)}px, ${(H / 2 - k.y * k.s).toFixed(2)}px, 0) scale(${k.s.toFixed(4)})`;
      himmel.style.transform = `translate3d(${((HOF.x - k.x) * .1 * k.s / wege.s0 * .4).toFixed(1)}px, ${((HOF.y - k.y) * .08).toFixed(1)}px, 0) scale(${(1.12 + tief * .06).toFixed(4)})`;
      const hell = klemme((t - 7.5) / 2), dunkel = sanft((t - 15.5) / 2.6);
      morgen.style.opacity = (1 - sanft(hell)).toFixed(3); tag.style.opacity = (1 - dunkel).toFixed(3); abend.style.opacity = (1 - sanft((t - 18.5) / 2)).toFixed(3);
      haustag.style.opacity = rasentag.style.opacity = (1 - dunkel).toFixed(3);
      const bogen = klemme((t - 6.6) / 11.6); sonne.style.transform = `translate3d(${(B * (.06 + bogen * .92)).toFixed(1)}px, ${(H * (.62 - Math.sin(bogen * Math.PI) * .52)).toFixed(1)}px, 0)`; sonne.style.opacity = (1 - sanft((t - 17) / 1.4)).toFixed(3);
      stunde.setAttribute("transform", `rotate(${(t * 30).toFixed(1)})`); minute.setAttribute("transform", `rotate(${(t * 360 % 360).toFixed(1)})`);
      hof.style.opacity = (1 - sanft(tief / .5)).toFixed(3); hof.style.visibility = tief < .5 ? "visible" : "hidden"; hof.style.transform = `scale(${(k.s / wege.s0 * (1 + tief * .5)).toFixed(4)})`;
      const nah = wege.raum.reduce((n, z, i) => (Math.hypot(k.x - z.x, k.y - z.y) < Math.hypot(k.x - wege.raum[n].x, k.y - wege.raum[n].y) ? i : n), 0);
      raeume.forEach((r, i) => {
        const z = wege.raum[i], v = k.s / z.s, glut = Math.min(sanft((v - .34) / .07), 1 - sanft((v - .42) / .1)), drin = v > .415;
        r.e.style.visibility = v > .34 && i === nah ? "visible" : "hidden"; if (v <= .34 || i !== nah) return;
        const [von, bis] = AN[i + 1], im = klemme((p - von) / (Math.min(bis, 1) - von)), mx = (z.x - k.x) * k.s, my = (z.y - k.y) * k.s;
        r.e.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0) scale(${v.toFixed(4)})`;
        r.glut.style.opacity = glut.toFixed(3); r.innen.style.visibility = drin ? "inherit" : "hidden"; if (!drin) return;
        const voll = sanft((v - .6) / .4), deckt = r.deckt + (1 - r.deckt) * voll; r.innen.style.transform = `scale(${deckt.toFixed(4)})`; const luft = 1 - voll, hinab = `0 ${((r.oben / deckt + (hoch ? H * .14 : 0)) * luft).toFixed(1)}px`;
        r.dinge.forEach((x) => { x.style.translate = /traverse|markise/.test(x.className) ? `0 ${(-r.oben / deckt * luft).toFixed(1)}px` : /pult|kisten|bett/.test(x.className) ? hinab : ""; });
        r.wand.style.scale = (1.02 + im * .05).toFixed(4);
        r.dinge.forEach((x, n) => { x.style.scale = (1 + im * (.09 + n * .02)).toFixed(4); });
        r.licht.style.opacity = (.35 + .65 * im).toFixed(3); r.licht.style.translate = `${((im - .5) * 18).toFixed(1)}% 0`;
      });
      halte.forEach((h, i) => {
        const [von, bis] = AN[i], auf = von < 0 ? 1 : sanft((p - von) / .04), zu = bis > 1 ? 1 : 1 - sanft((p - (bis - .035)) / .035), o = Math.min(auf, zu);
        h.e.style.visibility = o > .01 ? "visible" : "hidden"; if (o <= .01) return;
        const im = klemme((p - von) / (bis - von));
        h.wort.style.opacity = o.toFixed(3); h.wort.style.transform = `translate3d(0, ${((1 - auf) * 26 - (1 - zu) * 26).toFixed(1)}px, 0)`;
h.telefon.style.transform = `translate3d(0, ${((1 - auf) * H * .95 + (1 - zu) * H * .95).toFixed(1)}px, 0) rotate(${((1 - auf) * -5 + (im - .5) * 1.6).toFixed(2)}deg)`;
      });
      nacht.style.opacity = sanft((p - .9) / .1).toFixed(3); lese.style.opacity = Math.max(1 - sanft((p - .07) / .05), 0).toFixed(3);
    }
    function lesen() { const r = el.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); }
    function schritt(z) {
      const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z;
      jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .4 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8));
      if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      male(); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
    }
    const los = () => { if (!laeuft && sicht) { laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } };
    new ResizeObserver(() => { messen(); lesen(); male(); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; buehne.classList.toggle("laeuft", sicht); lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
    messen(); lesen(); jetzt = ziel; male();
  });
})();
