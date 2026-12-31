/// Inhalte der Produktseite Topf & Teig: beide Bücher und die gemeinsame App.
window.PRODUKT_DATEN = {
  app: "topfteig", seite: "topf-und-teig", stil: "b-lantern",
  symbol: "bilder/marke/app-topfteig.webp",
  buecher: [
    { seite: "backbuch", bild: "bilder/app/backbuch-umschlag.webp", b: 1240, h: 877 },
    { seite: "kochbuch", bild: "bilder/app/kochbuch-umschlag.webp", b: 1240, h: 877 }
  ],
  bilder: [
    { datei: "bilder/app/topfteig-start-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-herd-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-rezepte-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-rezept-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-schritt-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-vorrat-220.webp", b: 824, h: 1830 },
    { datei: "bilder/app/topfteig-einkauf-220.webp", b: 824, h: 1830 }
  ],
  de: {
    worte: {
      buecher: ["Die beiden Bücher", "Bücher"], blick: ["Beide Bücher in einer App", "App"],
      bilder: ["So sieht die App aus", "Bilder"], funktionen: ["Das kann die App", "Funktionen"],
      schritte: ["So kommst du zum Essen", "Ablauf"], abschluss: "Stand"
    },
    fakten: ["Zwei Bücher in A4", "{app.rezepte} Rezepte in der App", "Eine App für Android", "Ohne Internet und Konto"],
    buecherSatz: "Jedes Buch steht für sich und hat seine eigene Seite. In der App sind sie zusammen.",
    buecher: [
      { titel: "Das große Back- & Konditorbuch", text: "Vom Rührteig bis zur Festtagstorte, dazu Weihnachtsgebäck, Kekse, Brot, Cremes und Waffeln.",
        fakten: "{backbuch.rezepte} Rezepte · {backbuch.seiten} Seiten", knopf: "Zum Backbuch" },
      { titel: "Das große Kochbuch", text: "Von der Gemüsebrühe bis zum Festtagsbraten, mit Fisch, Nudeln, Gemüse, Saucen und Rezepten für den Kontaktgrill.",
        fakten: "{kochbuch.rezepte} Rezepte · {kochbuch.seiten} Seiten", knopf: "Zum Kochbuch" }
    ],
    blickSatz: "Kuchen oder Suppe? Du suchst einfach los. Die App findet das Rezept, egal in welchem Buch es steht.",
    vorteile: [
      { symbol: "suche", titel: "Eine Suche für alles", text: "Gericht, Zutat oder Gerät eingeben. Du musst vorher kein Buch wählen." },
      { symbol: "regal", titel: "Mit dem, was da ist", text: "Sag der App, was im Kühlschrank liegt, und sie zeigt passende Rezepte." },
      { symbol: "haken", titel: "Schritt für Schritt", text: "Ein Schritt je Seite in großer Schrift. Der Bildschirm bleibt dabei an." },
      { symbol: "offline", titel: "Alles auf dem Gerät", text: "Läuft ohne Internet, ohne Konto und ohne Werbung." }
    ],
    galerie: { text: "Aufnahmen aus der App. Tippe ein Bild an, um es groß zu sehen.", bilder: [
      { titel: "Start", text: "Die Schiefertafel nennt einen Vorschlag für heute und führt mit einem Tipp zur Suche." },
      { titel: "Wenn etwas auf dem Herd steht", text: "Das laufende Rezept steht mit Schritt und Uhr auf der Startseite. „Weiterkochen“ führt dorthin zurück." },
      { titel: "Rezepte mit Filter", text: "Eine Liste für beide Bücher, hier leichte Grillrezepte bis eine Stunde." },
      { titel: "Rezept mit Küchenbon", text: "Portionen anpassen und Zutaten abhaken." },
      { titel: "Schritt für Schritt", text: "Große Schrift und der Wecker gleich darunter." },
      { titel: "Mit dem, was da ist", text: "Vorhandene Zutaten antippen, passende Rezepte ansehen." },
      { titel: "Einkaufsliste", text: "Für jedes Rezept ein eigener Bon." }
    ] },
    szene: [
      { titel: "Was koche ich heute?", text: "Die Startseite ist eine Schiefertafel und schlägt jeden Tag etwas anderes vor.", bild: "bilder/app/topfteig-start-220.webp" },
      { titel: "Ein Blick in den Kühlschrank", text: "Du tippst an, was da ist. Vorn stehen die Rezepte, für die am wenigsten fehlt.", bild: "bilder/app/topfteig-vorrat-220.webp" },
      { titel: "Einkaufen", text: "Jedes Rezept bekommt seinen eigenen Bon zum Abhaken.", bild: "bilder/app/topfteig-einkauf-220.webp" },
      { titel: "An den Herd", text: "Ein Schritt je Seite in großer Schrift, der Wecker ist schon gestellt. Der Bildschirm bleibt an.", bild: "bilder/app/topfteig-schritt-220.webp" }
    ],
    funktionen: [
      { gruppe: "Rezept finden", symbol: "suche", liste: [
        { symbol: "suche", name: "Suche & Filter", text: "Nach Gericht, Zutat oder Gerät, dazu nach Art, Zeit, Schwierigkeit und Allergenen." },
        { symbol: "uhr", name: "Schnell fertig", text: "Zeigt Rezepte, die in höchstens 30 Minuten auf dem Tisch stehen." },
        { symbol: "regal", name: "Mit dem, was da ist", text: "Vorhandene Zutaten antippen. Rezepte, für die am wenigsten fehlt, stehen vorn." },
        { symbol: "stern", name: "Für heute", text: "Vorschläge auf der Startseite, auf Wunsch immer wieder andere." }
      ] },
      { gruppe: "Kochen & Backen", symbol: "flamme", liste: [
        { symbol: "rechner", name: "Mengen umrechnen", text: "Portionen anpassen, die Zutaten rechnen mit. Für eine andere Backform gibt es einen Umrechner." },
        { symbol: "liste", name: "Zutaten abhaken", text: "Die Zutaten stehen auf einem Küchenbon. Was bereitliegt, hakst du ab." },
        { symbol: "haken", name: "Ein Schritt je Seite", text: "Große Schrift, Zeiten und Temperaturen sind farbig hervorgehoben." },
        { symbol: "glocke", name: "Wecker im Schritt", text: "Die Zeit steht schon da, du tippst nur auf Start." },
        { symbol: "flamme", name: "Weiterkochen", text: "Die App merkt sich Rezept, Schritt und Menge bis zu 72 Stunden und zeigt sie auf der Startseite." }
      ] },
      { gruppe: "Merken & Einkaufen", symbol: "herz", liste: [
        { symbol: "liste", name: "Einkaufsliste", text: "Zutaten in der gewählten Menge übernehmen, abhaken und teilen." },
        { symbol: "herz", name: "Favoriten & Notizen", text: "Lieblingsrezepte merken und zu jedem Rezept etwas aufschreiben." },
        { symbol: "kamera", name: "Eigene Rezepte", text: "Selbst anlegen, auch mit Foto." },
        { symbol: "buch", name: "Küchenwissen", text: "Tabellen und Tipps aus beiden Büchern, dazu ein Umrechner." },
        { symbol: "export", name: "Sicherung", text: "Favoriten, Notizen und eigene Rezepte in eine Datei sichern und wieder einlesen." },
        { symbol: "palette", name: "Hell oder dunkel", text: "Umschaltbar oder wie auf deinem Gerät, dazu drei Schriftgrößen. Handy und Tablet haben eigene Aufteilungen." }
      ] }
    ],
    schritte: [
      { titel: "Aussuchen", text: "Suchen, filtern oder einen Vorschlag nehmen." },
      { titel: "Bereitlegen", text: "Menge einstellen und Zutaten abhaken. Was fehlt, kommt auf die Einkaufsliste." },
      { titel: "Loslegen", text: "Einen Schritt nach dem anderen, mit Wecker." }
    ],
    neu: { version: "2.2.0", datum: "31.12.2026", punkte: [
      "Neues Aussehen mit Küchenfotos und Kupfer, hell und dunkel",
      "Die Startseite ist eine Schiefertafel mit einem Vorschlag für heute",
      "Läuft ein Rezept, zeigt die Startseite Schritt und Uhr, „Weiterkochen“ führt zurück",
      "Rezepte ohne eigenes Bild zeigen ein passendes Küchenfoto",
      "Eigene Aufteilung für Tablets und eine kurze Einführung beim ersten Start"
    ] },
    fragen: [
      { frage: "Muss ich in der App ein Buch auswählen?", antwort: "Nein. Beide Bücher sind von Anfang an drin. Suche, Filter und Einkaufsliste gelten immer für alles." },
      { frage: "Kann ich Bücher oder App bekommen?", antwort: "Die App ja: Die Testfassung für Android lädst du hier auf der Seite, in einem Store ist sie nicht. Die Bücher sind nur für den privaten Gebrauch gedacht, nicht im Handel und nicht zum Herunterladen." },
      { frage: "Gibt es die beiden Bücher noch einzeln?", antwort: "Ja. Es bleiben zwei eigene Bücher in A4, jedes mit eigener Seite hier. Nur die App fasst sie zusammen." },
      { frage: "Welche Daten sammelt die App?", antwort: "Keine. Favoriten, Notizen und eigene Rezepte bleiben auf dem Gerät. Hinaus gehen sie nur, wenn du selbst eine Sicherung speicherst oder die Einkaufsliste teilst. Ins Netz geht die App nur für den Update-Knopf." },
      { frage: "Für welche Geräte ist die App?", antwort: "Für Handys und Tablets mit Android." },
      { frage: "In welcher Sprache sind Bücher und App?", antwort: "Auf Deutsch." }
    ],
    abschluss: { titel: "Was kommt heute auf den Tisch?", text: "{app.rezepte} Rezepte und Grundrezepte in der App, gebacken oder gekocht.", stand: "Privates Projekt — die App kann jeder testen, die Bücher sind nicht im Handel." }
  },
  en: {
    worte: {
      buecher: ["The two books", "Books"], blick: ["Both books in one app", "App"],
      bilder: ["What the app looks like", "Images"], funktionen: ["What the app can do", "Features"],
      schritte: ["From idea to table", "How it works"], abschluss: "Status"
    },
    fakten: ["Two A4 books", "{app.rezepte} recipes in the app", "One Android app", "No internet, no account"],
    buecherSatz: "Each book stands on its own and has its own page. In the app they are together.",
    buecher: [
      { titel: "Das große Back- & Konditorbuch", text: "The big baking book: from simple sponge to festive layer cake, plus Christmas baking, cookies, bread, creams and waffles.",
        fakten: "{backbuch.rezepte} recipes · {backbuch.seiten} pages", knopf: "To the baking book" },
      { titel: "Das große Kochbuch", text: "The big cookbook: from vegetable stock to festive roast, with fish, pasta, vegetables, sauces and recipes for the contact grill.",
        fakten: "{kochbuch.rezepte} recipes · {kochbuch.seiten} pages", knopf: "To the cookbook" }
    ],
    blickSatz: "Cake or soup? Just start searching. The app finds the recipe, whichever book it is in.",
    vorteile: [
      { symbol: "suche", titel: "One search for everything", text: "Type a dish, an ingredient or an appliance. There is no book to choose first." },
      { symbol: "regal", titel: "With what you have", text: "Tell the app what is in the fridge and it shows recipes that fit." },
      { symbol: "haken", titel: "Step by step", text: "One step per page in large type. The screen stays on while you cook." },
      { symbol: "offline", titel: "All on the device", text: "Works without internet, without an account and without ads." }
    ],
    galerie: { text: "Screens from the app, which is in German. Tap an image to see it large.", bilder: [
      { titel: "Home", text: "The slate shows one idea for today and takes you to the search with a tap." },
      { titel: "When something is on the stove", text: "The recipe in progress is on the home screen with its step and timer. “Weiterkochen” (keep cooking) takes you back." },
      { titel: "Recipes with filters", text: "One list for both books, here easy grill recipes that take up to an hour." },
      { titel: "Recipe with kitchen slip", text: "Adjust the portions and tick off the ingredients." },
      { titel: "Step by step", text: "Large type with the timer right below." },
      { titel: "With what you have", text: "Tap the ingredients you have and see recipes that fit." },
      { titel: "Shopping list", text: "A separate slip for each recipe." }
    ] },
    szene: [
      { titel: "What shall I cook today?", text: "The home screen is a slate that suggests something different every day.", bild: "bilder/app/topfteig-start-220.webp" },
      { titel: "A look in the fridge", text: "You tap what you have. The recipes with the fewest missing items come first.", bild: "bilder/app/topfteig-vorrat-220.webp" },
      { titel: "Shopping", text: "Every recipe gets its own slip to tick off.", bild: "bilder/app/topfteig-einkauf-220.webp" },
      { titel: "To the stove", text: "One step per page in large type, with the timer already set. The screen stays on.", bild: "bilder/app/topfteig-schritt-220.webp" }
    ],
    funktionen: [
      { gruppe: "Find a recipe", symbol: "suche", liste: [
        { symbol: "suche", name: "Search & filters", text: "By dish, ingredient or appliance, and by type, time, difficulty and allergens." },
        { symbol: "uhr", name: "Quick to make", text: "Shows recipes that are ready in 30 minutes or less." },
        { symbol: "regal", name: "With what you have", text: "Tap the ingredients you have. Recipes with the fewest missing items come first." },
        { symbol: "stern", name: "For today", text: "Suggestions on the home screen, with new ones whenever you like." }
      ] },
      { gruppe: "Cook & bake", symbol: "flamme", liste: [
        { symbol: "rechner", name: "Scaling amounts", text: "Adjust the portions and the ingredients follow. A converter covers a different baking tin." },
        { symbol: "liste", name: "Tick off ingredients", text: "The ingredients are listed on a kitchen slip. Tick off what is ready." },
        { symbol: "haken", name: "One step per page", text: "Large type, with times and temperatures picked out in colour." },
        { symbol: "glocke", name: "Timer in the step", text: "The time is already set, you just tap start." },
        { symbol: "flamme", name: "Keep cooking", text: "The app remembers recipe, step and amount for up to 72 hours and shows them on the home screen." }
      ] },
      { gruppe: "Save & shop", symbol: "herz", liste: [
        { symbol: "liste", name: "Shopping list", text: "Add ingredients in the chosen amount, tick them off and share the list." },
        { symbol: "herz", name: "Favourites & notes", text: "Save the recipes you like and write notes on any of them." },
        { symbol: "kamera", name: "Your own recipes", text: "Add your own, with a photo if you like." },
        { symbol: "buch", name: "Kitchen know-how", text: "Tables and tips from both books, plus a converter." },
        { symbol: "export", name: "Backup", text: "Save favourites, notes and your own recipes to a file and load them again." },
        { symbol: "palette", name: "Light or dark", text: "Switch between them or follow your device, in three text sizes. Phones and tablets each have their own layout." }
      ] }
    ],
    schritte: [
      { titel: "Choose", text: "Search, filter or take a suggestion." },
      { titel: "Get ready", text: "Set the amount and tick off the ingredients. Anything missing goes on the shopping list." },
      { titel: "Start", text: "One step after another, with a timer." }
    ],
    neu: { version: "2.2.0", datum: "31 Dec 2026", punkte: [
      "A new look with kitchen photos and copper, light and dark",
      "The home screen is a slate with one idea for today",
      "With a recipe in progress, the home screen shows step and timer, and one tap takes you back",
      "Recipes without a picture of their own show a matching kitchen photo",
      "A separate layout for tablets and a short introduction on first start"
    ] },
    fragen: [
      { frage: "Do I have to choose a book in the app?", antwort: "No. Both books are included from the start. Search, filters and shopping list always cover everything." },
      { frage: "Can I get the books or the app?", antwort: "The app, yes: you download the test build for Android here on the page; it is not in any store. The books are for private use only, not sold anywhere and not available for download." },
      { frage: "Do the two books still exist separately?", antwort: "Yes. They remain two separate A4 books, each with its own page here. Only the app brings them together." },
      { frage: "What data does the app collect?", antwort: "None. Favourites, notes and your own recipes stay on the device. They only leave it if you save a backup or share the shopping list yourself. The app only goes online for the update button." },
      { frage: "Which devices does the app run on?", antwort: "Android phones and tablets." },
      { frage: "Which language are the books and the app in?", antwort: "German." }
    ],
    abschluss: { titel: "What’s on the table today?", text: "{app.rezepte} recipes and basics in the app, baked or cooked.", stand: "Private project — anyone can test the app, the books are not for sale." }
  }
};
