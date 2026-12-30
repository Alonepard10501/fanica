/// Kinoszene der Instinct Familie: Bildfolge am Scrollstand, Beschriftungen folgen den Bauteilen.
(function () {
  "use strict";
  const ORT = new URL("../bilder/", document.currentScript ? document.currentScript.src : new URL("studio/", location.href));
  const FOLGEN = { quer: { n: 96, b: 1600, h: 900, stand: 75 }, hoch: { n: 72, b: 720, h: 1080, stand: 56 } };

  /// Scrollstand zu Filmzeit.
  const LAUF = [[0, 0], [.09, .15], [.23, .345], [.28, .37], [.31, .405], [.37, .47], [.41, .53], [.56, .70], [.595, .772], [.67, .803], [.80, .945], [.86, 1], [1, 1]];

  /// Je Bauteil: Punkt im Film, Zeitfenster, Platz der Schrift (x, y, Seite der Linie) quer und hoch.
  const TEILE = [
    { id: "spitze", app: "tune", von: .255, bis: .378, quer: [.70, .13, "u"], hoch: [.42, .10, "u"], alle: { quer: [.64, .10, "r"], flach: [.455, .04, "r"], hoch: [.36, .05, "r"] },
      de: ["Spitze", "Hält ihr Gewicht in jeder Version deines Setups fest."], en: ["Point", "Records its weight in every version of your setup."] },
    { id: "ring", app: "builder", von: .325, bis: .384, quer: [.17, .13, "u"], hoch: [.06, .27, "u"], alle: { quer: [.53, .19, "r"], flach: [.425, .19, "r"], hoch: [.26, .17, "r"] },
      de: ["Kollarring", "Plant ihn als eigenes Bauteil mit Gewicht ein."], en: ["Collar", "Plans it as a part of its own, weight included."] },
    { id: "insert", app: "builder", von: .295, bis: .378, quer: [.64, .73, "l"], hoch: [.42, .76, "o"], alle: { quer: [.80, .42, "o"], hoch: [.24, .27, "r"] },
      de: ["Insert", "Rechnet aus, wie sein Gewicht den Schwerpunkt verschiebt."], en: ["Insert", "Works out how its weight shifts the balance point."] },
    { id: "schaft", app: "builder", von: .398, bis: .485, quer: [.55, .66, "o"], hoch: [.42, .72, "o"], alle: { quer: [.60, .56, "o"], hoch: [.70, .46, "l"] },
      de: ["Schaft", "Empfiehlt den Spine, der zu deinem Bogen passt."], en: ["Shaft", "Recommends the spine that suits your bow."] },
    { id: "feder1", app: "builder", von: .545, bis: .725, quer: [.045, .15, "r"], hoch: [.05, .07, "u"], alle: { quer: [.07, .20, "u"], hoch: [.02, .475, "u"] },
      de: ["Leitfeder", "Schnitt, Länge, Anzahl und Farbe wählst du selbst."], en: ["Index feather", "You choose cut, length, number and colour."] },
    { id: "feder2", app: "weather", von: .585, bis: .725, quer: [.76, .84, "o"], hoch: [.62, .66, "o"], alle: { quer: [.60, .82, "l"], hoch: [.64, .75, "o"] },
      de: ["Feder", "Warnt, wenn Nässe den Federn die Wirkung nimmt."], en: ["Feather", "Warns when damp robs feathers of their effect."] },
    { id: "feder3", app: "coach", von: .635, bis: .725, quer: [.47, .87, "l"], hoch: [.44, .88, "o"], alle: { quer: [.28, .90, "l"], hoch: [.46, .93, "l"] },
      de: ["Feder", "Erklärt, wie Seitenwind den Pfeil versetzt."], en: ["Feather", "Explains how a crosswind moves the arrow."] },
    { id: "wrap", app: "builder", von: .635, bis: .725, quer: [.70, .42, "o"], hoch: [.55, .42, "o"], alle: { quer: [.33, .17, "r"], flach: [.262, .17, "r"], hoch: [.06, .38, "r"] },
      de: ["Wrap", "Zeigt deine Farbe und rechnet das Gewicht mit."], en: ["Wrap", "Shows your colour and counts the weight."] },
    { id: "nocke", app: "tune", von: .625, bis: .725, quer: [.045, .47, "u"], hoch: [.02, .87, "o"], alle: { quer: [.045, .60, "u"], hoch: [.02, .86, "o"] },
      de: ["Nocke", "Erinnert dich daran, den Nockpunkt zu prüfen."], en: ["Nock", "Reminds you to check the nocking point."] }
  ];
  const APPS = [
    ["scoring", "Instinct Scoring", "Runden werten auf 3D- und Feldparcours.", "Scoring rounds on 3D and field courses."],
    ["coach", "Instinct Coach", "Training in 13 Modi, Tagebuch und Fortschritt.", "Training in 13 modes, diary and progress."],
    ["builder", "Instinct Builder", "Pfeile Bauteil für Bauteil zusammenstellen.", "Build arrows part by part."],
    ["tune", "Instinct Tune", "Werkstattbuch je Bogen, mit Setups und Wartung.", "A workshop log per bow, with setups and maintenance."],
    ["weather", "Instinct Weather", "Shoot Score aus Wind, Regen, Temperatur und Licht.", "A Shoot Score from wind, rain, temperature and light."],
    ["pack", "Instinct Pack", "Inventar und Packlisten je Anlass.", "Inventory and packing lists per occasion."],
    ["range", "Instinct Range", "Entfernungen schätzen in zehn Umgebungen.", "Judging distances in ten settings."],
    ["community", "Instinct Community", "Gedacht für Beiträge, Parcours und Termine.", "Meant for posts, courses and dates."],
    ["trade", "Instinct Trade", "Gedacht als Markt für gebrauchtes Material.", "Meant as a market for used gear."],
    ["ai", "AI-Instinct", "Fachberatung zum traditionellen Bogenschießen — fragen statt suchen.", "Expert advice on traditional archery — ask instead of search."]
  ];
  const WORTE = {
    de: { titel: "Ein Pfeil.<br>Neun Teile.", unter: "Um jedes Teil kümmert sich eine App.", ende: "Zehn Apps.<br>Ein Bogensport.", stand: "Instinct Scoring gibt es schon. Die anderen neun entstehen gerade.", bild: "Ein Sportpfeil zerlegt sich in seine Bauteile, setzt sich wieder zusammen und trifft die Scheibe.", kreis: "Die zehn Apps der Instinct Familie" },
    en: { titel: "One arrow.<br>Nine parts.", unter: "Every part has an app that looks after it.", ende: "Ten apps.<br>One sport.", stand: "Instinct Scoring is already out. The other nine are in the making.", bild: "An arrow comes apart into its components, reassembles and hits the target.", kreis: "The ten apps of the Instinct family" }
  };
  const NAME = Object.fromEntries(APPS.map((a) => [a[0], a[1]]));
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const feder = (x) => { x = klemme(x); return 1 - Math.pow(1 - x, 3) * Math.cos(x * 4.2); };
  const zeit = (p) => { let i = 1; while (i < LAUF.length - 1 && p > LAUF[i][0]) i++; const [a, u] = LAUF[i - 1], [b, v] = LAUF[i]; return u + (v - u) * klemme((p - a) / (b - a)); };
  const datei = (art, i) => new URL(`pfeil/${art}-${String(i).padStart(3, "0")}.webp`, ORT).href;
  const symbol = (id) => new URL(`familie/${id}.webp`, ORT).href;

  /// Lädt eine Bildfolge grob nach fein und hält nur die Bilder um den aktuellen Stand entpackt.
  function folge(art, fertig) {
    const n = FOLGEN[art].n, roh = new Array(n), offen = new Set(), bilder = new Map();
    let aus = false, richtung = 1, mitte = 0, frei = false, zahl = 0;
    const grob = Math.ceil(n / 8) + 1;
    const reihe = []; for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) if (!reihe.includes(i)) reihe.push(i);
    if (!reihe.includes(n - 1)) reihe.unshift(n - 1);
    async function hole() {
      while (!aus && reihe.length && (frei || zahl < grob)) {
        const i = reihe.shift(); zahl++;
        try { const a = await fetch(datei(art, i)); if (a.ok) { roh[i] = await a.blob(); if (Math.abs(i - mitte) < 9) fenster(mitte); } } catch { roh[i] = undefined; }
      }
    }
    function entpacke(i) {
      if (!roh[i] || bilder.has(i) || offen.has(i)) return;
      offen.add(i);
      createImageBitmap(roh[i]).then((b) => { offen.delete(i); if (aus || Math.abs(i - mitte) > 14) return b.close(); bilder.set(i, b); fertig(i); }, () => offen.delete(i));
    }
    function fenster(m) {
      richtung = m < mitte ? -1 : m > mitte ? 1 : richtung; mitte = m;
      for (const [i, b] of bilder) if (Math.abs(i - m) > 14 && bilder.size > 3) { b.close(); bilder.delete(i); }
      entpacke(m);
      for (let k = 1; k <= 8; k++) { entpacke(m + k * richtung); if (k < 4) entpacke(m - k * richtung); }
      if (!roh[m]) for (let k = 1; k <= 8; k++) if (roh[m - k] || roh[m + k]) { entpacke(m - k); entpacke(m + k); break; }
    }
    return {
      start() { for (let k = 0; k < 6; k++) hole(); window.STUDIO.spaeter(() => { frei = true; for (let k = 0; k < 6; k++) hole(); }); },
      nimm(i) { fenster(i); for (let k = 0; k < n; k++) { for (const j of [i - k, i + k]) if (bilder.has(j)) return [bilder.get(j), j]; } return null; },
      ende() { aus = true; bilder.forEach((b) => b.close()); bilder.clear(); }
    };
  }

  window.PFEILSZENE = function (element, wahl) {
    const { sprache = "de", ruhig = false } = wahl || {}, W = WORTE[sprache] || WORTE.de, L = sprache === "en" ? "en" : "de";
    const still = ruhig || location.protocol === "file:" || !("createImageBitmap" in window) || Boolean(navigator.connection && navigator.connection.saveData);
    element.classList.add("pfeilszene"); element.classList.toggle("still", still);
    element.innerHTML = `<div class="pf-weg"><div class="pf-buehne">
      <div class="pf-bild"><img class="pf-stand" alt="${W.bild}" decoding="async"><canvas aria-hidden="true"></canvas></div>
      <div class="pf-dunkel"></div>
      <svg class="pf-linien" aria-hidden="true">${TEILE.map(() => `<g><path/><circle r="4"/></g>`).join("")}</svg>
      ${TEILE.map((t) => `<div class="pf-marke" data-teil="${t.id}"><img src="${symbol(t.app)}" alt="" width="40" height="40" loading="lazy"><p><b>${t[L][0]}</b><i>${NAME[t.app]}</i><span>${t[L][1]}</span></p></div>`).join("")}
      <div class="pf-kopf"><h2>${W.titel}</h2><p>${W.unter}</p></div>
      <div class="pf-kreis"><i class="pf-welle"></i><i class="pf-welle"></i><i class="pf-welle"></i><ul aria-label="${W.kreis}">${APPS.map((a, i) => `<li><button type="button" data-i="${i}" aria-describedby="pf-satz"><img src="${symbol(a[0])}" alt="" width="128" height="128" loading="lazy"><span>${a[1].replace("Instinct ", "")}</span></button></li>`).join("")}</ul></div>
      <div class="pf-schluss"><h2>${W.ende}</h2><p id="pf-satz" aria-live="polite">${W.stand}</p></div>
      ${still ? `<dl class="pf-teile">${TEILE.map((t) => `<div><dt>${t[L][0]} <i>${NAME[t.app]}</i></dt><dd>${t[L][1]}</dd></div>`).join("")}</dl>` : ""}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".pf-weg"), buehne = q(".pf-buehne"), rahmen = q(".pf-bild"), stand = q(".pf-stand"), flaeche = q("canvas"), stift = flaeche.getContext("2d", { alpha: false });
    const linien = alle(".pf-linien g"), marken = alle(".pf-marke"), kopf = q(".pf-kopf"), schluss = q(".pf-schluss"), kreis = q(".pf-kreis"), wellen = alle(".pf-welle"), knoepfe = alle(".pf-kreis li"), dunkel = q(".pf-dunkel"), satz = q("#pf-satz");
    const punkte = {}, masse = marken.map(() => []), raum = still ? rahmen : buehne;
    if (still) { rahmen.append(q(".pf-linien"), ...marken); buehne.prepend(kopf); buehne.append(q(".pf-teile"), schluss, kreis); }
    let art = "", film = null, mass = null, jetzt = -1, ziel = 0, bild = -1, laeuft = false, sicht = false, nah = false, uhr = 0;

    const zeige = (e) => { const b = e.target.closest("button"), a = b && APPS[b.dataset.i]; if (!a) return; satz.innerHTML = `<b>${a[1]}</b> ${a[L === "en" ? 3 : 2]}`; knoepfe.forEach((k) => k.classList.toggle("an", k.contains(b))); };
    kreis.addEventListener("click", zeige); kreis.addEventListener("focusin", zeige);
    kreis.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse") zeige(e); });

    async function holePunkte(a) {
      if (!punkte[a]) punkte[a] = fetch(new URL(`pfeil/punkte-${a}.json`, ORT)).then((r) => r.json()).then((d) => d.punkte).catch(() => null);
      punkte[a] = await punkte[a]; if (a === art) { bild = -1; male(); }
    }
    function messen() {
      const b = raum.clientWidth, h = raum.clientHeight, neu = (still ? innerWidth / innerHeight : b / h) < .85 ? "hoch" : "quer";
      if (!b || !h) return;
      if (neu !== art) {
        art = neu; element.dataset.art = art; const f = FOLGEN[art];
        if (film) film.ende(); film = null; flaeche.width = f.b; flaeche.height = f.h; flaeche.classList.remove("da"); bild = -1;
        stand.src = datei(art, still ? f.stand : 0);
        if (nah) vorladen();
      }
      const f = FOLGEN[art], r = rahmen.getBoundingClientRect(), o = raum.getBoundingClientRect(), k = Math.max(r.width / f.b, r.height / f.h);
      mass = { b, h, x: r.left - o.left + (r.width - f.b * k) / 2, y: r.top - o.top + (r.height - f.h * k) / 2, w: f.b * k, hh: f.h * k };
      marken.forEach((m, i) => { const alt = m.classList.contains("kurz"); masse[i] = [false, true].map((k) => { m.classList.toggle("kurz", k); return [m.offsetWidth, m.offsetHeight]; }); m.classList.toggle("kurz", alt); });
    }
    function vorladen() { holePunkte(art); if (still || film) return; film = folge(art, () => { bild = -1; anstossen(); }); film.start(); }

    /// Setzt eine Beschriftung und führt ihre Linie zum Bauteil.
    function marke(i, t, p, sichtbar, gross) {
      const m = marken[i], g = linien[i], teil = TEILE[i];
      if (sichtbar < .01 || !p) { if (m.dataset.an) { m.dataset.an = ""; m.style.visibility = g.style.visibility = "hidden"; } return; }
      const [sx, sy, seite] = gross ? (art === "quer" && mass.h < 520 && teil.alle.flach) || teil.alle[art] : teil[art], [bw, bh] = masse[i][gross ? 1 : 0], px = mass.x + p[0] * mass.w, py = mass.y + p[1] * mass.hh;
      const zug = gross ? .12 : .16, rand = mass.b * .035;
      const x = klemme(sx * mass.b + (px - mass.b / 2) * zug, rand, mass.b - bw - rand), y = klemme(sy * mass.h + (py - mass.h / 2) * zug, mass.h * .035, mass.h - bh - mass.h * .03);
      const ax = seite === "l" ? x - 8 : seite === "r" ? x + bw + 8 : klemme(px, x + 14, x + Math.min(bw - 14, 150)), ay = seite === "o" ? y - 8 : seite === "u" ? y + bh + 8 : y + Math.min(22, bh / 2);
      const e = sanft(sichtbar), ex = ax + (px - ax) * e, ey = ay + (py - ay) * e;
      m.dataset.an = "1"; m.classList.toggle("kurz", gross); m.style.visibility = g.style.visibility = "visible";
      m.style.opacity = e; m.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + (1 - e) * 14).toFixed(1)}px, 0)`;
      g.style.opacity = e; g.firstChild.setAttribute("d", `M${ax.toFixed(1)} ${ay.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`);
      g.lastChild.setAttribute("transform", `translate(${ex.toFixed(1)} ${ey.toFixed(1)})`);
    }
    function kreisen(k, mitte) {
      const an = k > 0; kreis.classList.toggle("an", an && k > .5); if (kreis.dataset.k === String(k)) return; kreis.dataset.k = k;
      kreis.style.visibility = schluss.style.visibility = an ? "visible" : "hidden"; if (!an) return;
      const hoch = art === "hoch", r = hoch ? mass.b * .36 : Math.min(mass.h * .375, mass.b * .24), ry = hoch ? Math.min(r * 1.22, mass.h - mitte[1] - 194) : r, start = hoch ? -90 : -76;
      kreis.style.transform = `translate3d(${mitte[0].toFixed(1)}px, ${mitte[1].toFixed(1)}px, 0)`;
      knoepfe.forEach((b, i) => {
        const e = feder((k - i * .018) / .6), w = (start + i * 36 - (1 - e) * 70) * Math.PI / 180;
        b.style.transform = `translate3d(${(Math.cos(w) * r * e).toFixed(1)}px, ${(Math.sin(w) * ry * e).toFixed(1)}px, 0) scale(${klemme(.2 + e * .8, 0, 1.08).toFixed(3)})`; b.style.opacity = klemme((k - i * .018) / .16);
      });
      wellen.forEach((o, i) => { const e = klemme((k - i * .10) / .7); o.style.transform = `scale(${(e * r / 100 * (1.05 + i * .34)).toFixed(3)})`; o.style.opacity = (e > 0 ? (1 - e) * .85 + (i ? 0 : .3) : 0).toFixed(3); });
      const s = sanft((k - .4) / .4); schluss.style.opacity = s; schluss.style.transform = `translate3d(0, ${((1 - s) * 24).toFixed(1)}px, 0)`;
    }
    function male() {
      if (!mass) return;
      const f = FOLGEN[art], P = Array.isArray(punkte[art]) ? punkte[art] : null;
      if (still) { if (P) TEILE.forEach((_, i) => marke(i, 0, P[f.stand][TEILE[i].id], 1, true)); return; }
      const t = zeit(jetzt), i = Math.round(t * (f.n - 1));
      if (film && i !== bild) { const b = film.nimm(i); if (b) { stift.drawImage(b[0], 0, 0); flaeche.classList.add("da"); bild = b[1]; } else bild = -1; }
      if (P) {
        const jetztBild = P[bild < 0 ? i : bild], ort = (id) => jetztBild[id];
        const g = Math.min((t - .750) / .012, (.815 - t) / .008);
        TEILE.forEach((x, k) => { const einzeln = Math.min((t - x.von) / .02, (x.bis - t) / .014); g > 0 ? marke(k, t, ort(x.id), klemme(g), true) : marke(k, t, ort(x.id), klemme(einzeln), false); });
      }
      const k = sanft(1 - (jetzt - .055) / .05); kopf.style.opacity = k; kopf.style.visibility = k > .01 ? "visible" : "hidden"; kopf.style.transform = `translate3d(0, ${((k - 1) * 30).toFixed(1)}px, 0)`;
      const auf = klemme((jetzt - .80) / .13); dunkel.style.opacity = sanft(auf * 1.6);
      const m = P ? P[f.n - 1].treffer : [.5, .5]; kreisen(auf, [mass.x + m[0] * mass.w, mass.y + m[1] * mass.hh]);
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - buehne.clientHeight)); }
    function schritt(jetztZeit) {
      const dt = Math.min(.05, (jetztZeit - uhr) / 1000 || .016); uhr = jetztZeit;
      jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .35 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9));
      if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      male(); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
    }
    function anstossen() { if (still || laeuft || !sicht) return; laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); }

    messen();
    new ResizeObserver(() => { messen(); lesen(); bild = -1; kreis.dataset.k = ""; male(); }).observe(raum);
    if (document.fonts) document.fonts.ready.then(() => { messen(); male(); });
    new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { nah = true; vorladen(); o.disconnect(); } }, { rootMargin: "120% 0px" }).observe(element);
    if (still) { male(); return; }
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); anstossen(); }, { rootMargin: "10% 0px" }).observe(element);
    addEventListener("scroll", () => { if (sicht) { lesen(); anstossen(); } }, { passive: true });
    lesen(); jetzt = ziel; male();
  };
})();
