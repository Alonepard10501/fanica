/// Kinoszene Instinct Scoring: Gang durch den Wald von Ziel zu Ziel, die Kamera folgt dem Scrollstand.
(function () {
  "use strict";
  if (!window.STUDIO) return;
  window.STUDIO.szene("instinct", (el, { sprache, daten, sicher, ruhig }) => {
  const O = "bilder/szene/instinct/", D = (daten && daten[sprache] && daten[sprache].szene) || (daten && daten.de.szene) || [];
  if (!D.length) return;
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const telefon = (s) => `<div class="wa-telefon"><i></i><img src="${sicher(s.bild)}" alt="" width="860" height="1864" decoding="sync"></div>`;
  const wort = (s, i) => `<div class="wa-wort" data-n="${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`;

  if (ruhig) {
    el.classList.add("still");
    el.innerHTML = `<div class="wa-still"><img class="wa-grund" src="${O}weg.webp" alt="" width="1920" height="1080" decoding="async"><ol>${D.map((s, i) => `<li>${telefon(s)}${wort(s, i)}</li>`).join("")}</ol></div>`;
    return;
  }

  /// Welt in Einheiten: tausend Einheiten sind eine Bühnenhöhe, der Weg läuft in die Tiefe.
  const BRENN = 900, AUGE = 235, SCHRITT = 1750, ERSTES = 620, HALT = 500;
  const tiefe = (i) => ERSTES + i * SCHRITT;
  const ZIELE = [["pflock", 150, -95, 60], ["hirsch", 350, 40, 330], ["reh", 330, -60, 300], ["scheibe", 300, 300, 230], ["keiler", 370, -70, 290]];
  const SEITE = [.2, -.2, .22, 0, .21], SINN = [1, -1, 1, -1, 1];
    const nah0 = (d) => d.z - tiefe(d.nr) + HALT;
  const dinge = [];
  const welt = (name, breite, x, z, art = "baum", spiegel = false, nr = 0) => dinge.push({ name, breite, x, z, art, spiegel, nr });
  const zufall = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(4217);
  for (let z = 240, k = 0; z < tiefe(D.length - 1) + 3000; z += 215 + zufall() * 110, k++) {
    const seite = k % 2 ? 1 : -1, x = seite * (430 + zufall() * 560);
    welt(`stamm-${1 + (k * 2 + (k >> 2)) % 3}`, 560 + zufall() * 170, x, z, "baum", zufall() > .5);
  }
  for (let z = 420; z < tiefe(D.length - 1) + 1800; z += 590) welt("farn", 2300, (zufall() - .5) * 160, z, "farn", zufall() > .5);
  for (let z = 1050; z < tiefe(D.length - 1) + 2600; z += 830) welt("nebel", 3600, (zufall() - .5) * 700, z, "nebel", zufall() > .5);
  D.forEach((s, i) => { const [n, b, x, z] = ZIELE[i % ZIELE.length]; welt(n, b, x, tiefe(i) + z, "ziel", false, i); });
  dinge.sort((a, b) => b.z - a.z);

  el.innerHTML = `<div class="wa-buehne">
    <div class="wa-fern"><img src="${O}weg.webp" alt="" decoding="async"><img src="${O}weg.webp" alt="" decoding="async"></div>
    <div class="wa-raum" aria-hidden="true">${dinge.map((d) => `<img class="wa-${d.art}" src="${O}${d.name}.webp" alt="" decoding="async">`).join("")}</div>
    <div class="wa-licht"></div><div class="wa-abend"></div><div class="wa-staub"><i></i></div><div class="wa-lese"></div>
    ${D.map(telefon).join("")}${D.map(wort).join("")}
    <ol class="wa-spur" aria-hidden="true">${D.map(() => "<li></li>").join("")}</ol></div>`;
  const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
  const buehne = q(".wa-buehne"), fern = alle(".wa-fern img"), licht = q(".wa-licht"), abend = q(".wa-abend"), lese = q(".wa-lese"), telefone = alle(".wa-telefon"), worte = alle(".wa-wort"), spur = alle(".wa-spur li");
  alle(".wa-raum img").forEach((e, i) => { dinge[i].el = e; });
  let B = 0, H = 0, u = 1, hoch = false, jetzt = -1, ziel = 0, sicht = false, laeuft = false, uhr = 0;

  /// Kamerafahrt: an jedem Ziel fast stehen, dazwischen gehen.
  function kamera(p) {
    const n = D.length, x = klemme(p) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i, von = tiefe(i) - HALT, geh = sanft((t - .68) / .32);
    return { c: von - 45 + (i < n - 1 ? Math.min(t, .68) / .68 : t) * 90 + (i < n - 1 ? geh * (SCHRITT - 90) : 0), i, t };
  }
  function messen() {
    B = buehne.clientWidth; H = buehne.clientHeight; u = H / 1000; hoch = B / H < .8; el.dataset.art = hoch ? "hoch" : "quer";
    dinge.forEach((d) => { d.el.style.width = `${(d.breite * u).toFixed(0)}px`; d.h = 0; });
    dinge.forEach((d) => { d.h = d.el.offsetHeight; });
  }
  function male() {
    if (!H) return;
    const { c, i, t } = kamera(jetzt), n = D.length, hy = H * (hoch ? .4 : .47), mitte = B / 2;
    const g = c / 1500, lauf = g - Math.floor(g);
    fern.forEach((f, k) => {
      const da = k ? 1 - sanft((lauf - .35) / .6) : lauf > .34 ? 1 : 0;
      f.style.transform = `scale(${(1.26 * Math.pow(1.4, k ? lauf : lauf - 1)).toFixed(4)})`; f.style.opacity = da.toFixed(3);
    });
    const eng = hoch ? .62 : 1;
    for (const d of dinge) {
      const nah = d.z - c;
      if (nah < 170 || nah > 3400) { if (d.an !== 0) { d.an = 0; d.el.style.visibility = "hidden"; } continue; }
      const s = BRENN / nah, fz = d.art === "nebel" ? .55 : 1;
      const o = klemme((3400 - nah) / 1500) * klemme((nah - (d.art === "farn" ? 300 : d.art === "ziel" ? 520 : 190)) / (d.art === "ziel" ? 110 : 190)) * fz;
      if (d.an !== 1) { d.an = 1; d.el.style.visibility = "visible"; }
      const klein = hoch && d.art === "ziel" ? .56 : 1, x = mitte + (klein < 1 ? -SINN[d.nr] * .3 * B * nah0(d) / nah : d.x * eng * s * u), y = hy + AUGE * s * u;
      d.el.style.transform = `translate3d(${(x - d.breite * u / 2).toFixed(1)}px, ${(d.art === "nebel" ? y - d.h * .5 : y - d.h * (d.art === "farn" ? .62 : .985)).toFixed(1)}px, 0) scale(${((d.spiegel ? -s : s) * klein).toFixed(4)}, ${(s * klein).toFixed(4)})`;
      d.el.style.opacity = o.toFixed(3);
    }
    telefone.forEach((m, k) => {
      const nah = tiefe(k) - c, an = nah > 235 && nah < 2100;
      m.style.visibility = an ? "visible" : "hidden"; if (!an) return;
      const s = BRENN / nah, b = 1.8, fuss = hoch ? hy + (H * .665 - hy) * (s / b) : hy + AUGE * s * u;
      const x = mitte + (hoch ? SINN[k % SINN.length] * .1 : SEITE[k % SEITE.length]) * B * (s / b);
      const o = klemme((2100 - nah) / 380) * klemme((nah - 340) / 80);
      m.style.transform = `translate3d(${(x - m.offsetWidth / 2).toFixed(1)}px, ${(fuss - m.offsetHeight).toFixed(1)}px, 0) scale(${(s / b).toFixed(4)}) rotateY(${(hoch ? 0 : -SEITE[k % SEITE.length] * 62).toFixed(1)}deg)`;
      m.style.opacity = (k === n - 1 ? klemme((2100 - nah) / 380) : o).toFixed(3);
    });
    worte.forEach((w, k) => {
      const da = k === i ? (k === n - 1 ? 1 : 1 - sanft((t - .7) / .09)) : k === i + 1 ? sanft((t - .8) / .11) : 0;
      w.style.visibility = da > .01 ? "visible" : "hidden"; w.style.opacity = da.toFixed(3);
      w.style.transform = `translate3d(0, ${((1 - da) * (k > i ? 34 : -24)).toFixed(1)}px, 0)`;
    });
    const st = t < .7 ? 1 : t > .8 ? klemme((t - .8) / .11) : klemme(1 - (t - .7) / .09), vorn = SEITE[(t > .8 && i < n - 1 ? i + 1 : i) % SEITE.length]; lese.style.opacity = (.35 + .65 * (i === n - 1 ? 1 : st)).toFixed(3);
    lese.dataset.seite = vorn < 0 ? "r" : "l";
    licht.style.opacity = (.25 + .75 * Math.sin(klemme(jetzt * 1.25) * Math.PI)).toFixed(3); abend.style.opacity = sanft((jetzt - .55) / .45).toFixed(3);
    spur.forEach((p, k) => p.classList.toggle("an", k <= i));
  }
  function lesen() { const r = el.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); }
  function schritt(z) {
    const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z;
    jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .4 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8));
    if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
    male(); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
  }
  const los = () => { if (!laeuft && sicht) { laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } };
  const neu = () => { messen(); lesen(); male(); };
  new ResizeObserver(neu).observe(buehne);
  alle(".wa-raum img").forEach((b) => b.complete || b.addEventListener("load", neu, { once: true }));
  new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; buehne.classList.toggle("laeuft", sicht); lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
  addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
  messen(); lesen(); jetzt = ziel; male();
  });
})();
