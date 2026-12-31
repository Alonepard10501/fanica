/// Kinoszene NeonPunkt: der Punkt verlässt das Telefon, wächst 48 Stunden in einer dunklen Halle und färbt sie ein.
(function () {
  "use strict";
  if (!window.STUDIO) return;
  window.STUDIO.szene("neonpunkt", (el, { sprache, daten, sicher, ruhig }) => {
    const O = "bilder/szene/neonpunkt/", d = daten || {}, S = (d[sprache] || {}).szene || (d.de || {}).szene || [];
    if (S.length < 4) return;
    const FARBEN = ["#FF10F0", "#00FFFF", "#FFFF00", "#FF9F00", "#BC13FE", "#FF3131", "#1F51FF", "#ADFF2F", "#00FF7F", "#7DF9FF", "#FF6EC7", "#FFD300", "#00BFFF", "#6F00FF", "#FF4D6D", "#39FF14"];
    /// Ort des Punkts im Hallenbild und seine Radien je Bild, gemessen in Bildbreiten.
    const HALLE = { quer: { b: 1760, h: 990, x: 0.7074, y: 0.4151, r: [0.0053, 0.0076, 0.0109, 0.0157, 0.0225, 0.0322, 0.0463, 0.0664, 0.0953, 0.1368] }, hoch: { b: 900, h: 1600, x: 0.5762, y: 0.4047, r: [0.0109, 0.0156, 0.0224, 0.0322, 0.0462, 0.0663, 0.0951, 0.1365, 0.196, 0.2812] } }, N = 10;
    /// Größe der App-Aufnahme und Mitte und Radius des Punkts darin, in Bildpunkten.
    const APP = { b: 824, h: 1830, x: 391, y: 1327.5, r: 24.5 };
    const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weg = (p, a, b) => klemme((p - a) / (b - a)), misch = (a, b, t) => a + (b - a) * t;
    const wort = (s, n) => `<div class="ne-wort w${n}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`;
    const schirm = (s) => `<img src="${sicher(s.bild)}" alt="" width="824" height="1830" decoding="sync">`;

    if (ruhig) {
      el.classList.add("still");
      el.innerHTML = `<div class="ne-still"><div class="ne-stillbild"><img src="${O}quer-6.webp" alt=""><i class="ne-ton"></i><i class="ne-stillpunkt"></i></div><ol>${S.map((s) => `<li>${s.bild ? `<div class="ne-telefon">${schirm(s)}</div>` : `<div class="ne-sprung"><i></i><i></i></div>`}<div class="ne-wort"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div></li>`).join("")}</ol></div>`;
      return;
    }

    el.innerHTML = `<div class="ne-buehne"><div class="ne-halle"><canvas aria-hidden="true"></canvas><i class="ne-ton"></i></div><div class="ne-lese"></div>
      <div class="ne-telefon eins">${schirm(S[0])}${schirm(S[1])}<i></i></div>${wort(S[0], 0)}${wort(S[1], 1)}${wort(S[2], 2)}
      <div class="ne-uhr" aria-hidden="true"><b>00:00</b><span>48 h</span></div>
      <i class="ne-schein"></i><i class="ne-ring"></i><button type="button" class="ne-punkt" aria-label="${sicher(S[2].titel)}"></button>
      <div class="ne-voll" aria-hidden="true">48:00</div>
      <div class="ne-telefon zwei">${schirm(S[3])}</div>${wort(S[3], 3)}</div>`;
    const q = (s) => el.querySelector(s), buehne = q(".ne-buehne"), halle = q(".ne-halle"), leinwand = q("canvas"), g = leinwand.getContext("2d", { alpha: false }), t1 = q(".eins"), t2 = q(".zwei"), [start, spiel, fleck] = t1.children, worte = [0, 1, 2, 3].map((n) => q(`.w${n}`));
    const punkt = q(".ne-punkt"), schein = q(".ne-schein"), ring = q(".ne-ring"), uhr = q(".ne-uhr"), ziffern = q(".ne-uhr b"), voll = q(".ne-voll"), lese = q(".ne-lese");
    const bilder = { quer: [], hoch: [] };
    let B = 0, H = 0, art = "", M = null, A = null, T = null, jetzt = -1, ziel = 0, sicht = false, laeuft = false, zeit = 0, extra = 0, stoss = 0, farbe = "", gemalt = "";

    function laden() {
      if (bilder[art].length) return;
      const reihe = [...Array(N).keys()].sort((a, b) => Math.abs(a - jetzt * N) - Math.abs(b - jetzt * N));
      reihe.forEach((i) => { const b = new Image(); b.decoding = "async"; b.src = `${O}${art}-${i}.webp`; bilder[art][i] = b; b.decode().then(() => { b.fertig = true; gemalt = ""; if (sicht) male(); }).catch(() => {}); });
    }
    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; art = B / H < .8 ? "hoch" : "quer"; el.dataset.art = art; M = HALLE[art];
      const s = Math.max(B / M.b, H / M.h); A = { s, x: (B - M.b * s) / 2, y: (H - M.h * s) / 2 };
      const f = Math.min(devicePixelRatio || 1, M.b / Math.min(B, M.b * s), 1.5); leinwand.width = Math.round(B * f); leinwand.height = Math.round(H * f); A.f = f; gemalt = "";
      const rb = spiel.clientWidth, rh = spiel.clientHeight, v = Math.max(rb / APP.b, rh / APP.h), px = spiel.offsetLeft + spiel.clientLeft + rb / 2 + (APP.x - APP.b / 2) * v, py = spiel.offsetTop + spiel.clientTop + rh / 2 + (APP.y - APP.h / 2) * v;
      T = { x: t1.offsetLeft + px, y: t1.offsetTop + py, r: APP.r * v }; fleck.style.cssText += `left:${px}px;top:${py}px;width:${T.r * 4.4}px`; laden();
    }
    /// Hallenbild zwischen zwei Wachstumsstufen, auf Wunsch gespiegelt.
    function licht(i, spiegel, kraft) {
      const k = `${i.toFixed(2)}${spiegel}${kraft.toFixed(2)}`; if (k === gemalt) return;
      const a = bilder[art][Math.floor(i)], b = bilder[art][Math.min(N - 1, Math.floor(i) + 1)]; if (!a || !a.fertig) return; gemalt = k;
      const m = A.s * A.f, w = leinwand.width; g.setTransform(spiegel ? -m : m, 0, 0, m, spiegel ? w - A.x * A.f : A.x * A.f, A.y * A.f);
      g.globalAlpha = 1; g.drawImage(a, 0, 0, M.b, M.h); if (b.fertig && i % 1 > .01) { g.globalAlpha = i % 1; g.drawImage(b, 0, 0, M.b, M.h); }
      g.setTransform(1, 0, 0, 1, 0, 0); if (kraft < 1) { g.globalAlpha = 1 - kraft; g.fillStyle = "#000"; g.fillRect(0, 0, w, leinwand.height); } g.globalAlpha = 1;
    }
    const radius = (i) => { const a = Math.min(N - 2, Math.floor(i)); return misch(M.r[a], M.r[a + 1], i - a) * M.b * A.s; };
    const zeige = (e, o) => { e.style.visibility = o > .005 ? "visible" : "hidden"; e.style.opacity = o.toFixed(3); };
    const UHR = (h) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.floor(h % 1 * 60)).padStart(2, "0")}`;
    function male() {
      if (!H || !M) return;
      const p = jetzt, zwei = p >= .485, flug = sanft(weg(p, .1, .185)), w1 = weg(p, .185, .455), w2 = weg(p, .515, .74), flut = weg(p, .72, .8), aus = sanft(weg(p, .855, .9)), tipp = sanft(weg(p, .465, .485));
      const nr = (zwei ? 1 : 0) + extra, neu = FARBEN[((nr % 16) + 16) % 16]; if (neu !== farbe) { farbe = neu; buehne.style.setProperty("--f", neu); }
      const ort = { x: A.x + M.x * M.b * A.s, y: A.y + M.y * M.h * A.s };
      let i = zwei ? w2 * 9 : w1 * 7.6, r = radius(i), x = zwei ? B - ort.x : ort.x, y = ort.y;
      if (!zwei) { r = misch(T.r, r, flug); x = misch(T.x, x, flug); y = misch(T.y, y, flug) - Math.sin(flug * Math.PI) * H * .08; r *= 1 - tipp * .94; }
      else { const auf = sanft(weg(p, .487, .515)); r *= auf; const weit = Math.hypot(Math.max(x, B - x), Math.max(y, H - y)) * 1.04; r = misch(r, weit, flut * flut * flut); if (aus) { const zx = t2.offsetLeft + t2.offsetWidth / 2, zy = t2.offsetTop + t2.offsetHeight * .5; x = misch(x, zx, aus); y = misch(y, zy, aus); r = misch(r, 0, Math.sqrt(aus)); } }
      r *= 1 + stoss * .16;
      const an = 1; punkt.style.visibility = schein.style.visibility = an && r > .6 ? "visible" : "hidden";
      punkt.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(r / 500).toFixed(5)})`; schein.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${((r * 2.3 + H * .08) / 500).toFixed(4)})`; schein.style.opacity = (Math.max(.15, 1 - flut) * (.55 + .45 * flug)).toFixed(3);
      punkt.style.pointerEvents = flug === 1 && !tipp && !flut || zwei && !flut && p > .515 ? "auto" : "none";
      const welle = weg(p, .472, .535), wr = stoss > .01 ? 1 - stoss : welle; ring.style.visibility = (welle > 0 && welle < 1) || stoss > .01 ? "visible" : "hidden"; ring.style.opacity = (1 - wr).toFixed(3);
      if (stoss > .01) ring.dataset.x = x, ring.dataset.y = y; ring.style.transform = `translate3d(${(stoss > .01 ? x : ort.x).toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(((stoss > .01 ? r : radius(7.6) * .5) + wr * H * .7) / 500).toFixed(4)})`;
      halle.style.opacity = (aus ? misch(1, .55, aus) : 1).toFixed(3); licht(aus > .5 ? 4 : i, aus > .5 ? false : zwei, aus > .5 ? (art === "hoch" ? .5 : .85) : zwei ? .3 + .7 * weg(p, .487, .53) : (.42 + .58 * flug) * (1 - tipp * .8));
      halle.style.transform = `scale(${(1 + (zwei ? w2 : w1) * .035).toFixed(4)})`;
      const nach = 1; start.style.opacity = (1 - nach).toFixed(3); spiel.style.opacity = nach.toFixed(3); fleck.style.opacity = flug > 0 ? 1 : 0;
      zeige(t1, 1 - sanft(weg(p, .19, .25))); t1.style.transform = `translate3d(${(-sanft(weg(p, .16, .25)) * B * .07).toFixed(1)}px, 0, 0) scale(${(1 - sanft(weg(p, .16, .25)) * .06).toFixed(4)})`;
      [[-1, .14], [.235, .45], [.52, .705], [.9, 2]].forEach(([a, b], n) => { const o = (a < 0 ? 1 : sanft(weg(p, a, a + .035))) * (b > 1 ? 1 : 1 - sanft(weg(p, b, b + .03))); zeige(worte[n], o); worte[n].style.transform = `translate3d(0, ${((1 - (a < 0 ? 1 : sanft(weg(p, a, a + .05)))) * 28).toFixed(1)}px, 0)`; });
      const h = zwei ? w2 * 38 + flut * 10 : w1 * 40; zeige(uhr, Math.max(sanft(weg(p, .235, .27)) * (1 - tipp), sanft(weg(p, .52, .55)) * (1 - sanft(weg(p, .705, .735))))); ziffern.textContent = UHR(h); uhr.dataset.seite = zwei ? "r" : "l";
      zeige(voll, sanft(weg(p, .785, .81)) * (1 - sanft(weg(p, .852, .865)))); voll.style.transform = `translate(-50%, -50%) scale(${(.94 + weg(p, .785, .86) * .06).toFixed(4)})`;
      zeige(t2, sanft(weg(p, .888, .915))); t2.style.transform = `scale(${(.9 + sanft(weg(p, .87, .92)) * .1).toFixed(4)})`; lese.style.opacity = (1 - flut).toFixed(3); lese.dataset.seite = zwei && aus < .5 ? "r" : "l";
    }
    function lesen() { const r = el.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); }
    function schritt(z) {
      const dt = Math.min(.05, (z - zeit) / 1000 || .016); zeit = z; stoss = stoss > .01 ? stoss * Math.exp(-dt * 6) : 0;
      jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .4 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8));
      if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      male(); laeuft = sicht && (jetzt !== ziel || stoss > 0); if (laeuft) requestAnimationFrame(schritt);
    }
    const los = () => { if (!laeuft && sicht) { laeuft = true; zeit = performance.now(); requestAnimationFrame(schritt); } };
    punkt.addEventListener("click", () => { extra++; stoss = 1; los(); });
    new ResizeObserver(() => { messen(); lesen(); male(); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
    lesen(); jetzt = ziel; messen(); male();
  });
})();
