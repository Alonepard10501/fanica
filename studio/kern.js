/// Gemeinsamer Kern: Projektliste, Bezugswege, Auftritt je App, Kopf, Fuß, Sprache und Seitenwechsel.
(function () {
  "use strict";

  const sprache = window.SPRACHE === "en" ? "en" : "de";
  const W = window.WORTE[sprache];
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sicher = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const setzen = (text, werte) => String(text).replace(/\{(\w+)\}/g, (ganz, k) => (werte[k] === undefined ? ganz : werte[k]));
  const zahl = (n, k = 0) => n.toLocaleString(W.ort, { minimumFractionDigits: k, maximumFractionDigits: k });
  const wert = (s) => (sprache === "en" ? String(s).replace(/(\d),(\d)/g, "$1.$2") : String(s));
  const text = (pfad) => { try { return T(pfad); } catch (e) { return undefined; } };

  const apps = [
    ["fanica", "FaNiCa Fun", "fanica-fun", "live", "freunde sport"],
    ["instinct", "Instinct Scoring", "instinct-scoring", "live", "sport"],
    ["neonpunkt", "NeonPunkt", "neonpunkt", "test", "spielen"],
    ["setupleiste", "SetUpLeiste", "setupleiste", "live", "windows"],
    ["campus", "Campus Clash", "campus-clash", "bau", "spielen freunde"],
    ["yourfilm", "YourFilm", "yourfilm", "test", "alltag freunde"],
    ["zeitwissen", "ZeitAnker", "zeitwissen", "test", "alltag"],
    ["familie", "Instinct Familie", "instinct-familie", "bau", "sport"],
    ["tankspur", "Tankspur", "tankspur", "test", "alltag"],
    ["scheinbar", "ScheinBar", "scheinbar", "test", "alltag"],
    ["ablesbar", "AblesBar", "ablesbar", "test", "alltag"],
    ["grow", "Grow All-In-One", "grow-all-in-one", "test", "alltag"],
    ["scorewerk", "ScoreWerk", "scorewerk", "privat", "windows"],
    ["topfteig", "Topf\u00a0&\u00a0Teig", "topf-und-teig", "privat", "backen"],
    ["empire", "PROJECT EMPIRE", "project-empire", "gescheitert", "spielen windows"]
  ].map(([id, name, seite, stand, gruppen]) => ({ id, name, seite: seite + ".html", stand, gruppen: gruppen.split(" "), symbol: `bilder/marke/app-${id}.webp` }));
  const buecher = [
    { id: "backbuch", name: "Das große Back- & Konditorbuch", seite: "backbuch.html", stand: "privat", gruppen: [], symbol: "bilder/marke/app-backbuch.webp?v=2", teilVon: "topfteig" },
    { id: "kochbuch", name: "Das große Kochbuch", seite: "kochbuch.html", stand: "privat", gruppen: [], symbol: "bilder/marke/app-kochbuch.webp", teilVon: "topfteig" }
  ];
  const app = (id) => apps.find((a) => a.id === id) || buecher.find((a) => a.id === id);

  const daten = {};
  let letzte;
  Object.defineProperty(window, "PRODUKT_DATEN", {
    configurable: true,
    get: () => letzte,
    set(v) { letzte = window.zahlenEinsetzen ? window.zahlenEinsetzen(v) : v; if (letzte && letzte.app) daten[letzte.app] = letzte; }
  });
  /// Liest ein Feld aus den App-Daten in der gewählten Sprache, sonst auf Deutsch.
  const feld = (id, name) => { const d = daten[id]; if (!d) return undefined; const x = (d[sprache] || {})[name]; return x === undefined ? (d.de || {})[name] : x; };

  /// Liefert die Aufnahmen einer App, auf Englisch mit den englischen Dateien, wo es sie gibt.
  const aufnahmen = (id) => { const d = daten[id] || {}; return ((d[sprache] || {}).bilder || d.bilder || []).map((b) => ({ ...b, datei: (sprache === "en" && (b.en || b.dateiEn)) || b.datei })); };

  /// Führt eine Bildschleife aus; mit Element läuft sie nur, solange es sichtbar ist.
  function schleife(fn, element) {
    let id = 0, vor = 0;
    const lauf = (t) => { const d = Math.min(64, t - vor || 16); vor = t; fn(d / 1000, t / 1000); id = requestAnimationFrame(lauf); };
    const griff = { an() { if (!id) { vor = 0; id = requestAnimationFrame(lauf); } }, aus() { cancelAnimationFrame(id); id = 0; } };
    if (element) new IntersectionObserver((e) => { e[e.length - 1].isIntersecting ? griff.an() : griff.aus(); }).observe(element);
    return griff;
  }

  const ZEICHEN = {
    android: '<path fill="currentColor" d="M6 9h12v8a1.5 1.5 0 0 1-1.5 1.5H15V22a1.5 1.5 0 0 1-3 0v-3.5h-1.5V22a1.5 1.5 0 0 1-3 0v-3.5H7.5A1.5 1.5 0 0 1 6 17V9Zm-2.5 0A1.5 1.5 0 0 1 5 10.5v4a1.5 1.5 0 0 1-3 0v-4A1.5 1.5 0 0 1 3.5 9Zm17 0a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-3 0v-4A1.5 1.5 0 0 1 20.5 9ZM8.6 2.6l-.9-1.6a.4.4 0 0 1 .7-.4l.9 1.7A7.4 7.4 0 0 1 12 1.7c1 0 2 .2 2.8.6l.9-1.7a.4.4 0 0 1 .7.4l-.9 1.6A6 6 0 0 1 18 7.8H6a6 6 0 0 1 2.6-5.2Z"/>',
    apple: '<path fill="currentColor" d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.2 1.3-2.5 1.3-2.5s-2.5-1-2.5-3.5ZM14.2 5.4c.6-.8 1-1.9.9-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3Z"/>',
    windows: '<path fill="currentColor" d="M3 5.6 10.4 4.6v6.6H3V5.6Zm8.6-1.1L21 3.2v8H11.6V4.5ZM3 12.8h7.4v6.6L3 18.4v-5.6Zm8.6 0H21v8l-9.4-1.3v-6.7Z"/>',
    laden: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" d="M12 3v12M6.5 10 12 15.5 17.5 10M4 20.5h16"/>'
  };
  const zeichen = (n) => `<svg class="zeichen" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${ZEICHEN[n]}</svg>`;

  /// Liefert die Bezugswege einer App als Liste, der wichtigste Weg steht vorn.
  function wegListe(id) {
    const b = (window.BEZUG || {})[id] || {}, wege = [], geraet = navigator.platform + navigator.userAgent;
    const fassung = (x) => [x.version && setzen(W.wege.fassung, { v: x.version }), x.groesse && wert(x.groesse)].filter(Boolean).join(" · ");
    if (b.windows) wege.push({ art: "windows", ziel: b.windows, titel: W.wege.windows, zusatz: fassung(b), laden: true });
    if (b.android && b.standAndroid === "live") wege.push({ art: "android", ziel: b.android, titel: W.wege.play, zusatz: W.wege.playSatz });
    if (b.apple && b.standApple === "live") wege.push({ art: "apple", ziel: b.apple, titel: W.wege.apple, zusatz: W.wege.appleSatz });
    if (b.testapk) wege.push({ art: "laden", ziel: b.testapk.datei, titel: W.wege.apk, zusatz: fassung(b.testapk), laden: true });
    const vorn = /iPhone|iPad/.test(geraet) ? ["apple"] : /Android/.test(geraet) ? ["android", "laden"] : [];
    return wege.sort((x, y) => vorn.includes(y.art) - vorn.includes(x.art));
  }

  /// Nennt die Fassung, aus der die Aufnahmen stammen, wenn sie noch nicht zu haben ist.
  const aufnahmeHinweis = (id) => { const b = (window.BEZUG || {})[id] || {}; return b.aufnahmen && b.aufnahmen !== b.version ? setzen(W.wege.aufnahmen, { v: b.aufnahmen }) : ""; };

  /// Nennt in einem ruhigen Satz, was es für eine App noch nicht gibt.
  function wegHinweis(id) {
    const b = (window.BEZUG || {})[id] || {}, h = b.hinweis && (b.hinweis[sprache] || b.hinweis.de);
    if (h) return h;
    const wartet = [[b.android, b.standAndroid, W.wege.play], [b.apple, b.standApple, W.wege.apple]]
      .filter(([ziel, stand]) => ziel && W.wege.wartet[stand]).map(([, stand, wo]) => setzen(W.wege.wartet[stand], { wo }));
    if (wartet.length) return wartet.join(" · ");
    return wegListe(id).length ? aufnahmeHinweis(id) : W.wege.ohne[app(id).stand];
  }

  /// Baut einen Bezugsknopf, bei Apps für Erwachsene mit dem Hinweis daneben.
  const weg = (w, id, klasse) => `<a class="weg ${klasse}" data-art="${w.art}" href="${sicher(w.ziel)}" rel="noopener"${w.laden ? " download" : ""}>${zeichen(w.art)}<span><b>${sicher(w.titel)}</b>${w.zusatz ? `<small>${sicher(w.zusatz)}</small>` : ""}</span><span class="nurlesen">${sicher(app(id).name)}</span></a>${((window.BEZUG || {})[id] || {}).erwachsene ? `<span class="ab18">${W.wege.erwachsene}</span>` : ""}`;

  /// Baut Download-Knöpfe, Hinweis und auf Wunsch den Knopf zur Produktseite.
  function wege(id, { mehr = true, hinweis = true } = {}) {
    const a = app(id), liste = wegListe(id), satz = hinweis ? wegHinweis(id) : "";
    return `<div class="wege" role="group" aria-label="${sicher(setzen(W.wege.bekommen, { name: a.name }))}">${liste.map((w, i) => weg(w, id, i ? "zweit" : "haupt")).join("")}${mehr ? `<a class="weg mehr" href="${a.seite}">${sicher(setzen(W.wege.ansehen, { name: a.name }))}</a>` : ""}</div>${satz ? `<p class="weghinweis">${sicher(satz)}</p>` : ""}`;
  }

  /// Liefert das Breitbild einer Welt in der passenden Auflösung.
  function bild(id, { groesse = "100vw", sofort = false } = {}) {
    const p = `bilder/welt/${id}`;
    return `<img src="${p}-1600.webp" srcset="${p}-900.webp 900w, ${p}-1600.webp 1600w, ${p}-2560.webp 2560w" sizes="${groesse}" alt="" decoding="async" draggable="false" ${sofort ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  }
  const name = (id) => sicher(app(id).name).replace(/[^\s]+-[^\s]+/g, '<span class="fest">$&</span>');
  function claim(id) {
    const eins = text(id + ".claim"), zwei = id === "ablesbar" ? "" : text(id + ".claimZwei");
    return [eins, zwei].filter(Boolean).join(" ") || text(id + ".claimDeutsch") || "";
  }
  const standwort = (a) => (a.stand === "privat" && wegListe(a.id).length ? W.stand.probe : W.stand[a.stand]);
  const stempel = (a) => (a.stand === "gescheitert" ? `<p class="stempel st-${a.stand}" aria-hidden="true">${W.stand[a.stand]}</p>` : "");

  /// Baut den Auftritt einer App: Bild, Luft, Text, Bezugswege und Platz für das Instrument.
  function auftritt(id, { mehr = true, ebene = "h2", groesse, sofort } = {}) {
    const a = app(id);
    return `<div class="bild">${bild(id, { groesse, sofort })}</div><div class="schatten"></div><div class="luft" aria-hidden="true"><i></i><i></i></div>
      <div class="text"><p class="stand s-${a.stand}">${standwort(a)}</p><${ebene} class="name"><span>${name(id)}</span></${ebene}><p class="claim">${sicher(claim(id))}</p><p class="satz">${sicher(feld(id, "blickSatz"))}</p>
      <div class="bezug">${wege(id, { mehr })}</div></div>${stempel(a)}
      <div class="geraet i-${id}"></div>`;
  }

  /// Setzt das Instrument ein und lässt es nur im Sichtfeld laufen.
  function beleben(el) {
    const g = el.querySelector(".geraet"), bau = window.INSTRUMENTE[el.dataset.welt];
    if (!g || !bau || g.dataset.da) return;
    g.dataset.da = "1";
    const lauf = bau(g) || { an() {}, aus() {} };
    new IntersectionObserver((e) => { e[e.length - 1].isIntersecting ? lauf.an() : lauf.aus(); }, { threshold: .15 }).observe(g);
  }

  /// Bewegt Ebenen gegen den Zeiger, damit das Bild Tiefe bekommt.
  function tiefe(flaeche, ebenen) {
    if (ruhig || matchMedia("(hover: none)").matches) return;
    let zx = 0, zy = 0, x = 0, y = 0, lauf = 0;
    const schritt = () => {
      x += (zx - x) * .07; y += (zy - y) * .07;
      ebenen().forEach(([el, k]) => { if (el) el.style.translate = `${(x * k).toFixed(2)}px ${(y * k * .6).toFixed(2)}px`; });
      lauf = Math.abs(zx - x) + Math.abs(zy - y) > .002 ? requestAnimationFrame(schritt) : 0;
    };
    flaeche.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      zx = e.clientX / innerWidth * 2 - 1; zy = e.clientY / innerHeight * 2 - 1;
      if (!lauf) lauf = requestAnimationFrame(schritt);
    }, { passive: true });
  }

  /// Zeigt Elemente mit der Klasse auf beim Scrollen, falls der Browser keine Scroll-Zeitleisten kennt.
  function auftauchen() {
    if (CSS.supports("animation-timeline: view()") || ruhig) return;
    document.documentElement.classList.add("ohne-zeitleiste");
    const b = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("da"); b.unobserve(x.target); } }), { threshold: .08 });
    document.querySelectorAll(".auf").forEach((x) => b.observe(x));
  }

  const ZIELE = ["apps", "vergleich", "ueber", "fragen", "kontakt"];

  /// Baut den Seitenkopf mit Logo, Schriftzug, Menü, Sprache und Partnerlogo.
  function kopf(hier, start) {
    const el = document.createElement("header"), vor = start ? "" : "index.html";
    el.className = "kopf";
    el.innerHTML = `<div class="k-links"><a class="marke" href="${vor}#start"><img src="bilder/marke/logo-fanica.webp" alt="FaNiCa Studio" width="109" height="58"></a>
      <details class="menue"><summary>${W.nav.menue}</summary><nav aria-label="${W.nav.name}"><ul class="m-apps">${apps.map((a) => `<li><a href="${a.seite}"${a.id === hier ? ' aria-current="page"' : ""}><img src="${a.symbol}" alt="" width="44" height="44" loading="lazy"><span><b>${sicher(a.name)}</b><small class="s-${a.stand}">${standwort(a)}</small></span></a></li>`).join("")}</ul>
      <ul class="m-wege">${ZIELE.map((k) => `<li><a href="${vor}#${k}">${W.nav[k]}</a></li>`).join("")}</ul></nav></details></div>
      ${start ? "<span></span>" : `<a class="schriftzug" href="index.html" aria-label="${W.nav.startseite}">STUDIO</a>`}
      <div class="k-rechts"><button type="button" class="sprache" lang="${sprache === "en" ? "de" : "en"}" aria-label="${W.nav.sprache}">${W.nav.kuerzel}</button><img class="partner" src="bilder/welt/logo-kooperation.webp" alt="${sicher(text("fuss.kooperation"))}" width="92" height="81"></div>`;
    const m = el.querySelector(".menue");
    document.addEventListener("click", (e) => { if (m.open && (!m.contains(e.target) || e.target.closest(".menue a"))) m.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); } });
    el.querySelector(".sprache").addEventListener("click", () => {
      const neu = sprache === "en" ? "de" : "en";
      try { localStorage.setItem("fanica_sprache", neu); } catch (e) { window.name = "fanica_sprache=" + neu; }
      location.reload();
    });
    return el;
  }

  /// Baut den Seitenfuß mit den Rechtsseiten.
  function fuss() {
    const el = document.createElement("footer");
    el.className = "fuss";
    el.innerHTML = `<div class="f-marke"><img src="bilder/marke/logo-fanica.webp" alt="FaNiCa Studio" width="109" height="58" loading="lazy"><p>© ${new Date().getFullYear()} FaNiCa · Falk Carstensen</p></div>
      <nav aria-label="${sicher(text("fuss.rechtliches"))}"><a href="impressum.html">${text("fuss.impressum")}</a><a href="datenschutz.html">${text("fuss.datenschutz")}</a><a href="bildquellen.html">${text("fuss.bildquellen")}</a></nav>
      <p class="f-klein">${sicher(text("fuss.kooperation"))} ${sicher(text("fuss.kein"))}</p>`;
    return el;
  }

  const datei = (adresse) => { try { return new URL(adresse, location.href).pathname.split("/").pop() || "index.html"; } catch (e) { return ""; } };
  const sichtbar = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };
  const ursprung = (seite) => { const a = apps.concat(buecher).find((x) => x.seite === seite); return a && [...document.querySelectorAll(`[data-welt="${a.id}"]:not(.geht)`)].reverse().find(sichtbar); };

  /// Lässt beim Seitenwechsel die angeklickte Fläche zur Produktseite wachsen und wieder zurück.
  function uebergang() {
    const frei = () => document.querySelectorAll("[data-waechst]").forEach((x) => { x.style.viewTransitionName = ""; x.removeAttribute("data-waechst"); });
    const benennen = (el) => { frei(); if (el) { el.style.viewTransitionName = "welt"; el.dataset.waechst = ""; } };
    const kopfbild = document.querySelector(".auftritt");
    const still = (v) => { if (v) [v.ready, v.finished].forEach((p) => p && p.catch(() => {})); };
    addEventListener("pageswap", (e) => {
      still(e.viewTransition);
      const ziel = e.activation && e.activation.entry && e.activation.entry.url;
      if (kopfbild) kopfbild.style.viewTransitionName = sichtbar(kopfbild) ? "welt" : "none";
      else if (ziel) benennen(ursprung(datei(ziel)));
    });
    addEventListener("pagereveal", (e) => {
      still(e.viewTransition);
      if (kopfbild) { kopfbild.style.viewTransitionName = ""; return; }
      const von = window.navigation && navigation.activation && navigation.activation.from && navigation.activation.from.url;
      if (!e.viewTransition || !von) { frei(); return; }
      benennen(ursprung(datei(von)));
      e.viewTransition.finished.then(frei, frei);
    });
  }

  const szenen = {}, warten = {};
  /// Meldet eine App-eigene Kinoszene an; sie wird gebaut, sobald ihr Platz näher kommt.
  function szene(id, fn) { szenen[id] = fn; if (warten[id]) warten[id](); }
  /// Gibt den Platz einer Szene frei, wenn für die App eine Szene angemeldet ist.
  function szenePlatz(el, id, ersatz) {
    let da = false;
    const bauen = () => {
      const fn = szenen[id] || ersatz;
      if (da || !fn) return;
      da = true; el.classList.add("belegt");
      const los = () => { try { fn(el, { sprache, daten: daten[id], app: app(id), ruhig, sicher, schleife }); } catch (f) { el.classList.remove("belegt"); console.error(f); } };
      const b = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { b.disconnect(); los(); } }, { rootMargin: "900px 0px" });
      b.observe(el);
    };
    warten[id] = bauen; bauen();
  }

  const beimScrollen = [];
  addEventListener("scroll", () => { beimScrollen.splice(0).forEach((fn) => fn()); }, { passive: true });
  /// Ruft die Aufgabe beim ersten Scrollen auf, auf einer schon gescrollten Seite sofort.
  function spaeter(fn) { if (scrollY > 40) fn(); else beimScrollen.push(fn); }

  document.documentElement.lang = sprache;
  window.STUDIO = { sprache, W, ruhig, sicher, setzen, zahl, wert, text, apps, buecher, app, daten, feld, aufnahmen, schleife, zeichen, weg, wege, wegListe, wegHinweis, aufnahmeHinweis, bild, name, claim, auftritt, beleben, tiefe, auftauchen, kopf, fuss, uebergang, szene, szenePlatz, spaeter };
})();
