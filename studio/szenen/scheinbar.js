/// Kinoszene ScheinBar: Schein wird gelesen, Kugeln werden gezogen, Treffer leuchten auf.
(function () {
  "use strict";
  const ORT = new URL("../../bilder/szene/scheinbar/", document.currentScript.src);
  const FOLGEN = { quer: { n: 72, b: 1920, h: 1080 }, hoch: { n: 48, b: 800, h: 1200 } };
  /// Scrollstand zu Filmzeit.
  const LAUF = [[0, 0], [.11, .135], [.23, .295], [.42, .37], [.50, .47], [.68, .72], [.755, .79], [.84, .905], [.95, 1], [1, 1]];
  /// Gezogene Kugel und ihr Feld auf dem Schein.
  const TREFFER = [["k7", "z2-7"], ["k24", "z2-24"]];
  const WORTE = { de: { zwei: "2 Richtige" }, en: { zwei: "2 matches" } };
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

  window.STUDIO.szene("scheinbar", (element, { sprache, daten, ruhig, sicher }) => {
    const L = sprache === "en" ? "en" : "de", W = WORTE[L], S = daten[L].szene;
    const tel = (i, innen = "") => `<div class="sb-glas wisch"><img src="${sicher(S[i].bild)}" width="810" height="1800" alt="" decoding="async">${innen}</div>`;
    const standbild = (n) => `<picture><source media="(max-aspect-ratio: 17/20)" srcset="${new URL(`hoch-${n}.webp`, ORT)}"><img src="${new URL(`quer-${n}.webp`, ORT)}" alt=""></picture>`;
    element.classList.add("sb");
    if (ruhig) {
      element.innerHTML = `<div class="sb-still"><div class="sb-stillbild">${standbild("treffer")}</div><ol>${S.map((s, i) => `<li><div class="sb-tel">${tel(i)}</div><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></li>`).join("")}</ol></div>`;
      return;
    }
    element.innerHTML = `<div class="sb-weg"><div class="sb-buehne">
      <div class="sb-grund">${standbild("anfang")}</div><canvas aria-hidden="true"></canvas>
      <svg aria-hidden="true">${TREFFER.map(() => '<path class="hof"/><path class="kern"/>').join("")}</svg>
      <p class="sb-chip" aria-hidden="true">${W.zwei}</p>
      <div class="sb-tel" aria-hidden="true">${tel(0, '<u style="--x:3.4%;--y:6.9%;--b:93%;--h:8.4%"></u>')}${tel(1, '<u style="--x:2.6%;--y:36.4%;--b:96%;--h:44%"></u>')}${tel(2, '<u style="--x:3.2%;--y:57.6%;--b:93.4%;--h:16.4%"></u>')}${tel(3, '<u style="--x:3%;--y:26.4%;--b:94%;--h:4.2%"></u>')}</div>
      ${S.map((s, i) => `<div class="sb-text t${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`).join("")}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".sb-weg"), buehne = q(".sb-buehne"), flaeche = q("canvas"), stift = flaeche.getContext("2d", { alpha: false }), linien = alle("svg path"), chip = q(".sb-chip"), telefon = q(".sb-tel"), glas = alle(".sb-glas"), rahmen = alle(".sb-glas u"), texte = alle(".sb-text");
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
        ? [[0, .5, 1.05, .62, 0, 0, 1], [.05, .56, .80, .66, 0, 14, 1], [.12, .60, .70, .70, 0, 13, 1], [.27, .60, .69, .70, 0, 12, 1], [.33, .44, .565, .72, 0, -8, 1], [.44, .44, .555, .72, 0, -7, 1], [.50, .5, 1.02, .64, 0, 0, 1], [.66, .5, 1.02, .64, 0, 0, 1], [.72, .5, .60, .64, 0, 0, 1], [.79, .5, .60, .64, 0, 0, 1], [.86, .5, .74, .64, 0, 0, 1], [1, .5, .725, .64, 0, 0, 1]].map(oben)
        : [[0, B * 1.12, H * .58, G * .36, -34, 4, 0], [.135, B * 1.14, H * .57, G * .355, -26, 3, 0], [.185, B * .895, H * .555, G * .355, -14, 1, 1], [.27, B * .89, H * .55, G * .36, -9, 0, 1], [.33, B * .895, H * .55, G * .37, -5, 0, 1], [.43, B * .895, H * .545, G * .37, -7, 0, 1], [.49, B * 1.18, H * .54, G * .36, -30, 0, 0], [.655, B * 1.18, H * .56, G * .36, -30, 0, 0], [.735, B * .865, H * .55, G * .375, -13, 0, 1], [.80, B * .87, H * .55, G * .375, -10, 0, 1], [.87, B * .885, H * .55, G * .37, -9, 0, 1], [1, B * .885, H * .545, G * .375, -6, 0, 1]];
      setzeTel(...stufen(p, t).slice(1));
      [0, .29, .535, .83].forEach((a, i) => glas[i].classList.toggle("an", p >= a));
      [[.17, .27], [.335, .44], [.735, .80], [.90, 2]].forEach(([a, b], i) => { rahmen[i].style.opacity = fenster(p, a, b, .02); });
      const da = punkte ? sanft(teil(p, .885, .90)) : 0; chip.parentNode.dataset.treffer = da > 0;
      TREFFER.forEach(([kugel, feld], i) => {
        const e = weich(teil(p, .885 + i * .02, .94 + i * .02)), hof = linien[i * 2], kern = linien[i * 2 + 1]; hof.style.opacity = da * .4; kern.style.opacity = da; if (!da) return;
        const a = ort(kugel, k), b = ort(feld, k), biegung = (b[1] - a[1]) * .5, d = `M${a[0].toFixed(1)} ${(a[1] + lage().h * .032).toFixed(1)}C${a[0].toFixed(1)} ${(a[1] + biegung).toFixed(1)} ${b[0].toFixed(1)} ${(b[1] - biegung).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
        [hof, kern].forEach((l) => { l.setAttribute("d", d); l.setAttribute("pathLength", "1"); l.style.strokeDashoffset = (1 - e).toFixed(4); });
      });
      const ce = punkte ? sanft(teil(p, .955, .98)) : 0; if (ce > 0) { const a = ort("z2-24", k); zeig(chip, ce, `translate3d(${a[0].toFixed(1)}px,${(a[1] + lage().h * .03).toFixed(1)}px,0) translate(-50%,0) scale(${(.9 + .1 * ce).toFixed(3)})`); } else zeig(chip, 0);
      [[-1, .265], [.295, .455], [.495, .795], [.825, 2]].forEach(([a, b], i) => { const e = fenster(p, a, b); const frei = i || hoch ? 0 : 1 - weich(teil(p, .125, .175)); zeig(texte[i], e, `translate3d(${(frei * B * .095).toFixed(1)}px,${((1 - e) * (p > (a + b) / 2 ? -24 : 24) - frei * H * .17).toFixed(1)}px,0)`); });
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
