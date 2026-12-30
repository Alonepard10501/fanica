/// Startseite: Finder mit Zweckfilter, Produkttafel und Vergleich zweier Produkte.
(function () {
  "use strict";

  const GRUPPEN = ["alle", "freunde", "sport", "spielen", "alltag", "backen", "windows"];

  const PRODUKTE = {
    fanica:      { stil: "b-ripple",  bilder: ["app/fanica-tippen-1210", "app/fanica-start-1210", "app/fanica-ergebnisse-1210"] },
    instinct:    { stil: "b-grass",   bilder: ["app/instinct-start-1100", "app/instinct-runde-1100", "app/instinct-auswertung-1100"] },
    setupleiste: { stil: "b-lantern", bilder: [] },
    neonpunkt:   { stil: "b-helix",   bilder: ["app/neonpunkt-spiel", "app/neonpunkt-start", "app/neonpunkt-bestenliste"] },
    yourfilm:    { stil: "b-heat",    bilder: ["app/yourfilm-sammlung", "app/yourfilm-regal", "app/yourfilm-statistik"] },
    zeitwissen:  { stil: "b-heat",    bilder: ["app/zeitanker-1-heute", "app/zeitanker-2-zeitraum"] },
    tankspur:    { stil: "b-heat",    bilder: ["app/tankspur-uebersicht", "app/tankspur-preis", "app/tankspur-jahre"] },
    scheinbar:   { stil: "b-lantern", bilder: ["app/scheinbar-tresor-1022", "app/scheinbar-schein-1022", "app/scheinbar-ziehungen-1022"] },
    ablesbar:    { stil: "b-lantern", bilder: ["app/ablesbar-hauptseite-150", "app/ablesbar-uebersicht-150", "app/ablesbar-pruefung-150"] },
    grow:        { stil: "b-grass",   bilder: [] },
    campus:      { stil: "b-heat",    bilder: ["app/campus-schulhof-4220", "app/campus-klassenfahrt-4220", "app/campus-profil-4220"] },
    familie:     { stil: "b-grass",   bilder: ["app/familie-start", "app/familie-module", "app/familie-analyse"] },
    scorewerk:   { stil: "b-lantern", quer: [1200, 712], bilder: ["app/scorewerk-uebersicht", "app/scorewerk-chart"] },
    topfteig:    { stil: "b-lantern", teile: "topfteig.teile",
                   bilder: ["app/topfteig-start", "app/topfteig-rezept", "app/topfteig-rezepte", "app/topfteig-schritt"] },
    empire:      { stil: "b-heat",    quer: [1600, 900], bilder: ["empire/empire-stammeszeit", "empire/empire-industriezeitalter"] }
  };

  const ALTE_ANKER = { backbuch: "topfteig", kochbuch: "topfteig", "topf-und-teig": "topfteig" };

  const sicher = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const glatt = (s) => String(s).replace(/\u00ad/g, "");

  function finderEinrichten() {
    const wahlreihe = document.getElementById("finder-wahl");
    const liste = document.getElementById("finder-liste");
    const rechts = document.getElementById("finder-rechts");
    if (!wahlreihe || !liste || !rechts) return;

    const schmal = matchMedia("(max-width: 860px)");
    const zeilen = [...liste.children];
    const spalten = T("vergleich.spalten").map(glatt);
    const eintrag = (id) => zeilen.find(z => z.id === id);
    const name = (id) => eintrag(id).querySelector("b").textContent;
    const spalte = (id) => spalten.indexOf(name(id)) - 1;
    const vergleichbar = zeilen.map(z => z.id).filter(id => spalte(id) >= 0);

    let gruppe = "alle", offen = "fanica", bild = 0, gegen = "";

    wahlreihe.innerHTML = GRUPPEN.map(g => `
      <button type="button" data-gruppe="${g}">${sicher(T("start.gruppen." + g))}</button>`).join("");

    const stempelVon = (id, imText) => {
      const stand = eintrag(id).dataset.stand;
      if (stand === "gescheitert") return imText ? "" : `<span class="stempel" aria-hidden="true">${sicher(T("start.stempel"))}</span>`;
      return stand === "privat" && imText === !PRODUKTE[id].quer
        ? `<span class="stempel privat" aria-hidden="true">${sicher(T("start.filterPrivat"))}</span>` : "";
    };

    const bildteil = (id) => {
      const p = PRODUKTE[id];
      const stempel = stempelVon(id, false);
      if (id === "setupleiste") {
        return `<div class="leisten-vorschau">${T("setupleiste.vorschauFelder").map(f => `
          <span class="leisten-feld"><b>${sicher(f.name)}</b><em>${sicher(f.wert)}</em></span>`).join("")}</div>`;
      }
      if (!p.bilder.length) {
        return `<img class="finder-symbol" src="${eintrag(id).querySelector("img").getAttribute("src")}" alt="" width="132" height="132">`;
      }
      const [b, h] = p.quer || [540, id === "instinct" ? 1170 : id === "campus" ? 1169 : 1200];
      const punkte = p.bilder.length < 2 ? "" : `<div class="finder-punkte">${p.bilder.map((x, i) => `
        <button type="button" data-bild="${i}" aria-pressed="${i === bild}"
          aria-label="${sicher(T("start.bildZeigen").replace("{nr}", i + 1))}"></button>`).join("")}</div>`;
      return `<div class="finder-rahmen">
          <img src="bilder/${p.bilder[bild]}.webp" width="${b}" height="${h}"
            alt="${sicher(T("start.aufnahme").replace("{name}", name(id)))}">${stempel}</div>${punkte}`;
    };

    const werte = (id) => {
      const nr = spalte(id);
      if (nr < 0) return `<p class="finder-stand">${sicher(T(id + ".statusPille"))}</p>${stempelVon(id, true)}`;
      const zweite = gegen && gegen !== id ? gegen : "";
      return `
        <label class="finder-gegen"><span>${sicher(T("start.vergleichenMit"))}</span>
          <select data-gegen><option value="">${sicher(T("start.vergleichWahl"))}</option>${
            vergleichbar.filter(x => x !== id).map(x => `
            <option value="${x}"${x === zweite ? " selected" : ""}>${sicher(name(x))}</option>`).join("")}</select></label>
        <table class="finder-werte${zweite ? " paar" : ""}">
          ${zweite ? `<thead><tr><td></td><th scope="col">${sicher(name(id))}</th><th scope="col">${sicher(name(zweite))}</th></tr></thead>` : ""}
          <tbody>${T("vergleich.zeilen").slice(1).map(z => `
            <tr><th scope="row">${sicher(z.name)}</th><td>${sicher(z.werte[nr])}</td>${
              zweite ? `<td>${sicher(z.werte[spalte(zweite)])}</td>` : ""}</tr>`).join("")}</tbody>
        </table>`;
    };

    const tafel = (id) => {
      const z = eintrag(id), p = PRODUKTE[id];
      const breit = p.quer || !p.bilder.length;
      return `<div class="finder-tafel${breit ? " breit" : ""}" data-kapitel="${id}" style="${z.getAttribute("style")}">
        <div class="finder-bild">${bildteil(id)}</div>
        <div class="finder-text">
          <h3>${sicher(name(id))}</h3>
          <p class="finder-claim">${sicher(T(id + ".claim") || "Track. Score. Improve.")}
            ${sicher(T(id + ".claimZwei") || T(id + ".claimDeutsch"))}</p>
          <p class="finder-lang">${sicher(T(id + ".positionierung"))}</p>${p.teile ? `
          <ul class="finder-teile">${T(p.teile).map(x => `
            <li><a href="${sicher(x.seite)}"><span>${sicher(x.name)}</span></a></li>`).join("")}</ul>` : ""}
          <div class="finder-knoepfe">
            <div class="produkt-wege" data-wege="${id}" data-webseite></div>
            <a class="nbtn ${p.stil}" href="${z.dataset.seite}"><span>${sicher(T(id + ".mehrKnopf"))}</span></a>
          </div>
          <div class="finder-daten">${werte(id)}</div>
        </div></div>`;
    };

    const zeichnen = () => {
      const sichtbar = zeilen.filter(z => gruppe === "alle" || z.dataset.gruppen.split(" ").includes(gruppe));
      if (!schmal.matches && !sichtbar.some(z => z.id === offen)) { offen = sichtbar[0].id; bild = 0; }
      wahlreihe.querySelectorAll("button").forEach(b =>
        b.setAttribute("aria-pressed", String(b.dataset.gruppe === gruppe)));
      zeilen.forEach(z => {
        z.hidden = !sichtbar.includes(z);
        z.querySelector(".finder-zeile").setAttribute("aria-expanded", String(z.id === offen));
        z.querySelector(".finder-tafel")?.remove();
      });
      rechts.innerHTML = "";
      if (!offen) return;
      if (schmal.matches) eintrag(offen).insertAdjacentHTML("beforeend", tafel(offen));
      else rechts.innerHTML = tafel(offen);
      window.wegeEinrichten?.();
    };

    const zeigen = (id) => { offen = id; bild = 0; zeichnen(); };

    document.getElementById("produkte").addEventListener("click", (e) => {
      const knopf = e.target.closest("[data-gruppe], .finder-zeile, [data-bild]");
      if (!knopf) return;
      if (knopf.dataset.gruppe) {
        gruppe = knopf.dataset.gruppe;
        if (schmal.matches) offen = "";
        zeichnen();
      } else if (knopf.dataset.bild) {
        bild = Number(knopf.dataset.bild);
        zeichnen();
        document.querySelector(`#produkte [data-bild="${bild}"]`)?.focus({ preventScroll: true });
      } else {
        const id = knopf.parentElement.id;
        zeigen(schmal.matches && offen === id ? "" : id);
        if (schmal.matches && offen) knopf.parentElement.scrollIntoView({ block: "start" });
      }
    });

    document.getElementById("produkte").addEventListener("change", (e) => {
      if (!e.target.matches("[data-gegen]")) return;
      gegen = e.target.value;
      zeichnen();
      document.querySelector("#produkte [data-gegen]")?.focus({ preventScroll: true });
    });

    document.getElementById("produkte").addEventListener("pointermove", (e) => {
      const k = e.target.closest(".nbtn");
      if (!k) return;
      const r = k.getBoundingClientRect();
      k.style.setProperty("--mx", (e.clientX - r.left) + "px");
      k.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });

    const ausAdresse = () => {
      const anker = location.hash.slice(1);
      const id = ALTE_ANKER[anker] || anker;
      if (!PRODUKTE[id]) return;
      gruppe = "alle";
      zeigen(id);
      (schmal.matches ? eintrag(id) : document.getElementById("produkte")).scrollIntoView({ block: "start" });
    };

    schmal.addEventListener("change", () => { offen = offen || "fanica"; zeichnen(); });
    addEventListener("hashchange", ausAdresse);
    zeichnen();
    ausAdresse();
  }

  function menueEinrichten() {
    const menue = document.querySelector(".kopf-menue");
    menue?.addEventListener("click", (e) => { if (e.target.closest("a")) menue.open = false; });
  }

  /// Verkleinert Produktnamen, die breiter als ihre Karussellkarte sind.
  function kartennamenEinpassen() {
    document.querySelectorAll(".app-karte").forEach((karte) => {
      const name = karte.querySelector("b");
      const platz = karte.clientWidth - 16;
      name.style.setProperty("--passend", "1");
      if (name.offsetWidth > platz) name.style.setProperty("--passend", (platz / name.offsetWidth).toFixed(3));
    });
  }

  function start() {
    finderEinrichten();
    menueEinrichten();
    kartennamenEinpassen();
    addEventListener("resize", kartennamenEinpassen, { passive: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
