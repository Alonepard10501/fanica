/// Inhalte der Produktseite Das große Back- & Konditorbuch.
window.PRODUKT_DATEN = {
  app: "backbuch", seite: "backbuch", teilVon: "topf-und-teig", anderesBuch: ["kochbuch", "Das große Kochbuch"], stil: "b-heat", quer: true,
  symbol: "bilder/marke/app-backbuch.webp?v=2",
  bilder: [
    { datei: "bilder/app/backbuch-umschlag.webp", b: 1240, h: 877 },
    { datei: "bilder/app/backbuch-schwarzwaelder.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-zimtschnecken.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-croissants.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-pancakes.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-herzwaffeln.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-grundteige.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/backbuch-rueckseite.webp", b: 1240, h: 877 }
  ],
  de: {
    worte: {
      bilder: ["Ein Blick ins Buch", "Bilder"], funktionen: ["Das steckt drin", "Inhalt"],
      schritte: ["So liest du ein Rezept", "Rezept"], abschluss: "Stand"
    },
    fakten: ["A4 · {backbuch.seiten} Seiten", "{backbuch.rezepte} Rezepte & Grundzubereitungen", "Vierfaches Register"],
    blickSatz: "Ein Backbuch für die eigene Küche: vom Rührteig bis zur Festtagstorte, mit allen Angaben zu einem Rezept auf einen Blick.",
    vorteile: [
      { symbol: "buch", titel: "Eine Doppelseite", text: "Du blätterst beim Backen nicht um: Zutaten und Schritte liegen nebeneinander." },
      { symbol: "liste", titel: "Einkaufsliste dabei", text: "Auf jeder Rezept-Doppelseite stehen Einkaufsliste und Utensilien schon fertig da." },
      { symbol: "thermometer", titel: "Drei Geräte", text: "Angaben für Backofen, Airfryer und Küchenmaschine mit Kochfunktion, wo es passt." },
      { symbol: "werkzeug", titel: "Typische Fehler", text: "Was schiefgehen kann, steht beim Rezept, zusammen mit Tipps und Varianten." }
    ],
    galerie: { text: "Umschlag und sechs Doppelseiten. Tippe ein Bild an, um es groß zu sehen.", bilder: [
      { titel: "Der Umschlag", text: "Ausschnitt der Vorderseite." },
      { titel: "Schwarzwälder Kirschtorte", text: "Das erste Rezept im Tortenkapitel." },
      { titel: "Schwedische Zimtschnecken", text: "Aus dem Kapitel Hefeteig, Brötchen & Brote." },
      { titel: "Butter-Croissants", text: "Zwei Tage Arbeit, Schritt für Schritt erklärt." },
      { titel: "Fluffige American Pancakes", text: "Aus dem neuen Kapitel Waffeln, Pfannkuchen & Crêpes." },
      { titel: "Klassische Herzwaffeln", text: "Der Grundteig für viele eigene Ideen." },
      { titel: "Die Grundteige", text: "Mürbeteig, Hefeteig und Brandteig, mit Platz für eigene Notizen." },
      { titel: "Die Rückseite", text: "Kann ich nicht? Doch." }
    ] },
    funktionen: [
      { gruppe: "Aus dem Inhalt", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Grundlagen & Grundteige", text: "Fünf Grundteige, Zutatenkunde und Umrechnungstabelle." },
        { symbol: "haken", name: "Klassische & moderne Kuchen", text: "{backbuch.kuchen} Rezepte." },
        { symbol: "stern", name: "Torten & Festtagskonditorei", text: "{backbuch.torten} Rezepte." },
        { symbol: "geschenk", name: "Weihnachtsbäckerei", text: "{backbuch.weihnachten} Rezepte und ein Nachschlageteil, das größte Kapitel." },
        { symbol: "wetter", name: "Sommer-, Kühlschrank- & Eistorten", text: "{backbuch.sommer} Rezepte." },
        { symbol: "herz", name: "Muffins, Cupcakes & Kleingebäck", text: "{backbuch.muffins} Rezepte." },
        { symbol: "disc", name: "Kekse, Cookies & Brownies", text: "{backbuch.kekse} Rezepte." },
        { symbol: "flamme", name: "Hefeteig, Brötchen & Brote", text: "{backbuch.hefeteig} Rezepte." },
        { symbol: "tropfen", name: "Cremes, Füllungen & Glasuren", text: "{backbuch.cremes} Grundzubereitungen, mehrere als Karten auf einer Seite." },
        { symbol: "stapel", name: "Waffeln, Pfannkuchen & Crêpes", text: "{backbuch.waffeln} Rezepte, neu dazugekommen." }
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
      ] }
    ],
    schritte: [
      { titel: "Nachsehen", text: "Links stehen Foto, Zeiten, Zutaten und Einkaufsliste." },
      { titel: "Bereitlegen", text: "Daneben findest du Utensilien und Vorbereitung." },
      { titel: "Backen", text: "Rechts folgst du den nummerierten Schritten." }
    ],
    fragen: [
      { frage: "Kann ich das Buch bekommen?", antwort: "Nein. Es ist nur für den privaten Gebrauch gedacht und nicht im Handel. Auch einen Download gibt es nicht." },
      { frage: "Für welche Geräte sind die Rezepte?", antwort: "Die meisten für den Backofen, dazu kommen Angaben für Airfryer und Küchenmaschine mit Kochfunktion, wo es passt. Für Waffeln brauchst du ein Waffeleisen, für Pfannkuchen eine Pfanne. Manches aus dem Kühlschrank-Kapitel wird gar nicht gebacken." },
      { frage: "Steht jedes Rezept auf einer Doppelseite?", antwort: "Ja, bis auf Cremes, Füllungen und Glasuren. Die sind kürzer, kommen ohne Einkaufsliste und Utensilien aus und stehen als Karten zu mehreren auf einer Seite." },
      { frage: "Wie genau sind die Nährwerte?", antwort: "Es sind Schätzwerte. Wie viel es wirklich ist, hängt von deinen Zutaten und der Stückgröße ab." },
      { frage: "Gibt es die Rezepte auch als App?", antwort: "Ja. Die App Topf\u00a0&\u00a0Teig enthält dieses Buch und das Kochbuch zusammen. Die Testfassung für Android liegt auf ihrer Seite." },
      { frage: "In welcher Sprache ist das Buch?", antwort: "Auf Deutsch." }
    ],
    abschluss: { titel: "Kann ich nicht? Doch.", text: "{backbuch.rezepte} Rezepte und Grundzubereitungen, Schritt für Schritt.", stand: "Nur für den privaten Gebrauch — nicht im Handel, kein Download." }
  },
  en: {
    worte: {
      bilder: ["A look inside the book", "Images"], funktionen: ["What’s inside", "Contents"],
      schritte: ["How to read a recipe", "Recipe"], abschluss: "Status"
    },
    fakten: ["A4 · {backbuch.seiten} pages", "{backbuch.rezepte} recipes & basic preparations", "Four-way index"],
    blickSatz: "A baking book for your own kitchen: from simple sponge to festive layer cake, with everything about a recipe in view at once.",
    vorteile: [
      { symbol: "buch", titel: "One double page", text: "No page turning while you bake: ingredients and steps sit side by side." },
      { symbol: "liste", titel: "Shopping list included", text: "Every double-page recipe comes with its shopping list and the utensils you need." },
      { symbol: "thermometer", titel: "Three appliances", text: "Settings for oven, air fryer and food processor with cooking function where they make sense." },
      { symbol: "werkzeug", titel: "Common mistakes", text: "What can go wrong is noted with the recipe, along with tips and variations." }
    ],
    galerie: { text: "The cover and six double pages. Tap an image to see it large.", bilder: [
      { titel: "The cover", text: "Part of the front." },
      { titel: "Black Forest cake", text: "The first recipe in the layer cake chapter." },
      { titel: "Swedish cinnamon buns", text: "From the chapter on yeast dough, rolls and breads." },
      { titel: "Butter croissants", text: "Two days of work, explained step by step." },
      { titel: "Fluffy American pancakes", text: "From the new chapter on waffles, pancakes and crêpes." },
      { titel: "Classic heart waffles", text: "A basic batter for many ideas of your own." },
      { titel: "The basic doughs", text: "Shortcrust, yeast dough and choux, with room for your own notes." },
      { titel: "The back cover", text: "“Can’t do it? You can.”" }
    ] },
    funktionen: [
      { gruppe: "What you’ll bake", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Basics & basic doughs", text: "Five basic doughs, a guide to ingredients and a conversion table." },
        { symbol: "haken", name: "Classic & modern cakes", text: "{backbuch.kuchen} recipes." },
        { symbol: "stern", name: "Layer cakes & festive patisserie", text: "{backbuch.torten} recipes." },
        { symbol: "geschenk", name: "Christmas baking", text: "{backbuch.weihnachten} recipes and a reference section, the largest chapter." },
        { symbol: "wetter", name: "Summer, fridge & ice cream cakes", text: "{backbuch.sommer} recipes." },
        { symbol: "herz", name: "Muffins, cupcakes & small bakes", text: "{backbuch.muffins} recipes." },
        { symbol: "disc", name: "Biscuits, cookies & brownies", text: "{backbuch.kekse} recipes." },
        { symbol: "flamme", name: "Yeast dough, rolls & breads", text: "{backbuch.hefeteig} recipes." },
        { symbol: "tropfen", name: "Creams, fillings & glazes", text: "{backbuch.cremes} basic preparations, several to a page as cards." },
        { symbol: "stapel", name: "Waffles, pancakes & crêpes", text: "{backbuch.waffeln} recipes, newly added." }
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
      ] }
    ],
    schritte: [
      { titel: "Check", text: "Photo, times, ingredients and shopping list are on the left." },
      { titel: "Get ready", text: "Next to them you’ll find utensils and preparation." },
      { titel: "Bake", text: "Follow the numbered steps on the right." }
    ],
    fragen: [
      { frage: "Can I get the book?", antwort: "No. It is for private use only and not sold anywhere. There is no download either." },
      { frage: "Which appliances are the recipes for?", antwort: "Mostly for the oven, with settings for air fryer and food processor with cooking function where they make sense. Waffles need a waffle iron, pancakes a pan. Some of the fridge cakes aren’t baked at all." },
      { frage: "Is every recipe on a double page?", antwort: "Yes, except for creams, fillings and glazes. They are shorter, have no shopping list or utensils and appear as cards, several to a page." },
      { frage: "How exact are the nutrition figures?", antwort: "They are estimates. The real values depend on your ingredients and portion size." },
      { frage: "Is there an app with the recipes?", antwort: "Yes. The Topf\u00a0&\u00a0Teig app holds this book and the cookbook together. The test build for Android is on its page." },
      { frage: "Which language is the book in?", antwort: "German." }
    ],
    abschluss: { titel: "Can’t do it? You can.", text: "{backbuch.rezepte} recipes and basic preparations, step by step.", stand: "For private use only — not for sale, no download." }
  }
};
