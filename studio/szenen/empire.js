/// Kinoszene PROJECT EMPIRE: Fahrt an acht beleuchteten Modellen entlang, dann geht das Licht aus und der Vorhang fällt.
(function () {
  "use strict";
  const PFAD = "bilder/szene/empire/";
  const WORTE = {
    de: { titel: "Acht Modelle.<br>Acht Lichter.", unter: "So war der Weg von der Stammeszeit bis ins Zukunftszeitalter geplant.", geplant: "Geplant:", ende: "Gescheitert.", fuss: "Das Projekt ist eingestellt. Es gibt keinen Download, und es kommt auch keiner mehr." },
    en: { titel: "Eight models.<br>Eight lights.", unter: "This was the planned road from the Tribal Age to the Future Age.", geplant: "Planned:", ende: "Failed.", fuss: "The project has been discontinued. There is no download, and there won’t be one." }
  };
  /// Halte der Fahrt: Modelle e1 bis e8 und die drei Bildschirme mit Aufnahmen aus dem Spiel.
  const HALTE = ["e1", "m0", "e2", "m1", "e3", "e4", "e5", "m2", "e6", "e7", "e8"];
  const LICHT = { e1: ["#ff7a2a", "50% 55%"], e2: ["#ffc47a", "78% 20%"], e3: ["#7fa4e6", "18% 12%"], e4: ["#ffb35e", "20% 40%"], e5: ["#ff6a24", "50% 72%"], e6: ["#e8f2e6", "80% 18%"], e7: ["#5cc4ff", "50% 45%"], e8: ["#a98bff", "50% 30%"] };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mische = (a, b, t) => a + (b - a) * t;
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weich = (x) => { x = klemme(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const FAHRT = [.068, .825], RAST = .34;

  window.STUDIO.szene("empire", (el, { sprache, ruhig, sicher }) => {
    const S = window.STUDIO, W = WORTE[sprache] || WORTE.de, epochen = S.text("empire.epochen") || [], stationen = S.feld("empire", "szene") || [], still = ruhig;
    el.classList.add("em"); el.classList.toggle("em-still", still);
    const modell = (i) => `<img src="${PFAD}e${i}.webp" alt="" width="1600" height="900" decoding="async"${still ? ' loading="lazy"' : ""}>`;
    if (still) {
      el.innerHTML = `<div class="em-ruhe"><h2>${W.titel}</h2><p>${W.unter}</p><ol>${epochen.map((e, i) => `<li>${modell(i + 1)}<h3>${sicher(e.name)}</h3><p>${W.geplant} ${sicher(e.truppen).replace(/ · /g, "\u00a0· ")}</p></li>`).join("")}</ol>
        <div class="em-schau">${stationen.map((x) => `<figure><img src="${sicher(x.bild)}" alt="" width="1600" height="900" loading="lazy"><figcaption><h3>${sicher(x.titel)}</h3><p>${sicher(x.text)}</p></figcaption></figure>`).join("")}</div>
        <div class="em-aus"><img src="${PFAD}vorhang.webp" alt="" loading="lazy"><div><h2>${W.ende}</h2><p>${W.fuss}</p></div></div></div>`;
      return;
    }
    el.innerHTML = `<div class="em-weg"><div class="em-buehne">
      <div class="em-halle" aria-hidden="true"><img src="bilder/welt/empire-1600.webp" alt="" decoding="async"></div>
      <div class="em-tisch" aria-hidden="true">${HALTE.map((k) => (k[0] === "e"
        ? `<div class="em-modell" data-k="${k}" style="--l:${LICHT[k][0]};--o:${LICHT[k][1]}">${modell(k[1])}<i class="em-schein"></i>${k === "e6" ? '<i class="em-strahl"></i>' : ""}${k === "e3" ? '<i class="em-nebel"></i>' : ""}<i class="em-schwarz"></i></div>`
        : `<div class="em-schirm" data-k="${k}"><img src="${PFAD}monitor.webp" alt="" decoding="async"><div class="em-glas"><img src="${sicher(stationen[k[1]].bild)}" alt="" width="1600" height="900" decoding="async"></div></div>`)).join("")}</div>
      <div class="em-vorn" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="em-funken" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(-i * .63).toFixed(2)}s;--t:${(3.4 + (i % 5) * .7).toFixed(1)}s;--s:${(i % 3) + 2}px"></i>`).join("")}</div>
      <div class="em-total" aria-hidden="true"><img src="bilder/welt/empire-1600.webp" srcset="bilder/welt/empire-1600.webp 1600w, bilder/welt/empire-2560.webp 2560w" sizes="110vw" alt="" decoding="async"><b></b><b></b><b></b><b></b><b></b></div>
      <div class="em-dunkel"></div>
      <div class="em-text em-kopf"><h2>${W.titel}</h2><p>${W.unter}</p></div>
      ${HALTE.map((k) => { const e = epochen[k[1] - 1], x = stationen[k[1]]; return `<div class="em-text ${k[0] === "e" ? "em-epoche" : "em-station"}" data-k="${k}"><h3>${sicher(k[0] === "e" ? e.name : x.titel)}</h3><p>${k[0] === "e" ? `${W.geplant} ${sicher(e.truppen).replace(/ · /g, "\u00a0· ")}` : sicher(x.text)}</p></div>`; }).join("")}
      <ol class="em-lampen" aria-hidden="true">${epochen.map(() => "<li></li>").join("")}</ol>
      <div class="em-vorhang"><img src="${PFAD}vorhang.webp" alt="" decoding="async"></div>
      <div class="em-text em-ende"><h2>${W.ende}</h2><p>${W.fuss}</p></div>
    </div></div>`;
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
    const weg = q(".em-weg"), buehne = q(".em-buehne"), tisch = q(".em-tisch"), halle = q(".em-halle"), vorn = q(".em-vorn"), funken = q(".em-funken"), total = q(".em-total"), dunkel = q(".em-dunkel"), kopf = q(".em-kopf"), ende = q(".em-ende"), vorhang = q(".em-vorhang"), lampen = q(".em-lampen"), punkte = alle(".em-lampen li"), pfosten = alle(".em-vorn i");
    const dinge = HALTE.map((k) => ({ k, el: q(`.em-tisch [data-k=${k}]`), t: q(`.em-text[data-k=${k}]`) })); dinge.forEach((d) => { d.schwarz = d.el.querySelector(".em-schwarz"); d.schein = d.el.querySelector(".em-schein"); });
    const aus = alle(".em-total b");
    let b = 0, h = 0, hoch = false, ziel = 0, jetzt = -1, laeuft = false, sicht = false, uhr = 0;

    function messen() {
      b = buehne.clientWidth; h = buehne.clientHeight; if (!b || !h) return; hoch = b / h < .85; el.dataset.art = hoch ? "hoch" : "quer";
      const mb = hoch ? h * .54 * 16 / 9 : Math.max(h * 16 / 9, b * .92), sb = hoch ? b * 1.5 : Math.min(b * .92, h * 1.72); let x = 0;
      dinge.forEach((d, i) => { const e = d.k[0] === "e", br = e ? mb : sb, vor = dinge[i - 1]; if (vor) x += e && vor.e ? mb * .80 : (mb * .5 + sb * .5) * (hoch ? .78 : .84); d.e = e; d.x = x; d.b = br; d.el.style.width = br + "px"; d.el.style.left = x + (e || hoch ? 0 : b * .055) + "px"; });
      pfosten.forEach((o, i) => { const j = [1, 3, 5, 8][i]; o.style.left = (dinge[j].x + dinge[j + 1].x) / 2 * 1.55 + "px"; });
    }
    /// Rechnet den Scrollstand in den Ort der Kamera um, mit kurzem Halt an jedem Motiv.
    function ort(p) {
      const u = klemme((p - FAHRT[0]) / (FAHRT[1] - FAHRT[0])) * (dinge.length - 1), i = Math.min(dinge.length - 2, Math.floor(u)), t = klemme((u - i - RAST / 2) / (1 - RAST)), e = t * t * (3 - 2 * t), w = mische(t, e, .8) * .9 + (u - i) * .1;
      return [mische(dinge[i].x, dinge[i + 1].x, w), i + w];
    }
    function malen(p, zeit) {
      const [mx, stand] = ort(p), an = mische(sanft((p - .004) / .02) * .28, 1, sanft((p - .034) / .03)), vorlauf = (1 - weich(p / FAHRT[0] * .95)) * b * (hoch ? .10 : .36), rx = mx - vorlauf, raus = weich((p - .825) / .055);
      tisch.style.transform = `translate3d(${(b / 2 - rx).toFixed(1)}px, 0, 0)`; halle.style.transform = `translate3d(${(-rx * .045).toFixed(1)}px, 0, 0) scale(1.9)`; vorn.style.transform = `translate3d(${(b / 2 - rx * 1.55).toFixed(1)}px, 0, 0)`;
      dinge.forEach((d, i) => {
        const ab = Math.abs(d.x - rx), nah = ab < (d.b + b) / 2 + 40; d.el.style.visibility = nah && raus < 1 ? "visible" : "hidden"; const a = Math.abs(stand - i);
        if (nah) {
          const zug = klemme(1 - ab / d.b); d.el.style.transform = `translate3d(-50%, -50%, 0) scale(${(1 + .10 * sanft(zug)).toFixed(4)})`;
          if (d.e) { const hell = (i ? sanft(1.5 - a * 1.75) : an * sanft(1.5 - a * 1.75)), fl = d.k === "e1" || d.k === "e5" || d.k === "e4" ? .82 + .10 * Math.sin(zeit * 7.3 + i) + .08 * Math.sin(zeit * 12.7) : d.k === "e7" ? .75 + .25 * Math.sin(zeit * 1.4) : .88 + .12 * Math.sin(zeit * .7 + i); d.schwarz.style.opacity = (1 - hell).toFixed(3); d.schein.style.opacity = (hell * fl * .5).toFixed(3); }
          else d.el.style.opacity = sanft(1.7 - a * 1.9).toFixed(3);
        }
        const t = i === 0 ? sanft((p - .066) / .016) * sanft(2.1 - a * 5) : sanft(2.1 - a * 5) * (i === dinge.length - 1 ? 1 - sanft((p - .826) / .02) : 1);
        d.t.style.visibility = t > .01 ? "visible" : "hidden"; d.t.style.opacity = t.toFixed(3); d.t.style.transform = `translate3d(${((i - stand) * (hoch ? 60 : 140)).toFixed(1)}px, 0, 0)`;
      });
      punkte.forEach((x, i) => { const j = HALTE.indexOf("e" + (i + 1)), a = p < .012 ? 0 : sanft(1.4 - Math.max(0, j - stand) * 2.2), jetztHier = sanft(1.5 - Math.abs(stand - j) * 2); x.style.opacity = (.22 + .78 * a * (1 - sanft((p - .885 - i * .004) / .006))).toFixed(3); x.style.transform = `scale(${(1 + jetztHier * .7).toFixed(3)})`; });
      const lampe = 1 - sanft((p - .925) / .02); lampen.style.opacity = lampe.toFixed(3);
      const fu = sanft(1.3 - Math.abs(stand) * 1.6) * an + sanft(1.3 - Math.abs(stand - 6) * 1.6); funken.style.opacity = (fu * (1 - raus)).toFixed(3); funken.style.visibility = fu > .01 ? "visible" : "hidden";
      const k = 1 - sanft((p - .034) / .02); kopf.style.opacity = k.toFixed(3); kopf.style.visibility = k > .01 ? "visible" : "hidden"; kopf.style.transform = `translate3d(${((k - 1) * 60).toFixed(1)}px, 0, 0)`;
      total.style.visibility = raus > .001 ? "visible" : "hidden"; total.style.opacity = sanft(raus * 1.4).toFixed(3); total.style.transform = `scale(${mische(hoch ? 1.35 : 1.5, 1.02, weich((p - .825) / .085)).toFixed(4)})`; dunkel.style.opacity = "0";
      aus.forEach((x, i) => { x.style.opacity = (sanft((p - .888 - i * .007) / .007) * .94).toFixed(3); });
      const f = klemme((p - .925) / .042), fall = f < .72 ? (f / .72) ** 2 : 1 - .035 * Math.sin((f - .72) / .28 * Math.PI); vorhang.style.visibility = f > 0 ? "visible" : "hidden"; vorhang.style.transform = `translate3d(0, ${((fall - 1) * 104).toFixed(2)}%, 0) scale(${(1.03 - .015 * f).toFixed(4)}, 1)`;
      const e = sanft((p - .965) / .02); ende.style.opacity = e.toFixed(3); ende.style.visibility = e > .01 ? "visible" : "hidden"; ende.style.transform = `translate3d(0, ${((1 - e) * 18).toFixed(1)}px, 0)`;
    }
    function lesen() { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - h)); }
    function schritt(t) {
      const dt = Math.min(.05, (t - uhr) / 1000 || .016); uhr = t; jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      malen(jetzt, t / 1000); laeuft = sicht; if (laeuft) requestAnimationFrame(schritt);
    }
    messen();
    new ResizeObserver(() => { messen(); lesen(); malen(jetzt < 0 ? ziel : jetzt, uhr / 1000); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; el.classList.toggle("em-laeuft", sicht); if (sicht && !laeuft) { lesen(); laeuft = true; uhr = performance.now(); requestAnimationFrame(schritt); } }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) lesen(); }, { passive: true });
    lesen(); jetzt = ziel; malen(jetzt, 0);
  });
})();
