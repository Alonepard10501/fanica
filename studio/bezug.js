/// Adressen und Kenndaten aller Bezugswege je App.
(function () {
  "use strict";

  const PLAY = "https://play.google.com/store/apps/details?id=";
  const APPLE = "https://apps.apple.com/de/app/";
  const RELEASES = "https://github.com/Alonepard10501/";

  const AB7 = { de: "Android 7.0 oder neuer", en: "Android 7.0 or newer" };
  const AB7_64 = { de: "Android 7.0 oder neuer, 64 Bit", en: "Android 7.0 or newer, 64-bit" };
  const AB8 = { de: "Android 8.0 oder neuer", en: "Android 8.0 or newer" };

  /// Beschreibt eine Test-APK.
  function apk(datei, version, groesse, selbst, geraet, sha256) {
    return { datei: RELEASES + datei, version, groesse, selbst, geraet, sha256 };
  }

  window.BEZUG = {
    fanica: {
      android: PLAY + "com.fanica.fun",
      apple: APPLE + "fanica-fun/id6795424070",
      standAndroid: "live", standApple: "live", version: "1.210", aufnahmen: "1.211"
    },
    instinct: {
      android: PLAY + "de.bogensportinstinct.instinct_scoring",
      apple: APPLE + "instinct-scoring/id6795424223",
      standAndroid: "test", standApple: "live", version: "1.10.0",
      hinweis: { de: "Android folgt über Google Play", en: "Android will follow on Google Play" }
    },
    neonpunkt: {
      android: PLAY + "de.fanica.neonpunkt",
      apple: APPLE + "id6795088815",
      standAndroid: "test", standApple: "spaeter", version: "2.32",
      testapk: apk("fanica/releases/download/neonpunkt-test-2.32/NeonPunkt.apk",
        "2.32", "2 MB", false, AB8,
        "b5f83e208f4a65de1177dd4881c945a0cbac34b4f005e4c5141642b7a4e49539")
    },
    setupleiste: {
      windows: RELEASES + "fanica/releases/download/setupleiste-v1.0.0/SetUpLeiste-Setup-1.0.0.exe",
      version: "1.0.0", groesse: "2,5 MB",
      sha256: "94a80e502d7fd5ac26ba075ecb12e20dd5686c24f7ef1460fd08747d3bfb68e1"
    },
    campus: {
      version: "4.22.0",
      testapk: apk("campus-clash-releases/releases/download/v4.22.0/Campus-Clash.apk",
        "4.22.0", "118 MB", true, AB7,
        "8551da6d5fca06ac1cbf1b78dfadb77a0bf3794293b3d5ec616136ace750723f")
    },
    yourfilm: {
      version: "2.9.0",
      testapk: apk("yourfilm-releases/releases/download/v2.9.0/YourFilm.apk",
        "2.9.0", "43 MB", true, AB7_64,
        "2eb862a050d223fd740a7198510c97b3493ccb0be19a87096eca2680c7d1209b")
    },
    zeitwissen: {
      version: "1.1.0",
      testapk: apk("fanica/releases/download/zeitanker-test-1.0.0/ZeitAnker.apk",
        "1.1.0", "65 MB", false, AB7,
        "dd931d95f58e5f258379ffe918209dbe97b67b0f3756bb9c950ba11d748f772c")
    },
    familie: {
      hinweis: {
        de: "Die Testfassung der Instinct Familie folgt",
        en: "A test build of the Instinct family will follow"
      }
    },
    tankspur: {
      version: "1.0.1",
      testapk: apk("fanica/releases/download/tankspur-test-1.0.1/Tankspur.apk",
        "1.0.1", "92 MB", false, AB7,
        "53345cb409a9bf40d1eb7bd53652827cfda5ba0a46f13fa4088818b5afbcf177")
    },
    scheinbar: {
      version: "1.0.22",
      testapk: apk("scheinbar-releases/releases/download/v1.0.22-2023/ScheinBar.apk",
        "1.0.22", "42 MB", true, AB7_64,
        "eeb90de2e2bdecdff4a329dd2138de8287011775072fd07ff40fad991d2395c2")
    },
    ablesbar: {
      version: "1.5.0",
      testapk: apk("bk-abrechnung-releases/releases/download/v1.5.0-2019/AblesBar.apk",
        "1.5.0", "38 MB", true, AB7_64,
        "7bc779baf4fd739d97859fa992adde888107a3df6bc89392cb9fba349984ee09")
    },
    grow: {
      version: "1.2.1",
      testapk: apk("grow-all-in-one-releases/releases/download/v1.2.1/GrowAllInOne.apk",
        "1.2.1", "109 MB", true, AB7,
        "069a168bfdce7791f379740a6ff439aefb0c24f6d48f183d256743dee2f187ef"),
      erwachsene: true
    },
    scorewerk: {
      version: "1.5.1",
      testapk: apk("scorewerk-releases/releases/download/v1.5.1/ScoreWerk.apk",
        "1.5.1", "79 MB", true, AB7_64,
        "1d2b9796a69ed14e4a1132ed102da396c70d4db6787e09069d8f4b5928b519df")
    },
    topfteig: {
      version: "2.1.0",
      testapk: apk("topf-und-teig-releases/releases/download/v2.1.0/Topf-und-Teig.apk",
        "2.1.0", "51 MB", true, AB7_64,
        "480d5196e41ab149ed3251ced108c9ed70746fdf5a2506eacbcd5a86bb31a61b")
    },
    empire: {
      hinweis: { de: "Eingestellt, kein Download", en: "Discontinued, no download" }
    }
  };
})();
