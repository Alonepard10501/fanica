/// Inhalte der Produktseite Topf & Teig: beide Bücher und die gemeinsame App.
window.PRODUKT_DATEN = {
  app: "topfteig", seite: "topf-und-teig", stil: "b-lantern", quer: true,
  symbol: "bilder/marke/app-topfteig.svg",
  buecher: [
    { seite: "backbuch", bild: "bilder/app/backbuch-umschlag.webp", b: 1240, h: 877 },
    { seite: "kochbuch", bild: "bilder/app/kochbuch-umschlag.webp", b: 1240, h: 877 }
  ],
  bilder: [
    { datei: "bilder/app/backbuch-schwarzwaelder.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-bolognese.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-zimtschnecken.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-paella.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-croissants.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-burger.webp", b: 1600, h: 1132 }
  ],
  de: {
    worte: {
      buecher: ["Die beiden Bücher", "Bücher"], blick: ["Beide Bücher in einer App", "App"],
      bilder: ["Rezepte aus beiden Büchern", "Bilder"], funktionen: ["Das kann die App", "Funktionen"],
      schritte: ["So kommst du zum Essen", "Ablauf"], abschluss: "Stand"
    },
    fakten: ["Zwei Bücher in A4", "{beide.rezepte} Rezepte & Grundrezepte", "Eine App für Android", "Ohne Internet und Konto"],
    buecherSatz: "Jedes Buch steht für sich und hat seine eigene Seite. In der App sind sie zusammen.",
    buecher: [
      { titel: "Das große Back- & Konditorbuch", text: "Vom Rührteig bis zur Festtagstorte, dazu Weihnachtsgebäck, Kekse, Brot und Cremes.",
        fakten: "{backbuch.rezepte} Rezepte · {backbuch.seiten} Seiten", knopf: "Zum Backbuch" },
      { titel: "Das große Kochbuch", text: "Von der Gemüsebrühe bis zum Festtagsbraten, mit Fisch, Nudeln, Gemüse und Saucen.",
        fakten: "{kochbuch.rezepte} Rezepte · {kochbuch.seiten} Seiten", knopf: "Zum Kochbuch" }
    ],
    blickSatz: "Kuchen oder Suppe? Du suchst einfach los. Die App findet das Rezept, egal in welchem Buch es steht.",
    vorteile: [
      { symbol: "suche", titel: "Eine Suche für alles", text: "Gericht, Zutat oder Gerät eingeben. Du musst vorher kein Buch wählen." },
      { symbol: "regal", titel: "Mit dem, was da ist", text: "Sag der App, was im Kühlschrank liegt, und sie zeigt passende Rezepte." },
      { symbol: "haken", titel: "Schritt für Schritt", text: "Ein Schritt je Seite in großer Schrift. Der Bildschirm bleibt dabei an." },
      { symbol: "offline", titel: "Alles auf dem Gerät", text: "Läuft ohne Internet, ohne Konto und ohne Werbung." }
    ],
    galerie: { text: "Sechs Doppelseiten, abwechselnd gebacken und gekocht. Tippe ein Bild an, um es groß zu sehen.", bilder: [
      { titel: "Schwarzwälder Kirschtorte", text: "Aus dem Back- & Konditorbuch." },
      { titel: "Spaghetti Bolognese", text: "Aus dem Kochbuch." },
      { titel: "Schwedische Zimtschnecken", text: "Aus dem Back- & Konditorbuch." },
      { titel: "Paella", text: "Aus dem Kochbuch." },
      { titel: "Butter-Croissants", text: "Aus dem Back- & Konditorbuch." },
      { titel: "Burger klassisch", text: "Aus dem Kochbuch." }
    ] },
    funktionen: [
      { gruppe: "Rezept finden", symbol: "suche", liste: [
        { symbol: "suche", name: "Suche & Filter", text: "Nach Gericht, Zutat oder Gerät, dazu nach Art, Zeit, Schwierigkeit und Allergenen." },
        { symbol: "uhr", name: "Schnell fertig", text: "Zeigt Rezepte, für die wenig Zeit reicht." },
        { symbol: "regal", name: "Mit dem, was da ist", text: "Vorhandene Zutaten antippen und passende Rezepte sehen." },
        { symbol: "stern", name: "Für heute", text: "Vorschläge auf der Startseite, auf Wunsch immer wieder andere." }
      ] },
      { gruppe: "Kochen & Backen", symbol: "flamme", liste: [
        { symbol: "rechner", name: "Mengen umrechnen", text: "Portionen anpassen, beim Backen auch auf die eigene Form." },
        { symbol: "liste", name: "Zutaten abhaken", text: "Die Zutaten stehen auf einem Küchenbon. Was bereitliegt, hakst du ab." },
        { symbol: "haken", name: "Ein Schritt je Seite", text: "Große Schrift, Zeiten und Temperaturen sind farbig hervorgehoben." },
        { symbol: "glocke", name: "Wecker im Schritt", text: "Die Zeit steht schon da, du tippst nur auf Start." }
      ] },
      { gruppe: "Merken & Einkaufen", symbol: "herz", liste: [
        { symbol: "liste", name: "Einkaufsliste", text: "Zutaten in der gewählten Menge übernehmen, abhaken und teilen." },
        { symbol: "herz", name: "Favoriten & Notizen", text: "Lieblingsrezepte merken und zu jedem Rezept etwas aufschreiben." },
        { symbol: "kamera", name: "Eigene Rezepte", text: "Selbst anlegen, auch mit Foto." },
        { symbol: "buch", name: "Küchenwissen", text: "Tabellen und Tipps aus beiden Büchern, dazu ein Umrechner." },
        { symbol: "export", name: "Sicherung", text: "Favoriten, Notizen und eigene Rezepte in eine Datei sichern und wieder einlesen." },
        { symbol: "palette", name: "Hell oder dunkel", text: "Umschaltbar, oder so, wie dein Gerät eingestellt ist." }
      ] }
    ],
    schritte: [
      { titel: "Aussuchen", text: "Suchen, filtern oder einen Vorschlag nehmen." },
      { titel: "Bereitlegen", text: "Menge einstellen und Zutaten abhaken. Was fehlt, kommt auf die Einkaufsliste." },
      { titel: "Loslegen", text: "Einen Schritt nach dem anderen, mit Wecker." }
    ],
    fragen: [
      { frage: "Muss ich in der App ein Buch auswählen?", antwort: "Nein. Beide Bücher sind von Anfang an drin. Suche, Filter und Einkaufsliste gelten immer für alles." },
      { frage: "Kann ich Bücher oder App bekommen?", antwort: "Nein. Alles ist nur für den privaten Gebrauch gedacht: Die Bücher sind nicht im Handel, die App ist in keinem Store. Auch einen Download gibt es nicht." },
      { frage: "Gibt es die beiden Bücher noch einzeln?", antwort: "Ja. Es bleiben zwei eigene Bücher in A4, jedes mit eigener Seite hier. Nur die App fasst sie zusammen." },
      { frage: "Welche Daten sammelt die App?", antwort: "Keine. Favoriten, Notizen und eigene Rezepte bleiben auf dem Gerät. Hinaus gehen sie nur, wenn du selbst eine Sicherung speicherst oder die Einkaufsliste teilst." },
      { frage: "Für welche Geräte ist die App?", antwort: "Für Handys und Tablets mit Android." },
      { frage: "In welcher Sprache sind Bücher und App?", antwort: "Auf Deutsch." }
    ],
    abschluss: { titel: "Was kommt heute auf den Tisch?", text: "{beide.rezepte} Rezepte und Grundrezepte, gebacken oder gekocht.", stand: "Bücher und App nur für den privaten Gebrauch — nicht im Handel, kein Download." }
  },
  en: {
    worte: {
      buecher: ["The two books", "Books"], blick: ["Both books in one app", "App"],
      bilder: ["Recipes from both books", "Images"], funktionen: ["What the app can do", "Features"],
      schritte: ["From idea to table", "How it works"], abschluss: "Status"
    },
    fakten: ["Two A4 books", "{beide.rezepte} recipes & basics", "One Android app", "No internet, no account"],
    buecherSatz: "Each book stands on its own and has its own page. In the app they are together.",
    buecher: [
      { titel: "Das große Back- & Konditorbuch", text: "The big baking book: from simple sponge to festive layer cake, plus Christmas baking, cookies, bread and creams.",
        fakten: "{backbuch.rezepte} recipes · {backbuch.seiten} pages", knopf: "To the baking book" },
      { titel: "Das große Kochbuch", text: "The big cookbook: from vegetable stock to festive roast, with fish, pasta, vegetables and sauces.",
        fakten: "{kochbuch.rezepte} recipes · {kochbuch.seiten} pages", knopf: "To the cookbook" }
    ],
    blickSatz: "Cake or soup? Just start searching. The app finds the recipe, whichever book it is in.",
    vorteile: [
      { symbol: "suche", titel: "One search for everything", text: "Type a dish, an ingredient or an appliance. There is no book to choose first." },
      { symbol: "regal", titel: "With what you have", text: "Tell the app what is in the fridge and it shows recipes that fit." },
      { symbol: "haken", titel: "Step by step", text: "One step per page in large type. The screen stays on while you cook." },
      { symbol: "offline", titel: "All on the device", text: "Works without internet, without an account and without ads." }
    ],
    galerie: { text: "Six double pages, baking and cooking in turn. Tap an image to see it large.", bilder: [
      { titel: "Black Forest cake", text: "From the baking book." },
      { titel: "Spaghetti Bolognese", text: "From the cookbook." },
      { titel: "Swedish cinnamon buns", text: "From the baking book." },
      { titel: "Paella", text: "From the cookbook." },
      { titel: "Butter croissants", text: "From the baking book." },
      { titel: "Classic burger", text: "From the cookbook." }
    ] },
    funktionen: [
      { gruppe: "Find a recipe", symbol: "suche", liste: [
        { symbol: "suche", name: "Search & filters", text: "By dish, ingredient or appliance, and by type, time, difficulty and allergens." },
        { symbol: "uhr", name: "Quick to make", text: "Shows recipes that need little time." },
        { symbol: "regal", name: "With what you have", text: "Tap the ingredients you have and see recipes that fit." },
        { symbol: "stern", name: "For today", text: "Suggestions on the home screen, with new ones whenever you like." }
      ] },
      { gruppe: "Cook & bake", symbol: "flamme", liste: [
        { symbol: "rechner", name: "Scaling amounts", text: "Adjust the portions or, when baking, match your own tin." },
        { symbol: "liste", name: "Tick off ingredients", text: "The ingredients are listed on a kitchen slip. Tick off what is ready." },
        { symbol: "haken", name: "One step per page", text: "Large type, with times and temperatures picked out in colour." },
        { symbol: "glocke", name: "Timer in the step", text: "The time is already set, you just tap start." }
      ] },
      { gruppe: "Save & shop", symbol: "herz", liste: [
        { symbol: "liste", name: "Shopping list", text: "Add ingredients in the chosen amount, tick them off and share the list." },
        { symbol: "herz", name: "Favourites & notes", text: "Save the recipes you like and write notes on any of them." },
        { symbol: "kamera", name: "Your own recipes", text: "Add your own, with a photo if you like." },
        { symbol: "buch", name: "Kitchen know-how", text: "Tables and tips from both books, plus a converter." },
        { symbol: "export", name: "Backup", text: "Save favourites, notes and your own recipes to a file and load them again." },
        { symbol: "palette", name: "Light or dark", text: "Switch between them or follow your device." }
      ] }
    ],
    schritte: [
      { titel: "Choose", text: "Search, filter or take a suggestion." },
      { titel: "Get ready", text: "Set the amount and tick off the ingredients. Anything missing goes on the shopping list." },
      { titel: "Start", text: "One step after another, with a timer." }
    ],
    fragen: [
      { frage: "Do I have to choose a book in the app?", antwort: "No. Both books are included from the start. Search, filters and shopping list always cover everything." },
      { frage: "Can I get the books or the app?", antwort: "No. Everything is for private use only: the books are not sold anywhere and the app is not in any store. There is no download either." },
      { frage: "Do the two books still exist separately?", antwort: "Yes. They remain two separate A4 books, each with its own page here. Only the app brings them together." },
      { frage: "What data does the app collect?", antwort: "None. Favourites, notes and your own recipes stay on the device. They only leave it if you save a backup or share the shopping list yourself." },
      { frage: "Which devices does the app run on?", antwort: "Android phones and tablets." },
      { frage: "Which language are the books and the app in?", antwort: "German." }
    ],
    abschluss: { titel: "What’s on the table today?", text: "{beide.rezepte} recipes and basics, baked or cooked.", stand: "Books and app for private use only — not for sale, no download." }
  }
};
