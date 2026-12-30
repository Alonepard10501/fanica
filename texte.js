/// Sprache der Webseite und Zugriff auf die Texte aus texte-de.js und texte-en.js.
window.zahlenEinsetzen?.(TEXTE);

/// Sprache bestimmen und Rückfall auf Deutsch, wenn eine Übersetzung fehlt.
window.SPRACHE = (function () {
  let wahl = null;
  try { wahl = localStorage.getItem("fanica_sprache"); }
  catch (e) { wahl = (/^fanica_sprache=(en|de)$/.exec(window.name) || [])[1]; }
  return wahl === "en" ? "en" : "de";
})();

function T(pfad) {
  const teile = pfad.split(".");
  let a = TEXTE[window.SPRACHE], b = TEXTE.de;
  for (const t of teile) {
    a = (a && a[t] !== undefined) ? a[t] : undefined;
    b = (b && b[t] !== undefined) ? b[t] : undefined;
  }
  return (a !== undefined && a !== null && a !== "") ? a : b;
}
