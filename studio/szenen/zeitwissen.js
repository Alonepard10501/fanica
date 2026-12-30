/// Kinoszene ZeitAnker: Tagesuhr über dem Meer, Pause, Arbeitswoche als Lichtsäulen, Sternspuren über dem Zeitkonto.
(function () {
  "use strict";
  const ORT = new URL("../../bilder/szene/zeitwissen/", document.currentScript.src);
  /// Bildmaß in Einheiten, Horizont und Mitte der Tagesuhr.
  const BW = 1536, BH = 1424, HORIZONT = 799, MITTE = 430;
  /// Arbeitstage der Woche: Stunden, Differenz und Projektanteile von unten nach oben.
  const TAGE = [["7:39", "−0:21", 7.65, [[0, .69], [1, .31]]], ["7:56", "−0:04", 7.933, [[1, .43], [2, .31], [0, .26]]], ["7:46", "−0:14", 7.767, [[2, .43], [1, .29], [0, .28]]], ["7:36", "−0:24", 7.6, [[0, .72], [2, .28]]], ["8:00", "+0:00", 8, [[1, .75], [0, .25]]]];
  const WORTE = {
    de: { tage: ["Mo", "Di", "Mi", "Do", "Fr"], soll: "Soll 8:00 h", heute: "Stunden heute gearbeitet", konto: "Zeitkonto", projekte: ["Website-Umbau", "Beratung", "Büroalltag"], pause: "Pause" },
    en: { tage: ["Mon", "Tue", "Wed", "Thu", "Fri"], soll: "Target 8:00 h", heute: "Hours worked today", konto: "Time account", projekte: ["Website-Umbau", "Beratung", "Büroalltag"], pause: "Break" }
  };
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const teil = (p, a, b) => klemme((p - a) / (b - a));
  const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
  const weich = (x) => { x = klemme(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const misch = (a, b, t) => a + (b - a) * t;
  const fenster = (p, a, b, r = .02) => Math.min(sanft((p - a) / r), 1 - sanft((p - b + r) / r));
  const stufen = (p, liste) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; const a = liste[i - 1], b = liste[i], t = weich(teil(p, a[0], b[0])); return a.map((x, k) => misch(x, b[k], t)); };
  const linear = (p, liste) => { let i = 1; while (i < liste.length - 1 && p > liste[i][0]) i++; return misch(liste[i - 1][1], liste[i][1], teil(p, liste[i - 1][0], liste[i][0])); };

  const ECKEN = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FARBE = `precision highp float;
uniform sampler2D uA,uB,uM,uZ;uniform vec4 uSicht;uniform vec2 uFlaeche;uniform float uMix,uZeit,uStunde,uUhr,uR,uNacht,uSpur,uHell;uniform vec4 uSaeule[5];uniform vec3 uTeil[5];uniform float uSoll;
const float HZ=${HORIZONT}.;const vec2 C=vec2(${MITTE}.,${HORIZONT}.);const float PI=3.14159265;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float wolk(vec2 p){return rau(p)*.55+rau(p*2.1+7.)*.3+rau(p*4.3+3.)*.15;}
vec3 projekt(float n){return n<.5?vec3(.22,.50,1.):n<1.5?vec3(.13,.86,.46):vec3(1.,.55,.12);}
vec3 uhr(vec2 d,float px){
  float r=length(d),a=atan(-d.y,-d.x),h=mod(6.+a*12./PI,24.);vec3 f=vec3(0.);float R=uR;
  float ring=smoothstep(px*1.3,0.,abs(r-R));f+=vec3(.72,.86,1.)*ring*.62+vec3(.35,.6,1.)*exp(-abs(r-R)*.07)*.10;
  float m=abs(fract(h*6.+.5)-.5)/6.*PI/12.*r;float voll=abs(fract(h+.5)-.5)*PI/12.*r;
  f+=vec3(.75,.88,1.)*smoothstep(px,0.,m-.35)*step(R*.972,r)*step(r,R*.99)*.45;
  f+=vec3(.85,.93,1.)*smoothstep(px,0.,voll-.7)*step(R*.935,r)*step(r,R*.99)*.9;
  float band=smoothstep(3.6+px,3.6,abs(r-R*.88));float glut=exp(-abs(r-R*.88)*.10);
  if(h>=8.&&h<16.&&h<=uStunde){float pause=step(12.,h)*step(h,12.5);vec3 c=h<10.?projekt(0.):h<14.?projekt(1.):projekt(2.);float o=mix(1.,.22*step(.5,fract(h*14.)),pause);f+=c*(band*1.15+glut*.34)*o;f+=vec3(1.)*smoothstep(1.2+px,.4,abs(r-R*.88))*.22*o;}
  vec2 z=d/(R*2.6)+.5;if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.)f+=vec3(.86,.94,1.)*texture2D(uZ,z).r*.95;
  float s=(uStunde-6.)*PI/12.;vec2 e=vec2(-cos(s),-sin(s));float t=dot(d,e),q=abs(d.x*e.y-d.y*e.x);
  f+=vec3(.8,.9,1.)*smoothstep(px*1.2,0.,q)*smoothstep(R*.30,R*.8,t)*step(t,R*.97)*.55;
  return f*uUhr;}
float dunkel(vec2 d,float px){float r=length(d),h=mod(6.+atan(-d.y,-d.x)*12./PI,24.);return h>=8.&&h<16.&&h<=uStunde&&(h<12.||h>12.5)?smoothstep(4.4+px,3.6,abs(r-uR*.88))*.72*uUhr:0.;}
vec3 saeulen(vec2 p,float unten){
  vec3 f=vec3(0.);for(int i=0;i<5;i++){vec4 s=uSaeule[i];float hoch=unten>0.?p.y-HZ:HZ-p.y;if(s.w<=0.)continue;float x=abs(p.x-s.x),v=hoch/max(1.,s.y);
    vec3 t=uTeil[i];float a=t.x<.7?t.x:t.x;float g1=fract(t.y),n1=floor(t.y),g2=fract(t.z),n2=floor(t.z),n0=floor(t.x);float g0=fract(t.x);
    vec3 c=v<g0?projekt(n0):v<g0+g1?projekt(n1):projekt(n2);float breit=s.z*(1.+unten*hoch*.006);float kern=smoothstep(breit,breit*.55,x),hof=exp(-x/breit*.75);
    float da=unten>0.?exp(-hoch/s.y*.95)*.8:smoothstep(s.y+1.5,s.y-1.5,hoch);float naht=1.-.55*smoothstep(.012,.0,min(abs(v-g0),abs(v-g0-g1)))*(1.-unten);
    f+=c*(kern*1.05+hof*.30)*da*s.w*naht+vec3(1.)*smoothstep(breit*.32,0.,x)*da*s.w*.42*naht;}
  return f;}
void main(){
  vec2 q=gl_FragCoord.xy/uFlaeche;q.y=1.-q.y;vec2 p=uSicht.xy+(q-.5)*uSicht.zw;float px=uSicht.z/uFlaeche.x*1.2;
  vec2 uv=p/vec2(${BW}.,${BH}.);vec3 maske=texture2D(uM,uv).rgb;float wasser=maske.r,himmel=maske.g;float tief=max(0.,p.y-HZ);
  vec2 w=vec2(0.);float k=1./(tief*.16+2.2);if(wasser>.02){vec2 n=vec2(p.x*.55*k+2.,log(tief+6.)*9.-uZeit*.32);w=vec2(wolk(n*vec2(1.,1.))-.5,wolk(n*vec2(.8,1.3)+vec2(uZeit*.12,9.))-.5);}
  vec2 v=w*vec2(6.+tief*.030,2.+tief*.028)*wasser;vec2 uw=(p+v*1.4)/vec2(${BW}.,${BH}.);uw=mix(uv,uw,step(.6,texture2D(uM,uw).r)*wasser);
  vec3 f=mix(texture2D(uA,uw).rgb,texture2D(uB,uw).rgb,uMix)*uHell;
  float s=(uStunde-6.)*PI/12.;vec2 sonne=C+uR*vec2(-cos(s),-sin(s));float tag=smoothstep(-.10,.10,sin(s));float flach=1.-smoothstep(0.,.75,sin(s));
  vec3 sf=mix(vec3(1.,.95,.84),vec3(1.,.60,.30),flach);float sd=length(p-sonne);
  float frei=himmel*step(p.y,HZ+1.);
  f+=frei*sf*(smoothstep(13.+px,12.,sd)*1.4+exp(-sd*.030)*.62+exp(-sd*.0085)*.26)*tag*uUhr;
  if(wasser>.02&&uUhr>.0){float gx=abs(p.x-sonne.x+w.x*44.)/(14.+tief*.17);float gl=exp(-gx*gx)*smoothstep(.36,.80,wolk(vec2(p.x*k*1.15,log(tief+5.)*17.-uZeit*.55)))*exp(-tief*.0036);f+=wasser*sf*gl*1.25*tag*uUhr*(.45+.55*flach);}
  if(uNacht>.0&&frei>.01){
    vec2 g=floor(p/3.),z=fract(p/3.)-.5;float st=step(.9972,h1(g))*smoothstep(.42,.05,length(z+(vec2(h1(g+3.),h1(g+8.))-.5)*.4));float fern=smoothstep(HZ,HZ-170.,p.y);
    f+=vec3(.82,.9,1.)*st*fern*uNacht*(1.-uSpur*.85)*(.35+.65*h1(g+1.));
    vec2 d=p-vec2(1083.,470.);float r=length(d),a=atan(d.y,d.x)/(2.*PI)+.5;vec3 spur=vec3(0.);
    for(int i=0;i<2;i++){float dichte=i==0?2.6:4.7,z1=r/dichte,ri=floor(z1),st1=h1(vec2(ri,float(i)*7.+2.)),lang=uSpur*(.05+.13*h1(vec2(ri,5.)));float n=floor(mod(ri,2.)+2.);float w1=fract(a*n+st1);float an=step(w1,lang*n)*smoothstep(0.,.02,w1);float duenn=smoothstep(.5,.12,abs(fract(z1)-.5));float hell=pow(h1(vec2(ri,11.)),5.);vec3 c=mix(vec3(.62,.78,1.),vec3(1.,.86,.68),h1(vec2(ri,21.)));spur+=c*an*duenn*hell;}
    f+=spur*fern*uNacht*.72*step(.01,uSpur);
  }
  if(uUhr>0.){vec2 d=p-C;if(p.y<HZ)f=f*(1.-dunkel(d,px)*himmel)+uhr(d,px)*himmel;else if(wasser>.02)f+=uhr(d+v*2.1,px*1.6)*wasser*.72*exp(-tief*.0016);}
  if(uSaeule[0].w>0.){if(p.y<HZ){f+=saeulen(p,0.)*himmel;float l=smoothstep(px*1.1,0.,abs(HZ-p.y-uSoll))*step(98.,p.x)*step(p.x,690.)*step(.42,fract(p.x/11.));f+=vec3(.86,.93,1.)*l*.62*uSaeule[4].w;}else if(wasser>.02)f+=saeulen(p+v*vec2(2.6,1.2),1.)*wasser;}
  f=1.-exp(-f*1.12);f+=(h1(gl_FragCoord.xy+fract(uZeit)*61.)-.5)*.014;gl_FragColor=vec4(f,1.);}`;

  /// Zeichnet die Stundenzahlen der Tagesuhr als Textur.
  function ziffern() {
    const c = document.createElement("canvas"); c.width = c.height = 1024; const s = c.getContext("2d"), R = 1024 / 2.6; s.fillStyle = "#000"; s.fillRect(0, 0, 1024, 1024); s.fillStyle = "#fff"; s.textAlign = "center"; s.textBaseline = "middle";
    for (let h = 1; h <= 24; h++) { const a = (h - 6) / 12 * Math.PI, gross = h % 6 === 0, r = R * 1.085; if (h % 2) continue; s.font = `${gross ? 400 : 300} ${gross ? 38 : 24}px Eng, sans-serif`; s.globalAlpha = gross ? 1 : .72; s.fillText(String(h), 512 - Math.cos(a) * r, 512 - Math.sin(a) * r - (h === 6 || h === 18 ? 26 : 0)); }
    return c;
  }

  window.STUDIO.szene("zeitwissen", (element, { sprache, daten, ruhig, sicher }) => {
    const L = sprache === "en" ? "en" : "de", W = WORTE[L], S = daten[L].szene, ort = (n) => new URL(n + ".webp", ORT).href;
    const tel = (i, innen = "") => `<div class="za-glas wisch"><img src="${sicher(S[i].bild)}" width="540" height="1200" alt="" decoding="async">${innen}</div>`;
    element.classList.add("za");
    if (ruhig) {
      element.innerHTML = `<div class="za-still"><div class="za-stillbild"><img src="${ort("abend-2200")}" alt="" loading="lazy"></div><ol>${S.map((s, i) => `<li><div class="za-tel">${tel(i)}</div><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></li>`).join("")}</ol></div>`;
      return;
    }
    element.innerHTML = `<div class="za-weg"><div class="za-buehne">
      <div class="za-ersatz">${["morgen", "abend", "nacht"].map((n) => `<img data-src="${ort(n + "-1200")}" alt="">`).join("")}</div>
      <canvas aria-hidden="true"></canvas>
      <div class="za-tel" aria-hidden="true">${tel(0, '<u class="tipp" style="--x:5.4%;--y:66%;--b:28.6%;--h:10.6%;--c:#6fb1ff"></u>')}${tel(1, '<u style="--x:4%;--y:41.2%;--b:92.4%;--h:18.8%;--c:#4b86ff"></u><u style="--x:4%;--y:12.6%;--b:92.4%;--h:13.2%;--c:#2fc874"></u><u style="--x:4%;--y:26.9%;--b:92.4%;--h:13.2%;--c:#ff9b2e"></u>')}${tel(2)}${tel(3, '<u style="--x:4%;--y:26.4%;--b:92.4%;--h:6.8%;--c:#6fb1ff"></u>')}</div>
      <div class="za-stand" aria-hidden="true"><b></b><span>${W.heute}</span></div>
      ${TAGE.map((t, i) => `<p class="za-tag" aria-hidden="true"><b>${t[0]}</b><i>${t[1]}</i></p><p class="za-name" aria-hidden="true">${W.tage[i]}</p>`).join("")}<p class="za-soll" aria-hidden="true">${W.soll}</p>
      <div class="za-konto" aria-hidden="true"><b>+3:39<small>h</small></b><span>${W.konto}</span></div>
      ${S.map((s, i) => `<div class="za-text t${i}"><h2>${sicher(s.titel)}</h2><p>${sicher(s.text)}</p></div>`).join("")}
    </div></div>`;
    const q = (s) => element.querySelector(s), alle = (s) => [...element.querySelectorAll(s)];
    const weg = q(".za-weg"), buehne = q(".za-buehne"), flaeche = q("canvas"), ersatz = alle(".za-ersatz img"), telefon = q(".za-tel"), glas = alle(".za-glas"), tipp = q(".tipp"), karten = [...glas[1].querySelectorAll("u")], kontoRahmen = glas[3].querySelector("u"), stand = q(".za-stand"), standZahl = q(".za-stand b"), standWort = q(".za-stand span"), tage = alle(".za-tag"), namen = alle(".za-name"), soll = q(".za-soll"), konto = q(".za-konto"), texte = alle(".za-text");
    let B = 0, H = 0, hoch = false, telB = 0, telH = 0;
    const zeig = (el, o, t) => { const an = o > .004; if (el.dataset.an !== String(an)) { el.dataset.an = an; el.style.visibility = an ? "visible" : "hidden"; } if (an) { el.style.opacity = o.toFixed(3); if (t) el.style.transform = t; } };
    const gl = flaeche.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    let U = null, bilder = {}, bereit = false;

    /// Baut das Programm und lädt die vier Tageslichter.
    function einrichten() {
      const teilen = (art, text) => { const s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const P = gl.createProgram(); gl.attachShader(P, teilen(gl.VERTEX_SHADER, ECKEN)); gl.attachShader(P, teilen(gl.FRAGMENT_SHADER, FARBE)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error("link"); gl.useProgram(P);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      U = new Proxy({}, { get: (z, n) => (n in z ? z[n] : (z[n] = gl.getUniformLocation(P, n))) });
      const textur = (quelle) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, quelle); return t; };
      const laden = (n) => { const i = new Image(); i.src = ort(n); return i.decode().then(() => textur(i)); };
      const groesse = buehne.clientWidth * Math.min(devicePixelRatio || 1, 2) > 900 && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 2200 ? 2200 : 1200;
      const schrift = document.fonts ? Promise.all([document.fonts.load("300 24px Eng"), document.fonts.load("400 38px Eng")]) : Promise.resolve();
      return Promise.all([...["morgen", "mittag", "abend", "nacht"].map((n) => laden(`${n}-${groesse}`)), laden("maske"), schrift.then(() => textur(ziffern()))]).then((T) => { bilder = { licht: T.slice(0, 4), maske: T[4], zahlen: T[5] }; bereit = true; });
    }
    function notfall() { ersatz.forEach((i) => { i.src = i.dataset.src; }); flaeche.style.display = "none"; }
    flaeche.addEventListener("webglcontextlost", (e) => { e.preventDefault(); bereit = false; notfall(); });

    function messen() {
      B = buehne.clientWidth; H = buehne.clientHeight; hoch = B / H < .85; element.dataset.art = hoch ? "hoch" : "quer"; telB = telefon.offsetWidth; telH = telefon.offsetHeight;
      const d = Math.min(devicePixelRatio || 1, 1.5, 1700 / B); flaeche.width = Math.round(B * d); flaeche.height = Math.round(H * d); if (gl) gl.viewport(0, 0, flaeche.width, flaeche.height);
    }
    /// Bildausschnitt: Mitte und Größe in Bildeinheiten, Horizont bleibt auf der angegebenen Höhe.
    function ausschnitt(p) {
      const s = hoch
        ? [[0, 425, 530, .455], [.22, 430, 520, .455], [.30, 430, 510, .45], [.545, 430, 505, .45], [.63, 400, 565, .485], [.775, 400, 555, .485], [.87, 975, 490, .40], [1, 985, 480, .40]]
        : [[0, 768, 1536, .55], [.22, 740, 1470, .55], [.31, 560, 1110, .745], [.545, 560, 1100, .745], [.63, 700, 1390, .70], [.775, 700, 1380, .70], [.87, 768, 1536, .43], [1, 768, 1500, .43]];
      let [, x, w, f] = stufen(p, s); w = Math.min(w, BW, (BH - 4) / H * B); const h = w * H / B; x = klemme(x, w / 2, BW - w / 2); const y = klemme(HORIZONT - (f - .5) * h, h / 2, BH - h / 2);
      return { x, y, w, h, s: B / w, sx: (u) => ((u - x) / w + .5) * B, sy: (v) => ((v - y) / h + .5) * H };
    }
    const setzeTel = (x, y, b, ry, rz, o) => zeig(telefon, o, `translate3d(${(x - telB / 2).toFixed(1)}px,${(y - telH / 2).toFixed(1)}px,0) perspective(1800px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(b / telB).toFixed(4)})`);
    const STUNDE = [[0, 6.05], [.13, 8], [.205, 8], [.30, 10], [.375, 12], [.43, 12.5], [.54, 16], [.62, 18.05], [.70, 19.6], [.80, 21], [1, 23.6]];

    function male(p, zeit) {
      const st = linear(p, STUNDE), A = ausschnitt(p), R = hoch ? 188 : 330;
      const saeulen = TAGE.map((t, i) => [sanft(teil(p, .60 + i * .017, .685 + i * .017)) * (1 - sanft(teil(p, .775, .81))), weich(teil(p, .60 + i * .017, .69 + i * .017))]);
      const einheit = (hoch ? 21.5 : 24), stelle = (i) => (hoch ? 170 + i * 115 : 150 + i * 122), licht = [[8.6, 9.6], [15.2, 17.4], [18.6, 21]];
      if (bereit) {
        const i = st < licht[1][0] ? 0 : st < licht[2][0] ? 1 : 2, m = sanft(teil(st, i === 0 ? 7.2 : licht[i][0], i === 0 ? 10.2 : licht[i][1])), t = [gl.TEXTURE0, gl.TEXTURE1, gl.TEXTURE2, gl.TEXTURE3];
        [[bilder.licht[i], "uA"], [bilder.licht[i + 1], "uB"], [bilder.maske, "uM"], [bilder.zahlen, "uZ"]].forEach(([b, n], k) => { gl.activeTexture(t[k]); gl.bindTexture(gl.TEXTURE_2D, b); gl.uniform1i(U[n], k); });
        gl.uniform4f(U.uSicht, A.x, A.y, A.w, A.h); gl.uniform2f(U.uFlaeche, flaeche.width, flaeche.height); gl.uniform1f(U.uMix, m); gl.uniform1f(U.uZeit, zeit); gl.uniform1f(U.uStunde, st); gl.uniform1f(U.uR, R);
        gl.uniform1f(U.uUhr, 1 - sanft(teil(p, .555, .615))); gl.uniform1f(U.uNacht, sanft(teil(p, .72, .84))); gl.uniform1f(U.uSpur, weich(teil(p, .79, .985))); gl.uniform1f(U.uHell, misch(1, .82, sanft(teil(p, .27, .31)) * (1 - sanft(teil(p, .55, .6))))); gl.uniform1f(U.uSoll, einheit * 8);
        gl.uniform4fv(U["uSaeule[0]"] || U.uSaeule, saeulen.flatMap(([o, h], k) => [stelle(k), Math.max(.01, einheit * TAGE[k][2] * h), hoch ? 13 : 12, o]));
        gl.uniform3fv(U["uTeil[0]"] || U.uTeil, TAGE.flatMap((d) => [0, 1, 2].map((k) => (d[3][k] ? d[3][k][0] + Math.min(.999, d[3][k][1] - .0005) : 0))));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else ersatz.forEach((e, i) => { e.style.opacity = [1, sanft(teil(p, .45, .6)), sanft(teil(p, .72, .85))][i]; });

      const t = hoch
        ? [[0, B * .5, .70, B * .62, 0, 0, 1], [.06, B * .5, .625, B * .64, 0, 0, 1], [.55, B * .5, .62, B * .64, 0, 0, 1], [.60, B * .5, .66, B * .64, 0, 0, 1], [.65, B * .5, .635, B * .64, 0, 0, 1], [.775, B * .5, .63, B * .64, 0, 0, 1], [.83, B * .5, .76, B * .64, 0, 0, 1], [.86, B * .5, .76, B * .64, 0, 0, 1], [.94, B * .5, .66, B * .64, 0, 0, 1], [1, B * .5, .65, B * .64, 0, 0, 1]].map((z) => { z[2] = z[2] * H + z[3] / telB * telH / 2; return z; })
        : [[0, B * .845, H * .58, H * .37, -17, 0, 1], [.22, B * .84, H * .555, H * .385, -9, 0, 1], [.30, B * .865, H * .565, H * .375, -15, 0, 1], [.55, B * .86, H * .55, H * .38, -7, 0, 1], [.63, B * .84, H * .555, H * .385, -14, 0, 1], [.775, B * .835, H * .545, H * .39, -7, 0, 1], [.87, B * .86, H * .565, H * .37, -14, 0, 1], [1, B * .855, H * .55, H * .38, -6, 0, 1]];
      setzeTel(...stufen(p, t).slice(1));
      [0, .26, .59, .83].forEach((a, i) => glas[i].classList.toggle("an", p >= a));
      const tp = teil(p, .10, .19); tipp.style.opacity = fenster(p, .10, .225, .018); tipp.style.transform = `scale(${(1.22 - .22 * weich(tp * 1.6)).toFixed(3)})`;
      [[8, 10], [10, 14], [14, 16.6]].forEach(([a, b], i) => { karten[i].style.opacity = (p > .25 ? 1 : 0) * Math.min(sanft((st - a) / .25), 1 - sanft((st - b) / .25)) * (st > 12.05 && st < 12.45 ? .25 : 1); });
      kontoRahmen.style.opacity = sanft(teil(p, .90, .93));

      const am = Math.min(sanft(teil(p, .275, .305)), 1 - sanft(teil(p, .555, .58))), min = Math.round((Math.min(st, 12) - 8 + Math.max(0, Math.min(16, st) - 12.5)) * 60), ruht = st > 12.02 && st < 12.5;
      zeig(stand, am, `translate3d(${A.sx(MITTE).toFixed(1)}px,${(A.sy(HORIZONT) - R * A.s * (hoch ? .40 : .43)).toFixed(1)}px,0) translate(-50%,-50%)`);
      if (am > 0) { const z = `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`; if (standZahl.textContent !== z) standZahl.textContent = z; const wort = ruht ? W.pause : W.heute; if (standWort.textContent !== wort) { standWort.textContent = wort; stand.classList.toggle("ruht", ruht); } }
      TAGE.forEach((d, i) => { const [o, h] = saeulen[i], x = A.sx(stelle(i)); zeig(tage[i], o * sanft((h - .75) / .25), `translate3d(${x.toFixed(1)}px,${(A.sy(HORIZONT - einheit * d[2] * h) - 12).toFixed(1)}px,0) translate(-50%,-100%)`); zeig(namen[i], o, `translate3d(${x.toFixed(1)}px,${(A.sy(HORIZONT) + 8).toFixed(1)}px,0) translate(-50%,0)`); });
      zeig(soll, saeulen[4][0] * sanft((saeulen[4][1] - .8) / .2), `translate3d(${A.sx(hoch ? 645 : 690).toFixed(1)}px,${(A.sy(HORIZONT - einheit * 8) + (hoch ? -88 : 7)).toFixed(1)}px,0)${hoch ? " translate(-100%,0)" : ""}`);
      const k = sanft(teil(p, .85, .90)); zeig(konto, k, `translate3d(0,${((1 - k) * 34).toFixed(1)}px,0)`);
      [[-1, .235], [.285, .56], [.60, .79], [.835, 2]].forEach(([a, b], i) => { const e = fenster(p, a, b, .025); zeig(texte[i], e, `translate3d(0,${((1 - e) * (p > (a + b) / 2 && i ? -26 : i ? 26 : -26)).toFixed(1)}px,0)`); });
    }

    let ziel = 0, jetzt = 0, sicht = false, laeuft = false, uhrzeit = 0, start = performance.now(), zuletzt = 0;
    const lesen = () => { const r = weg.getBoundingClientRect(); ziel = klemme(-r.top / Math.max(1, r.height - H)); };
    function schritt(z) {
      if (!sicht) { laeuft = false; return; } requestAnimationFrame(schritt); const steht = Math.abs(ziel - jetzt) < .0002; if (steht && z - zuletzt < 32) return; zuletzt = z;
      const dt = Math.min(.05, (z - uhrzeit) / 1000 || .016); uhrzeit = z; jetzt = steht ? ziel : Math.abs(ziel - jetzt) > .3 ? ziel : jetzt + (ziel - jetzt) * (1 - Math.exp(-dt * 9)); male(jetzt, (z - start) / 1000);
    }
    const los = () => { if (!laeuft && sicht) { laeuft = true; uhrzeit = performance.now(); requestAnimationFrame(schritt); } };
    messen(); lesen(); jetzt = ziel; male(jetzt, 0);
    if (gl) { try { einrichten().then(() => male(jetzt, 0), notfall); } catch { notfall(); } } else notfall();
    new ResizeObserver(() => { messen(); lesen(); jetzt = ziel; male(jetzt, (performance.now() - start) / 1000); }).observe(buehne);
    new IntersectionObserver((e) => { sicht = e[e.length - 1].isIntersecting; lesen(); los(); }, { rootMargin: "5% 0px" }).observe(element);
    addEventListener("scroll", () => { if (sicht) lesen(); }, { passive: true });
  });
})();
