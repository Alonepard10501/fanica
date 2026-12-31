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
      standAndroid: "live", standApple: "live", version: "1.212"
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
      standAndroid: "test", standApple: "spaeter", version: "2.33",
      testapk: apk("fanica/releases/download/neonpunkt-test-2.33/NeonPunkt.apk",
        "2.33", "3 MB", false, AB8,
        "1567bde3278e9d911ad060d47aa6b7932347a42897783d01bc16f59e36ad3d5f")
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
      version: "1.1.1",
      testapk: apk("fanica/releases/download/familie-test-1.1.1/Instinct-Familie.apk",
        "1.1.1", "123 MB", false, AB7,
        "6452c63585e133712718968013ca07f30ad6c8e7364455893c4c636b70ff5946"),
      hinweis: {
        de: "1.1.0 oder 1.0.1 auf dem Handy? Erst Daten sichern, dann darüber installieren. Ältere Testfassung: erst Daten sichern, dann deinstallieren.",
        en: "1.1.0 or 1.0.1 on your phone? Back up your data first, then install over it. Older test build: back up your data first, then uninstall it."
      },
      wechsel: {
        de: "Über die Fassungen 1.1.0 und 1.0.1 lässt sie sich direkt installieren, deine Daten bleiben dabei auf dem Gerät. Sichere sie trotzdem vorher. Testfassungen vor 1.0.1 sind anders signiert: Sichere zuerst deine Daten und deinstalliere dann die alte Fassung; dabei verschwinden ihre Daten vom Gerät. Neue Testfassungen gibt es hier auf der Seite.",
        en: "It installs directly over versions 1.1.0 and 1.0.1 and leaves your data on the device. Back it up first all the same. Test builds before 1.0.1 have a different signature: Back up your data first, then uninstall the old build; its data is removed from the device. New test builds appear here on the page."
      }
    },
    tankspur: {
      version: "1.1.0",
      testapk: apk("fanica/releases/download/tankspur-test-1.1.0/Tankspur.apk",
        "1.1.0", "93 MB", false, AB7,
        "2a23733339a61b9d73c4c868bab195e8659ee4393b49116fc671de756d1ae773")
    },
    scheinbar: {
      version: "1.0.24",
      testapk: apk("scheinbar-releases/releases/download/v1.0.24-2025/ScheinBar.apk",
        "1.0.24", "42 MB", true, AB7_64,
        "c3e7de50d96aaa798cd8cb2725ac96df894f22c6b1e44c9d3b4fd39522f1c9bd")
    },
    ablesbar: {
      version: "1.5.1",
      testapk: apk("bk-abrechnung-releases/releases/download/v1.5.1-2020/AblesBar.apk",
        "1.5.1", "38 MB", true, AB7_64,
        "171be25ef8c5a2b1bd9bd7cd1a19623e347361926cd3ea9907b0e88293773a61")
    },
    grow: {
      version: "1.3.0",
      hinweis: { de: "Nur für Erwachsene. Im Test, hier kein Download.", en: "Adults only. In testing, no download here." }
    },
    scorewerk: {
      version: "1.6.0",
      testapk: apk("scorewerk-releases/releases/download/v1.6.0/ScoreWerk.apk",
        "1.6.0", "80 MB", true, AB7_64,
        "71e904dd9052a5eccc1909f7b4f868be991b6260caf70f26853b351270e6269c")
    },
    topfteig: {
      version: "2.2.0",
      testapk: apk("topf-und-teig-releases/releases/download/v2.2.0/Topf-und-Teig.apk",
        "2.2.0", "54 MB", true, AB7_64,
        "860b2a8bc2e2095f87372672daad04bbd1a0df4daa59012426f3927cafeacbed")
    },
    empire: {
      hinweis: { de: "Eingestellt, kein Download", en: "Discontinued, no download" }
    }
  };
})();
