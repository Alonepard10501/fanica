/// Rechtsseiten: zeigt die gewählte Sprache und merkt sich den Wechsel.
(function () {
  "use strict";

  let wahl = null;
  try { wahl = localStorage.getItem("fanica_sprache"); } catch (e) { wahl = (/^fanica_sprache=(en|de)$/.exec(window.name) || [])[1]; }

  /// Blendet alle Teile der anderen Sprache aus und stellt Titel und Seitensprache um.
  function zeigen(sprache) {
    document.documentElement.lang = sprache;
    document.querySelectorAll("[data-lang]").forEach((el) => { el.hidden = el.dataset.lang !== sprache; });
    document.title = document.querySelector(`main[data-lang="${sprache}"]`).dataset.titel;
  }

  document.querySelectorAll(".sprache").forEach((k) => {
    k.hidden = false;
    k.addEventListener("click", () => {
      const neu = k.dataset.nach;
      try { localStorage.setItem("fanica_sprache", neu); } catch (e) { window.name = "fanica_sprache=" + neu; }
      zeigen(neu);
      document.querySelector(`.sprache[data-lang="${neu}"]`).focus();
    });
  });
  zeigen(wahl === "en" ? "en" : "de");
})();
