/// Inhalte der Produktseite Das große Back- & Konditorbuch.
window.PRODUKT_DATEN = {
  app: "backbuch", seite: "backbuch", stil: "b-heat", quer: true,
  symbol: "bilder/marke/app-backbuch.webp?v=2",
  bilder: [
    { datei: "bilder/app/backbuch-umschlag.webp", b: 1240, h: 877 },
    { datei: "bilder/app/backbuch-app-rezepte.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-app-backen.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-schwarzwaelder.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-zimtschnecken.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-croissants.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-grundteige.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-rueckseite.webp", b: 1240, h: 877 }
  ],
  de: {
    worte: {
      bilder: ["Ein Blick in Buch und App", "Bilder"], funktionen: ["Das steckt drin", "Inhalt"],
      neu: ["Das Backbuch als App", "App"],
      schritte: ["So liest du ein Rezept", "Rezept"], abschluss: "Stand"
    },
    fakten: ["A4 · 488 Seiten", "258 Rezepte & Grundzubereitungen", "Zehn Kapitel", "Auch als App für Android"],
    blickSatz: "Ein Backbuch für die eigene Küche: vom Rührteig bis zur Festtagstorte, mit allen Angaben zu einem Rezept auf einen Blick.",
    vorteile: [
      { symbol: "buch", titel: "Eine Doppelseite", text: "Du blätterst beim Backen nicht um: Zutaten und Schritte liegen nebeneinander." },
      { symbol: "liste", titel: "Einkaufsliste dabei", text: "Zu jedem Rezept stehen Einkaufsliste und Utensilien schon fertig da." },
      { symbol: "thermometer", titel: "Drei Geräte", text: "Angaben für Backofen, Airfryer und Thermomix, wo es passt." },
      { symbol: "werkzeug", titel: "Typische Fehler", text: "Was schiefgehen kann, steht beim Rezept, zusammen mit Tipps und Varianten." }
    ],
    galerie: { text: "Umschlag, sechs Ansichten der App und vier Doppelseiten. Tippe ein Bild an, um es groß zu sehen.", bilder: [
      { titel: "Der Umschlag", text: "Ausschnitt der Vorderseite." },
      { titel: "Die App: Rezepte finden", text: "Startseite, Tortenkapitel und ein Rezept." },
      { titel: "Die App: Backen und einkaufen", text: "Backmodus mit Timer, Einkaufsliste und eigene Sammlung." },
      { titel: "Schwarzwälder Kirschtorte", text: "Das erste Rezept im Tortenkapitel." },
      { titel: "Schwedische Zimtschnecken", text: "Aus dem Kapitel Hefeteig, Brötchen & Brote." },
      { titel: "Butter-Croissants", text: "Zwei Tage Arbeit, Schritt für Schritt erklärt." },
      { titel: "Die Grundteige", text: "Mürbeteig, Hefeteig und Brandteig, mit Platz für eigene Notizen." },
      { titel: "Die Rückseite", text: "Kann ich nicht? Doch." }
    ] },
    funktionen: [
      { gruppe: "Kapitel", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Grundlagen & Grundteige", text: "Fünf Grundteige, Zutatenkunde und Umrechnungstabelle." },
        { symbol: "haken", name: "Klassische & moderne Kuchen", text: "32 Rezepte." },
        { symbol: "stern", name: "Torten & Festtagskonditorei", text: "32 Rezepte." },
        { symbol: "geschenk", name: "Weihnachtsbäckerei", text: "42 Rezepte, das größte Kapitel." },
        { symbol: "wetter", name: "Sommer-, Kühlschrank- & Eistorten", text: "26 Rezepte." },
        { symbol: "herz", name: "Muffins, Cupcakes & Kleingebäck", text: "30 Rezepte." },
        { symbol: "disc", name: "Kekse, Cookies & Brownies", text: "25 Rezepte." },
        { symbol: "flamme", name: "Hefeteig, Brötchen & Brote", text: "26 Rezepte." },
        { symbol: "tropfen", name: "Cremes, Füllungen & Glasuren", text: "30 Grundzubereitungen, mehrere als Karten auf einer Seite." },
        { symbol: "punkt", name: "Besondere Genussbackwaren (ab 18)", text: "15 Rezepte." }
      ] },
      { gruppe: "Beim Rezept", symbol: "liste", liste: [
        { symbol: "uhr", name: "Zeiten", text: "Stehen direkt unter dem Foto." },
        { symbol: "liste", name: "Zutaten & Einkaufsliste", text: "Einmal zum Abwiegen, einmal zum Mitnehmen." },
        { symbol: "werkzeug", name: "Utensilien & Vorbereitung", text: "Was bereitliegen muss und was du vorher erledigst." },
        { symbol: "haken", name: "Nummerierte Schritte", text: "Dazu die Angaben für das passende Gerät." },
        { symbol: "palette", name: "Tipps & Varianten", text: "Typische Fehler und Ideen zum Abwandeln." },
        { symbol: "schild", name: "Nährwerte & Allergene", text: "Nährwerte sind Schätzwerte, Allergene sind markiert." },
        { symbol: "stift", name: "Notizen", text: "Platz für eigene Notizen bei jedem Rezept." }
      ] },
      { gruppe: "Nachschlagen", symbol: "suche", liste: [
        { symbol: "rechner", name: "Backformen umrechnen", text: "Die Tabelle hilft, wenn deine Form eine andere Größe hat." },
        { symbol: "regal", name: "Zutatenkunde", text: "Was die wichtigsten Backzutaten ausmacht." },
        { symbol: "suche", name: "Vierfaches Register", text: "Suche nach Name, nach Zutat, nach Gerät und Ernährung oder nach Saison." }
      ] },
      { gruppe: "In der App", symbol: "telefon", liste: [
        { symbol: "suche", name: "Suche & Filter", text: "Nach Name, Zutat oder Nummer, dazu nach Zubereitung, Schwierigkeit, Zeit und Allergenen." },
        { symbol: "rechner", name: "Mengen umrechnen", text: "Halbe, anderthalbfache oder doppelte Menge oder passend zur eigenen Backform." },
        { symbol: "haken", name: "Backmodus", text: "Ein Schritt je Seite in großer Schrift, der Bildschirm bleibt an." },
        { symbol: "uhr", name: "Timer", text: "Die Zeiten aus dem Schritt antippen, die Uhr-App des Handys zählt herunter." },
        { symbol: "liste", name: "Einkaufsliste", text: "Zutaten in der gewählten Menge übernehmen, abhaken und teilen." },
        { symbol: "herz", name: "Favoriten & Notizen", text: "Lieblingsrezepte merken und zu jedem Rezept etwas aufschreiben." },
        { symbol: "kamera", name: "Eigene Rezepte", text: "Selbst anlegen, auch mit Foto." },
        { symbol: "buch", name: "Backwissen", text: "Die Tabellen und Tipps des Buchs, dazu ein Umrechner für Form, Temperatur und Löffelmaße." },
        { symbol: "export", name: "Sicherung", text: "Favoriten, Notizen und eigene Rezepte in eine Datei sichern und wieder einlesen." }
      ] }
    ],
    schritte: [
      { titel: "Nachsehen", text: "Links stehen Foto, Zeiten, Zutaten und Einkaufsliste." },
      { titel: "Bereitlegen", text: "Daneben findest du Utensilien und Vorbereitung." },
      { titel: "Backen", text: "Rechts folgst du den nummerierten Schritten." }
    ],
    neu: { version: "1.0.0", datum: "24.12.2026", punkte: [
      "Alle Rezepte des Buchs mit Fotos und Backwissen auf Handy und Tablet",
      "Backmodus mit großer Schrift und Timer",
      "Mengen umrechnen, auch auf die eigene Backform",
      "Einkaufsliste, Favoriten, Notizen und eigene Rezepte",
      "Läuft ohne Internet, ohne Konto und ohne Werbung"
    ] },
    fragen: [
      { frage: "Kann ich Buch oder App bekommen?", antwort: "Nein. Beides ist nur für den privaten Gebrauch gedacht: Das Buch ist nicht im Handel, die App in keinem Store. Auch einen Download gibt es nicht." },
      { frage: "Für welche Geräte ist die App?", antwort: "Für Handys und Tablets mit Android." },
      { frage: "Welche Daten sammelt die App?", antwort: "Keine. Favoriten, Notizen und eigene Rezepte bleiben auf dem Gerät. Hinaus gehen sie nur, wenn du selbst eine Sicherung speicherst oder die Einkaufsliste teilst." },
      { frage: "Für welche Geräte sind die Rezepte?", antwort: "Für den Backofen, dazu kommen Angaben für Airfryer und Thermomix, wo es passt. Manches aus dem Kühlschrank-Kapitel wird gar nicht gebacken." },
      { frage: "Steht jedes Rezept auf einer Doppelseite?", antwort: "Ja, bis auf Cremes, Füllungen und Glasuren. Die sind kürzer und stehen als Karten zu mehreren auf einer Seite." },
      { frage: "Wie genau sind die Nährwerte?", antwort: "Es sind Schätzwerte. Wie viel es wirklich ist, hängt von deinen Zutaten und der Stückgröße ab." },
      { frage: "In welcher Sprache sind Buch und App?", antwort: "Auf Deutsch." }
    ],
    abschluss: { titel: "Kann ich nicht? Doch.", text: "258 Rezepte und Grundzubereitungen, Schritt für Schritt.", stand: "Buch und App nur für den privaten Gebrauch — nicht im Handel, kein Download." }
  },
  en: {
    worte: {
      bilder: ["A look at the book and the app", "Images"], funktionen: ["What’s inside", "Contents"],
      neu: ["The baking book as an app", "App"],
      schritte: ["How to read a recipe", "Recipe"], abschluss: "Status"
    },
    fakten: ["A4 · 488 pages", "258 recipes & basic preparations", "Ten chapters", "Also an Android app"],
    blickSatz: "A baking book for your own kitchen: from simple sponge to festive layer cake, with everything about a recipe in view at once.",
    vorteile: [
      { symbol: "buch", titel: "One double page", text: "No page turning while you bake: ingredients and steps sit side by side." },
      { symbol: "liste", titel: "Shopping list included", text: "Every recipe comes with its shopping list and the utensils you need." },
      { symbol: "thermometer", titel: "Three appliances", text: "Settings for oven, air fryer and Thermomix where they make sense." },
      { symbol: "werkzeug", titel: "Common mistakes", text: "What can go wrong is noted with the recipe, along with tips and variations." }
    ],
    galerie: { text: "The cover, six views of the app and four double pages. Tap an image to see it large.", bilder: [
      { titel: "The cover", text: "Part of the front." },
      { titel: "The app: finding recipes", text: "Home screen, layer cake chapter and a recipe." },
      { titel: "The app: baking and shopping", text: "Baking mode with timer, shopping list and your own collection." },
      { titel: "Black Forest cake", text: "The first recipe in the layer cake chapter." },
      { titel: "Swedish cinnamon buns", text: "From the chapter on yeast dough, rolls and breads." },
      { titel: "Butter croissants", text: "Two days of work, explained step by step." },
      { titel: "The basic doughs", text: "Shortcrust, yeast dough and choux, with room for your own notes." },
      { titel: "The back cover", text: "“Can’t do it? You can.”" }
    ] },
    funktionen: [
      { gruppe: "Chapters", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Basics & basic doughs", text: "Five basic doughs, a guide to ingredients and a conversion table." },
        { symbol: "haken", name: "Classic & modern cakes", text: "32 recipes." },
        { symbol: "stern", name: "Layer cakes & festive patisserie", text: "32 recipes." },
        { symbol: "geschenk", name: "Christmas baking", text: "42 recipes, the largest chapter." },
        { symbol: "wetter", name: "Summer, fridge & ice cream cakes", text: "26 recipes." },
        { symbol: "herz", name: "Muffins, cupcakes & small bakes", text: "30 recipes." },
        { symbol: "disc", name: "Biscuits, cookies & brownies", text: "25 recipes." },
        { symbol: "flamme", name: "Yeast dough, rolls & breads", text: "26 recipes." },
        { symbol: "tropfen", name: "Creams, fillings & glazes", text: "30 basic preparations, several to a page as cards." },
        { symbol: "punkt", name: "Special treats (18+)", text: "15 recipes." }
      ] },
      { gruppe: "In each recipe", symbol: "liste", liste: [
        { symbol: "uhr", name: "Times", text: "Right below the photo." },
        { symbol: "liste", name: "Ingredients & shopping list", text: "One for weighing, one to take along." },
        { symbol: "werkzeug", name: "Utensils & preparation", text: "What to have ready and what to do beforehand." },
        { symbol: "haken", name: "Numbered steps", text: "Along with the settings for the right appliance." },
        { symbol: "palette", name: "Tips & variations", text: "Common mistakes and ideas for changing things up." },
        { symbol: "schild", name: "Nutrition & allergens", text: "Nutrition figures are estimates, allergens are marked." },
        { symbol: "stift", name: "Notes", text: "Room for your own notes with every recipe." }
      ] },
      { gruppe: "Look things up", symbol: "suche", liste: [
        { symbol: "rechner", name: "Converting tin sizes", text: "The table helps when your tin is a different size." },
        { symbol: "regal", name: "Guide to ingredients", text: "What sets the main baking ingredients apart." },
        { symbol: "suche", name: "Four-way index", text: "Search by name, by ingredient, by appliance and diet, or by season." }
      ] },
      { gruppe: "In the app", symbol: "telefon", liste: [
        { symbol: "suche", name: "Search & filters", text: "By name, ingredient or number, and by appliance, difficulty, time and allergens." },
        { symbol: "rechner", name: "Scaling amounts", text: "Half, one and a half times or double, or matched to your own tin." },
        { symbol: "haken", name: "Baking mode", text: "One step per page in large type, and the screen stays on." },
        { symbol: "uhr", name: "Timer", text: "Tap a time in the step and the phone’s clock app counts down." },
        { symbol: "liste", name: "Shopping list", text: "Add ingredients in the chosen amount, tick them off and share the list." },
        { symbol: "herz", name: "Favourites & notes", text: "Save the recipes you like and write notes on any of them." },
        { symbol: "kamera", name: "Your own recipes", text: "Add your own, with a photo if you like." },
        { symbol: "buch", name: "Baking know-how", text: "The book’s tables and tips, plus a converter for tins, temperatures and spoon measures." },
        { symbol: "export", name: "Backup", text: "Save favourites, notes and your own recipes to a file and load them again." }
      ] }
    ],
    schritte: [
      { titel: "Check", text: "Photo, times, ingredients and shopping list are on the left." },
      { titel: "Get ready", text: "Next to them you’ll find utensils and preparation." },
      { titel: "Bake", text: "Follow the numbered steps on the right." }
    ],
    neu: { version: "1.0.0", datum: "24 Dec 2026", punkte: [
      "Every recipe in the book, with photos and baking know-how, on phone and tablet",
      "Baking mode with large type and timers",
      "Scale amounts, even to your own tin",
      "Shopping list, favourites, notes and your own recipes",
      "Works without internet, without an account and without ads"
    ] },
    fragen: [
      { frage: "Can I get the book or the app?", antwort: "No. Both are for private use only: the book is not sold anywhere and the app is not in any store. There is no download either." },
      { frage: "Which devices does the app run on?", antwort: "Android phones and tablets." },
      { frage: "What data does the app collect?", antwort: "None. Favourites, notes and your own recipes stay on the device. They only leave it if you save a backup or share the shopping list yourself." },
      { frage: "Which appliances are the recipes for?", antwort: "For the oven, with settings for air fryer and Thermomix where they make sense. Some of the fridge cakes aren’t baked at all." },
      { frage: "Is every recipe on a double page?", antwort: "Yes, except for creams, fillings and glazes. They are shorter and appear as cards, several to a page." },
      { frage: "How exact are the nutrition figures?", antwort: "They are estimates. The real values depend on your ingredients and portion size." },
      { frage: "Which language are the book and app in?", antwort: "German." }
    ],
    abschluss: { titel: "Can’t do it? You can.", text: "258 recipes and basic preparations, step by step.", stand: "Book and app for private use only — not for sale, no download." }
  }
};
