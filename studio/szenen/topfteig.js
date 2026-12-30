/// Kinoszene Topf & Teig: Küchentisch von oben, aus Zutaten wird Teig, aus zwei Büchern wird die App.
(function () {
  "use strict";
  const PFAD = "bilder/szene/topfteig/";
  const WORTE = {
    de: { titel: "Zwei Bücher.<br>Ein Teig.<br>Eine App.", unter: "Ein Küchentisch, von oben gesehen.", wandel: "Backbuch und Kochbuch gehen auf. Und in die App.", bild: "Küchentisch von oben mit Zutaten, zwei Büchern und der App auf dem Telefon." },
    en: { titel: "Two books.<br>One dough.<br>One app.", unter: "A kitchen table, seen from above.", wandel: "Baking book and cookbook open up. And turn into the app.", bild: "Kitchen table from above with ingredients, two books and the app on a phone." }
  };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mische = (a, b, t) => a + (b - a) * t;
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weich = (x) => { x = klemme(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const fenster = (p, a, b, c, d) => Math.min(sanft((p - a) / (b - a)), 1 - sanft((p - c) / (d - c)));
  const raus = (x) => { x = klemme(x); return 1 - (1 - x) ** 3; };

  /// Tischplan in Einheiten: Ort der Felder, Dinge mit Mitte, Breite und Drehung, Telefon je Station, Fahrt der Kamera.
  const PLAN = {
    quer: {
      u: (b, h) => Math.max(b / 160, h / 90), feld: { A: [-95, -48], B: [95, -48], C: [135, 48], D: [0, 48], E: [-135, 48] }, kachel: [160, 90], raster: [4, 4],
      dinge: { eier: ["A", 47, -17, 27, 8], butter: ["A", 47, 21, 30, -12], milch: ["A", -45, -18, 24, -20], zucker: ["A", -49, 19, 28, 16], holz: ["A", 2, 37, 62, -3], tomaten: ["C", 6, -24, 38, 14], zwiebel: ["C", 6, 21, 34, -8], kraeuter: ["C", -28, -26, 34, 30], korb: ["D", 12, -8, 58, -6], topf: ["E", 52, -13, 58, 24], brett: ["E", 53, 34, 52, 3] },
      schale: [0, -2, 50], buch: [34, [-37, 1, -2], [38, 3, 2]], ab: [[-54, -6, -13], [-40, 12, 8]], telefon: 76, orte: [["B", 0, 3, 0], ["C", 47, 3, 7], ["D", -46, 3, -7], ["E", 2, 3, 4]],
      fahrt: [[0, "A", -24, 1, 1.2, 3], [.075, "A", -22, 1, 1.12, 2], [.15, "A", 0, 1, 1.0, 0], [.335, "A", 0, 1, 1.12, -3], [.40, "B", 0, 1, 1.0, 0], [.565, "B", 0, 1, 1.0, 0], [.655, "C", 0, 1, 1.0, 0], [.70, "C", 0, 1, 1.02, 0], [.755, "D", 0, 1, 1.0, 0], [.80, "D", 0, 1, 1.02, 0], [.855, "E", 0, 1, 1.0, 0], [.90, "E", 0, 1, 1.02, 0], [1, "Z", 0, 2, .395, -2]]
    },
    hoch: {
      u: (b, h) => Math.max(b / 90, h / 195), feld: { A: [-49, -200], B: [49, -200], C: [49, 0], D: [-49, 0], E: [0, 200] }, kachel: [195, 110], raster: [3, 8],
      dinge: { eier: ["A", 24, -56, 32, 8], butter: ["A", 23, 36, 34, -12], milch: ["A", -24, -56, 30, -20], zucker: ["A", -25, 34, 32, 16], holz: ["A", 0, 62, 66, -5], tomaten: ["C", -33, -66, 34, 14], zwiebel: ["C", 33, 24, 34, -8], kraeuter: ["C", 33, -62, 34, 30], korb: ["D", 24, -50, 52, -6], topf: ["E", -25, 22, 54, 24], brett: ["E", 28, -66, 46, 78] },
      schale: [0, -10, 60], buch: [38, [0, -54, -2], [0, 6, 2]], ab: [[-41, 0, -13], [42, 8, 12]], telefon: 108, orte: [["B", 0, -22, 0], ["C", 0, -22, 5], ["D", -12, -22, -5], ["E", 8, -22, 4]],
      fahrt: [[0, "A", 0, 34, 1.12, 3], [.075, "A", 0, 32, 1.08, 2], [.15, "A", 0, 0, 1.0, 0], [.335, "A", 0, 0, 1.08, -3], [.40, "B", 0, 0, 1.0, 0], [.565, "B", 0, 0, 1.0, 0], [.655, "C", 0, 0, 1.0, 0], [.70, "C", 0, 0, 1.02, 0], [.755, "D", 0, 0, 1.0, 0], [.80, "D", 0, 0, 1.02, 0], [.855, "E", 0, 0, 1.0, 0], [.90, "E", 0, 0, 1.02, 0], [1, "Z", 0, 28, .335, -2]]
    }
  };
  /// Auftritt der Backzutaten: Ding, Beginn, Richtung.
  const REIN = [["milch", .085, -70, -30], ["eier", .10, 70, -30], ["zucker", .115, -75, 25], ["butter", .13, 75, 25], ["holz", .145, 0, 70]];
  const TEXT = [[.512, .535, .575, .598], [.632, .655, .695, .715], [.735, .757, .797, .817], [.837, .858, .898, .918]];
  const SCHIRME = ["start", "vorrat", "einkauf", "schritt"];
  const SEITEN = [["backbuch", "zimtschnecken"], ["kochbuch", "paella"], ["backbuch", "croissants"], ["kochbuch", "burger"], ["backbuch", "pancakes"], ["kochbuch", "lachsfilet"]];

  window.STUDIO.szene("topfteig", (el, { sprache, ruhig, sicher }) => {
    const S = window.STUDIO, W = WORTE[sprache] || WORTE.de, stationen = S.feld("topfteig", "szene") || [], schluss = S.feld("topfteig", "abschluss") || {};
    el.classList.add("tt"); el.classList.toggle("tt-still", ruhig);
    const tele = (i) => `<div class="tt-telefon"><div class="tt-glas"><img src="${sicher(stationen[i].bild)}" alt="" width="540" height="1200" loading="lazy"></div></div>`;
    if (ruhig) {
      el.innerHTML = `<div class="tt-ruhe"><div class="tt-ruhekopf"><h2>${W.titel}</h2><p>${W.unter}</p><img src="${PFAD}schuessel3.webp" alt="" loading="lazy"></div><ol>${stationen.map((x, i) => `<li>${tele(i)}<h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></li>`).join("")}</ol><div class="tt-ruheende"><h2>${sicher(schluss.titel || "")}</h2></div></div>`;
      return;
    }
    const SPAET = /tomaten|zwiebel|kraeuter|korb|topf|brett/;
    const ding = (n) => { const quelle = SPAET.test(n) ? "data-spaet" : "src"; return `<div class="tt-ding" data-n="${n}"><img class="tt-sch" ${quelle}="${PFAD}${n}-schatten.webp" alt=""><img class="tt-bild" ${quelle}="${PFAD}${n}.webp" alt="" decoding="async"></div>`; };
    const buch = (id, blatt) => `<div class="tt-buch" data-n="${id}"><i class="tt-buchschatten"></i><i class="tt-block"></i><i class="tt-seite" style="background-image:url(${PFAD}seite-${id}-${blatt}.webp)"></i><div class="tt-klappe"><img src="bilder/szene/${id}/titel.webp" alt=""><i style="background-image:url(${PFAD}seite-${id}-${blatt}.webp)"></i></div></div>`;
    el.innerHTML = `<div class="tt-weg"><div class="tt-buehne" role="img" aria-label="${W.bild}">
      <div class="tt-welt"><div class="tt-tisch"></div>
        <div class="tt-ding tt-schale" data-n="schale"><img class="tt-sch" src="${PFAD}schuessel1-schatten.webp" alt=""><div class="tt-dreh"><img src="${PFAD}schuessel1.webp" alt=""><img data-spaet="${PFAD}schuessel2.webp" alt=""><img data-spaet="${PFAD}schuessel3.webp" alt=""></div></div>
        ${["tomaten", "zwiebel", "kraeuter", "korb", "topf", "brett", "holz", "zucker", "milch", "butter", "eier"].map((n) => ding(n)).join("")}
        ${buch("backbuch", "zimtschnecken")}${buch("kochbuch", "paella")}
        ${SEITEN.map(([b, n]) => `<img class="tt-blatt" data-spaet="${PFAD}seite-${b}-${n}.webp" alt="" decoding="async">`).join("")}
        <div class="tt-telefon tt-haupt"><i class="tt-telschatten"></i><div class="tt-glas">${SCHIRME.map((x, i) => `<img ${i ? "data-spaet" : "src"}="${sicher(stationen[i].bild)}" alt="" width="540" height="1200" decoding="async">`).join("")}</div></div>
      </div>
      <div class="tt-licht"></div>
      <div class="tt-text tt-kopf"><h2>${W.titel}</h2><p>${W.unter}</p></div>
      <div class="tt-text tt-wandel"><p>${W.wandel}</p></div>
      ${stationen.map((x, i) => `<div class="tt-text tt-station" data-i="${i}"><h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></div>`).join("")}
      <div class="tt-text tt-ende"><h2>${sicher(schluss.titel || "")}</h2></div>
    </div></div>`;
    S.spaeter(() => el.querySelectorAll("[data-spaet]").forEach((x) => { x.src = x.dataset.spaet; x.decode().catch(() => {}); }));
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)], nach = (n) => q(`[data-n=${n}]`);
    const weg = q(".tt-weg"), buehne = q(".tt-buehne"), welt = q(".tt-welt"), tisch = q(".tt-tisch"), licht = q(".tt-licht"), kopf = q(".tt-kopf"), wandel = q(".tt-wandel"), ende = q(".tt-ende"), texte = alle(".tt-station"), haupt = q(".tt-haupt"), telsch = q(".tt-telschatten"), schirme = alle(".tt-haupt .tt-glas img"), blaetter = alle(".tt-blatt");
    const dinge = {}; for (const n of ["eier", "butter", "milch", "zucker", "holz", "tomaten", "zwiebel", "kraeuter", "korb", "topf", "brett", "schale"]) { const e = nach(n); dinge[n] = { e, s: e.querySelector(".tt-sch"), b: e.lastElementChild }; }
    const schalen = [...dinge.schale.b.children], buecher = ["backbuch", "kochbuch"].map((n) => { const e = nach(n); return { e, k: e.querySelector(".tt-klappe"), s: e.querySelector(".tt-buchschatten") }; });
    let P = null, u = 1, b = 0, h = 0, art = "", ziel = 0, jetzt = -1, laeuft = false, sicht = false, uhr = 0;
    const F = (f) => (f === "Z" ? [0, 0] : P.feld[f]);

    /// Setzt ein Ding an seinen Ort, mit Hub über dem Tisch.
    function lege(d, x, y, dreh, hub = 0, gross = 1, sichtbar = 1) {
      d.e.style.visibility = sichtbar > .005 ? "visible" : "hidden"; if (sichtbar <= .005) return;
      d.e.style.transform = `translate3d(${(x * u).toFixed(1)}px, ${(y * u).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${dreh.toFixed(2)}deg) scale(${(gross * (1 + hub * .24)).toFixed(4)})`; d.e.style.opacity = sichtbar.toFixed(3);
      const w = -dreh * Math.PI / 180, sx = hub * 7 * u, sy = hub * 10 * u; d.s.style.transform = `translate3d(${(sx * Math.cos(w) - sy * Math.sin(w)).toFixed(1)}px, ${(sx * Math.sin(w) + sy * Math.cos(w)).toFixed(1)}px, 0) scale(${(1 + hub * .16).toFixed(3)})`; d.s.style.opacity = (1 - hub * .5).toFixed(3);
    }
    function messen() {
      b = buehne.clientWidth; h = buehne.clientHeight; if (!b || !h) return; const neu = b / h < .85 ? "hoch" : "quer"; P = PLAN[neu]; u = P.u(b, h);
      if (neu !== art) { art = neu; el.dataset.art = art; const [sp, ze] = P.raster; tisch.innerHTML = Array.from({ length: sp * ze }, (_, i) => `<img src="${PFAD}tisch.webp" alt="" style="left:${((i % sp) - sp / 2) * P.kachel[0]}em;top:${(Math.floor(i / sp) - ze / 2) * P.kachel[1]}em;width:${P.kachel[0] + .15}em;height:${P.kachel[1] + .15}em;transform:scale(${i % sp % 2 ? -1 : 1},${Math.floor(i / sp) % 2 ? -1 : 1})">`).join(""); }
      welt.style.fontSize = u + "px"; for (const [n, d] of Object.entries(P.dinge)) dinge[n].e.style.width = d[3] + "em"; dinge.schale.e.style.width = P.schale[2] + "em"; buecher.forEach((x) => { x.e.style.width = P.buch[0] + "em"; }); haupt.style.fontSize = Math.min(P.telefon / 100 * u, h * (art === "hoch" ? .0062 : 1)) + "px"; blaetter.forEach((x) => { x.style.width = (P.buch[0] * 1.5) + "em"; });
      for (const n of ["tomaten", "zwiebel", "kraeuter", "korb", "topf", "brett"]) { const d = P.dinge[n], f = F(d[0]); lege(dinge[n], f[0] + d[1], f[1] + d[2], d[4]); }
    }
    function malen(p) {
      if (!P) return; const T = P.fahrt; let i = 1; while (i < T.length - 1 && p > T[i][0]) i++; const A = T[i - 1], B = T[i], t = weich((p - A[0]) / (B[0] - A[0])), fa = F(A[1]), fb = F(B[1]);
      const x = mische(fa[0] + A[2], fb[0] + B[2], t), y = mische(fa[1] - A[3], fb[1] - B[3], t), hoehe = A[1] !== B[1] && B[1] !== "Z" ? Math.sin(t * Math.PI) * .13 : 0, z = Math.exp(mische(Math.log(A[4]), Math.log(B[4]), t)) * (1 - hoehe), r = mische(A[5], B[5], t);
      welt.style.transform = `scale(${z.toFixed(4)}) rotate(${r.toFixed(3)}deg) translate3d(${(-x * u).toFixed(1)}px, ${(-y * u).toFixed(1)}px, 0)`;
      backen(p); buecherMalen(p); telefon(p); schrift(p);
    }
    /// Zutaten kommen an, heben ab und landen in der Schüssel.
    function backen(p) {
      const f = F("A"), [sx, sy] = P.schale, m = [f[0] + sx, f[1] + sy], mix = sanft((p - .205) / .13), kn = sanft((p - .275) / .045);
      lege(dinge.schale, m[0], m[1], 0); dinge.schale.b.style.transform = `rotate(${(mix * 300).toFixed(1)}deg)`;
      const zwei = sanft((p - .222) / .03); schalen[1].style.opacity = zwei.toFixed(3); schalen[2].style.opacity = kn.toFixed(3); schalen[2].style.transform = `scale(${(1 - .02 * Math.sin(kn * Math.PI)).toFixed(4)})`;
      for (const [n, von, dx, dy] of REIN) {
        const d = P.dinge[n], a = raus((p - von) / .06), px = f[0] + d[1] + dx * (1 - a), py = f[1] + d[2] + dy * (1 - a), rein = n === "holz" ? 0 : sanft((p - .19 - (von - .085) * .5) / .045);
        const hub = Math.sin(rein * Math.PI) * .9 + (1 - a) * .25; lege(dinge[n], mische(px, m[0], rein), mische(py, m[1], rein), d[4] + (1 - a) * 40 + rein * 70, hub, 1 - .55 * rein, p < von ? 0 : 1 - sanft((rein - .72) / .26));
      }
    }
    /// Bücher öffnen sich, geben ihre Seiten ab, schließen sich und rücken zur Seite.
    function buecherMalen(p) {
      const f = F("B"), auf = weich((p - .395) / .04), zu = weich((p - .485) / .035), ab = weich((p - .498) / .05), offen = auf * (1 - zu), breite = P.buch[0];
      buecher.forEach((x, i) => { const [ax, ay, ar] = P.buch[i + 1], [bx, by, br] = P.ab[i], px = f[0] + mische(ax + breite * .5 * offen, bx, ab), py = f[1] + mische(ay, by, ab); x.e.style.transform = `translate3d(${(px * u).toFixed(1)}px, ${(py * u).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${mische(ar, br, ab).toFixed(2)}deg)`; x.k.style.transform = `rotateY(${(-179.5 * weich(offen * 1.02 - (i ? .02 : 0))).toFixed(2)}deg)`; x.s.style.transform = `scaleX(${(1 + offen).toFixed(3)})`; });
      const t = P.orte[0], T0 = F(t[0]); blaetter.forEach((x, i) => {
        const j = i % 2, a = klemme((p - .437 - i * .009) / .042), e = a * a * (3 - 2 * a); x.style.visibility = a > 0 && a < 1 ? "visible" : "hidden"; if (a <= 0 || a >= 1) return; const [ax, ay] = P.buch[j + 1], vx = ax;
        x.style.transform = `translate3d(${((T0[0] + mische(vx, t[1], e)) * u).toFixed(1)}px, ${((T0[1] + mische(ay, t[2], e) - Math.sin(e * Math.PI) * 14) * u).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${((j ? -1 : 1) * Math.sin(e * Math.PI) * 24).toFixed(2)}deg) scale(${(1.1 + Math.sin(e * Math.PI) * .32 - e * .72).toFixed(3)})`; x.style.opacity = (sanft(a / .12) * (1 - sanft((a - .8) / .2))).toFixed(3);
      });
    }
    /// Telefon hebt ab, fliegt von Feld zu Feld und legt sich wieder hin.
    function telefon(p) {
      const auf = raus((p - .425) / .045), S0 = [.612, .714, .815]; let k = 0; while (k < 3 && p > S0[k] + .022) k++;
      const j = Math.min(k, 2), t = weich((p - S0[j] + .022) / .044), A = P.orte[j], B = P.orte[j + 1], fa = F(A[0]), fb = F(B[0]), fl = k < 3 || t < 1 ? Math.sin(t * Math.PI) : 0, start = 1 - auf;
      const x = mische(fa[0] + A[1], fb[0] + B[1], t), y = mische(fa[1] + A[2], fb[1] + B[2], t) + start * (art === "hoch" ? 190 : 100), r = mische(A[3], B[3], t) + fl * (j % 2 ? -9 : 9) + start * 18, hub = fl * .8 + start * .5 + Math.sin(klemme((p - .44) / .09) * Math.PI) * .28;
      haupt.style.visibility = p > .42 ? "visible" : "hidden"; haupt.style.transform = `translate3d(${(x * u).toFixed(1)}px, ${(y * u).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${r.toFixed(2)}deg) scale(${(1 + hub * .16).toFixed(4)})`; telsch.style.transform = `translate3d(${(hub * 5).toFixed(2)}em, ${(hub * 8).toFixed(2)}em, 0)`; telsch.style.opacity = (1 - hub * .45).toFixed(3);
      schirme.forEach((s, i) => (i ? s.classList.toggle("an", p >= S0[i - 1]) : (s.style.opacity = sanft((p - .47) / .025).toFixed(3))));
    }
    function zeige(e, a, dy = 22) { e.style.visibility = a > .01 ? "visible" : "hidden"; e.style.opacity = a.toFixed(3); e.style.transform = `translate3d(0, ${((1 - a) * dy).toFixed(1)}px, 0)`; }
    function schrift(p) {
      zeige(kopf, 1 - sanft((p - .06) / .03), -22); zeige(wandel, fenster(p, .372, .39, .418, .435)); texte.forEach((e, i) => zeige(e, fenster(p, ...TEXT[i]))); const s = sanft((p - .955) / .035); zeige(ende, s); licht.style.setProperty("--d", (s * .55).toFixed(3));
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - h)); }
    function schritt(z) {
      const dt = Math.min(.05, (z - uhr) / 1000 || .016); uhr = z; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      malen(jetzt); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
    }
    function los() { if (!laeuft && sicht) { laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } }
    messen(); new ResizeObserver(() => { messen(); lesen(); malen(jetzt < 0 ? ziel : jetzt); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
    lesen(); jetzt = ziel; malen(jetzt);
  });
})();
