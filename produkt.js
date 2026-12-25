/// Produktseiten: Abschnittsleiste „Auf dieser Seite“, markiert den Abschnitt im Blick.
(function () {
  "use strict";

  const sicher = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function abschnitteEinrichten() {
    const leiste = document.getElementById("seiten-inhalt");
    if (!leiste) return;
    const bloecke = [...document.querySelectorAll(".unter-block")]
      .filter(b => b.querySelector(":scope > h2")?.textContent.trim());
    if (bloecke.length < 3) { leiste.remove(); return; }

    bloecke.forEach((b, i) => { if (!b.id) b.id = "abschnitt-" + (i + 1); });
    const name = (b) => b.dataset.kurztext || (b.dataset.kurz && T(b.dataset.kurz))
      || b.querySelector(":scope > h2").textContent.trim();
    leiste.innerHTML = `<div class="seiten-inhalt-spur">${bloecke.map(b =>
      `<a href="#${b.id}">${sicher(name(b))}</a>`).join("")}</div>`;
    const spur = leiste.firstElementChild;
    const rand = () => spur.classList.toggle("laeuft-weiter",
      spur.scrollLeft + spur.clientWidth < spur.scrollWidth - 4);
    spur.addEventListener("scroll", rand, { passive: true });
    addEventListener("resize", rand, { passive: true });
    rand();

    const links = [...leiste.querySelectorAll("a")];
    const markieren = (id) => links.forEach(a => {
      const an = a.getAttribute("href") === "#" + id;
      a.setAttribute("aria-current", an ? "true" : "false");
      if (an) spur.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
    });

    const beobachter = new IntersectionObserver((eintraege) => {
      eintraege.forEach(e => { if (e.isIntersecting) markieren(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    bloecke.forEach(b => beobachter.observe(b));
  }

  function listenKuerzen() {
    const sichtbar = 6;
    document.querySelectorAll(".produktseite .funktionen").forEach((liste, n) => {
      const eintraege = [...liste.children];
      if (eintraege.length <= sichtbar + 3) return;
      if (!liste.id) liste.id = "liste-" + (n + 1);
      const knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "liste-mehr";
      knopf.setAttribute("aria-controls", liste.id);
      const setzen = (offen) => {
        eintraege.forEach((e, i) => { e.hidden = !offen && i >= sichtbar; });
        knopf.setAttribute("aria-expanded", String(offen));
        knopf.textContent = offen ? T("produkt.weniger")
          : T("produkt.alleZeigen").replace("{anzahl}", eintraege.length);
      };
      knopf.addEventListener("click", () => setzen(knopf.getAttribute("aria-expanded") !== "true"));
      liste.after(knopf);
      setzen(false);
    });
  }

  /// Verkleinert den Produktnamen, bis sein längstes Wort in die Kopfkarte passt.
  function titelEinpassen() {
    const titel = document.querySelector(".produktkopf h1");
    if (!titel) return;
    let faktor = 1;
    titel.style.setProperty("--passend", "1");
    for (let i = 0; i < 4 && titel.scrollWidth > titel.clientWidth; i++) {
      faktor *= titel.clientWidth / titel.scrollWidth * .99;
      titel.style.setProperty("--passend", faktor.toFixed(4));
    }
  }

  /// Verkleinert den Stempel „Privat“ auf den freien Platz neben dem Symbol.
  function stempelEinpassen() {
    const stempel = document.querySelector(".produktkopf .stempel.privat");
    const symbol = document.querySelector(".produktkopf .app-symbol");
    if (!stempel || !symbol) return;
    const platz = stempel.offsetLeft + stempel.offsetWidth - symbol.offsetLeft - symbol.offsetWidth - 14;
    stempel.style.setProperty("--stempel", Math.min(1, platz / stempel.offsetWidth).toFixed(3));
  }

  function kopfkarteEinpassen() {
    titelEinpassen();
    stempelEinpassen();
  }

  /// Schiebt den Inhalt nach unten, wenn die Kopfzeile höher ausfällt als vorgesehen.
  function kopfHoeheAbgleichen() {
    const kopf = document.querySelector(".kopf");
    const haupt = document.querySelector("main.produktseite");
    if (!kopf || !haupt || !("ResizeObserver" in window)) return;
    new ResizeObserver(() => {
      haupt.style.removeProperty("--kopf-hoehe");
      const vorgesehen = parseFloat(getComputedStyle(haupt).getPropertyValue("--kopf-hoehe"));
      if (kopf.offsetHeight > vorgesehen + 8) haupt.style.setProperty("--kopf-hoehe", kopf.offsetHeight + "px");
    }).observe(kopf);
  }

  function start() {
    abschnitteEinrichten();
    listenKuerzen();
    kopfkarteEinpassen();
    kopfHoeheAbgleichen();
    addEventListener("resize", kopfkarteEinpassen, { passive: true });
    document.fonts?.ready.then(kopfkarteEinpassen);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
