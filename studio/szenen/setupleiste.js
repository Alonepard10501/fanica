/// Kinoszene SetUpLeiste: Makrofahrt an der Bildschirmkante in den laufenden Rechner, darüber die Leiste mit Beispielwerten.
(function () {
  "use strict";
  if (!window.STUDIO) return;
  window.STUDIO.szene("setupleiste", (el, { sprache, daten, sicher, ruhig }) => {
    const O = "bilder/szene/setupleiste/", d = daten || {}, S = (d[sprache] || {}).szene || (d.de || {}).szene || [], EN = sprache === "en";
    const felder = window.STUDIO.text("setupleiste.vorschauFelder") || [], satz = ((window.STUDIO.W.inst || {}).setupleiste || {}).satz || "";
    if (S.length < 4 || felder.length < 13) return;
    const FARBEN = ["#00ffa3", "#5cf0ff", "#4d90ff", "#00e5ff", "#ff9d5c", "#ff2bd6", "#b06bff", "#ffc21a", "#ff6a3d", "#ff8a00", "#ffe14d", "#c0a0ff", "#9a7dff"];
    /// Zeitpunkte der Filmbilder und die Bewegung von Bild zu Bild: Verschiebung, Größe (log), Drehung.
    const ZEIT = [...Array(88).keys()].map((k) => k / 4).concat([...Array(40).keys()].map((k) => 22 + k / 2), [...Array(18).keys()].map((k) => 42 + k)), N = ZEIT.length;
    const WEG = "-2,1,.003,-.0 -5,1,.009,-.001 -9,2,.015,-.001 -12,3,.02,-.002 -15,4,.025,-.002 -17,5,.03,-.002 -20,5,.035,-.003 -23,6,.039,-.003 -25,6,.043,-.003 -27,7,.047,-.004 -29,7,.05,-.004 -31,7,.054,-.004 -32,8,.056,-.004 -34,8,.059,-.004 -35,8,.061,-.004 -36,8,.063,-.004 -37,8,.065,-.004 -37,8,.066,-.004 -38,7,.067,-.004 -38,7,.068,-.004 -38,7,.068,-.004 -38,6,.068,-.004 -37,6,.068,-.004 -36,5,.067,-.004 -35,4,.066,-.003 -33,4,.064,-.003 -31,4,.064,-.003 -30,6,.065,-.004 -28,8,.066,-.004 -27,9,.068,-.005 -27,10,.07,-.005 -26,11,.071,-.005 -26,12,.073,-.005 -27,13,.074,-.004 -28,13,.075,-.004 -29,13,.075,-.003 -31,12,.074,-.002 -34,11,.073,-.001 -38,10,.07,.0 -42,8,.066,.001 -47,6,.061,.002 -52,3,.054,.003 -58,-1,.046,.004 -65,-5,.037,.005 -71,-9,.027,.005 -78,-14,.017,.005 -85,-19,.008,.004 -91,-24,-.001,.004 -97,-29,-.009,.003 -103,-34,-.016,.002 -108,-38,-.022,.001 -113,-43,-.026,-.001 -121,-48,-.032,-.002 -128,-54,-.037,-.004 -132,-57,-.041,-.005 -134,-59,-.043,-.006 -133,-60,-.043,-.006 -131,-59,-.042,-.006 -128,-58,-.041,-.006 -124,-56,-.039,-.006 -119,-54,-.037,-.006 -114,-51,-.034,-.005 -108,-49,-.032,-.005 -103,-46,-.029,-.004 -97,-43,-.026,-.004 -91,-40,-.023,-.003 -86,-38,-.02,-.003 -80,-35,-.017,-.002 -75,-33,-.014,-.002 -70,-31,-.011,-.001 -65,-28,-.007,-.001 -60,-26,-.004,-.0 -55,-24,-.0,.0 -51,-22,.003,.001 -46,-20,.007,.001 -42,-19,.011,.002 -39,-18,.016,.003 -37,-17,.021,.003 -35,-17,.025,.004 -33,-17,.028,.004 -32,-16,.031,.004 -30,-16,.033,.005 -29,-16,.035,.005 -28,-16,.036,.005 -27,-16,.036,.005 -27,-16,.035,.005 -26,-16,.035,.005 -26,-16,.033,.004 -51,-32,.059,.008 -51,-31,.047,.005 -52,-30,.034,.003 -54,-28,.019,.0 -55,-21,.007,-.001 -48,3,.006,-.001 -41,19,.006,-.001 -34,24,.005,-.0 -28,18,.003,-.001 -23,0,-.0,-.001 -19,-28,-.006,-.002 -14,-65,-.013,-.003 -8,-96,-.023,-.005 0,-119,-.034,-.008 9,-134,-.044,-.012 17,-141,-.052,-.017 24,-139,-.054,-.022 28,-130,-.05,-.025 28,-115,-.039,-.027 26,-92,-.021,-.025 20,-64,.003,-.021 15,-41,.031,-.019 12,-27,.056,-.018 9,-14,.073,-.017 7,-2,.078,-.016 7,9,.067,-.014 11,17,.037,-.009 17,22,-.006,-.004 26,24,-.051,-.001 33,23,-.085,.0 40,21,-.102,-.001 46,17,-.108,-.003 49,19,-.109,-.004 50,21,-.108,-.004 49,21,-.105,-.003 47,21,-.101,-.002 44,20,-.097,-.002 41,19,-.092,-.001 37,17,-.087,-.0 34,16,-.082,.0 56,25,-.148,.002 45,17,-.126,.002 34,9,-.104,.002 28,2,-.092,.001 25,-2,-.084,.001 22,-4,-.076,.001 19,-5,-.067,.001 16,-5,-.057,.001 13,-4,-.048,.001 10,-2,-.038,.001 7,0,-.029,.0 4,1,-.02,.0 2,1,-.014,.0 1,1,-.009,.0 0,1,-.005,-.0 0,1,-.002,-.0 0,0,-.0,-.0".split(" ").map((w) => w.split(",").map(Number));
    const ORT = { ping: 0, ram: 2, cpu: 3, cpuw: 4, gpu: 5, vram: 7, gpuw: 8, temp: 9 };
    const komma = (s) => EN ? s.replace(/,/g, ".") : s;
    const SPALTEN = EN ? ["TODAY", "WEEK", "MONTH", "YEAR", "POSSIBLE", "TOTAL"] : ["HEUTE", "WOCHE", "MONAT", "JAHR", "MÖGLICH", "GESAMT"], KOPF = EN ? ["Records", "READING (UNIT)", "low", "high"] : ["Bestwerte", "MESSWERT (EINHEIT)", "niedrig", "höchste"], GROESSE = EN ? ["Small", "Medium", "Large"] : ["Klein", "Mittel", "Groß"];
    const BEST = [["PING (ms)", ORT.ping, "16/85 16/85 13/797 13/871 – 13/871"], ["GPU-W (W)", ORT.gpuw, "4/16 4/16 4/132 3/132 –/115 3/132"], ["CPU-W (W)", ORT.cpuw, "14/93 14/93 12/110 12/110 –/110 12/110"], [EN ? "GPU TEMP (°C)" : "GPU-TEMP (°C)", ORT.temp, "34/62 34/62 34/84 31/84 –/90 31/84"], [EN ? "POWER (kWh)" : "STROM (kWh)", 10, "0,002 0,002 0,661 2,947 – 2,947"]];
    const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); }, weg = (p, a, b) => klemme((p - a) / (b - a));
    const lauf = (liste, p) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const [a, u] = liste[i - 1], [b, v] = liste[i]; return u + (v - u) * klemme((p - a) / (b - a)); };
    const wort = (s, n) => `<div class="le-wort w${n}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`;
    const ZEICHEN = { pokal: "M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8", rad: "M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2", pfeil: "M6 14l6-6 6 6", kreuz: "M7 7l10 10M17 7L7 17" };
    const gross = (w) => w.replace(/ \/ \d+ GB$/, " GB");
    const zeichen = (n) => `<svg class="z-${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZEICHEN[n]}"/></svg>`;
    const leiste = `<div class="le-leiste">${zeichen("pokal")}${felder.map((f, i) => `<span class="le-feld f${i}" style="--c:${FARBEN[i]}"><small>${sicher(f.name)}</small><b>${sicher(f.wert)}</b></span>`).join("")}${zeichen("rad")}${zeichen("pfeil")}${zeichen("kreuz")}</div>`;
    const aufnahme = `<img class="le-aufnahme" src="${O}bestwerte.webp" alt="${sicher(KOPF[0])}" width="1292" height="526" loading="lazy" decoding="async">`;
    const tafel = `<div class="le-tafel">${aufnahme}<table><caption>${KOPF[0]}</caption><thead><tr><th scope="col">${KOPF[1]}</th>${SPALTEN.map((s, i) => `<th scope="col" class="s${i}">${s}</th>`).join("")}</tr></thead><tbody>${BEST.map(([n, f, w]) => `<tr style="--c:${FARBEN[f]}"><th scope="row">${n}</th>${w.split(" ").map((x, i) => { const [a, b] = x.split("/"); return `<td class="s${i}">${b ? `<i>${a}</i> <b>${b}</b>` : `<b>${komma(a)}</b>`}</td>`; }).join("")}</tr>`).join("")}</tbody></table><p><i>${KOPF[2]}</i> / <b>${KOPF[3]}</b></p></div>`;
    const menue = `<div class="le-menue"><div class="le-wahl">${felder.map((f, i) => `<button type="button" aria-pressed="true" data-i="${i}" style="--c:${FARBEN[i]}"><i></i>${sicher(f.name)}</button>`).join("")}</div><div class="le-gr">${GROESSE.map((g, i) => `<button type="button" aria-pressed="${i === 1}" data-g="${i}">${g}</button>`).join("")}</div></div>`;

    function bedienen(wurzel) {
      const feld = [...wurzel.querySelectorAll(".le-feld")], stange = wurzel.querySelector(".le-leiste"), knoepfe = [...wurzel.querySelectorAll(".le-wahl button")], gr = [...wurzel.querySelectorAll(".le-gr button")];
      const setze = (i, an) => { knoepfe[i].setAttribute("aria-pressed", an); feld[i].classList.toggle("aus", !an); }, groesse = (n) => { stange.dataset.g = n; gr.forEach((b, i) => b.setAttribute("aria-pressed", i === n)); };
      return { feld, stange, setze, groesse, knoepfe, gr };
    }
    function klicks(s, danach) {
      s.knoepfe.forEach((b, i) => b.addEventListener("click", () => { s.setze(i, b.getAttribute("aria-pressed") !== "true"); danach(); }));
      s.gr.forEach((b, i) => b.addEventListener("click", () => { s.groesse(i); danach(); }));
    }

    if (ruhig) {
      el.classList.add("still");
      el.innerHTML = `<div class="le-still">${leiste}<img class="le-stillbild" src="${O}f-145.webp" alt="" width="1280" height="720"><p class="le-satz">${sicher(satz)}</p><ol>${S.map((s) => `<li>${wort(s, 9)}</li>`).join("")}</ol><div class="le-stillpaar">${tafel}${menue}</div></div>`;
      const s = bedienen(el); s.groesse(1); klicks(s, () => {});
      return;
    }

    const RUFE = [[ORT.cpu, .285, .345], [ORT.cpuw, .345, .4], [ORT.ram, .41, .475], [ORT.gpu, .495, .555], [ORT.gpuw, .555, .615]];
    el.innerHTML = `<div class="le-buehne"><canvas aria-hidden="true"></canvas><div class="le-dunkel"></div><div class="le-oben"></div>
      ${RUFE.map(([i]) => `<div class="le-ruf" aria-hidden="true" style="--c:${FARBEN[i]}"><i></i><small>${sicher(felder[i].name)}</small><b>${sicher(gross(felder[i].wert))}</b></div>`).join("")}
      ${S.map(wort).join("")}<div class="le-klappe eins">${tafel}</div><div class="le-klappe zwei">${menue}</div><div class="le-halter">${leiste}<p class="le-satz">${sicher(satz)}</p></div></div>`;
    const q = (s) => el.querySelector(s), alle = (s) => [...el.querySelectorAll(s)];
    const buehne = q(".le-buehne"), leinwand = q("canvas"), g = leinwand.getContext("2d", { alpha: false }), halter = q(".le-halter"), worte = alle(".le-wort"), rufe = alle(".le-ruf"), [k1, k2] = alle(".le-klappe"), dunkel = q(".le-dunkel"), st = bedienen(el);
    const FILM = [[0, 0], [.2, .24], [.285, .385], [.4, .45], [.475, .49], [.505, .555], [.615, .635], [.67, .76], [.8, .815], [.87, .92], [1, 1]], FOKUS = [[0, .52], [.2, .6], [.385, .5], [.45, .42], [.49, .62], [.56, .5], [.64, .5], [.76, .74], [.9, .33], [1, .3]];
    const bilder = [];
    let B = 0, H = 0, hoch = false, jetzt = -1, ziel = 0, sicht = false, laeuft = false, zeit = 0, gemalt = "", eigen = false, geladen = false, takt = 0;

    function laden() {
      if (geladen) return; geladen = true; const reihe = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!reihe.includes(i)) reihe.push(i); reihe.splice(1, 0, N - 1);
      let k = 0; const naechstes = () => { if (k >= reihe.length) return; const i = reihe[k++]; if (bilder[i]) return naechstes(); const b = new Image(); bilder[i] = b; b.onload = () => { b.fertig = true; gemalt = ""; if (sicht) male(); naechstes(); }; b.onerror = naechstes; b.src = `${O}f-${String(i).padStart(3, "0")}.webp`; };
      for (let i = 0; i < 6; i++) naechstes();
    }
    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .8; el.dataset.art = hoch ? "hoch" : "quer"; const f = Math.min(1.5, devicePixelRatio || 1, 1600 / B); leinwand.width = Math.round(B * f); leinwand.height = Math.round(H * f); gemalt = ""; laden(); stellen();
    }
    /// Senkrechter Faden von der Anzeige in der Leiste zum großen Wert darunter.
    function stellen() {
      const u = buehne.getBoundingClientRect(); RUFE.forEach(([i], n) => { const r = st.feld[i].getBoundingClientRect(), x = r.width ? r.left - u.left + r.width / 2 : B / 2, w = rufe[n].offsetWidth, l = klemme(x - w * .3, hoch ? 20 : B * .04, B - w - (hoch ? 20 : B * .04)); rufe[n].style.left = `${l.toFixed(1)}px`; rufe[n].style.setProperty("--x", `${(x - l).toFixed(1)}px`); });
    }
    const nah = (i) => { for (let k = 0; k < N; k++) { if (bilder[i - k] && bilder[i - k].fertig) return i - k; if (bilder[i + k] && bilder[i + k].fertig) return i + k; } return -1; };
    function film(t) {
      const x = t * 59, k = x.toFixed(2); if (k === gemalt) return; let i = 0; while (i < N - 2 && x >= ZEIT[i + 1]) i++; const teil = klemme((x - ZEIT[i]) / (ZEIT[i + 1] - ZEIT[i]));
      const da = (n) => bilder[n] && bilder[n].fertig, ganz = da(i) && da(i + 1), a = ganz ? i : nah(teil > .5 ? i + 1 : i); if (a < 0) return; gemalt = k;
      const w = leinwand.width, h = leinwand.height, s = Math.max(w / 1280, h / 720), ox = klemme(w / 2 - 1280 * s * lauf(FOKUS, t), w - 1280 * s, 0) + 640 * s, m = WEG[i] || [0, 0, 0, 0];
      const lege = (n, v, o) => { const g1 = Math.exp(m[2] * v) * s * 1.012, c = Math.cos(m[3] * v) * g1, d1 = Math.sin(m[3] * v) * g1; g.globalAlpha = o; g.setTransform(c, d1, -d1, c, ox + m[0] * v * s, h / 2 + m[1] * v * s); g.drawImage(bilder[n], -640, -360, 1280, 720); };
      if (!ganz) return lege(a, 0, 1);
      const vorn = teil < .5, misch = klemme((Math.abs(teil - .5) - .04) / .12); if (vorn) { lege(i + 1, teil - 1, 1); lege(i, teil, .5 + .5 * misch); } else { lege(i, teil, 1); lege(i + 1, teil - 1, .5 + .5 * misch); }
    }
    const zeige = (e, o) => { e.style.visibility = o > .005 ? "visible" : "hidden"; e.style.opacity = o.toFixed(3); };
    const stelle = (n) => { if (!eigen && +st.stange.dataset.g !== n) { st.groesse(n); stellen(); } };
    function male() {
      if (!H) return; const p = jetzt; film(lauf(FILM, p));
      const da = sanft(weg(p, 0, .035)); halter.style.transform = `translate3d(0, ${((da - 1) * 130).toFixed(1)}%, 0)`;
      [[-1, .2], [.25, .6], [.68, .79], [.86, 2]].forEach(([a, b], n) => { const auf = a < 0 ? 1 : sanft(weg(p, a, a + .035)), o = auf * (b > 1 ? 1 : 1 - sanft(weg(p, b, b + .03))); zeige(worte[n], o); worte[n].style.transform = `translate3d(0, ${((1 - auf) * 30).toFixed(1)}px, 0)`; });
      RUFE.forEach(([i, a, b], n) => { const auf = sanft(weg(p, a, a + .018)), o = auf * (1 - sanft(weg(p, b - .018, b))); zeige(rufe[n], o); rufe[n].style.transform = `translate3d(0, ${((1 - auf) * -24).toFixed(1)}px, 0)`; st.feld[i].classList.toggle("hell", o > .4); });
      const eins = sanft(weg(p, .655, .695)) * (1 - sanft(weg(p, .8, .83))), zwei = sanft(weg(p, .845, .885)); zeige(k1, eins); k1.firstElementChild.style.transform = `translate3d(0, ${((eins - 1) * 60).toFixed(1)}px, 0)`; zeige(k2, zwei); k2.firstElementChild.style.transform = `translate3d(0, ${((zwei - 1) * 60).toFixed(1)}px, 0)`;
      halter.classList.toggle("p1", eins > .5); halter.classList.toggle("p2", zwei > .5); dunkel.style.opacity = (.6 + .4 * eins - .22 * zwei).toFixed(3);
      if (!eigen) { [6, 11, 12, 1].forEach((i, n) => { const an = p < .905 + n * .014; if ((st.knoepfe[i].getAttribute("aria-pressed") === "true") !== an) { st.setze(i, an); } }); stelle(p > .975 ? 2 : 1); }
    }
    function ticken() {
      if (!sicht) return;
      st.feld.forEach((f, i) => { const m = String(felder[i].wert).match(/^(\D*)(\d+)( [^\d,.]*)$/); if (!m || ((takt + i) % 3)) return; const wert = `${m[1]}${Math.max(1, Math.round(+m[2] * (1 + (Math.random() - .5) * .14)))}${m[3]}`; f.querySelector("b").textContent = wert; RUFE.forEach(([k], n) => { if (k === i) rufe[n].querySelector("b").textContent = wert; }); }); takt++;
    }
    function lesen() { const r = el.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); }
    function schritt(z) {
      const dt = Math.min(.05, (z - zeit) / 1000 || .016); zeit = z;
      jetzt = jetzt < 0 || Math.abs(ziel - jetzt) > .4 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 7));
      if (Math.abs(ziel - jetzt) < .0002) jetzt = ziel;
      male(); laeuft = sicht && jetzt !== ziel; if (laeuft) requestAnimationFrame(schritt);
    }
    const los = () => { if (!laeuft && sicht) { laeuft = true; zeit = performance.now(); requestAnimationFrame(schritt); } };
    klicks(st, () => { eigen = true; stellen(); }); st.groesse(1); setInterval(ticken, 700);
    new ResizeObserver(() => { messen(); lesen(); male(); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(el);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
    if (document.fonts) document.fonts.ready.then(stellen);
    lesen(); jetzt = ziel; messen(); male();
  });
})();
