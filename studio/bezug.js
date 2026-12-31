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
      version: "1.1.0",
      testapk: apk("fanica/releases/download/familie-test-1.1.0/Instinct-Familie.apk",
        "1.1.0", "117 MB", false, AB7,
        "bd6030fa50e7a28af68af626bbf340952b73307863d8e60f4aa889c91917814c"),
      hinweis: {
        de: "1.0.1 auf dem Handy? Einfach darüber installieren. Ältere Testfassung: erst Daten sichern, dann deinstallieren.",
        en: "1.0.1 on your phone? Just install over it. Older test build: back up your data first, then uninstall it."
      },
      wechsel: {
        de: "Über die Fassung 1.0.1 lässt sie sich direkt installieren, deine Daten bleiben. Testfassungen vor 1.0.1 sind anders signiert: Sichere zuerst deine Daten und deinstalliere dann die alte Fassung; dabei verschwinden ihre Daten vom Gerät. Neue Testfassungen gibt es hier auf der Seite.",
        en: "It installs directly over version 1.0.1 and keeps your data. Test builds before 1.0.1 have a different signature: Back up your data first, then uninstall the old build; its data is removed from the device. New test builds appear here on the page."
      }
    },
    tankspur: {
      version: "1.0.2",
      testapk: apk("fanica/releases/download/tankspur-test-1.0.2/Tankspur.apk",
        "1.0.2", "92 MB", false, AB7,
        "a2032cfbca2b90fea58c37dc9441b62d3f37f7ebefe7146e720d7fa430a006da")
    },
    scheinbar: {
      version: "1.0.23",
      testapk: apk("scheinbar-releases/releases/download/v1.0.23-2024/ScheinBar.apk",
        "1.0.23", "42 MB", true, AB7_64,
        "8051814652a87c3ee3bf4ad693da2a24f8a6dfbd45ba395473a8401060bb48c1")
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
