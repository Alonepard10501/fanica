/// Inhalte der Produktseite Das große Kochbuch.
window.PRODUKT_DATEN = {
  app: "kochbuch", seite: "kochbuch", teilVon: "topf-und-teig", anderesBuch: ["backbuch", "Das große Back- &amp; Konditorbuch"], stil: "b-heat", quer: true,
  symbol: "bilder/marke/app-kochbuch.webp",
  bilder: [
    { datei: "bilder/app/kochbuch-umschlag.webp", b: 1240, h: 877 },
    { datei: "bilder/app/kochbuch-bolognese.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-paella.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-burger.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-shakshuka.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-toast.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-lachsfilet.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-garmethoden.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-saucen.webp", b: 1600, h: 1132 },
    { datei: "bilder/app/kochbuch-rueckseite.webp", b: 1240, h: 877 }
  ],
  de: {
    worte: {
      bilder: ["Ein Blick ins Buch", "Bilder"], funktionen: ["Das steckt drin", "Inhalt"],
      schritte: ["So liest du ein Rezept", "Rezept"], abschluss: "Stand"
    },
    fakten: ["A4 · {kochbuch.seiten} Seiten", "{kochbuch.rezepte} Rezepte & Grundrezepte", "{kochbuch.kapitel} Kapitel", "Für vier Personen gerechnet"],
    blickSatz: "Ein Kochbuch für jeden Tag: von der Gemüsebrühe bis zur Weihnachtsgans, mit allen Angaben zu einem Rezept auf einen Blick.",
    vorteile: [
      { symbol: "buch", titel: "Eine Doppelseite", text: "Du blätterst beim Kochen nicht um: Zutaten und Schritte liegen nebeneinander." },
      { symbol: "liste", titel: "Einkaufsliste dabei", text: "Einkaufsliste und Utensilien stehen schon fertig beim Rezept." },
      { symbol: "thermometer", titel: "Kerntemperaturen", text: "Bei den meisten Rezepten mit Fleisch, Geflügel und Fisch steht dabei, wann es gar ist." },
      { symbol: "werkzeug", titel: "Typische Fehler", text: "Angebrannt, versalzen, zu dünn? Bei den meisten Rezepten steht, wie du es rettest." }
    ],
    galerie: { text: "Umschlag und acht Doppelseiten. Tippe ein Bild an, um es groß zu sehen.", bilder: [
      { titel: "Der Umschlag", text: "Ausschnitt der Vorderseite." },
      { titel: "Spaghetti Bolognese", text: "Das erste Rezept im Nudelkapitel." },
      { titel: "Paella", text: "Aus dem Kapitel Fisch & Meeresfrüchte." },
      { titel: "Burger klassisch", text: "Vom Grill oder aus der Pfanne." },
      { titel: "Shakshuka", text: "Eier in Tomaten-Paprika-Sauce, ohne Fleisch." },
      { titel: "Schinken-Käse-Toast", text: "Aus dem neuen Kapitel Kontaktgrill & herzhafte Waffeln." },
      { titel: "Lachsfilet vom Kontaktgrill", text: "Mit einem Dip aus Gurke, Dill und Joghurt." },
      { titel: "Maße & Garmethoden", text: "Tabellen zum Nachschlagen, mit Platz für eigene Notizen." },
      { titel: "Saucen", text: "Zwei Rezepte je Seite, als Karten." },
      { titel: "Die Rückseite", text: "Was koche ich heute?" }
    ] },
    funktionen: [
      { gruppe: "Kapitel", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Grundlagen & Grundrezepte", text: "{kochbuch.grundlagen} Rezepte für Brühe, Fond, Nudelteig und Reis, dazu Tabellen zum Nachschlagen." },
        { symbol: "tropfen", name: "Suppen & Eintöpfe", text: "{kochbuch.suppen} Rezepte." },
        { symbol: "haken", name: "Salate, Vorspeisen & Snacks", text: "{kochbuch.salate} Rezepte." },
        { symbol: "werkzeug", name: "Rind, Schwein & Hackfleisch", text: "{kochbuch.fleisch} Rezepte." },
        { symbol: "stern", name: "Geflügel", text: "{kochbuch.gefluegel} Rezepte." },
        { symbol: "ort", name: "Fisch & Meeresfrüchte", text: "{kochbuch.fisch} Rezepte." },
        { symbol: "disc", name: "Nudeln, Reis & Kartoffeln", text: "{kochbuch.nudeln} Rezepte." },
        { symbol: "herz", name: "Gemüse & Vegetarisches", text: "{kochbuch.gemuese} Rezepte." },
        { symbol: "palette", name: "Saucen, Dips & Marinaden", text: "{kochbuch.saucen} Rezepte, zwei je Seite als Karten." },
        { symbol: "flamme", name: "Grillen, Party & Festtage", text: "{kochbuch.grillen} Rezepte." },
        { symbol: "stapel", name: "Kontaktgrill & herzhafte Waffeln", text: "{kochbuch.kontaktgrill} Rezepte, neu dazugekommen." }
      ] },
      { gruppe: "Beim Rezept", symbol: "liste", liste: [
        { symbol: "uhr", name: "Zeiten", text: "Vorbereitung, Garzeit und Gesamtzeit stehen direkt unter dem Foto." },
        { symbol: "liste", name: "Zutaten & Einkaufsliste", text: "Einmal zum Abwiegen, einmal zum Mitnehmen." },
        { symbol: "werkzeug", name: "Utensilien & Vorbereitung", text: "Was bereitliegen muss und was du vorher erledigst." },
        { symbol: "haken", name: "Nummerierte Schritte", text: "Mit Temperatur und Zeit, dazu Hinweise für Airfryer und Küchenmaschine mit Kochfunktion, wo es passt." },
        { symbol: "palette", name: "Tipps & Varianten", text: "Typische Fehler und Ideen zum Abwandeln." },
        { symbol: "schild", name: "Nährwerte & Allergene", text: "Nährwerte sind Schätzwerte, Allergene sind markiert." },
        { symbol: "stift", name: "Notizen", text: "Platz für eigene Notizen bei jedem Rezept." }
      ] },
      { gruppe: "Nachschlagen", symbol: "suche", liste: [
        { symbol: "thermometer", name: "Garstufen & Kerntemperaturen", text: "Vom blutigen Steak bis zur Gans." },
        { symbol: "rechner", name: "Maße & Umrechnung", text: "Löffel in Gramm und vier Portionen auf zwei, drei, sechs oder acht." },
        { symbol: "regal", name: "Vorrat & Haltbarkeit", text: "Wie lange etwas im Kühlschrank und im Tiefkühler hält." },
        { symbol: "schild", name: "Sauber & sicher kochen", text: "Küchenregeln und die wichtigsten Schnitte." },
        { symbol: "suche", name: "Vierfaches Register", text: "Suche nach Name, nach Zutat, nach Gerät oder nach Jahreszeit." }
      ] }
    ],
    schritte: [
      { titel: "Nachsehen", text: "Links stehen Foto, Zeiten, Zutaten und Einkaufsliste." },
      { titel: "Bereitlegen", text: "Daneben findest du Utensilien und Vorbereitung." },
      { titel: "Kochen", text: "Rechts folgst du den nummerierten Schritten." }
    ],
    fragen: [
      { frage: "Kann ich das Buch bekommen?", antwort: "Nein. Es ist nur für den privaten Gebrauch gedacht und nicht im Handel. Auch einen Download gibt es nicht." },
      { frage: "Für wie viele Personen sind die Rezepte?", antwort: "Für vier, wenn nichts anderes dabeisteht. Eine Tabelle vorne im Buch hilft beim Umrechnen." },
      { frage: "Steht jedes Rezept auf einer Doppelseite?", antwort: "Ja, bis auf Saucen, Dips und Marinaden. Die sind kürzer, kommen ohne Foto, Einkaufsliste und Utensilien aus und stehen zu zweit auf einer Seite." },
      { frage: "Gibt es Rezepte ohne Fleisch?", antwort: "Ja. Ein eigenes Kapitel mit {kochbuch.gemuese} Rezepten dreht sich um Gemüse und Vegetarisches, weitere stehen bei Suppen, Salaten und Nudeln." },
      { frage: "Brauche ich besondere Geräte?", antwort: "Für die meisten Rezepte reichen Herd und Backofen. Ein eigenes Kapitel ist für Kontaktgrill und Waffeleisen gedacht. Angaben für Airfryer und Küchenmaschine mit Kochfunktion stehen dabei, wo es passt." },
      { frage: "Wie genau sind die Nährwerte?", antwort: "Es sind Schätzwerte. Wie viel es wirklich ist, hängt von deinen Zutaten und der Portionsgröße ab." },
      { frage: "Gibt es die Rezepte auch als App?", antwort: "Ja. Die App Topf\u00a0&\u00a0Teig enthält dieses Buch und das Backbuch zusammen. Die Testfassung für Android liegt auf ihrer Seite." },
      { frage: "In welcher Sprache ist das Buch?", antwort: "Auf Deutsch." }
    ],
    abschluss: { titel: "Was koche ich heute?", text: "{kochbuch.rezepte} Rezepte und Grundrezepte, Schritt für Schritt.", stand: "Nur für den privaten Gebrauch — nicht im Handel, kein Download." }
  },
  en: {
    worte: {
      bilder: ["A look inside the book", "Images"], funktionen: ["What’s inside", "Contents"],
      schritte: ["How to read a recipe", "Recipe"], abschluss: "Status"
    },
    fakten: ["A4 · {kochbuch.seiten} pages", "{kochbuch.rezepte} recipes & basics", "{kochbuch.kapitel} chapters", "Written for four people"],
    blickSatz: "A cookbook for every day: from vegetable stock to Christmas goose, with everything about a recipe in view at once.",
    vorteile: [
      { symbol: "buch", titel: "One double page", text: "No page turning while you cook: ingredients and steps sit side by side." },
      { symbol: "liste", titel: "Shopping list included", text: "The shopping list and the utensils are ready next to the recipe." },
      { symbol: "thermometer", titel: "Core temperatures", text: "Most meat, poultry and fish recipes tell you when it is done." },
      { symbol: "werkzeug", titel: "Common mistakes", text: "Burnt, too salty, too thin? Most recipes tell you how to save the dish." }
    ],
    galerie: { text: "The cover and eight double pages. Tap an image to see it large.", bilder: [
      { titel: "The cover", text: "Part of the front." },
      { titel: "Spaghetti Bolognese", text: "The first recipe in the pasta chapter." },
      { titel: "Paella", text: "From the chapter on fish and seafood." },
      { titel: "Classic burger", text: "From the grill or the pan." },
      { titel: "Shakshuka", text: "Eggs in tomato and pepper sauce, no meat." },
      { titel: "Ham and cheese toast", text: "From the new chapter on the contact grill and savoury waffles." },
      { titel: "Salmon fillet from the contact grill", text: "With a cucumber, dill and yoghurt dip." },
      { titel: "Measures & cooking methods", text: "Tables to look things up, with room for your own notes." },
      { titel: "Sauces", text: "Two recipes to a page, as cards." },
      { titel: "The back cover", text: "“What shall I cook today?”" }
    ] },
    funktionen: [
      { gruppe: "Chapters", symbol: "buch", liste: [
        { symbol: "ebenen", name: "Basics", text: "{kochbuch.grundlagen} recipes for stock, pasta dough and rice, plus tables to look things up." },
        { symbol: "tropfen", name: "Soups & stews", text: "{kochbuch.suppen} recipes." },
        { symbol: "haken", name: "Salads, starters & snacks", text: "{kochbuch.salate} recipes." },
        { symbol: "werkzeug", name: "Beef, pork & mince", text: "{kochbuch.fleisch} recipes." },
        { symbol: "stern", name: "Poultry", text: "{kochbuch.gefluegel} recipes." },
        { symbol: "ort", name: "Fish & seafood", text: "{kochbuch.fisch} recipes." },
        { symbol: "disc", name: "Pasta, rice & potatoes", text: "{kochbuch.nudeln} recipes." },
        { symbol: "herz", name: "Vegetables & vegetarian", text: "{kochbuch.gemuese} recipes." },
        { symbol: "palette", name: "Sauces, dips & marinades", text: "{kochbuch.saucen} recipes, two to a page as cards." },
        { symbol: "flamme", name: "Barbecue, parties & holidays", text: "{kochbuch.grillen} recipes." },
        { symbol: "stapel", name: "Contact grill & savoury waffles", text: "{kochbuch.kontaktgrill} recipes, newly added." }
      ] },
      { gruppe: "In each recipe", symbol: "liste", liste: [
        { symbol: "uhr", name: "Times", text: "Preparation, cooking and total time are right below the photo." },
        { symbol: "liste", name: "Ingredients & shopping list", text: "One for weighing, one to take along." },
        { symbol: "werkzeug", name: "Utensils & preparation", text: "What to have ready and what to do beforehand." },
        { symbol: "haken", name: "Numbered steps", text: "With temperature and time, plus notes for air fryer and food processor with cooking function where they make sense." },
        { symbol: "palette", name: "Tips & variations", text: "Common mistakes and ideas for changing things up." },
        { symbol: "schild", name: "Nutrition & allergens", text: "Nutrition figures are estimates, allergens are marked." },
        { symbol: "stift", name: "Notes", text: "Room for your own notes with every recipe." }
      ] },
      { gruppe: "Look things up", symbol: "suche", liste: [
        { symbol: "thermometer", name: "Doneness & core temperatures", text: "From rare steak to goose." },
        { symbol: "rechner", name: "Measures & conversion", text: "Spoons to grams, and four portions to two, three, six or eight." },
        { symbol: "regal", name: "Storage & shelf life", text: "How long food keeps in the fridge and the freezer." },
        { symbol: "schild", name: "Clean & safe cooking", text: "Kitchen rules and the most important cuts." },
        { symbol: "suche", name: "Four-way index", text: "Search by name, by ingredient, by appliance or by season." }
      ] }
    ],
    schritte: [
      { titel: "Check", text: "Photo, times, ingredients and shopping list are on the left." },
      { titel: "Get ready", text: "Next to them you’ll find utensils and preparation." },
      { titel: "Cook", text: "Follow the numbered steps on the right." }
    ],
    fragen: [
      { frage: "Can I get the book?", antwort: "No. It is for private use only and not sold anywhere. There is no download either." },
      { frage: "How many people are the recipes for?", antwort: "Four, unless stated otherwise. A table at the front of the book helps you convert the amounts." },
      { frage: "Is every recipe on a double page?", antwort: "Yes, except for sauces, dips and marinades. They are shorter, have no photo, shopping list or utensils and appear two to a page." },
      { frage: "Are there recipes without meat?", antwort: "Yes. One chapter with {kochbuch.gemuese} recipes is all about vegetables and vegetarian dishes, and there are more among the soups, salads and pasta." },
      { frage: "Do I need special appliances?", antwort: "A hob and an oven are enough for most recipes. One chapter is written for contact grill and waffle iron. Settings for air fryer and food processor with cooking function are given where they make sense." },
      { frage: "How exact are the nutrition figures?", antwort: "They are estimates. The real values depend on your ingredients and portion size." },
      { frage: "Is there an app with the recipes?", antwort: "Yes. The Topf\u00a0&\u00a0Teig app holds this book and the baking book together. The test build for Android is on its page." },
      { frage: "Which language is the book in?", antwort: "German." }
    ],
    abschluss: { titel: "What shall I cook today?", text: "{kochbuch.rezepte} recipes and basics, step by step.", stand: "For private use only — not for sale, no download." }
  }
};
