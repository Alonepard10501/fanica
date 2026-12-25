/// Zahlen der beiden Bücher; Texte tragen Platzhalter wie {backbuch.rezepte}.
(function () {
  "use strict";

  const ZAHLEN = {
    backbuch: {
      seiten: 522, rezepte: 274,
      grundteige: 5, kuchen: 32, torten: 32, weihnachten: 42, sommer: 26,
      muffins: 30, kekse: 25, hefeteig: 26, cremes: 30, waffeln: 16
    },
    kochbuch: {
      seiten: 530, rezepte: 274, kapitel: 11,
      grundlagen: 5, suppen: 28, salate: 26, fleisch: 34, gefluegel: 24,
      fisch: 24, nudeln: 34, gemuese: 30, saucen: 28, grillen: 25, kontaktgrill: 16
    }
  };
  ZAHLEN.beide = { rezepte: ZAHLEN.backbuch.rezepte + ZAHLEN.kochbuch.rezepte };

  window.zahlenEinsetzen = function zahlenEinsetzen(wert) {
    if (typeof wert === "string") {
      return wert.replace(/\{(backbuch|kochbuch|beide)\.(\w+)\}/g, (ganz, buch, was) => ZAHLEN[buch][was] ?? ganz);
    }
    if (wert && typeof wert === "object") {
      Object.keys(wert).forEach(k => { wert[k] = zahlenEinsetzen(wert[k]); });
    }
    return wert;
  };
})();
