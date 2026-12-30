/// Kinoszene Kochbuch: Die Doppelseiten fliegen aus dem Buch und bilden ein Rund um den Betrachter, die Kamera dreht sich hindurch.
(function () {
  "use strict";
  const PFAD = "bilder/szene/kochbuch/", BOGEN = 38;
  const WORTE = { de: { titel: "Schlag es auf,<br>und es steht um dich herum.", bild: "Das Kochbuch öffnet sich, seine Doppelseiten stehen im Kreis um den Betrachter." }, en: { titel: "Open it up<br>and it stands all around you.", bild: "The cookbook opens and its double pages stand in a circle around the viewer." } };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mische = (a, b, t) => a + (b - a) * t, sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weich = (x) => { x = klemme(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const HALT = [.24, .37, .50, .63, .76], AB = .213, JE = .122;
  window.STUDIO.szene("kochbuch", (el, { sprache, daten, ruhig, sicher }) => {
    const S = window.STUDIO, W = WORTE[sprache] || WORTE.de, galerie = (S.feld("kochbuch", "galerie") || {}).bilder || [], schluss = S.feld("kochbuch", "abschluss") || {};
    const blaetter = daten.bilder.map((x, i) => ({ ...x, ...galerie[i] })).filter((x) => x.b === 1600).slice(0, 8);
    el.classList.add("kb"); el.classList.toggle("kb-still", ruhig);
    if (ruhig) { el.innerHTML = `<div class="kb-ruhe"><h2>${W.titel}</h2><div>${blaetter.map((x) => `<figure><img src="${sicher(x.datei)}" alt="" width="1600" height="1132" loading="lazy"><figcaption><b>${sicher(x.titel)}</b> ${sicher(x.text)}</figcaption></figure>`).join("")}</div></div>`; return; }
    el.innerHTML = `<div class="kb-weg"><div class="kb-buehne" role="img" aria-label="${W.bild}">
      <div class="kb-glut"><img src="${PFAD}glut.webp" alt=""></div><div class="kb-schein"></div>
      <div class="kb-raum"><div class="kb-welt">${blaetter.map((x, i) => `<div class="kb-blatt"><img src="${sicher(x.datei)}" alt="" decoding="async"><i></i></div>`).join("")}<div class="kb-buch"><img src="${PFAD}titel.webp" alt=""></div></div></div>
      <div class="kb-funken" aria-hidden="true">${Array.from({ length: 20 }, (_, i) => `<i style="--x:${(i * 53) % 100}%;--t:${(3.6 + (i % 6) * .8).toFixed(1)}s;--d:${(-i * .7).toFixed(1)}s;--s:${(i % 3) + 2}px;--w:${((i * 29) % 90) - 45}px"></i>`).join("")}</div>
      <div class="kb-saum"></div><div class="kb-dunkel"></div>
      <div class="kb-text kb-kopf"><h2>${W.titel}</h2></div>${HALT.map((_, i) => `<div class="kb-text kb-station"><h3>${sicher(blaetter[i].titel)}</h3><p>${sicher(blaetter[i].text)}</p></div>`).join("")}<div class="kb-text kb-ende"><h2>${sicher(schluss.titel || "")}</h2><p>${sicher(schluss.text || "")}</p></div>
    </div></div>`;
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)], weg = q(".kb-weg"), buehne = q(".kb-buehne"), welt = q(".kb-welt"), raum = q(".kb-raum"), buch = q(".kb-buch"), glut = q(".kb-glut"), schein = q(".kb-schein"), dunkel = q(".kb-dunkel"), saum = q(".kb-saum"), kopf = q(".kb-kopf"), ende = q(".kb-ende"), texte = alle(".kb-station"), B = alle(".kb-blatt"), n = B.length;
    const bilder = B.map((x) => x.firstElementChild); let bereit = -1, b = 0, h = 0, f = 0, R = 0, w = 0, art = "quer", ziel = 0, jetzt = -1, laeuft = false, sicht = false, uhr = 0;
    function messen() { b = buehne.clientWidth; h = buehne.clientHeight; art = b / h < .85 ? "hoch" : "quer"; el.dataset.art = art; f = art === "hoch" ? b * 2.8 : h * 1.32; raum.style.perspective = f + "px"; const sicht = art === "hoch" ? Math.min(b * 1.84, h * .92) : Math.min(h * .92, b * .56); w = f * 1.05; R = w / (2 * Math.tan(BOGEN / 2 * Math.PI / 180)) * 1.02; w *= Math.min(1, sicht / (w * f / R)); B.forEach((x) => { x.style.width = w + "px"; x.style.marginLeft = -w / 2 + "px"; x.style.marginTop = -w * .7075 / 2 + "px"; }); const bw = Math.min(h * .50, b * .62); buch.style.width = bw + "px"; buch.style.marginLeft = -bw / 2 + "px"; buch.style.marginTop = -bw * .7078 + "px"; }
    function zeige(e, a, dy = 20) { e.style.visibility = a > .01 ? "visible" : "hidden"; e.style.opacity = a.toFixed(3); e.style.transform = `translate3d(0, ${((1 - a) * dy).toFixed(1)}px, 0)`; }
    /// Rechnet den Scrollstand in den Drehwinkel der Kamera um.
    function winkel(p) { if (art === "hoch") { const u = klemme((p - AB) / JE, 0, 4.88), i = Math.floor(u), r = u - i; return sanft((p - .13) / .06) * (i - .25 + sanft((r - .38) / .14) * .5 + (r > .88 ? sanft((r - .88) / .12) * .5 : 0)) * BOGEN; } if (p <= HALT[0]) return 0; let i = 1; while (i < HALT.length - 1 && p > HALT[i]) i++; const t = klemme((p - HALT[i - 1] - .035) / .06); return Math.min(HALT.length - 1, i - 1 + t * t * (3 - 2 * t) * .94 + klemme((p - HALT[i - 1]) / .13) * .06) * BOGEN; }
    /// Entpackt die Doppelseiten rund um die Blickrichtung im Voraus.
    function vorholen(i) { if (i === bereit) return; bereit = i; [0, 1, -1, 2].forEach((d) => { const x = bilder[(i + d + n) % n]; if (x.decode) x.decode().catch(() => {}); }); }
    function malen(p) {
      vorholen(Math.min(n - 1, Math.round(winkel(p) / BOGEN + .3)));
      const wand = sanft((p - .83) / .10), dreh = winkel(p) * (1 - wand), hoehe = art === "hoch" ? -.09 : -.035, bx = art === "hoch" ? 0 : b * .23, by = art === "hoch" ? -h * .16 : 0;
      welt.style.transform = `translateZ(${f}px) rotateY(${dreh.toFixed(3)}deg)`;
      const sp = art === "hoch" ? 2 : 4, ze = Math.ceil(n / sp), wb = art === "hoch" ? b * .60 : Math.max(b * .30, h * .5);
      B.forEach((x, i) => {
        const auf = weich((p - .085 - i * .008) / .10), g = i * BOGEN * Math.PI / 180, j = i > 5 ? i - n : i, gw = j * BOGEN * Math.PI / 180, r0 = f - i * 2, X0 = bx, Y0 = by, Z0 = -r0, X1 = Math.sin(gw) * R, Z1 = -Math.cos(gw) * R, Y1 = hoehe * h * R / f + Math.sin(i * 2.1) * h * .012;
        const k = weich((p - .83 - i * .004) / .10), X2 = ((i % sp) - (sp - 1) / 2) * wb * 1.05, Y2 = (Math.floor(i / sp) - (ze - 1) / 2) * wb * .76, Z2 = -f, s0 = Math.min(h * .50, b * .62) * .96 / w;
        const bogen = Math.sin(auf * Math.PI), X = mische(mische(X0, X1, auf), X2, k), Y = mische(mische(Y0, Y1, auf) - bogen * h * .22, Y2, k), Z = mische(mische(Z0, Z1, auf) + bogen * f * .18, Z2, k), ry = mische(mische(0, -j * BOGEN, auf), dreh * 0, k), sk = mische(mische(s0, 1, auf), wb / w, k), ro = bogen * (i % 2 ? 16 : -14) + Math.sin(i * 1.7) * 1.1 * auf * (1 - k);
        const seitlich = Math.abs(j * BOGEN - winkel(p)), da = p < .083 + i * .008 || (auf === 1 && k === 0 && seitlich > 70) ? 0 : 1; x.style.visibility = da ? "visible" : "hidden"; if (da) x.style.transform = `translate3d(${X.toFixed(1)}px, ${Y.toFixed(1)}px, ${Z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${ro.toFixed(2)}deg) scale(${sk.toFixed(4)})`;
        const ab = Math.max(0, seitlich / BOGEN - (art === "hoch" ? .27 : 0)); x.lastElementChild.style.opacity = mische(klemme(ab * .62 - .02, 0, .8) * auf, .25, k).toFixed(3);
      });
      const weg2 = weich((p - .09) / .075), schwing = Math.sin(klemme(p / .08) * Math.PI) * 4; buch.style.visibility = weg2 < 1 ? "visible" : "hidden"; buch.style.transform = `translate3d(${bx.toFixed(1)}px, ${(by + weg2 * h * 1.15).toFixed(1)}px, ${(-f + 6 + weg2 * f * .2).toFixed(1)}px) rotateY(${(-16 + p * 160 - schwing).toFixed(2)}deg) rotateX(${(weg2 * -50).toFixed(2)}deg)`;
      glut.style.transform = `translate3d(${(-dreh * .9).toFixed(1)}px, 0, 0) scale(${(1.3 + p * .1).toFixed(3)})`; schein.style.transform = `translate3d(${(-dreh * 1.6 + 60).toFixed(1)}px, 0, 0)`; zeige(kopf, 1 - sanft((p - .07) / .04), -20);
      texte.forEach((e, i) => { const m = art === "hoch" ? AB + i * JE + .02 : HALT[i], a = Math.min(sanft((p - m + .035) / .03), 1 - sanft((p - m - (art === "hoch" ? .062 : .04)) / .022)); zeige(e, a); }); dunkel.style.opacity = (sanft((p - .885) / .06)).toFixed(3); saum.style.opacity = sanft((p - .16) / .05).toFixed(3); zeige(ende, sanft((p - .925) / .045));
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - h)); }
    function schritt(z) { const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .35 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel; malen(jetzt); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt); }
    function los() { if (!laeuft && sicht) { laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } }
    messen(); new ResizeObserver(() => { messen(); lesen(); malen(jetzt < 0 ? ziel : jetzt); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; el.classList.toggle("kb-laeuft", sicht); lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true }); lesen(); jetzt = ziel; malen(jetzt);
  });
})();
