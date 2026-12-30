/// Produktseite: baut aus den App-Daten Auftritt, Szene, Aufnahmen, Funktionen, Ablauf, Testbezug und Fragen.
(function () {
  "use strict";

  const { W, sprache, ruhig, sicher, setzen, text, wert, apps, buecher, app, daten, feld, wege, wegListe, weg, bild, name, claim, auftritt, beleben, tiefe, auftauchen, kopf, fuss, uebergang, szenePlatz } = window.STUDIO;
  const id = document.body.dataset.app, a = app(id), d = daten[id] || {}, S = W.seite;
  const main = document.querySelector("main"), held = document.querySelector(".auftritt"), szene = document.querySelector(".szene");
  const f = (k) => feld(id, k), worte = f("worte") || {}, titelVon = (k, sonst) => (Array.isArray(worte[k]) ? worte[k][0] : sonst);
  const eigen = { fanica: text("fanica.name") }[id];

  document.body.classList.add(`w-${id}`);
  document.body.prepend(document.querySelector(".sprung"), kopf(a.teilVon || id));
  document.querySelector(".sprung").textContent = text("nav.sprung");
  if (sprache === "en") {
    document.title = `${a.name} — ${claim(id)}`;
    document.querySelector('meta[name="description"]').content = f("blickSatz") || claim(id);
  }

  /// Ersetzt den vorgeschriebenen Auftritt, das Breitbild bleibt stehen.
  (function () {
    const halter = document.createElement("div"), alt = held.querySelector(".bild");
    halter.innerHTML = auftritt(id, { mehr: false, ebene: "h1", sofort: true });
    halter.querySelector(".bild").replaceWith(alt);
    held.replaceChildren(...halter.children);
    beleben(held);
    tiefe(held, () => [[held.querySelector(".bild"), -16], [held.querySelector(".luft"), 24]]);
  })();

  const abschnitte = [];
  /// Hängt einen Abschnitt mit Überschrift an die Seite.
  function abschnitt(kennung, titel, innen, klasse = "") {
    const el = document.createElement("section");
    el.id = kennung; el.className = `teil ${klasse}`;
    el.innerHTML = `${titel ? `<h2 class="auf">${sicher(titel).replace(/\S+-\S+-\S+/g, '<span class="fest">$&</span>')}</h2>` : ""}${innen}`;
    abschnitte.push(el);
    return el;
  }

  /// Lichttisch mit allen Aufnahmen und Vollbild.
  const bilder = window.STUDIO.aufnahmen(id), unter = (f("galerie") || {}).bilder || [];
  if (bilder.length) {
    const quer = bilder[0].b > bilder[0].h, buch = /buch$/.test(id), spalten = bilder.length > 6 ? Math.ceil(bilder.length / 2) : bilder.length, wort = (i) => unter[i] || {};
    const el = abschnitt("bilder", titelVon("bilder", S.bilder), `<p class="vorsatz">${sicher((f("galerie") || {}).text)}</p>
      <div class="lichttisch${quer ? " breit" : ""}${buch ? " seiten" : ""}" role="group" aria-label="${sicher(titelVon("bilder", S.bilder))}">
      <div class="lupe"><button type="button" aria-label="${sicher(S.gross)}"><img src="${sicher(bilder[0].datei)}" alt="${sicher(wort(0).titel)}" width="${bilder[0].b}" height="${bilder[0].h}" loading="lazy" decoding="async" draggable="false"></button></div>
      <ul class="platte" style="--n:${spalten}">${bilder.map((b, i) => `<li><button type="button" data-i="${i}" aria-label="${sicher(wort(i).titel)}"${i ? "" : ' aria-current="true"'}><img src="${sicher(b.datei)}" alt="" width="${b.b}" height="${b.h}" loading="lazy" decoding="async"></button></li>`).join("")}</ul>
      <div class="beschrift">${bilder.map((b, i) => `<p${i ? "" : ' class="an"'}><b>${sicher(wort(i).titel)}</b><span>${sicher(wort(i).text)}</span></p>`).join("")}</div>
      <div class="blaettern"><button type="button" class="l-zurueck" aria-label="${S.zurueck}">‹</button><small aria-live="polite"></small><button type="button" class="l-weiter" aria-label="${S.weiter}">›</button><button type="button" class="voll">${sicher(S.gross)}</button></div></div>`, "aufnahmen");
    const q = (s) => el.querySelector(s), lupe = q(".lupe"), blick = lupe.firstElementChild, platte = q(".platte"), knoepfe = [...platte.querySelectorAll("button")], saetze = [...q(".beschrift").children], dlg = document.createElement("dialog");
    dlg.className = "gross";
    dlg.innerHTML = `<button type="button" class="zu" aria-label="${S.schliessen}">×</button><button type="button" class="d-zurueck" aria-label="${S.zurueck}">‹</button><div class="d-rahmen"><img alt="" draggable="false"></div><button type="button" class="d-weiter" aria-label="${S.weiter}">›</button><p class="d-text" aria-live="polite"></p>`;
    document.body.append(dlg);
    let n = 0;
    const zaehlen = () => { q("small").textContent = setzen(S.von, { a: n + 1, b: bilder.length }); };
    const grossBild = () => {
      const b = bilder[n], bild = dlg.querySelector("img");
      dlg.classList.remove("nah"); bild.width = b.b; bild.height = b.h; bild.src = b.datei; bild.alt = wort(n).titel || ""; bild.style.setProperty("--b", `${b.b}px`);
      dlg.querySelector(".d-text").innerHTML = `<b>${sicher(wort(n).titel)}</b> <span>${sicher(wort(n).text)}</span><small>${setzen(S.von, { a: n + 1, b: bilder.length })}</small>`;
    };
    /// Legt eine Aufnahme unter die Lupe und zieht Platte, Text und Vollbild nach.
    const zeigen = (i, schritt = Math.sign(i - n)) => {
      const ziel = (i + bilder.length) % bilder.length;
      if (ziel === n) return;
      n = ziel;
      const b = bilder[n], neu = new Image(b.b, b.h);
      neu.alt = wort(n).titel || ""; neu.draggable = false; neu.src = b.datei; neu.style.setProperty("--seite", schritt || 1);
      neu.decode().catch(() => {}).then(() => { if (bilder[n] !== b) return; blick.append(neu); setTimeout(() => { while (blick.children.length > 1) blick.firstElementChild.remove(); }, ruhig ? 0 : 560); });
      knoepfe.forEach((k, x) => (x === n ? k.setAttribute("aria-current", "true") : k.removeAttribute("aria-current")));
      saetze.forEach((s, x) => s.classList.toggle("an", x === n));
      const k = knoepfe[n].parentElement; platte.scrollTo({ left: k.offsetLeft - platte.clientWidth / 2 + k.offsetWidth / 2, behavior: ruhig ? "auto" : "smooth" });
      zaehlen(); if (dlg.open) grossBild();
    };
    /// Blättert bei einer Wischbewegung um eine Aufnahme weiter.
    const wischen = (flaeche, frei) => {
      let x = null, gezogen = false;
      flaeche.addEventListener("pointerdown", (e) => { x = e.isPrimary ? e.clientX : null; gezogen = false; });
      flaeche.addEventListener("pointerup", (e) => { const d = x === null ? 0 : e.clientX - x; x = null; if (Math.abs(d) > 40 && frei()) { gezogen = true; zeigen(n - Math.sign(d), -Math.sign(d)); } });
      flaeche.addEventListener("pointercancel", () => { x = null; });
      flaeche.addEventListener("click", (e) => { if (gezogen) { e.stopPropagation(); gezogen = false; } }, true);
    };
    const oeffnen = () => { grossBild(); dlg.showModal(); };
    platte.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) zeigen(+b.dataset.i); });
    blick.addEventListener("click", oeffnen); q(".voll").addEventListener("click", oeffnen);
    q(".l-zurueck").addEventListener("click", () => zeigen(n - 1, -1)); q(".l-weiter").addEventListener("click", () => zeigen(n + 1, 1));
    dlg.querySelector(".zu").addEventListener("click", () => dlg.close());
    dlg.querySelector(".d-zurueck").addEventListener("click", () => zeigen(n - 1, -1)); dlg.querySelector(".d-weiter").addEventListener("click", () => zeigen(n + 1, 1));
    dlg.querySelector("img").addEventListener("click", () => dlg.classList.toggle("nah"));
    [q(".lichttisch"), dlg].forEach((x) => x.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") zeigen(n - 1, -1); if (e.key === "ArrowRight") zeigen(n + 1, 1); }));
    wischen(lupe, () => true); wischen(dlg, () => !dlg.classList.contains("nah"));
    zaehlen();
  }

  /// Auf einen Blick.
  const vorteile = f("vorteile") || [];
  if (vorteile.length) abschnitt("blick", titelVon("blick", S.kern), `<ul class="fakten">${(f("fakten") || []).map((x) => `<li>${sicher(x)}</li>`).join("")}</ul><dl class="vorteile">${vorteile.map((x) => `<div class="auf"><dt>${sicher(x.titel)}</dt><dd>${sicher(x.text)}</dd></div>`).join("")}</dl>`);

  /// Bücher zur App.
  if (d.buecher) abschnitt("buecher", titelVon("buecher", S.buecher), `<p class="vorsatz">${sicher(f("buecherSatz"))}</p><div class="buchpaar">${d.buecher.map((b, i) => { const t = (f("buecher") || [])[i] || {}; return `<a class="auf" href="${b.seite}.html" data-welt="${b.seite}"><img src="${sicher(b.bild)}" alt="" width="${b.b}" height="${b.h}" loading="lazy"><b>${sicher(t.titel)}</b><span>${sicher(t.text)}</span><small>${sicher(t.fakten)}</small><em>${sicher(t.knopf)}</em></a>`; }).join("")}</div>`);

  /// Echte Runde und nächstes Rennen.
  const R = window.RUNDE;
  if (id === "fanica" && R) {
    const b = R.bilanz, F = (k) => text("fanica." + k), stand = R.stand ? new Date(R.stand + "T12:00:00Z").toLocaleDateString(W.ort, { month: "long", year: "numeric" }) : "";
    const arten = ["exakt", "dabei", "daneben"], genau = arten.map((k) => b[k] / b.getippt * 100), ganz = genau.map(Math.floor);
    genau.map((v, i) => [v - ganz[i], i]).sort((x, y) => y[0] - x[0]).slice(0, 100 - ganz[0] - ganz[1] - ganz[2]).forEach(([, i]) => { ganz[i]++; });
    const teile = arten.map((k, i) => [k, ganz[i]]), zahlen = [R.jahre, R.gesamtTipps, R.spieler, R.abstand], spitze = Math.max(...R.sieger.map((s) => s.punkte));
    abschnitt("runde", (f("erlebnis") || {}).titel || F("rundeTitel"), `<div id="naechstes-rennen" aria-live="polite"></div>
      <h3 class="auf">${sicher(F("rundeTitel"))}</h3><p class="vorsatz">${sicher(setzen(F("rundeQuelle"), { n: R.gefahren, saison: R.saison, ort: R.zuletzt || "", stand }))}</p>
      <dl class="tafel">${F("rundeZahlen").map((x, i) => `<div><dd>${window.STUDIO.zahl(zahlen[i])}</dd><dt><b>${sicher(x.einheit)}</b> ${sicher(x.text)}</dt></div>`).join("")}</dl>
      <h3>${sicher(F("rundeTrefferTitel"))}</h3><div class="anteil" aria-hidden="true">${teile.map(([k, v]) => `<i class="${k}" style="flex-grow:${v}"></i>`).join("")}</div><ul class="legende">${teile.map(([k, v], i) => `<li class="${k}"><b>${v} %</b> ${sicher(F("rundeBilanz")[i])}</li>`).join("")}</ul>
      <p class="merksatz">${setzen(F(b.vollTreffer === 0 ? "merksatzKeiner" : "merksatzTreffer"), { n: b.reihen, t: b.vollTreffer })}</p>
      <h3>${sicher(F("rundeSiegerTitel"))}</h3><ol class="sieger">${R.sieger.map((s) => `<li style="--w:${(s.punkte / spitze).toFixed(3)}"><b>${s.saison}</b><span>${sicher(s.name)}</span><em>${s.punkte} ${sicher(F("rundePunkte"))}${s.saison === R.saison && F("rundeLaeuftNoch") ? `, ${sicher(F("rundeLaeuftNoch"))}` : ""}</em></li>`).join("")}</ol>`, "rennen");
  }

  /// Alle Apps der Familie.
  if (id === "familie") abschnitt("familie", S.familie, `<p class="vorsatz">${sicher(f("familieSatz"))}</p><ul class="zehn">${(text("familie.apps") || []).map((x) => `<li class="auf"><img src="bilder/welt/familie-${sicher(x.bild)}.webp" alt="" width="96" height="96" loading="lazy"><div><b>${sicher(x.name)}</b><em>${sicher(x.rolle)}</em><span>${sicher(x.text)}</span></div></li>`).join("")}</ul>`);

  /// Funktionen.
  const gruppen = f("funktionen") || [];
  if (gruppen.length) {
    const el = abschnitt("funktionen", titelVon("funktionen", setzen(a.stand === "gescheitert" ? S.sollte : S.kann, { name: eigen || a.name })), `${f("funktionenSatz") ? `<p class="vorsatz">${sicher(f("funktionenSatz"))}</p>` : ""}
      <div class="reiter" role="tablist" aria-label="${sicher(titelVon("funktionen", setzen(S.kann, { name: a.name })))}">${gruppen.map((g, i) => `<button type="button" role="tab" id="r-${i}" aria-controls="l-${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${sicher(g.gruppe)}</button>`).join("")}</div>
      ${gruppen.map((g, i) => `<div role="tabpanel" id="l-${i}" aria-labelledby="r-${i}"${i ? " hidden" : ""}><ul class="liste">${g.liste.map((x) => `<li><b>${sicher(x.name)}</b><span>${sicher(x.text)}</span></li>`).join("")}</ul></div>`).join("")}`, "funk");
    const tabs = [...el.querySelectorAll("[role=tab]")], felder = [...el.querySelectorAll("[role=tabpanel]")];
    const waehlen = (i, fokus) => {
      tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; felder[k].hidden = k !== i; });
      if (fokus) tabs[i].focus();
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => waehlen(i)));
    el.querySelector(".reiter").addEventListener("keydown", (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) waehlen((tabs.indexOf(document.activeElement) + s + tabs.length) % tabs.length, true); });
  }

  /// Ablauf.
  const schritte = f("schritte") || [];
  if (schritte.length) abschnitt("ablauf", titelVon("schritte", S.schritte), `<div class="hinten">${bild(id)}</div><ol class="schritte">${schritte.map((x) => `<li class="auf"><b>${sicher(x.titel)}</b><span>${sicher(x.text)}</span></li>`).join("")}</ol>`, "weg-teil");

  /// Neuerungen und Preise.
  const neu = f("neu"), preise = f("preise");
  if (neu) abschnitt("neu", setzen(S.neu, { v: neu.version }), `<div class="neues"><p class="vorsatz">${sicher(neu.datum)}</p><ul>${neu.punkte.map((x) => `<li>${sicher(x)}</li>`).join("")}</ul></div>`, "neu-teil");
  if (preise) abschnitt("preise", S.preise, `<p class="vorsatz">${sicher(preise.satz)}</p><div class="preise">${preise.karten.map((k) => `<div class="auf"><h3>${sicher(k.name)}</h3><p class="preis">${sicher(k.preis)}</p><p class="zusatz">${sicher(k.zusatz)}</p><ul>${k.punkte.map((x) => `<li>${sicher(x)}</li>`).join("")}</ul></div>`).join("")}</div>${preise.fuss ? `<p class="vorsatz">${sicher(preise.fuss)}</p>` : ""}`);

  /// Testfassung.
  const test = ((window.BEZUG || {})[id] || {}).testapk, wechsel = ((window.BEZUG || {})[id] || {}).wechsel, A = text("testapk");
  if (test && A) {
    const geraet = test.geraet && (test.geraet[sprache] || test.geraet.de), knopf = wegListe(id).find((w) => w.art === "laden");
    const el = abschnitt("testen", A.titel, `<div class="testen"><div><p class="vorsatz">${sicher(A.satz)}</p><div class="wege">${weg(knopf, id, "haupt")}</div>
      <dl class="daten">${[[A.fassung, test.version], [A.groesse, test.groesse && wert(test.groesse)], [A.geraet, geraet]].filter((x) => x[1]).map((x) => `<div><dt>${sicher(x[0])}</dt><dd>${sicher(x[1])}</dd></div>`).join("")}${test.sha256 ? `<div class="summe"><dt>${sicher(A.pruefsumme)}</dt><dd><code>${sicher(test.sha256)}</code><button type="button">${S.kopieren}</button></dd></div>` : ""}</dl></div>
      <ol>${A.schritte.map((x) => `<li><b>${sicher(x.titel)}</b><span>${sicher(x.text)}</span></li>`).join("")}</ol><p class="klein">${sicher(wechsel ? wechsel[sprache] || wechsel.de : test.selbst ? A.updateSelbst : A.updateHier)} ${sicher(A.hinweis)}</p></div>`);
    const k = el.querySelector(".summe button");
    if (k) k.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(test.sha256); } catch (e) { getSelection().selectAllChildren(el.querySelector("code")); return; }
      k.textContent = S.kopiert; setTimeout(() => { k.textContent = S.kopieren; }, 2000);
    });
  }

  /// Fragen und Abschluss.
  const fragen = f("fragen") || [], schluss = f("abschluss"), pruef = ((window.BEZUG || {})[id] || {}).sha256;
  if (fragen.length) abschnitt("fragen", S.fragen, `<div class="fragen">${fragen.map((x) => `<details name="fragen"><summary>${sicher(x.frage)}</summary><p>${sicher(x.antwort)}</p></details>`).join("")}</div>`, "frag-teil");
  if (schluss) abschnitt("schluss", "", `<h2 class="auf">${sicher(schluss.titel)}</h2><p class="claim">${sicher(schluss.text)}</p>${wege(id, { mehr: false, hinweis: Boolean(wechsel) })}<p class="klein">${sicher(schluss.stand)}</p>${pruef ? `<p class="klein pruef">${sicher(text("testapk.pruefsumme"))}: <code>${sicher(pruef)}</code></p>` : ""}`, "schluss");

  main.append(...abschnitte);

  /// Nachbarn.
  const reihe = a.teilVon ? [app(a.teilVon), a, buecher.find((b) => b.id !== id)] : apps, i = reihe.indexOf(a), vor = reihe[(i - 1 + reihe.length) % reihe.length], nach = reihe[(i + 1) % reihe.length];
  const nachbar = document.createElement("nav");
  nachbar.className = "nachbarn"; nachbar.setAttribute("aria-label", S.alle);
  nachbar.innerHTML = [[vor, a.teilVon ? S.uebersicht : S.vorige], [nach, a.teilVon ? S.anderesBuch : S.naechste]].map(([x, t]) => `<a href="${x.seite}" data-ton="${x.id}"><span class="bild">${bild(x.id, { groesse: "(max-width: 860px) 400px, 50vw" })}</span><small>${t}</small><b>${name(x.id)}</b></a>`).join("");
  main.append(nachbar);
  document.body.append(fuss());

  /// Begleitleiste mit dem wichtigsten Weg.
  const erster = wegListe(id)[0];
  if (erster) {
    const el = document.createElement("div"), knoepfe = held.querySelector(".wege");
    el.className = "begleiter"; el.inert = true;
    el.innerHTML = `<img src="${a.symbol}" alt="" width="44" height="44"><b>${name(id)}</b>${weg(erster, id, "haupt")}`;
    document.body.append(el);
    new IntersectionObserver((e) => { const x = e[e.length - 1], da = !x.isIntersecting && x.boundingClientRect.top < 0; el.classList.toggle("da", da); el.inert = !da; }).observe(knoepfe);
  }

  if (szene) szenePlatz(szene, id, id === "familie" && window.PFEILSZENE ? (el) => window.PFEILSZENE(el, { sprache, ruhig }) : undefined);
  uebergang(); auftauchen();
  if (location.hash.length > 1) { const z = document.getElementById(location.hash.slice(1)); if (z) z.scrollIntoView(); }
})();
