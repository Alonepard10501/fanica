/// Bedienbare Instrumente: je App ein kleines Teil zum Ausprobieren.
(function () {
  "use strict";

  const { W, ruhig, sicher, setzen, zahl, schleife, text, daten } = window.STUDIO;
  const still = { an() {}, aus() {} };
  const titel = (t) => `<p class="titel">${sicher(t)}</p>`;
  const drueckt = (alle, einer) => alle.forEach((x) => x.setAttribute("aria-pressed", String(x === einer)));
  const fuellung = (regler) => regler.style.setProperty("--f", `${(regler.value - regler.min) / (regler.max - regler.min) * 100}%`);

  /// Buch zum Umblättern aus den Doppelseiten der Datendatei.
  function buch(el, id) {
    const w = W.inst.buch, seiten = window.STUDIO.aufnahmen(id).filter((b) => b.b === 1600);
    if (!seiten.length) return still;
    let n = 0, sperre = false;
    el.innerHTML = `<div class="buch"><i class="bl"></i><i class="br"></i><div class="blaettert"><i></i><i></i></div></div>
      <div class="b-steuer"><button type="button" aria-label="${w.zurueck}">‹</button><p class="meldung" aria-live="polite"></p><button type="button" aria-label="${w.weiter}">›</button></div>`;
    const l = el.querySelector(".bl"), r = el.querySelector(".br"), f = el.querySelector(".blaettert"), [vorn, hinten] = f.children, knopf = el.querySelectorAll("button");
    const url = (i) => `url(${seiten[i].datei})`;
    const nennen = () => { const t = ((window.STUDIO.feld(id, "galerie") || {}).bilder || [])[window.STUDIO.aufnahmen(id).findIndex((b) => b.datei === seiten[n].datei)]; el.querySelector(".meldung").textContent = (t && t.titel) || ""; };
    const ruhe = () => { l.style.backgroundImage = r.style.backgroundImage = url(n); };
    const blaettern = (d) => {
      if (sperre) return;
      const neu = (n + d + seiten.length) % seiten.length;
      if (ruhig) { n = neu; ruhe(); nennen(); return; }
      sperre = true;
      vorn.style.backgroundImage = url(d > 0 ? n : neu); hinten.style.backgroundImage = url(d > 0 ? neu : n);
      (d > 0 ? r : l).style.backgroundImage = url(neu);
      const lauf = f.animate([{ transform: `rotateY(${d > 0 ? 0 : -180}deg)`, opacity: 1 }, { transform: `rotateY(${d > 0 ? -180 : 0}deg)`, opacity: 1 }], { duration: 850, easing: "cubic-bezier(.5,.05,.2,1)" });
      lauf.onfinish = () => { n = neu; ruhe(); sperre = false; };
      n = neu; nennen();
    };
    knopf[0].addEventListener("click", () => blaettern(-1));
    knopf[1].addEventListener("click", () => blaettern(1));
    ruhe(); nennen();
    return still;
  }

  window.INSTRUMENTE = {
    fanica(el) {
      const w = W.inst.fanica, farben = ["#e3192b", "#19c7b5", "#f4c20d", "#2f6bff", "#ff7a1a", "#e9edf2"];
      let tipp = [];
      const form = (f) => `<svg viewBox="0 0 34 76" aria-hidden="true"><path fill="#343842" stroke="#a4abb8" stroke-width="1.3" d="M1 12h7v16H1zM26 12h7v16h-7zM0 50h8v19H0zM26 50h8v19h-8z"/><path fill="${f}" d="M4 3h26v5H20l2 22 5 9v18l-5 6v9H12v-9l-5-6V39l5-9 2-22H4z"/><path fill="#0a0b0e" d="M14 33h6l1 13h-8z"/></svg>`;
      const malen = () => {
        const frei = 5 - tipp.length;
        el.innerHTML = `${titel(w.titel)}<ol class="gitter">${[0, 1, 2, 3, 4].map((i) => `<li>${tipp[i] === undefined ? "" : form(farben[tipp[i]])}<b>P${i + 1}</b></li>`).join("")}</ol>
        <div class="wahl">${w.farben.map((n, i) => `<button type="button" data-i="${i}"${tipp.includes(i) || !frei ? " disabled" : ""}><i style="background:${farben[i]}"></i>${n}</button>`).join("")}</div>
        <p class="meldung" aria-live="polite">${frei ? setzen(w.frei[frei === 1 ? 0 : 1], { n: frei }) : `${w.steht} <button type="button" data-neu>${w.neu}</button>`}</p>`;
      };
      el.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if ("neu" in b.dataset) tipp = []; else tipp.push(+b.dataset.i);
        malen();
        (el.querySelector("[data-neu]") || el.querySelector(".wahl button:not(:disabled)")).focus({ preventScroll: true });
      });
      malen(); return still;
    },

    instinct(el) {
      const w = W.inst.instinct, systeme = text("instinct.scheibeSysteme") || [], zonen = text("instinct.scheibeZonen") || [], r = [30, 62, 100];
      let summe = 0, ziel = 0, system = systeme[0];
      el.innerHTML = `${titel(w.titel)}<div class="scheibe"><svg viewBox="-110 -110 220 220" role="img" aria-label="${w.bild}">
        <circle r="108" class="z3"/><circle r="${r[2]}" class="z2"/><circle r="${r[1]}" class="z1"/><circle r="${r[0]}" class="z0"/><g class="ringe"><circle r="15"/><circle r="46"/><circle r="81"/></g><g class="treffer"></g></svg></div>
        <div class="zeile"><label><span class="nurlesen">${w.wertung}</span><select>${systeme.map((s) => `<option>${sicher(s)}</option>`).join("")}</select></label><button type="button" class="schuss">${w.schuss}</button></div><p class="meldung" aria-live="polite">${w.start}</p>`;
      const m = el.querySelector(".meldung"), svg = el.querySelector("svg"), g = el.querySelector(".treffer");
      const treffen = (x, y) => {
        const d = Math.hypot(x, y), z = zonen[d < r[0] ? 0 : d < r[1] ? 1 : d < r[2] ? 2 : 3], p = z.punkte[system];
        summe += p; ziel++;
        g.insertAdjacentHTML("beforeend", `<g transform="translate(${x} ${y})"><g class="pfeil"><circle r="4.5"/><path d="M0 0 30 -40"/><path class="feder" d="M24 -32l9 -3M27 -36l9 -3M24 -32l-1 -10M27 -36l-1 -10"/></g></g>`);
        if (g.children.length > 6) g.firstElementChild.remove();
        m.innerHTML = setzen(w.treffer, { z: ziel, zone: sicher(z.name), p, s: summe });
      };
      el.querySelector("select").addEventListener("change", (e) => { system = e.target.value; summe = 0; ziel = 0; g.innerHTML = ""; m.textContent = setzen(w.neu, { s: system }); });
      el.querySelector(".schuss").addEventListener("click", () => { const a = Math.random() * 6.283, d = Math.abs(Math.random() + Math.random() - 1) * 112; treffen(Math.cos(a) * d, Math.sin(a) * d); });
      svg.addEventListener("click", (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); treffen(p.x, p.y); });
      return still;
    },

    neonpunkt(el) {
      const farben = ["#39ff14", "#00e5ff", "#ff2bd6", "#ffe600", "#ff6a00", "#9d5cff"], w = W.inst.neonpunkt;
      let zeit = ruhig ? 6 : 0, zaehler = 0, f = 0;
      el.innerHTML = `<button type="button" class="punkt" aria-label="${w.punkt}"><i></i><i></i></button><p class="meldung">${w.satz}</p>`;
      const p = el.querySelector(".punkt"), teile = [...p.children], u = el.querySelector(".uhr"), k = el.querySelector(".klick");
      const malen = () => {
        const a = Math.min(1, zeit / 14), min = Math.round(a * 2880);
        teile.forEach((t) => { t.style.transform = `scale(${(.12 + a * .88).toFixed(3)})`; });
        u.textContent = `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
      };
      p.addEventListener("click", () => { zaehler++; zeit = 0; f = (f + 1) % farben.length; el.closest("[data-welt]").style.setProperty("--neon", farben[f]); k.textContent = zahl(zaehler); malen(); });
      malen();
      return ruhig ? still : schleife((d) => { zeit = Math.min(14, zeit + d); malen(); });
    },

    setupleiste(el) {
      const w = W.inst.setupleiste, felder = text("setupleiste.vorschauFelder") || [];
      el.innerHTML = `${titel(w.titel)}<div class="leiste">${felder.map((f) => `<button type="button" aria-pressed="true"><small>${sicher(f.name)}</small><b>${sicher(f.wert)}</b><i></i></button>`).join("")}</div><p class="meldung">${w.satz}</p>`;
      const b = [...el.querySelectorAll(".leiste button")];
      b.forEach((x) => x.addEventListener("click", () => x.setAttribute("aria-pressed", String(x.getAttribute("aria-pressed") !== "true"))));
      let t = 0;
      return ruhig ? still : schleife((d) => {
        t += d; if (t < .9) return; t = 0;
        b.forEach((x, i) => {
          const m = String(felder[i].wert).match(/^(\D*)(\d+)( [^\d,.]*)$/); if (!m) return;
          const n = Math.max(1, Math.round(+m[2] * (1 + (Math.random() - .5) * .16)));
          x.querySelector("b").textContent = `${m[1]}${n}${m[3]}`;
          x.querySelector("i").style.transform = `scaleX(${Math.min(1, n / (+m[2] * 1.4)).toFixed(2)})`;
        });
      });
    },

    campus(el) {
      const w = W.inst.campus;
      el.innerHTML = `${titel(w.titel)}<div class="wahl">${Object.entries(w.raeume).map(([k, n], i) => `<button type="button" aria-pressed="${!i}" data-r="${k}">${n}</button>`).join("")}</div>`;
      el.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        drueckt(el.querySelectorAll("button"), b);
        const rahmen = el.closest("[data-welt]").querySelector(".bild"), neu = new Image();
        neu.alt = ""; neu.className = "rein"; neu.src = `bilder/welt/campus-${b.dataset.r}.webp`;
        neu.decode().catch(() => {}).then(() => { rahmen.append(neu); setTimeout(() => { while (rahmen.children.length > 1) rahmen.firstElementChild.remove(); }, 700); });
      });
      return still;
    },

    yourfilm(el) {
      const w = W.inst.yourfilm, bilder = ["leuchtturm", "planet", "fuchs", "schiff", "zug"];
      const balken = Array.from({ length: 44 }, (_, i) => `<i style="--b:${1 + (i * 7 % 4)}"></i>`).join("");
      el.innerHTML = `<div class="fach">${bilder.map((b, i) => `<figure hidden><img src="bilder/welt/film-${b}.webp" alt="" width="256" height="360" loading="lazy"><figcaption>${w.filme[i]}</figcaption></figure>`).join("")}</div>
        <button type="button" class="strich"><span class="code">${balken}</span><span class="wort">${w.scannen}</span></button><p class="meldung" aria-live="polite">${w.start}</p>`;
      const k = el.querySelector(".strich"), m = el.querySelector(".meldung"), wort = k.querySelector(".wort"), f = [...el.querySelectorAll("figure")];
      let n = 3;
      f.slice(0, n).forEach((x) => { x.hidden = false; });
      k.addEventListener("click", () => {
        if (k.classList.contains("laeuft")) return;
        if (n === f.length) { f.forEach((x) => { x.hidden = true; }); n = 0; m.textContent = w.leer; wort.textContent = w.scannen; return; }
        k.classList.add("laeuft");
        setTimeout(() => {
          k.classList.remove("laeuft"); f[n].hidden = false; f[n].parentNode.scrollTo({ left: 9999, behavior: ruhig ? "auto" : "smooth" }); m.textContent = setzen(w.steht, { f: w.filme[n] }); n++;
          if (n === f.length) wort.textContent = w.leeren;
        }, ruhig ? 0 : 900);
      });
      return still;
    },

    zeitwissen(el) {
      const w = W.inst.zeitwissen; let min = 372, lauf = true;
      el.innerHTML = `<div class="uhr"><b></b><span>${w.heute}</span></div><div class="balken"><i></i></div><dl><div><dt>${w.soll}</dt><dd>8:00</dd></div><div><dt>${w.saldo}</dt><dd class="heute"></dd></div><div><dt>${w.nacht}</dt><dd class="saldo"></dd></div></dl><button type="button" class="stempeluhr"></button><p class="meldung">${w.satz}</p>`;
      const u = el.querySelector(".uhr b"), i = el.querySelector(".balken i"), s = el.querySelector(".saldo"), h = el.querySelector(".heute"), k = el.querySelector(".stempeluhr");
      const hm = (m) => `${Math.floor(Math.abs(m) / 60)}:${String(Math.floor(Math.abs(m) % 60)).padStart(2, "0")}`;
      const malen = () => {
        u.textContent = hm(min); i.style.transform = `scaleX(${Math.min(1, min / 480)})`;
        h.textContent = `+${hm(min)}`; s.textContent = `${min >= 480 ? "+" : "−"}${hm(Math.floor(min) - 480)}`;
      };
      const stand = () => { k.textContent = lauf ? w.pause : w.weiter; el.classList.toggle("ruht", !lauf); };
      k.addEventListener("click", () => { lauf = !lauf; stand(); });
      malen(); stand();
      return ruhig ? still : schleife((d) => { if (!lauf) return; min += d * 5; if (min > 570) min = 0; malen(); });
    },

    familie(el) {
      const w = W.inst.familie, teile = (text("familie.apps") || []).filter((a) => a.bild !== "familie");
      el.innerHTML = `<div class="ring">${teile.map((t, i) => `<button type="button" style="--i:${i}" data-i="${i}" aria-label="${sicher(t.name)}"><img src="bilder/welt/familie-${sicher(t.bild)}.webp" alt="" width="96" height="96" loading="lazy"></button>`).join("")}<p aria-live="polite"><b>${w.mitte}</b><span>${w.tippe}</span></p></div>`;
      const ring = el.querySelector(".ring"), p = ring.querySelector("p");
      ring.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const t = teile[+b.dataset.i];
        ring.style.setProperty("--dreh", -b.dataset.i); p.innerHTML = `<b>${sicher(t.name)}</b><span>${sicher(t.rolle)}</span>`;
        ring.querySelectorAll("button").forEach((x) => x.classList.toggle("vorn", x === b));
      });
      return still;
    },

    tankspur(el) {
      const w = W.inst.tankspur;
      el.innerHTML = `${titel(w.titel)}
        <label>${w.getankt} <output></output><input aria-label="${sicher(w.getankt)}" type="range" min="10" max="75" step="0.5" value="44.5"></label>
        <label>${w.gefahren} <output></output><input aria-label="${sicher(w.gefahren)}" type="range" min="150" max="1100" step="10" value="710"></label>
        <label>${w.preis} <output></output><input aria-label="${sicher(w.preis)}" type="range" min="1.3" max="2.3" step="0.001" value="1.599"></label>
        <dl><div><dt>${w.liter}</dt><dd class="v"></dd></div><div><dt>${w.euro}</dt><dd class="e"></dd></div></dl>`;
      const [l, k, p] = el.querySelectorAll("input"), o = el.querySelectorAll("output");
      const malen = () => {
        o[0].textContent = `${zahl(+l.value, 1)} l`; o[1].textContent = `${zahl(+k.value)} km`; o[2].textContent = `${zahl(+p.value, 3)} €`;
        el.querySelector(".v").textContent = zahl(l.value / k.value * 100, 1); el.querySelector(".e").textContent = zahl(l.value * p.value / k.value * 100, 2);
        [l, k, p].forEach((x, i) => { fuellung(x); x.setAttribute("aria-valuetext", setzen(w.einheiten[i], { n: [zahl(+l.value, 1), zahl(+k.value), zahl(+p.value, 2)][i] })); });
      };
      el.addEventListener("input", malen); malen(); return still;
    },

    scheinbar(el) {
      const w = W.inst.scheinbar, tipp = [4, 11, 19, 27, 33, 46]; let sperre = false;
      el.innerHTML = `${titel(w.titel)}<ol class="feld">${tipp.map((n) => `<li data-n="${n}">${n}</li>`).join("")}</ol><ol class="kugeln">${"<li></li>".repeat(6)}</ol><button type="button">${w.start}</button><p class="meldung" aria-live="polite">${w.satz}</p>`;
      const k = [...el.querySelectorAll(".kugeln li")], m = el.querySelector(".meldung");
      el.querySelector("button").addEventListener("click", () => {
        if (sperre) return; sperre = true;
        const topf = Array.from({ length: 49 }, (_, i) => i + 1), zug = [];
        for (let i = 0; i < 6; i++) zug.push(topf.splice(Math.floor(Math.random() * topf.length), 1)[0]);
        k.forEach((x) => { x.className = ""; x.textContent = ""; }); el.querySelectorAll(".feld li").forEach((x) => x.classList.remove("richtig"));
        zug.forEach((n, i) => setTimeout(() => {
          k[i].textContent = n; k[i].className = "da";
          const t = el.querySelector(`.feld [data-n="${n}"]`); if (t) { t.classList.add("richtig"); k[i].classList.add("richtig"); }
          if (i === 5) { const r = zug.filter((x) => tipp.includes(x)).length; m.textContent = r ? setzen(w.richtig[r === 1 ? 0 : 1], { n: r }) : w.keiner; sperre = false; }
        }, ruhig ? 0 : 380 * (i + 1)));
      });
      return still;
    },

    ablesbar(el) {
      const w = W.inst.ablesbar, z = [[8231, 118, "m³"], [412, 7, "m³"], [30577, 205, "kWh"]]; let art = 0;
      el.innerHTML = `<div class="wahl">${w.arten.map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join("")}</div>
        <div class="zaehler" role="img">${"<span><i>0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</i></span>".repeat(6)}<em></em></div>
        <label>${w.tage} <output></output><input aria-label="${sicher(w.tage)}" type="range" min="0" max="62" value="30"></label><p class="meldung" aria-live="polite"></p>`;
      const r = [...el.querySelectorAll(".zaehler i")], inp = el.querySelector("input"), k = [...el.querySelectorAll(".wahl button")];
      const malen = () => {
        const [alt, mo, e] = z[art], plus = Math.round(mo * inp.value / 30), s = String(alt + plus).padStart(6, "0");
        r.forEach((x, i) => { x.style.transform = `translateY(${-s[i] * 10}%)`; }); el.querySelector("em").textContent = e;
        el.querySelector(".zaehler").setAttribute("aria-label", setzen(w.stand, { n: +s, e }));
        el.querySelector("output").textContent = inp.value; fuellung(inp); inp.setAttribute("aria-valuetext", setzen(w.wert[inp.value === "1" ? 0 : 1], { n: inp.value }));
        el.querySelector(".meldung").textContent = setzen(w.satz, { n: zahl(plus), e });
      };
      k.forEach((b, i) => b.addEventListener("click", () => { art = i; drueckt(k, b); malen(); }));
      inp.addEventListener("input", malen); malen(); return still;
    },

    grow(el) {
      const w = W.inst.grow, tage = [1, 4, 8, 13, 21];
      el.innerHTML = `<div class="blatt"><svg viewBox="0 0 120 130" aria-hidden="true"><path class="erde" d="M20 118h80"/><path class="stiel" pathLength="1" d="M60 118C58 96 63 80 60 40"/><g class="laub"><path data-a=".22" d="M60 94C44 92 38 82 34 74 48 74 58 82 60 94z"/><path data-a=".25" d="M60 90C76 88 82 78 86 70 72 70 62 78 60 90z"/><path data-a=".45" d="M61 68C46 66 38 54 36 44 52 46 60 56 61 68z"/><path data-a=".48" d="M61 64C76 62 83 50 85 40 70 42 62 52 61 64z"/><path data-a=".7" d="M60 42C52 32 54 20 60 12 66 20 68 32 60 42z"/></g></svg><div><b></b><p aria-live="polite"></p></div></div>
        <label>${w.regler} <output></output><input aria-label="${sicher(w.regler)}" type="range" min="1" max="21" value="13"></label>`;
      const i = el.querySelector("input"), laub = [...el.querySelectorAll(".laub path")];
      const malen = () => {
        const t = +i.value, a = (t - 1) / 20, s = tage.findLastIndex((x) => x <= t);
        el.querySelector(".stiel").style.strokeDashoffset = 1 - Math.min(1, a / .7);
        laub.forEach((x) => { x.style.transform = `scale(${Math.max(0, Math.min(1, (a - x.dataset.a) * 7))})`; });
        el.querySelector("b").textContent = setzen(w.tag, { n: tage[s] }); el.querySelector(".blatt p").textContent = w.seiten[s]; el.querySelector("output").textContent = t; fuellung(i); i.setAttribute("aria-valuetext", setzen(w.tag, { n: t }));
      };
      i.addEventListener("input", malen); malen(); return still;
    },

    scorewerk(el) {
      const w = W.inst.scorewerk, kurs = [100]; let zuf = 7, pos = 1;
      el.innerHTML = `${titel(w.titel)}<canvas height="230" role="img" aria-label="${w.bild}"></canvas><p class="meldung"></p>`;
      const c = el.querySelector("canvas"), x = c.getContext("2d"), m = el.querySelector(".meldung");
      const r = () => (zuf = (zuf * 16807) % 2147483647) / 2147483647;
      for (let i = 1; i < 90; i++) kurs.push(kurs[i - 1] * (1 + (r() - .465) * .035));
      const schnitt = kurs.map((_, i) => { const t = kurs.slice(Math.max(0, i - 14), i + 1); return t.reduce((a, b) => a + b) / t.length; });
      const lo = Math.min(...kurs) * .98, hi = Math.max(...kurs) * 1.02;
      const malen = () => {
        const B = c.clientWidth || 420, H = 230, d = Math.min(2, devicePixelRatio);
        if (c.width !== Math.round(B * d)) { c.width = Math.round(B * d); c.height = H * d; c.style.height = `${H}px`; }
        x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, B, H);
        const X = (i) => 2 + i / 89 * (B - 10), Y = (v) => H - 10 - (v - lo) / (hi - lo) * (H - 20), n = Math.max(1, Math.round(pos * 89));
        x.strokeStyle = "rgba(200,215,240,.12)"; x.lineWidth = 1;
        for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * H / 5); x.lineTo(B, i * H / 5); x.stroke(); }
        const linie = (l, f, s, e) => { x.beginPath(); x.strokeStyle = f; x.lineWidth = s; for (let i = 0; i <= e; i++) x[i ? "lineTo" : "moveTo"](X(i), Y(l[i])); x.stroke(); };
        linie(schnitt, "#e2b34a", 1.5, 89); linie(kurs, "rgba(190,210,245,.3)", 1.5, 89); linie(kurs, "#dfe9ff", 2.5, n);
        x.fillStyle = "#fff"; x.beginPath(); x.arc(X(n), Y(kurs[n]), 5, 0, 7); x.fill();
        m.innerHTML = setzen(w.satz, { n: n + 1, k: zahl(kurs[n], 2), l: kurs[n] >= schnitt[n] ? w.ueber : w.unter });
      };
      c.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(); pos = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); malen(); });
      new ResizeObserver(malen).observe(c.parentNode); malen(); return still;
    },

    topfteig(el) {
      const w = W.inst.topfteig, z = w.zutaten; let n = 4;
      el.innerHTML = `${titel(w.titel)}<div class="menge"><button type="button" data-d="-2" aria-label="${w.weniger}">−</button><b aria-live="polite"></b><button type="button" data-d="2" aria-label="${w.mehr}">+</button></div><ul class="zutaten">${z.map((x) => `<li><span>${x[0]}</span><b></b></li>`).join("")}</ul>`;
      const malen = () => {
        el.querySelector(".menge b").textContent = setzen(w.personen, { n });
        el.querySelectorAll(".zutaten b").forEach((b, i) => { const v = i === 4 ? Math.max(1, Math.round(n / 4)) : z[i][1] * n / 4; b.textContent = `${zahl(v, v % 1 ? 1 : 0)} ${i === 4 && v > 1 ? w.prisen : z[i][2]}`; });
      };
      el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; n = Math.max(2, Math.min(12, n + +b.dataset.d)); malen(); });
      malen(); return still;
    },

    empire(el) {
      const w = W.inst.empire, e = text("empire.epochen") || [];
      el.innerHTML = `${titel(w.titel)}<ol class="band">${e.map((n, i) => `<li><button type="button" aria-pressed="${!i}">${sicher(n.name)}</button></li>`).join("")}</ol><p class="meldung" aria-live="polite">${sicher(setzen(w.satz, { t: e[0].truppen }))}</p>`;
      const k = [...el.querySelectorAll("button")];
      el.addEventListener("click", (x) => {
        const i = k.indexOf(x.target.closest("button")); if (i < 0) return;
        drueckt(k, k[i]);
        el.querySelector(".meldung").textContent = setzen(w.satz, { t: e[i].truppen });
        const b = el.closest("[data-welt]").querySelector(".bild img"); b.style.transformOrigin = `${i / 7 * 100}% 55%`; b.style.scale = "1.6";
      });
      return still;
    },

    backbuch: (el) => buch(el, "backbuch"),
    kochbuch: (el) => buch(el, "kochbuch")
  };
})();
