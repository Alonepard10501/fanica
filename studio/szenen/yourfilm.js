/// Kinoszene YourFilm: Vorführraum, Barcode, Film mit Ausgaben und Exemplar, Regal.
(function () {
  "use strict";
  const ORT = new URL("../../bilder/szene/yourfilm/", document.currentScript.src);
  const FOLGEN = { quer: { n: 72, b: 1600, h: 900 }, hoch: { n: 48, b: 900, h: 1350 } };
  /// Scrollstand zu Filmzeit.
  const LAUF = [[0, 0], [.10, .13], [.17, .20], [.25, .29], [.30, .33], [.37, .41], [.47, .53], [.53, .585], [.60, .60], [.67, .70], [.75, .80], [.81, .86], [.93, 1], [1, 1]];
  const WORTE = { de: { film: "Film", ausgabe: "Ausgabe", exemplar: "Exemplar", drei: ["Blu-ray", "4K", "Steelbook"] }, en: { film: "Film", ausgabe: "Release", exemplar: "Copy", drei: ["Blu-ray", "4K", "Steelbook"] } };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const teil = (p, a, b) => klemme((p - a) / (b - a));
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const weich = (x) => { x = klemme(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const misch = (a, b, t) => a + (b - a) * t;
  const fenster = (p, a, b, r = .025) => Math.min(sanft((p - a) / r), 1 - sanft((p - b + r) / r));
  const stufen = (p, liste) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const a = liste[i - 1], b = liste[i], t = weich(teil(p, a[0], b[0])); return a.map((x, k) => misch(x, b[k], t)); };
  const zeit = (p) => { let i = 1; while (i < LAUF.length - 1 && p > LAUF[i][0]) i++; const [a, u] = LAUF[i - 1], [b, v] = LAUF[i]; return misch(u, v, teil(p, a, b)); };
  const datei = (art, i) => new URL(`${art}-${String(i).padStart(3, "0")}.avif`, ORT).href;

  /// Lädt die Bildfolge grob nach fein und hält nur Bilder um den aktuellen Stand entpackt.
  function folge(art, fertig) {
    const n = FOLGEN[art].n, roh = new Array(n), offen = new Set(), bilder = new Map(), reihe = [];
    let aus = false, richtung = 1, mitte = 0;
    for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) if (!reihe.includes(i)) reihe.push(i);
    async function hole() { while (!aus && reihe.length) { const i = reihe.shift(); try { const a = await fetch(datei(art, i)); if (a.ok) { roh[i] = new Blob([await a.arrayBuffer()], { type: "image/avif" }); if (Math.abs(i - mitte) < 9) rahmen(mitte); } } catch { roh[i] = undefined; } } }
    function entpacke(i) { if (!roh[i] || bilder.has(i) || offen.has(i)) return; offen.add(i); createImageBitmap(roh[i]).then((b) => { offen.delete(i); if (aus || Math.abs(i - mitte) > 14) return b.close(); bilder.set(i, b); fertig(i); }, () => offen.delete(i)); }
    function rahmen(m) {
      richtung = m < mitte ? -1 : m > mitte ? 1 : richtung; mitte = m;
      for (const [i, b] of bilder) if (Math.abs(i - m) > 14 && bilder.size > 3) { b.close(); bilder.delete(i); }
      entpacke(m); for (let k = 1; k <= 7; k++) { entpacke(m + k * richtung); if (k < 4) entpacke(m - k * richtung); }
      if (!roh[m]) for (let k = 1; k <= 8; k++) if (roh[m - k] || roh[m + k]) { entpacke(m - k); entpacke(m + k); break; }
    }
    return { start() { for (let k = 0; k < 5; k++) hole(); }, nimm(i) { rahmen(i); for (let k = 0; k < n; k++) for (const j of [i - k, i + k]) if (bilder.has(j)) return bilder.get(j); return null; }, ende() { aus = true; bilder.forEach((b) => b.close()); bilder.clear(); } };
  }

  window.STUDIO.szene("yourfilm", (element, { sprache, daten, ruhig, sicher }) => {
    const L = sprache === "en" ? "en" : "de", W = WORTE[L], S = daten[L].szene;
    const tel = (i, innen = "") => `<div class="yf-glas wisch"><img src="${sicher(S[i].bild)}" width="540" height="1200" alt="" decoding="async">${innen}</div>`;
    const standbild = (n) => `<picture><source media="(max-aspect-ratio: 17/20)" srcset="${new URL(`hoch-${n}.webp`, ORT)}"><img src="${new URL(`quer-${n}.webp`, ORT)}" alt=""></picture>`;
    element.classList.add("yf");
    if (ruhig) {
      element.innerHTML = `<div class="yf-still"><div class="yf-stillbild">${standbild("ebenen")}</div><ol>${S.map((s, i) => `<li><div class="yf-tel">${tel(i)}</div><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></li>`).join("")}</ol></div>`;
      return;
    }
    element.innerHTML = `<div class="yf-weg"><div class="yf-buehne">
      <div class="yf-grund">${standbild("anfang")}</div><canvas aria-hidden="true"></canvas>
      <div class="yf-ring" aria-hidden="true"></div>
      ${["film", "ausgabe", "exemplar"].map((n) => `<p class="yf-schild ${n}" aria-hidden="true"><b>${W[n]}</b></p>`).join("")}
      <div class="yf-tel" aria-hidden="true">${S.map((_, i) => tel(i)).join("")}</div>
      ${S.map((s, i) => `<div class="yf-text t${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`).join("")}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".yf-weg"), buehne = q(".yf-buehne"), flaeche = q("canvas"), stift = flaeche.getContext("2d", { alpha: false }), schilder = alle(".yf-schild"), ring = q(".yf-ring"), telefon = q(".yf-tel"), glas = alle(".yf-glas"), texte = alle(".yf-text");
    let B = 0, H = 0, art = "", film = null, punkte = null, telB = 0, telH = 0, gemalt = null, jetzt = 0;
    const zeig = (el, o, t) => { const an = o > .004; if (el.dataset.an !== String(an)) { el.dataset.an = an; el.style.visibility = an ? "visible" : "hidden"; } if (an) { el.style.opacity = o.toFixed(3); if (t) el.style.transform = t; } };
    const lage = () => { const F = FOLGEN[art], s = Math.max(B / F.b, H / F.h), x = (B - F.b * s) / 2, y = (H - F.h * s) / 2; return { s, x, y, b: F.b * s, h: F.h * s }; };

    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; telB = telefon.offsetWidth; telH = telefon.offsetHeight;
      const neu = B / H < .85 ? "hoch" : "quer", d = Math.min(devicePixelRatio || 1, 2, FOLGEN[neu].b * 1.25 / B); flaeche.width = Math.round(B * d); flaeche.height = Math.round(H * d); gemalt = null; element.dataset.art = neu;
      if (neu === art) return; art = neu; punkte = null; film?.ende(); const f = folge(art, () => { if (film === f) male(jetzt); }); film = f; f.start();
      fetch(new URL(`punkte-${art}.json`, ORT)).then((a) => a.json()).then((j) => { if (film === f) { punkte = j; male(jetzt); } }, () => {});
    }
    const ort = (name, k) => { const i = Math.floor(k), a = punkte[i][name], b = punkte[Math.min(punkte.length - 1, i + 1)][name], g = lage(), t = k - i; return [g.x + misch(a[0], b[0], t) * g.b, g.y + misch(a[1], b[1], t) * g.h]; };
    const setzeTel = (x, y, b, ry, rz, o) => zeig(telefon, o, `translate3d(${(x - telB / 2).toFixed(1)}px,${(y - telH / 2).toFixed(1)}px,0) perspective(1800px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(b / telB).toFixed(4)})`);

    function male(p) {
      const hoch = art === "hoch", n = FOLGEN[art].n, k = zeit(p) * (n - 1), bild = film.nimm(Math.round(k));
      if (bild && bild !== gemalt) { const g = lage(), d = flaeche.width / B; stift.imageSmoothingQuality = "high"; stift.drawImage(bild, g.x * d, g.y * d, g.b * d, g.h * d); gemalt = bild; }
      const G = Math.min(H, B * .6), oben = (z) => [z[0], z[1] * B, z[2] * H + z[3] * B / telB * telH / 2, z[3] * B, z[4], z[5], z[6]];
      const t = hoch
        ? [[0, .5, 1.05, .62, 0, 0, 1], [.17, .5, 1.05, .62, 0, 0, 1], [.25, .5, .66, .62, 0, 0, 1], [.30, .5, .66, .62, 0, 0, 1], [.36, .5, .75, .62, 0, 0, 1], [.49, .5, .75, .62, 0, 0, 1], [.56, .5, .66, .62, 0, 0, 1], [.68, .5, .66, .62, 0, 0, 1], [.80, .5, .68, .62, 0, 0, 1], [.90, .5, .60, .64, 0, 0, 1], [1, .5, .60, .64, 0, 0, 1]].map(oben)
        : [[0, B * .87, H * 1.7, G * .37, -26, 5, 0], [.17, B * .87, H * 1.5, G * .37, -26, 5, 1], [.25, B * .875, H * .55, G * .37, -12, 0, 1], [.30, B * .875, H * .55, G * .37, -10, 0, 1], [.36, B * .89, H * 1.5, G * .37, -24, -4, 1], [.48, B * .89, H * 1.5, G * .37, -24, 4, 1], [.545, B * .885, H * .55, G * .37, -13, 0, 1], [.64, B * .885, H * .55, G * .37, -9, 0, 1], [.69, B * .89, H * .55, G * .365, -13, 0, 1], [.82, B * .885, H * .55, G * .37, -8, 0, 1], [.91, B * .80, H * .545, G * .385, -6, 0, 1], [1, B * .80, H * .54, G * .385, -3, 0, 1]];
      setzeTel(...stufen(p, t).slice(1));
      [0, .375, .67, .857].forEach((a, i) => glas[i].classList.toggle("an", p >= a));
      const g = lage(), namen = ["film", "ausgabe", "exemplar"], ab = hoch ? [[-.235, .015], [0, -.075], [.15, -.03]] : [[.10, 0], [0, -.17], [.25, -.10]];
      schilder.forEach((el, i) => { const o = punkte ? fenster(p, .375 + i * .018, .495, .02) : 0; if (o <= 0) return zeig(el, 0); const a = ort(namen[i], k); zeig(el, o, `translate3d(${klemme(a[0] + ab[i][0] * g.h, el.offsetWidth / 2 + 8, B - el.offsetWidth / 2 - 8).toFixed(1)}px,${(a[1] + ab[i][1] * g.h).toFixed(1)}px,0) translate(-50%,-50%)`); });
      const ro = punkte ? fenster(p, .755, .83, .025) : 0; if (ro > 0) { const a = ort("luecke", k); zeig(ring, ro, `translate3d(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px,0) translate(-50%,-50%) scale(${(1.25 - .25 * weich(teil(p, .755, .79))).toFixed(3)})`); } else zeig(ring, 0);
      [[-1, .325], [.36, .605], [.68, .835], [.865, 2]].forEach(([a, b], i) => { const e = fenster(p, a, b); zeig(texte[i], e, `translate3d(0,${((1 - e) * (p > (a + b) / 2 ? -24 : 24)).toFixed(1)}px,0)`); });
    }

    let ziel = 0, sicht = false, laeuft = false, uhrzeit = 0;
    const lesen = () => { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); };
    function schritt(z) { const dt = Math.min(.05, (z - uhrzeit) / 1000 || .016); uhrzeit = z; jetzt = Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel; male(jetzt); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt); }
    const los = () => { if (!laeuft && sicht) { laeuft = true; uhrzeit = performance.now(); requestAnimationFrame(schritt); } };
    messen(); lesen(); jetzt = ziel; male(jetzt);
    new ResizeObserver(() => { messen(); lesen(); jetzt = ziel; male(jetzt); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(element);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
  });
})();
