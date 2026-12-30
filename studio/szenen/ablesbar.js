/// Kinoszene AblesBar: Fahrt vom Haus durch die Erde in den Keller, Zählwerk, Gasflammen je Monat, Abrechnung und Brief auf dem Tisch.
(function () {
  "use strict";
  const ORT = new URL("../../bilder/szene/ablesbar/", document.currentScript.src);
  const PB = 1536, PH = 864;
  /// Oberkanten der übereinanderliegenden Bilder und Lage des Gaszählers im Keller.
  const MAUER = 838, KELLER = 1668, GAS = [597, KELLER + 497], GASBREITE = 124, SCHAUGLAS = [768, 478];
  const VON = 42227.8, BIS = 43195;
  /// Monatsverbrauch ab Juni: laufende Periode und Vorjahr in kWh.
  const JETZT = [290, 160, 105, 115, 220, 580, 967], VORHER = [300, 168, 112, 122, 235, 600, 1030, 1385, 1470, 1225, 925, 550];
  const WORTE = {
    de: { ort: "de-DE", monate: ["Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez", "Jan", "Feb", "Mär", "Apr", "Mai"], neu: "2026/2027", alt: "2025/2026", gas: "Gas",
      blatt: "Nebenkosten", unter: "Kumuliert seit Periodenbeginn", zeilen: [["Betriebskosten", "954,63 €"], ["Heizkosten", "163,68 €"], ["Abschläge Betriebskosten", "770,00 €"], ["Abschläge Heizkosten", "630,00 €"]], summe: ["Erstattung", "+281,69 €"],
      brief: "Abrechnung prüfen", kopf: ["Vermieter", "Eigene Rechnung"], posten: [["Versicherung", "215,00 €", "180,00 €", "+35,00 €"], ["Wasser", "257,00 €", "250,67 €", "+6,33 €"], ["Strom", "718,00 €", "702,75 €", "+15,25 €"]] },
    en: { ort: "en-GB", monate: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"], neu: "2026/2027", alt: "2025/2026", gas: "Gas",
      blatt: "Utility costs", unter: "Running total since the period began", zeilen: [["Operating costs", "954.63 €"], ["Heating costs", "163.68 €"], ["Operating instalments", "770.00 €"], ["Heating instalments", "630.00 €"]], summe: ["Refund", "+281.69 €"],
      brief: "Checking the statement", kopf: ["Landlord", "Own calculation"], posten: [["Insurance", "215.00 €", "180.00 €", "+35.00 €"], ["Water", "257.00 €", "250.67 €", "+6.33 €"], ["Electricity", "718.00 €", "702.75 €", "+15.25 €"]] }
  };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const teil = (p, a, b) => klemme((p - a) / (b - a));
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const weich = (x) => { x = klemme(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const feder = (x) => { x = klemme(x); return 1 - Math.pow(1 - x, 3) * Math.cos(x * 4); };
  const misch = (a, b, t) => a + (b - a) * t;
  const fenster = (p, a, b, r = .025) => Math.min(sanft((p - a) / r), 1 - sanft((p - b + r) / r));
  const stufen = (p, liste) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const a = liste[i - 1], b = liste[i], t = weich(teil(p, a[0], b[0])); return a.map((x, k) => misch(x, b[k], t)); };

  const ECKEN = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FEUER = `precision highp float;uniform vec2 uFlaeche;uniform vec4 uReihe;uniform float uZeit,uHoehe,uAn;uniform float uJetzt[12];uniform float uVorher[12];
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float wert(float n,bool alt){float w=0.;for(int i=0;i<12;i++)if(abs(float(i)-n)<.5)w=alt?uVorher[i]:uJetzt[i];return w;}
vec3 zunge(vec2 p,float h,float b,float saat){
  float v=p.y/h;if(v<0.||v>1.3)return vec3(0.);float schlank=min(1.,h/(b*3.2));float n=rau(vec2(p.x/b*.55+saat*9.,p.y/b*.42-uZeit*(2.6+saat)))-.5,m=rau(vec2(saat*5.+p.x/b*1.3,p.y/b*1.05-uZeit*4.4))-.5;
  float x=p.x+(n*.95+m*.35)*b*smoothstep(.10,1.,v)*(.6+.8*v)*schlank;v+=(n*.16+m*.06)*smoothstep(.2,.8,v);if(v>1.)return vec3(0.);
  float prof=pow(max(v,0.)+.05,.30)*pow(max(1.-v,0.),.72)*1.30;float d=abs(x)/(b*prof+.0001);
  float leib=smoothstep(1.,.0,d),saum=smoothstep(.30,.80,d)*smoothstep(1.05,.80,d);float k=v/.46;float kegel=smoothstep(1.,.25,abs(x)/(b*.50*pow(max(1.-k,0.),.8)+.001))*step(k,1.)*(1.-k*.55);
  vec3 f=vec3(.04,.16,.92)*leib*.62+mix(vec3(.10,.38,1.),vec3(.34,.36,1.),v)*saum*.78*(1.-v*.35)+vec3(.42,.84,1.)*kegel*.85;f+=vec3(1.,.44,.14)*smoothstep(.55,1.,v)*leib*.85;return f*smoothstep(-.01,.04,v);}
vec3 brenner(vec2 q,float dx){
  float n=floor(q.x/dx);if(n<0.||n>11.)return vec3(0.);vec2 p=vec2(q.x-(n+.5)*dx,q.y);float h=wert(n,false)*uHoehe,alt=wert(n,true)*uHoehe;vec3 f=vec3(0.);
  if(h>.5){float b=dx*.24;float hh=h*1.10;f+=zunge(p,hh,b,n*.37+.1)+zunge(p+vec2(dx*.17,0.),hh*.78,b*.72,n*.51+.4)*.85+zunge(p-vec2(dx*.17,0.),hh*.83,b*.72,n*.23+.7)*.85;}
  float l=abs(p.y-alt),breit=smoothstep(dx*.43,dx*.36,abs(p.x));f+=vec3(1.,.70,.24)*(smoothstep(1.7,.4,l)*1.05+exp(-l*.16)*.30)*breit*uAn;return f;}
void main(){
  vec2 q=vec2(gl_FragCoord.x,gl_FragCoord.y);q-=vec2(uReihe.x,uReihe.y);float dx=uReihe.z/12.;vec3 f=vec3(0.);
  if(q.y>=0.)f=brenner(q,dx);else if(q.y<-uReihe.w){vec2 r=vec2(q.x+(rau(vec2(q.x*.05,q.y*.16))-.5)*dx*.24,(-q.y-uReihe.w)*1.55);f=brenner(r,dx)*.20*exp(q.y*.010);}
  if(q.x>-dx&&q.x<uReihe.z+dx){for(int i=0;i<12;i++){float h=uJetzt[i]*uHoehe;if(h>.5){vec2 c=vec2((float(i)+.5)*dx,h*.42);vec2 d=(q-c)/vec2(dx*1.15,h*.75+dx*.6);f+=vec3(.05,.17,.72)*exp(-dot(d,d)*1.5)*.34;}}}
  f=1.-exp(-f*1.25);gl_FragColor=vec4(f*uAn,0.);}`;

  window.STUDIO.szene("ablesbar", (element, { sprache, daten, ruhig, sicher }) => {
    const L = sprache === "en" ? "en" : "de", W = WORTE[L], S = daten[L].szene;
    const bild = (n, sizes = "(max-aspect-ratio: 1/1) 178vh, 104vw") => `<img src="${new URL(n + "-1600.webp", ORT)}" srcset="${new URL(n + "-1600.webp", ORT)} 1600w, ${new URL(n + "-2400.webp", ORT)} 2400w" sizes="${sizes}" alt="" decoding="async">`;
    const tel = (i, innen = "") => `<div class="ab-glas wisch"><img src="${sicher(S[i].bild)}" width="810" height="1800" alt="" decoding="async">${innen}</div>`;
    element.classList.add("ab");
    if (ruhig) {
      element.innerHTML = `<div class="ab-still"><div class="ab-stillbild">${bild("haus", "100vw")}</div><ol>${S.map((s, i) => `<li><div class="ab-tel">${tel(i)}</div><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></li>`).join("")}</ol></div>`;
      return;
    }
    const rolle = `<span class="ab-rolle"><i>${[..."01234567890"].map((z) => `<b>${z}</b>`).join("")}</i></span>`;
    element.innerHTML = `<div class="ab-weg"><div class="ab-buehne">
      <div class="ab-welt"><div class="ab-haus">${bild("haus")}</div><div class="ab-mauer">${bild("mauer")}</div><div class="ab-keller">${bild("keller")}</div></div>
      <div class="ab-makro">${bild("zaehler")}<div class="ab-werk" aria-hidden="true">${rolle.repeat(5)}<em>${L === "en" ? "." : ","}</em>${rolle}<span>kWh</span></div><div class="ab-scheibe"></div><div class="ab-sucher"><u></u><u></u><u></u><u></u></div></div>
      <div class="ab-wand">${bild("keller", "100vw")}</div><div class="ab-tisch">${bild("tisch")}</div><div class="ab-blitz"></div>
      <div class="ab-rohr"></div><canvas aria-hidden="true"></canvas>
      ${W.monate.map((m, i) => `<p class="ab-monat${i === 6 ? " an" : ""}" aria-hidden="true">${m}</p>`).join("")}
      <p class="ab-wert" aria-hidden="true"><b></b><span>kWh</span></p><p class="ab-legende" aria-hidden="true"><b>${W.gas}</b><span class="neu">${W.neu}</span><span class="alt">${W.alt}</span></p>
      <div class="ab-blatt" aria-hidden="true"><h3>${W.blatt}</h3><small>${W.unter}</small>${W.zeilen.map(([a, b]) => `<p><span>${a}</span><b>${b}</b></p>`).join("")}<p class="summe"><span>${W.summe[0]}</span><b>${W.summe[1]}</b></p></div>
      <div class="ab-blatt ab-brief" aria-hidden="true"><h3>${W.brief}</h3><small>${W.alt}</small><p class="spalten"><span></span><i>${W.kopf[0]}</i><i>${W.kopf[1]}</i></p>${W.posten.map(([a, b, c, d]) => `<p><span>${a}</span><i>${b}</i><i>${c}</i><b>${d}<svg viewBox="0 0 120 60" preserveAspectRatio="none"><path pathLength="1" d="M22 13C46 3 92 4 110 20C121 34 96 54 58 55C24 56 4 45 9 28C12 16 34 7 74 8"/></svg></b></p>`).join("")}</div>
      <div class="ab-tel" aria-hidden="true">${tel(0, "<u></u>")}${[1, 2, 3].map((i) => tel(i)).join("")}</div>
      ${S.map((s, i) => `<div class="ab-text t${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`).join("")}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".ab-weg"), buehne = q(".ab-buehne"), welt = q(".ab-welt"), makro = q(".ab-makro"), walzen = alle(".ab-rolle i"), sucher = q(".ab-sucher"), blitz = q(".ab-blitz"), tisch = q(".ab-tisch"), rohr = q(".ab-rohr"), wand = q(".ab-wand"), flaeche = q("canvas"), monate = alle(".ab-monat"), wert = q(".ab-wert"), wertZahl = q(".ab-wert b"), legende = q(".ab-legende"), blatt = q(".ab-blatt"), brief = q(".ab-brief"), zeilen = alle(".ab-blatt:not(.ab-brief) p"), posten = alle(".ab-brief p"), kreise = alle(".ab-brief path"), telefon = q(".ab-tel"), glas = alle(".ab-glas"), feld = q(".ab-glas u"), texte = alle(".ab-text");
    let B = 0, H = 0, textEnde = 0, hoch = false, telB = 0, telH = 0, dichte = 1, U = null;
    const zeig = (el, o, t) => { const an = o > .004; if (el.dataset.an !== String(an)) { el.dataset.an = an; el.style.visibility = an ? "visible" : "hidden"; } if (an) { el.style.opacity = o.toFixed(3); if (t) el.style.transform = t; } };
    const gl = flaeche.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (gl) {
      const teilen = (art, text) => { const s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
      const P = gl.createProgram(); gl.attachShader(P, teilen(gl.VERTEX_SHADER, ECKEN)); gl.attachShader(P, teilen(gl.FRAGMENT_SHADER, FEUER)); gl.linkProgram(P);
      if (gl.getProgramParameter(P, gl.LINK_STATUS)) { gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); U = {}; ["uFlaeche", "uReihe", "uZeit", "uHoehe", "uAn", "uJetzt", "uVorher"].forEach((n) => { U[n] = gl.getUniformLocation(P, n) || gl.getUniformLocation(P, n + "[0]"); }); }
      flaeche.addEventListener("webglcontextlost", (e) => { e.preventDefault(); U = null; });
    }
    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .85; element.dataset.art = hoch ? "hoch" : "quer"; telB = telefon.offsetWidth; telH = telefon.offsetHeight; textEnde = Math.max(...texte.slice(2).map((t) => t.offsetTop + t.offsetHeight));
      dichte = Math.min(devicePixelRatio || 1, 1.5, 1600 / B); flaeche.width = Math.round(B * dichte); flaeche.height = Math.round(H * dichte); if (gl) gl.viewport(0, 0, flaeche.width, flaeche.height);
    }
    const setzeTel = (x, y, b, ry, rz, o) => zeig(telefon, o, `translate3d(${(x - telB / 2).toFixed(1)}px,${(y - telH / 2).toFixed(1)}px,0) perspective(1800px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(b / telB).toFixed(4)})`);
    /// Dreht jede Rolle erst weiter, wenn die Stelle rechts davon über die Neun läuft.
    function drehe(stand) { [100000, 10000, 1000, 100, 10, 1].forEach((g, i) => { const x = stand * 10 / g, f = x - Math.floor(x + 1e-9), lang = g === 1 ? klemme(f) : klemme((f - (1 - 1 / g)) * g); walzen[i].style.transform = `translate3d(0,${(-((Math.floor(x + 1e-9) % 10) + lang) * 100 / 11).toFixed(3)}%,0)`; }); }

    function male(p, zeit) {
      const k0 = hoch ? H / 1000 : Math.max(B / PB, H / PH) * 1.02, k = hoch ? k0 : k0;
      const kam = stufen(p, hoch ? [[0, 797, 500, 0], [.045, 797, 520, .02], [.205, 690, KELLER + 400, .12], [.235, 640, KELLER + 420, .3], [.345, GAS[0], GAS[1], 2.1], [1, GAS[0], GAS[1], 2.1]] : [[0, 768, 424, .0], [.045, 768, 436, .03], [.205, 740, KELLER + 440, .06], [.235, 700, KELLER + 445, .2], [.345, GAS[0], GAS[1], 2.0], [1, GAS[0], GAS[1], 2.0]]);
      const s = k * Math.exp(kam[3]), hb = B / 2 / s, cx = klemme(kam[1], hb, PB - hb), cy = Math.max(kam[2], H / 2 / s), da = 1 - sanft(teil(p, .315, .345)), tief = sanft(teil(p, .24, .345));
      zeig(welt, da, `translate3d(${(B / 2 - cx * s).toFixed(2)}px,${(H / 2 - cy * s).toFixed(2)}px,0) scale(${s.toFixed(5)})`);
      const gasX = B / 2 + (GAS[0] - cx) * s, gasY = H / 2 + (GAS[1] - cy) * s, passt = s * GASBREITE / 1500, endS = (hoch ? B * .90 : B * .585) / 1125, naht = weich(teil(p, .255, .35)), ms = Math.exp(misch(Math.log(passt), Math.log(endS), naht)) * (1 + .035 * teil(p, .35, .47));
      const mx = misch(gasX, hoch ? B * .5 : B * .395, naht), my = misch(gasY, hoch ? H * .43 : H * .455, naht), mo = Math.min(sanft(teil(p, .258, .285)), 1 - sanft(teil(p, .465, .49)));
      zeig(makro, mo, `translate3d(${(mx - SCHAUGLAS[0] * ms).toFixed(2)}px,${(my - SCHAUGLAS[1] * ms).toFixed(2)}px,0) scale(${ms.toFixed(5)})`);
      if (mo > 0) { drehe(misch(VON, BIS, weich(teil(p, .325, .405)))); sucher.style.opacity = fenster(p, .405, .462, .015); sucher.style.transform = `scale(${(1.10 - .10 * weich(teil(p, .405, .425))).toFixed(4)})`; }
      zeig(blitz, Math.sin(Math.PI * teil(p, .427, .447)) * .55);

      const G = Math.min(H, B * .6), oben = (z) => [z[0], z[1] * B, z[2] * H + z[3] * B / telB * telH / 2, z[3] * B, z[4], z[5], z[6]];
      const t = hoch
        ? [[0, .5, 1.05, .64, 0, 0, 0], [.30, .5, 1.05, .64, 0, 0, 1], [.36, .5, .615, .66, 0, 0, 1], [.47, .5, .605, .66, 0, 0, 1], [.52, .5, .70, .64, 0, 0, 1], [.665, .5, .69, .64, 0, 0, 1], [.72, .66, .73, .74, 0, -17, 1], [1, .64, .72, .74, 0, -14, 1]].map(oben)
        : [[0, B * 1.2, H * .55, G * .37, -30, 3, 0], [.30, B * 1.18, H * .56, G * .37, -30, 3, 0], [.37, B * .855, H * .555, G * .38, -13, 0, 1], [.47, B * .85, H * .55, G * .385, -7, 0, 1], [.52, B * .86, H * .56, G * .37, -16, 0, 1], [.665, B * .855, H * .55, G * .38, -8, 0, 1], [.72, B * .865, H * .66, G * .44, 0, 15, 1], [.82, B * .865, H * .65, G * .44, 0, 14, 1], [1, B * .87, H * .63, G * .44, 0, 11, 1]];
      setzeTel(...stufen(p, t).slice(1));
      [0, .495, .70, .857].forEach((a, i) => glas[i].classList.toggle("an", p >= a));
      telefon.classList.toggle("liegt", p > .7); feld.style.opacity = fenster(p, .435, .49, .015);

      const fo = Math.min(sanft(teil(p, .485, .515)), 1 - sanft(teil(p, .665, .69))), rx = hoch ? B * .055 : B * .045, rb = hoch ? B * .89 : B * .655, ry = hoch ? H * .615 : H * .845, max = hoch ? H * .285 : H * .43;
      zeig(rohr, fo, `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`); if (fo > 0) rohr.style.width = `${rb.toFixed(1)}px`;
      flaeche.style.visibility = fo > 0 ? "visible" : "hidden";
      const werte = VORHER.map((_, i) => (i < JETZT.length ? JETZT[i] * feder(teil(p, i < 6 ? .50 + i * .012 : .605, i < 6 ? .55 + i * .012 : .65)) : 0));
      if (fo > 0 && U) {
        gl.uniform2f(U.uFlaeche, flaeche.width, flaeche.height); gl.uniform4f(U.uReihe, rx * dichte, (H - ry) * dichte, rb * dichte, rohr.offsetHeight * dichte); gl.uniform1f(U.uZeit, zeit); gl.uniform1f(U.uHoehe, max * dichte / 1500); gl.uniform1f(U.uAn, fo);
        gl.uniform1fv(U.uJetzt, werte.map((w) => Math.max(0, w))); gl.uniform1fv(U.uVorher, VORHER.map((w, i) => w * weich(teil(p, .495 + i * .006, .545 + i * .006)))); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      const dx = rb / 12; monate.forEach((m, i) => zeig(m, fo * (i < 7 ? 1 : .8), `translate3d(${(rx + (i + .5) * dx).toFixed(1)}px,${(ry + rohr.offsetHeight + 10).toFixed(1)}px,0) translate(-50%,0)`));
      const wo = fo * sanft(teil(p, .60, .615)); zeig(wert, wo, `translate3d(${(rx + 6.5 * dx).toFixed(1)}px,${(ry - Math.max(werte[6], VORHER[6]) * max / 1500 - 14).toFixed(1)}px,0) translate(-50%,-100%)`); if (wo > 0) wertZahl.textContent = Math.round(JETZT[6] * weich(teil(p, .605, .645))).toLocaleString(W.ort);
      zeig(legende, fo); zeig(wand, fo * .34, `translate3d(0,${(-3 * teil(p, .48, .69)).toFixed(2)}%,0) scale(1.12)`);

      const to = sanft(teil(p, .675, .70)), ts = (hoch ? H / PH * 1.12 : Math.max(B / 1090, H / PH)) * (1.10 - .10 * weich(teil(p, .67, .80)) + .03 * teil(p, .8, 1)), tx = hoch ? 800 : 995, ty = 430;
      zeig(tisch, to, `translate3d(${(B / 2 - tx * ts).toFixed(2)}px,${(H / 2 - ty * ts).toFixed(2)}px,0) scale(${ts.toFixed(5)})`);
      const bl = weich(teil(p, .69, .74)), weg1 = weich(teil(p, .85, .90)), bx = hoch ? B * .5 : B * .515, by = hoch ? Math.max(H * .465, textEnde + 14 + blatt.offsetHeight / 2 + weg1 * H * .035) : H * .535;
      zeig(blatt, sanft(teil(p, .69, .705)) * (1 - .0 * weg1), `translate3d(${(bx - weg1 * (hoch ? B * .05 : B * .045)).toFixed(1)}px,${(by + (1 - bl) * H * (hoch ? .95 : -.9) - weg1 * H * (hoch ? .035 : .06)).toFixed(1)}px,0) translate(-50%,-50%) rotate(${(-2.2 - 9 * (1 - bl) - 2.4 * weg1).toFixed(2)}deg) scale(${(1.18 - .18 * bl).toFixed(3)})`);
      zeilen.forEach((z, i) => { z.style.opacity = sanft(teil(p, .735 + i * .017, .75 + i * .017)); });
      const br = weich(teil(p, .845, .90)); zeig(brief, sanft(teil(p, .845, .86)), `translate3d(${(bx + (hoch ? 0 : B * .012) - (1 - br) * B * .10).toFixed(1)}px,${(by + (hoch ? H * .005 : H * .02) + (1 - br) * H * 1.02).toFixed(1)}px,0) translate(-50%,-50%) rotate(${(1.6 - 16 * (1 - br)).toFixed(2)}deg)`);
      posten.forEach((z, i) => { z.style.opacity = sanft(teil(p, .89 + i * .013, .905 + i * .013)); }); kreise.forEach((c, i) => { c.style.strokeDashoffset = (1 - weich(teil(p, .935 + i * .014, .962 + i * .014))).toFixed(4); });
      [[-1, .47], [.50, .675], [.70, .845], [.875, 2]].forEach(([a, b], i) => { const e = fenster(p, a, b); zeig(texte[i], e, `translate3d(0,${((1 - e) * (p > (a + b) / 2 ? -24 : 24)).toFixed(1)}px,0)`); });
      return fo > 0;
    }

    let ziel = 0, jetzt = 0, sicht = false, laeuft = false, uhrzeit = 0, brennt = false, zuletzt = 0; const start = performance.now();
    const lesen = () => { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); };
    function schritt(z) {
      const steht = Math.abs(ziel - jetzt) < .0002; if (steht && brennt && z - zuletzt < 30) { requestAnimationFrame(schritt); return; } zuletzt = z;
      const dt = Math.min(.05, (z - uhrzeit) / 1000 || .016); uhrzeit = z; jetzt = steht ? ziel : Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9)); brennt = male(jetzt, (z - start) / 1000);
      laeuft = sicht && (jetzt !== ziel || brennt); if (laeuft) requestAnimationFrame(schritt);
    }
    const los = () => { if (!laeuft && sicht) { laeuft = true; uhrzeit = performance.now(); requestAnimationFrame(schritt); } };
    messen(); lesen(); jetzt = ziel; male(jetzt, 0);
    new ResizeObserver(() => { messen(); lesen(); jetzt = ziel; male(jetzt, 0); los(); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "10% 0px" }).observe(element);
    addEventListener("scroll", () => { if (sicht) { lesen(); los(); } }, { passive: true });
  });
})();
