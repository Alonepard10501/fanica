/// Kinoszene FaNiCa Fun: Rennabend mit Startampel, vorbeifahrendem Wagen und aufsteigendem Podest.
(function () {
  "use strict";
  if (!window.STUDIO) return;
  window.STUDIO.szene("fanica", (el, { sprache, daten, sicher, ruhig }) => {
    const O = "bilder/szene/fanica/", d = daten || {}, S = (d[sprache] || {}).szene || (d.de || {}).szene || [];
    if (S.length < 4) return;
    const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weg = (p, a, b) => klemme((p - a) / (b - a));
    const bild = (n) => `<img class="fa-${n}" src="${O}${n}.webp" alt="" decoding="async">`;
    const telefon = (s) => `<div class="fa-telefon"><img src="${sicher(s.bild)}" alt="" width="860" height="1864" decoding="sync"></div>`;
    const wort = (s) => `<div class="fa-wort"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`;
    const ampel = `<div class="fa-ampel">${bild("ampel-aus")}${[0, 1, 2, 3, 4].map((i) => `<img class="fa-an" style="--i:${i}" src="${O}ampel-an.webp" alt="" decoding="async">`).join("")}</div>`;

    const satz = window.STUDIO.aufnahmeHinweis("fanica"), hinweis = satz ? `<p class="fa-fassung">${sicher(satz)}</p>` : "";

    if (ruhig) {
      el.classList.add("still");
      el.innerHTML = `<div class="fa-still"><div class="fa-stillbild">${bild("strecke")}${ampel}${bild("wagen-vorn")}</div><ol>${S.map((s) => `<li>${telefon(s)}${wort(s)}</li>`).join("")}</ol>${hinweis}</div>`;
      return;
    }

    const STUFEN = [2, 3, 1];
    el.innerHTML = `<div class="fa-buehne">
      <div class="fa-fern">${bild("strecke")}${bild("strecke-wisch")}</div><i class="fa-rotlicht"></i><div class="fa-strahler"><i></i><i></i><i></i></div>
      ${ampel}<div class="fa-start">${bild("wagen-vorn")}${bild("wagen-vorn-wisch")}</div>
      <div class="fa-lese"></div>
      <div class="fa-fenster zwei"><div class="fa-innen">${telefon(S[1])}${wort(S[1])}</div></div><div class="fa-fenster eins"><div class="fa-innen">${telefon(S[0])}${wort(S[0])}</div></div>
      <div class="fa-podest">${STUFEN.map((n) => `<div class="fa-stufe s${n}"><img src="${O}podest-${n}.webp" alt="" decoding="async"></div>`).join("")}${telefon(S[2])}${telefon(S[3])}</div>
      ${wort(S[2])}${wort(S[3])}
      <div class="fa-gischt"></div><div class="fa-wagen">${bild("wagen-seite")}</div><div class="fa-regen"><i></i><i></i></div>${hinweis}</div>`;
    [...el.querySelectorAll("img")].reduce((v, x) => v.then(() => x.decode().catch(() => {})), Promise.resolve());
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
    const buehne = q(".fa-buehne"), [klar, wisch] = q(".fa-fern").children, rot = q(".fa-rotlicht"), strahler = q(".fa-strahler"), gantry = q(".fa-ampel"), an = alle(".fa-buehne .fa-an"), start = q(".fa-start"), [vorn, vornwisch] = start.children;
    const fenster = [q(".fa-fenster.eins"), q(".fa-fenster.zwei")], innen = fenster.map((f) => f.firstElementChild), worte = innen.map((f) => f.lastElementChild), podest = q(".fa-podest"), stufen = alle(".fa-stufe"), [t2, t3] = alle(".fa-podest > .fa-telefon"), [w2, w3] = alle(".fa-buehne > .fa-wort"), wagen = q(".fa-wagen"), gischt = q(".fa-gischt"), lese = q(".fa-lese");
    let B = 0, H = 0, P = 0, L = 0, hoch = false, jetzt = -1, ziel = 0, sicht = false, laeuft = false, uhr = 0;

    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .8; el.dataset.art = hoch ? "hoch" : "quer";
      P = hoch ? Math.max(H * .76, B * 1.5) : Math.min(B * 1.02, H * 1.2); L = hoch ? H * 3.1 : Math.max(H * 2.7, B * 1.3);
      buehne.style.setProperty("--P", P + "px"); buehne.style.setProperty("--L", L + "px");
    }
    const zeige = (e, o) => { e.style.visibility = o > .005 ? "visible" : "hidden"; e.style.opacity = o.toFixed(3); };
    function male() {
      if (!H) return;
      const p = jetzt, los = weg(p, .235, .34), fahrt = weg(p, .37, .5), ab = sanft(weg(p, .6, .67)), auf2 = sanft(weg(p, .612, .71)), zu2 = sanft(weg(p, .795, .835)), auf1 = sanft(weg(p, .8, .9));
      const tempo = sanft(weg(p, .245, .3)) * (1 - sanft(weg(p, .47, .56)));
      klar.style.transform = wisch.style.transform = `scale(${(1.04 + p * .1 + los * los * .16 - sanft(weg(p, .48, .6)) * .14).toFixed(4)})`; wisch.style.opacity = tempo.toFixed(3);
      const licht = an.map((e, i) => { const o = p > .235 ? 0 : sanft(weg(p, .035 + i * .036, .043 + i * .036)); e.style.opacity = o.toFixed(3); return o; }).reduce((a, b) => a + b, 0) / 5;
      rot.style.opacity = licht.toFixed(3);
      gantry.style.transform = `translate3d(0, ${(-los * los * H * .7).toFixed(1)}px, 0) scale(${(1 + p * .16 + los * los * 1.5).toFixed(4)})`; gantry.style.visibility = los < 1 ? "visible" : "hidden";
      const nah = Math.pow(los, 2.2);
      start.style.visibility = los < 1 ? "visible" : "hidden"; start.style.opacity = (1 - sanft((los - .42) / .3)).toFixed(3); start.style.transform = `translate3d(0, ${(nah * H * .5).toFixed(1)}px, 0) scale(${(1 + p * .1 + nah * 4.6).toFixed(4)})`;
      const v = sanft(los / .35); vorn.style.opacity = (1 - v).toFixed(3); vornwisch.style.opacity = v.toFixed(3);
      const x = -L * .56 + (B + L * 1.12) * fahrt, drin = fahrt > 0 && fahrt < 1, naht = klemme(x - L * .04, 0, B);
      wagen.style.visibility = drin ? "visible" : "hidden"; wagen.style.transform = `translate3d(${(x - L / 2).toFixed(1)}px, ${(Math.sin(fahrt * 40) * 2.2).toFixed(1)}px, 0)`;
      gischt.style.visibility = drin || (fahrt === 1 && p < .57) ? "visible" : "hidden"; gischt.style.opacity = (Math.sin(Math.PI * weg(p, .385, .57)) * .9).toFixed(3); gischt.style.transform = `translate3d(${(x - L * .5 - B * .75).toFixed(1)}px, 0, 0)`;
      fenster[0].style.visibility = fahrt < 1 ? "visible" : "hidden"; fenster[0].style.transform = `translate3d(${naht.toFixed(1)}px, 0, 0)`; innen[0].style.transform = `translate3d(${(-naht).toFixed(1)}px, 0, 0)`;
      const rand = naht - B; fenster[1].style.visibility = fahrt > 0 && ab < 1 ? "visible" : "hidden"; fenster[1].style.transform = `translate3d(${rand.toFixed(1)}px, 0, 0)`; innen[1].style.transform = `translate3d(${(-rand).toFixed(1)}px, ${(-ab * H * 1.1).toFixed(1)}px, 0)`;
      strahler.style.opacity = sanft(weg(p, .62, .74)).toFixed(3); lese.style.opacity = (1 - ab).toFixed(3);
      worte[0].style.opacity = (1 - sanft(weg(p, .33, .362))).toFixed(3); worte[1].style.opacity = sanft(weg(fahrt, .5, .72)).toFixed(3);
      const seite = (hoch ? .291 : .02) * P * (1 - auf1); podest.style.visibility = p > .61 ? "visible" : "hidden"; podest.style.transform = `translate3d(${seite.toFixed(1)}px, 0, 0) scale(${(1.1 - auf2 * .06 - auf1 * .04).toFixed(4)})`;
      const hub = (i, luft) => ([.562, .49, .734][i] * .4545 * P + H * (hoch ? .15 : -.08)) * 1.05 + luft, lift = auf2 * (1 - zu2), hebt = [p < .832 ? lift : sanft(weg(p, .835, .92)), sanft(weg(p, .845, .93)), auf1], tief = [hub(0, p < .832 ? H * .62 : 0), hub(1, 0), hub(2, H * .62)];
      stufen.forEach((s, i) => { s.style.transform = `translate3d(0, ${((1 - hebt[i]) * tief[i]).toFixed(1)}px, 0)`; });
      t2.style.visibility = p > .61 && p < .832 ? "visible" : "hidden"; t2.style.transform = stufen[0].style.transform;
      t3.style.visibility = p > .795 ? "visible" : "hidden"; t3.style.transform = stufen[2].style.transform;
      zeige(w2, sanft(weg(p, .7, .745)) * (1 - sanft(weg(p, .77, .798)))); w2.style.transform = `translate3d(${((1 - auf2) * B * .08).toFixed(1)}px, 0, 0)`;
      zeige(w3, sanft(weg(p, .88, .912))); w3.style.transform = `translate3d(0, ${((1 - weg(p, .88, .93)) * 30).toFixed(1)}px, 0)`;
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
