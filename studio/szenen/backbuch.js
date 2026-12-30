/// Kinoszene Backbuch: Das Buch steht vor dem Backofen, dreht sich, geht auf, und ein Lichtkegel führt durch die Doppelseite.
(function () {
  "use strict";
  const PFAD = "bilder/szene/backbuch/", BLATT = "bilder/app/backbuch-schwarzwaelder.webp";
  const WORTE = { de: { titel: "Ein Rezept,<br>eine Doppelseite.", ende: "Links die Zutaten,<br>rechts die Schritte.", bild: "Das Back- und Konditorbuch steht auf einem bemehlten Tisch vor dem Ofen und öffnet sich." }, en: { titel: "One recipe,<br>one double page.", ende: "Ingredients on the left,<br>steps on the right.", bild: "The baking and pastry book stands on a floured table in front of the oven and opens." } };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mische = (a, b, t) => a + (b - a) * t, sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weich = (x) => { x = klemme(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const fenster = (p, a, b, c, d) => Math.min(sanft((p - a) / (b - a)), 1 - sanft((p - c) / (d - c)));
  const ZEIT = [[.42, .455, .55, .575], [.585, .62, .70, .725], [.735, .77, .85, .875]];
  /// Blick je Halt: Scrollstand, Punkt der Doppelseite, Ziel auf der Bühne, Vergrößerung.
  const BLICK = {
    quer: [[0, 0, .5, .70, .47, .76], [.30, 0, .5, .5, .50, .84], [.375, 0, .5, .5, .51, .92], [.45, -.25, .40, .67, .53, 1.75], [.56, -.25, .52, .67, .53, 1.75], [.61, -.13, .72, .33, .55, 1.95], [.71, -.13, .70, .33, .55, 1.95], [.76, .25, .28, .67, .53, 1.75], [.86, .25, .33, .67, .53, 1.75], [.95, 0, .5, .655, .53, .80], [1, 0, .5, .655, .53, .80]],
    hoch: [[0, 0, .5, .5, .36, .74], [.26, 0, .5, .5, .36, .72], [.36, 0, .5, .5, .36, .50], [.45, -.25, .36, .5, .33, 1], [.56, -.25, .50, .5, .33, 1], [.61, -.15, .72, .5, .33, 1.35], [.71, -.15, .70, .5, .33, 1.35], [.76, .25, .28, .5, .33, 1], [.86, .25, .33, .5, .33, 1], [.95, 0, .5, .5, .43, .50], [1, 0, .5, .5, .43, .50]]
  };
  window.STUDIO.szene("backbuch", (el, { sprache, ruhig, sicher }) => {
    const S = window.STUDIO, W = WORTE[sprache] || WORTE.de, stationen = S.feld("backbuch", "schritte") || [];
    el.classList.add("bb"); el.classList.toggle("bb-still", ruhig);
    if (ruhig) { el.innerHTML = `<div class="bb-ruhe"><h2>${W.titel}</h2><img src="${BLATT}" alt="${W.bild}" width="1600" height="1132" loading="lazy"><ol>${stationen.map((x) => `<li><h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></li>`).join("")}</ol></div>`; return; }
    el.innerHTML = `<div class="bb-weg"><div class="bb-buehne" role="img" aria-label="${W.bild}">
      <div class="bb-ofen"><img src="${PFAD}ofen.webp" alt=""><i></i></div><div class="bb-tisch"><img src="${PFAD}tisch.webp" alt=""></div>
      <div class="bb-staub" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 61) % 97}%;--y:${(i * 37) % 70 + 12}%;--t:${7 + (i % 5) * 1.6}s;--d:${(-i * 1.3).toFixed(1)}s;--s:${(i % 3) + 1.5}px"></i>`).join("")}</div>
      <div class="bb-raum"><div class="bb-buch"><i class="bb-boden"></i><i class="bb-hinten"></i><i class="bb-oben"></i><i class="bb-schnitt"></i><img class="bb-ruecken" src="${PFAD}ruecken.webp" alt=""><i class="bb-rechts"></i><div class="bb-deckel"><img src="${PFAD}titel.webp" alt=""><i></i></div></div></div>
      <img class="bb-flach" src="${BLATT}" alt="" width="1600" height="1132" decoding="async"><div class="bb-nacht"></div>
      <div class="bb-text bb-kopf"><h2>${W.titel}</h2></div>${stationen.map((x, i) => `<div class="bb-text bb-station" data-i="${i}"><h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></div>`).join("")}<div class="bb-text bb-ende"><h2>${W.ende}</h2></div>
    </div></div>`;
    const q = (s) => el.querySelector(s), weg = q(".bb-weg"), buehne = q(".bb-buehne"), ofen = q(".bb-ofen"), tisch = q(".bb-tisch"), buch = q(".bb-buch"), deckel = q(".bb-deckel"), nacht = q(".bb-nacht"), boden = q(".bb-boden"), flach = q(".bb-flach"), kopf = q(".bb-kopf"), ende = q(".bb-ende"), texte = [...el.querySelectorAll(".bb-station")];
    let b = 0, h = 0, H = 0, art = "quer", ziel = 0, jetzt = -1, laeuft = false, sicht = false, uhr = 0;
    function messen() { b = buehne.clientWidth; h = buehne.clientHeight; art = b / h < .85 ? "hoch" : "quer"; el.dataset.art = art; H = art === "hoch" ? Math.min(b * .94 / .7065, h * .8) : Math.min(h * .78, b * .5); buch.style.fontSize = H / 100 + "px"; flach.style.width = H * 1.413 + "px"; flach.style.height = H + "px"; }
    function zeige(e, a, dy = 20) { e.style.visibility = a > .01 ? "visible" : "hidden"; e.style.opacity = a.toFixed(3); e.style.transform = `translate3d(0, ${((1 - a) * dy).toFixed(1)}px, 0)`; }
    function malen(p) {
      const T = BLICK[art]; let i = 1; while (i < T.length - 1 && p > T[i][0]) i++; const A = T[i - 1], B = T[i], t = weich((p - A[0]) / (B[0] - A[0])), m = (k) => mische(A[k], B[k], t), z = m(5), auf = weich((p - .235) / .125), dreh = mische(art === "hoch" ? 44 : 47, 0, weich((p - .03) / .27)), w = 70.65 * H / 100;
      const x = m(3) * b - m(1) * 2 * w * z - w * z * .5 * (1 - auf), y = m(4) * h - (m(2) - .5) * H * z;
      buch.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${z.toFixed(4)}) translate3d(${(w / 2).toFixed(1)}px, 0, 0) rotateX(${mische(-4, 0, weich((p - .05) / .25)).toFixed(2)}deg) rotateY(${dreh.toFixed(2)}deg) translate3d(${(-w / 2).toFixed(1)}px, -50%, 0)`; deckel.style.transform = `rotateY(${(-179.6 * auf).toFixed(2)}deg)`; boden.style.opacity = (1 - auf).toFixed(3); const eben = auf >= .999; flach.style.visibility = eben ? "visible" : "hidden"; buch.style.visibility = eben ? "hidden" : "visible"; flach.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${z.toFixed(4)})`;
      const nah = weich((p - .30) / .12) * (1 - weich((p - .87) / .07)); ofen.style.transform = `translate3d(${((.5 - m(3)) * -40 + p * -30).toFixed(1)}px, ${(nah * 30).toFixed(1)}px, 0) scale(${(1.08 + nah * .25 + p * .06).toFixed(4)})`; tisch.style.transform = `translate3d(0, ${(sanft((p - .24) / .1) * (1 - weich((p - .87) / .07)) * 145).toFixed(2)}%, 0) scale(${(1.05 + p * .3).toFixed(3)})`;
      const licht = Math.max(...ZEIT.map((q2) => fenster(p, ...q2))); nacht.style.opacity = licht.toFixed(3); if (art === "quer") nacht.style.transform = `translate3d(${((m(3) - .5) * b).toFixed(1)}px, 0, 0)`;
      zeige(kopf, 1 - sanft((p - .13) / .05), -20); texte.forEach((e, k) => zeige(e, sanft((fenster(p, ...ZEIT[k]) - .3) / .6))); zeige(ende, sanft((p - .925) / .04));
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - h)); }
    function schritt(z) { const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .35 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel; malen(jetzt); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt); }
    function los() { if (!laeuft && sicht) { laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } }
    messen(); new ResizeObserver(() => { messen(); lesen(); malen(jetzt < 0 ? ziel : jetzt); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; el.classList.toggle("bb-laeuft", sicht); lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true }); lesen(); jetzt = ziel; malen(jetzt);
  });
})();
