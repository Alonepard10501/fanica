/// Kinoszene Grow All-In-One: Zeitraffer eines Keimlings, daneben blättert das Tagebuch mit; die Schrift liegt auf den Seiten.
(function () {
  "use strict";
  const PFAD = "bilder/szene/grow/";
  const FOLGEN = { quer: { n: 80, b: 1600, h: 900 }, hoch: { n: 48, b: 720, h: 1280 } };
  /// Scrollstand zu Filmzeit.
  const LAUF = [[0, 0], [.10, .085], [.235, .245], [.395, .352], [.445, .428], [.59, .552], [.64, .628], [.78, .752], [.83, .828], [1, 1]];
  const SEITEN = [[.215, .352], [.428, .552], [.628, .752], [.828, 1.2]];
  const WORTE = {
    de: { titel: "Aus Tagen wird<br>ein Tagebuch.", unter: "Ein Zeitraffer vom Keimling bis zur Jungpflanze.", tag: "Tag {n}", werte: [["Temperatur", "22,4 °C"], ["Luftfeuchte", "61 %"], ["Notiz", "Neues Blattpaar"]], plan: ["Wochenplan", "Zielbereiche", "Lernteil"], bild: "Zeitraffer: Ein Kräuterkeimling wächst unter einer Lampe, daneben liegt ein aufgeschlagenes Tagebuch.", ende: "Nur für Erwachsene, im Rahmen der geltenden Gesetze." },
    en: { titel: "Days become<br>a diary.", unter: "A time-lapse from seedling to young plant.", tag: "Day {n}", werte: [["Temperature", "22.4 °C"], ["Humidity", "61 %"], ["Note", "New pair of leaves"]], plan: ["Weekly plan", "Target ranges", "Learning section"], bild: "Time-lapse: a herb seedling grows under a lamp, next to it lies an open diary.", ende: "Adults only, within the applicable laws." }
  };
  const FOTOS = [3, 13, 27, 36], SB = 430, SH = 560;
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const zeit = (p) => { let i = 1; while (i < LAUF.length - 1 && p > LAUF[i][0]) i++; const [a, u] = LAUF[i - 1], [b, v] = LAUF[i]; return u + (v - u) * klemme((p - a) / (b - a)); };
  const datei = (art, i) => `${PFAD}${art}-${String(i).padStart(3, "0")}.webp`;

  /// Rechnet die Abbildung eines Rechtecks auf vier Bildpunkte aus.
  function auflegen(B, H, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
    const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, n = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / n, h = (dx1 * sy - sx * dy1) / n;
    return `matrix3d(${[(x1 - x0 + g * x1) / B, (y1 - y0 + g * y1) / B, 0, g / B, (x3 - x0 + h * x3) / H, (y3 - y0 + h * y3) / H, 0, h / H, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => +v.toFixed(7)).join(",")})`;
  }
  /// Lädt eine Bildfolge grob nach fein und hält nur die Bilder um den aktuellen Stand entpackt.
  function folge(art, fertig) {
    const n = FOLGEN[art].n, roh = new Array(n), offen = new Set(), bilder = new Map(), reihe = []; let aus = false, mitte = 0, richtung = 1;
    for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) if (!reihe.includes(i)) reihe.push(i);
    async function hole() { while (!aus && reihe.length) { const i = reihe.shift(); try { const a = await fetch(datei(art, i)); if (a.ok) { roh[i] = await a.blob(); if (Math.abs(i - mitte) < 9) fenster(mitte); } } catch { roh[i] = undefined; } } }
    function entpacke(i) { if (!roh[i] || bilder.has(i) || offen.has(i)) return; offen.add(i); createImageBitmap(roh[i]).then((b) => { offen.delete(i); if (aus || Math.abs(i - mitte) > 14) return b.close(); bilder.set(i, b); fertig(); }, () => offen.delete(i)); }
    function fenster(m) { richtung = m < mitte ? -1 : m > mitte ? 1 : richtung; mitte = m; for (const [i, b] of bilder) if (Math.abs(i - m) > 14 && bilder.size > 3) { b.close(); bilder.delete(i); } entpacke(m); for (let k = 1; k <= 8; k++) { entpacke(m + k * richtung); if (k < 4) entpacke(m - k * richtung); } if (!roh[m]) for (let k = 1; k <= 8; k++) if (roh[m - k] || roh[m + k]) { entpacke(m - k); entpacke(m + k); break; } }
    return { start() { for (let k = 0; k < 6; k++) hole(); }, nimm(i) { fenster(i); for (let k = 0; k < n; k++) for (const j of [i - k, i + k]) if (bilder.has(j)) return [bilder.get(j), j]; return null; }, ende() { aus = true; bilder.forEach((b) => b.close()); bilder.clear(); } };
  }

  window.STUDIO.szene("grow", (el, { sprache, ruhig, sicher, setzen }) => {
    const S = window.STUDIO, W = WORTE[sprache] || WORTE.de, stationen = S.feld("grow", "szene") || [], tagText = (n) => S.setzen(W.tag, { n });
    const still = ruhig || location.protocol === "file:" || !("createImageBitmap" in window) || Boolean(navigator.connection && navigator.connection.saveData);
    const foto = (i) => `<figure><img src="${PFAD}tag-${i}.webp" alt="" width="300" height="300" loading="lazy"><figcaption>${tagText(FOTOS[i])}</figcaption></figure>`;
    const links = [`<div class="gr-foto">${foto(0)}</div>`, `<div class="gr-foto">${foto(1)}</div><dl>${W.werte.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`, `<ul>${W.plan.map((x) => `<li>${x}</li>`).join("")}</ul>`, `<div class="gr-paar">${FOTOS.map((_, i) => foto(i)).join("")}</div>`];
    el.classList.add("gr"); el.classList.toggle("gr-still", still);
    el.innerHTML = `<div class="gr-weg"><div class="gr-buehne">
      <div class="gr-film"><img class="gr-stand" alt="${W.bild}" decoding="async"><canvas aria-hidden="true"></canvas>
        ${still ? "" : stationen.map((x, i) => `<div class="gr-seite gr-links" data-i="${i}" aria-hidden="true">${links[i]}</div><div class="gr-seite gr-rechts" data-i="${i}"><small>${tagText([5, 18, 29, 37][i])}</small><h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></div>`).join("")}</div>
      <div class="gr-rand"></div>
      <div class="gr-kopf"><h2>${W.titel}</h2><p>${W.unter}</p></div>
      ${still ? `<ol class="gr-liste">${stationen.map((x, i) => `<li>${foto(i)}<h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></li>`).join("")}</ol>` : `<p class="gr-tag" aria-hidden="true"></p>`}
      <p class="gr-ende">${W.ende}</p>
    </div></div>`;
    const q = (s) => el.querySelector(s), weg = q(".gr-weg"), buehne = q(".gr-buehne"), rahmen = q(".gr-film"), stand = q(".gr-stand"), leinwand = q("canvas"), stift = leinwand.getContext("2d", { alpha: false }), kopf = q(".gr-kopf"), zaehler = q(".gr-tag"), ende = q(".gr-ende"), L = [...el.querySelectorAll(".gr-links")], R = [...el.querySelectorAll(".gr-rechts")], punkte = {};
    let art = "", film = null, bild = -1, jetzt = -1, ziel = 0, laeuft = false, sicht = false, nah = false, uhr = 0, mb = 0, mh = 0, tag = -1;

    async function holePunkte(a) { if (!punkte[a]) punkte[a] = fetch(`${PFAD}punkte-${a}.json`).then((r) => r.json()).catch(() => null); punkte[a] = await punkte[a]; if (a === art) { bild = -1; malen(); } }
    function vorladen() { if (still || film) return; holePunkte(art); film = folge(art, () => { bild = -1; anstossen(); }); film.start(); }
    function messen() {
      const b = buehne.clientWidth, h = still ? innerHeight : buehne.clientHeight, neu = b / h < .85 ? "hoch" : "quer"; if (!b || !h) return;
      if (neu !== art) { art = neu; el.dataset.art = art; const f = FOLGEN[art]; if (film) film.ende(); film = null; leinwand.width = f.b; leinwand.height = f.h; leinwand.classList.remove("da"); bild = -1; stand.src = datei(art, still ? f.n - 1 : 0); if (nah) vorladen(); }
      const f = FOLGEN[art], k = still ? b / f.b : art === "hoch" ? Math.max(b / f.b, h / f.h) : Math.min(b / f.b, h / f.h) * 1.004; mb = f.b * k; mh = f.h * k; rahmen.style.width = mb + "px"; rahmen.style.height = mh + "px";
      rahmen.classList.toggle("gr-schmal", mb < b - 4); rahmen.classList.toggle("gr-flach", mh < h - 4);
    }
    function seite(s, ecken, a) {
      if (a < .01 || !ecken) { if (s.dataset.an) { s.dataset.an = ""; s.style.visibility = "hidden"; } return; }
      s.dataset.an = "1"; s.style.visibility = "visible"; s.style.transform = auflegen(SB, SH, ecken.map(([x, y]) => [x * mb, y * mh])); s.style.setProperty("--a", (a * 125 - 25).toFixed(1) + "%"); s.classList.toggle("gr-voll", a > .995);
    }
    function malen() {
      if (still || !mb) return;
      const p = Math.max(0, jetzt), t = zeit(p), f = FOLGEN[art], i = Math.round(t * (f.n - 1)), P = punkte[art] && punkte[art].seiten;
      if (film && i !== bild) { const b = film.nimm(i); if (b) { stift.drawImage(b[0], 0, 0); leinwand.classList.add("da"); bild = b[1]; } else bild = -1; }
      const e = P && P[bild < 0 ? i : bild];
      SEITEN.forEach(([von, bis], k) => { const a = Math.min((t - von) / .045, (bis - t) / .008); if (L[k]) { seite(L[k], e && e.l, klemme(a)); seite(R[k], e && e.r, klemme(a - .25)); } });
      const o = 1 - sanft((p - .075) / .05); kopf.style.opacity = o.toFixed(3); kopf.style.visibility = o > .01 ? "visible" : "hidden"; kopf.style.transform = `translate3d(0, ${((o - 1) * 26).toFixed(1)}px, 0)`;
      const n = Math.max(1, Math.round(1 + t * 44)); if (n !== tag) { tag = n; zaehler.textContent = tagText(n); } zaehler.style.opacity = (sanft((p - .13) / .05) * (1 - sanft((p - .90) / .03))).toFixed(3);
      const z = sanft((p - .925) / .04); ende.style.opacity = z.toFixed(3); ende.style.visibility = z > .01 ? "visible" : "hidden";
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - buehne.clientHeight)); }
    function schritt(z) {
      const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .35 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      malen(); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
    }
    function anstossen() { if (still || laeuft || !sicht) return; laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); }

    messen(); new ResizeObserver(() => { messen(); lesen(); bild = -1; malen(); }).observe(buehne);
    if (still) return;
    new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { nah = true; vorladen(); o.disconnect(); } }, { rootMargin: "120% 0px" }).observe(el);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); anstossen(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); anstossen(); } }, { passive: true });
    lesen(); jetzt = ziel; malen();
  });
})();
