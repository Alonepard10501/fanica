/// Inhalte der Produktseite YourFilm.
window.PRODUKT_DATEN = {
  app: "yourfilm", seite: "yourfilm", stil: "b-heat",
  symbol: "bilder/marke/app-yourfilm.webp",
  bilder: [
    { datei: "bilder/app/yourfilm-start.webp", b: 540, h: 1200 },
    { datei: "bilder/app/yourfilm-sammlung.webp", b: 540, h: 1200 },
    { datei: "bilder/app/yourfilm-filmseite.webp", b: 540, h: 1200 },
    { datei: "bilder/app/yourfilm-regal.webp", b: 540, h: 1200 },
    { datei: "bilder/app/yourfilm-statistik.webp", b: 540, h: 1200 }
  ],
  de: {
    fakten: ["Android · iOS vorbereitet", "Ohne Konto", "Bis 40 Exemplare kostenlos"],
    blickSatz: "Eine Datenbank für die eigene DVD-, Blu-ray- und 4K-Sammlung: Barcode scannen, und die App ordnet Film, Ausgabe und dein Exemplar zu.",
    vorteile: [
      { symbol: "barcode", titel: "Scannen statt tippen", text: "Der Barcode auf der Hülle führt über einen Warenkatalog und Wikidata zum Film — jeder Vorschlag will bestätigt werden." },
      { symbol: "ebenen", titel: "Drei Ebenen", text: "Film, Veröffentlichung und Exemplar bleiben getrennt: Blu-ray, 4K und Steelbook legst du als Ausgaben unter einem Film an." },
      { symbol: "euro", titel: "Vier getrennte Preise", text: "UVP und damaliger Ladenpreis an der Ausgabe, Kaufpreis und heutiger Wert am eigenen Stück — keiner wird aus einem anderen abgeleitet." },
      { symbol: "schloss", titel: "Ohne Konto", text: "Kein Konto, kein eigener Server: Die Sammlung liegt in einer Datenbank auf deinem Handy. Hast du Freunde verbunden, liegt für sie ein Auszug ohne Preise, Standort und Notizen auf öffentlichen Weiterleitungs-Servern." }
    ],
    erlebnis: { titel: "Vom Barcode zum Regalplatz", kurz: "Scan", text: "Die App prüft die Prüfziffer und ordnet danach Film, Ausgabe und Exemplar zu — hier mit erfundenen Beispielen." },
    galerie: { text: "Fünf Aufnahmen aus Fassung 2.8.0 im Dunkelmodus. Die Filme darin sind Beispiele; die Cover zeigen den Platzhalter der App.", bilder: [
      { titel: "Die Startseite", text: "Anzahl der Filme, Exemplare und Formate, darunter Film scannen, Sammlung öffnen und Suchen — dazu Noch ungesehen, Verliehen, Statistik sowie Schauspieler & Regie." },
      { titel: "Die Sammlung", text: "Alle Filme als Cover-Raster mit Schnellfiltern, Formatplakette und Herz für Favoriten; oben schaltest du auf Liste, Sortierung und Filter." },
      { titel: "Die Filmseite", text: "Der Steckbrief mit Jahr, Laufzeit, Land, Freigabe und Exemplaren, mit Knöpfen für Favorit und Gesehen — darunter Handlung, Veröffentlichungen und Besetzung." },
      { titel: "Zimmer, Regal, Fach", text: "Der Reiter Regal gliedert die Sammlung nach Standort; jedes Fach zeigt seine Filme und deren Zahl. Neue Standorte legst du oben an." },
      { titel: "Auswerten", text: "Statistik mit Ausgaben und Preisvergleich zur UVP; zwei weitere Reiter bieten Filter und Suche." }
    ] },
    szene: [
      { titel: "Die Hülle vor der Kamera", text: "Der Barcode führt zum Film. Bestätigt wird jeder Vorschlag von dir.", bild: "bilder/app/yourfilm-start.webp" },
      { titel: "Film, Ausgabe, Exemplar", text: "Blu-ray, 4K und Steelbook liegen als eigene Ausgaben unter einem Film.", bild: "bilder/app/yourfilm-filmseite.webp" },
      { titel: "Ein fester Platz", text: "Zimmer, Regal, Fach: Die App weiß, wo die Disc steht und an wen sie verliehen ist.", bild: "bilder/app/yourfilm-regal.webp" },
      { titel: "Was die Sammlung gekostet hat", text: "Kaufpreis, damaliger Ladenpreis, UVP und heutiger Wert bleiben getrennt.", bild: "bilder/app/yourfilm-statistik.webp" }
    ],
    funktionen: [
      { gruppe: "Erfassen", symbol: "scan", liste: [
        { symbol: "barcode", name: "Barcode scannen", text: "EAN-13, EAN-8, UPC-A, UPC-E und ISBN werden erkannt und auf ihre Prüfziffer geprüft." },
        { symbol: "haken", name: "Treffer bestätigen", text: "Der Scanner zeigt immer ein Ergebnisblatt, den Film bestätigst du. Fehlende Angaben trägt die App danach selbst nach; ändern kannst du alles jederzeit." },
        { symbol: "stapel", name: "Dubletten melden", text: "Steht der Barcode schon in der Sammlung, wählst du: weiteres Exemplar, vorhandenen Film öffnen oder abbrechen." },
        { symbol: "kamera", name: "Hülle fotografieren", text: "Ohne Barcodetreffer führt die Erfassung durch Vorder- und Rückseite; Titel, FSK, Laufzeit, Jahr, Handlung und Namen werden gelesen, soweit lesbar, und dir vorgeschlagen." },
        { symbol: "stift", name: "Von Hand erfassen", text: "Ohne Kamera und ohne Netz lässt sich jeder Film vollständig eintragen." },
        { symbol: "globus", name: "Filmdaten ohne Anmeldung", text: "Titel, Jahr, Laufzeit, Genres, Regie und Besetzung kommen aus Wikidata, die Handlung aus Wikipedia. Ein eigener TMDb-Schlüssel füllt auf Wunsch Lücken bei Cover, Besetzung und Handlung." }
      ] },
      { gruppe: "Sammlung ordnen", symbol: "regal", liste: [
        { symbol: "film", name: "Raster oder Liste", text: "Alle Filme als Cover-Raster oder Liste, mit Schnellfiltern für 4K, Blu-ray, DVD, FSK 18, Ungesehen, Favoriten, Steelbooks, Verliehen und Zuletzt hinzugefügt." },
        { symbol: "liste", name: "13 Sortierungen", text: "Nach Titel, Jahr, Kaufdatum, Kaufpreis, Bewertung, Laufzeit, Freigabe und weiteren Schlüsseln." },
        { symbol: "suche", name: "Suche über alles", text: "Ein Feld findet über Titel, Originaltitel, Schauspieler, Regie, Genre, Studio und Barcode." },
        { symbol: "haus", name: "Zimmer, Regal, Fach", text: "Ein frei verschachtelter Standort-Baum; ein Tipp auf ein Regal zeigt seine Filme samt Fächern." },
        { symbol: "herz", name: "Favoriten-Karussell", text: "Die Startseite dreht genau die Filme mit Herz, jeden in seiner eigenen Rahmenfarbe." }
      ] },
      { gruppe: "Preise und Statistik", symbol: "diagramm", liste: [
        { symbol: "euro", name: "Vier getrennte Preise", text: "UVP, damaliger Ladenpreis, Kaufpreis und heutiger Wert stehen getrennt nebeneinander." },
        { symbol: "muenze", name: "Preise automatisch", text: "UVP und damaliger Ladenpreis werden über den Barcode ermittelt — nur in Euro, sonst bleibt das Feld leer." },
        { symbol: "diagramm", name: "Statistik", text: "Ausgaben je Monat und Jahr, Vergleich mit der UVP, Formate, Genres, Altersfreigaben und Jahrzehnte." },
        { symbol: "auge", name: "Gesehen und bewertet", text: "Je Exemplar Gesehen-Haken, Datum, Bewertung und Favoriten-Herz." },
        { symbol: "export", name: "Sichern und einlesen", text: "Filme, Ausgaben, Exemplare, Kaufdaten, Personen und Standorte als Sicherungsdatei, die vor dem Einspielen geprüft wird — mit deinen eigenen Coverfotos, ohne Freunde. Die CSV-Tabelle dient nur zur Ausgabe." }
      ] },
      { gruppe: "Freunde und Ausleihe", symbol: "gruppe", liste: [
        { symbol: "teilen", name: "Freundescode", text: "Freunde verbinden sich per QR-Code oder Text — gibt einer den Code ein, sind beide verbunden. Gib den Code nur an Menschen, die deine Liste sehen dürfen. Einen Freund kannst du jederzeit wieder entfernen." },
        { symbol: "regal", name: "Sammlungen ansehen", text: "Ein Auszug der Sammlung reist über öffentliche Weiterleitungs-Server (ntfy) und kommt auch an, wenn eure Apps nicht gleichzeitig offen sind — solange zwischen euren Starts höchstens zwölf Stunden liegen." },
        { symbol: "chat", name: "Ausleihe anfragen", text: "Einen Film anfragen; der Besitzer verleiht oder lehnt im Postfach ab." },
        { symbol: "glocke", name: "Benachrichtigungen", text: "Anfragen, Zusagen, Absagen und neue Freundschaften erscheinen als Hinweis und als Benachrichtigung des Telefons, solange die App läuft. Beim nächsten Start kommen die letzten zwölf Stunden nach." },
        { symbol: "kalender", name: "Verleih festhalten", text: "An wen die Disc ging, seit wann und bis wann sie zurück sein soll." }
      ] }
    ],
    schritte: [
      { titel: "Barcode scannen", text: "Die Kamera auf die Hülle halten — oder die Ziffern von Hand eingeben, wenn der Code nicht lesbar ist." },
      { titel: "Treffer bestätigen", text: "Den Vorschlag prüfen und auf „Was hast du bezahlt?“ antworten — oder überspringen." },
      { titel: "Cover und Platz", text: "Cover fotografieren und Zimmer, Regal und Fach wählen; beides lässt sich später nachholen." }
    ],
    neu: { version: "2.9.0", datum: "26.12.2026", punkte: [
      "Ein Freund lässt sich wieder entfernen, danach bekommt er nichts mehr von deiner Sammlung",
      "Ohne verbundene Freunde geht kein Auszug deiner Sammlung mehr ins Netz",
      "Die Sicherung enthält jetzt auch deine eigenen Coverfotos",
      "Ähnliche Titel werden nicht mehr verwechselt, eigene Angaben nicht mehr überschrieben",
      "Neue Seite „Deine Daten“ zeigt, was die App wann abruft"
    ] },
    fragen: [
      { frage: "Kostet YourFilm etwas?", antwort: "Bis 40 Exemplare ist YourFilm kostenlos. Für mehr ist das Abo „YourFilm Voll“ geplant: 0,99 € je vier Wochen (bei Apple je Monat) oder 9,99 € im Jahr. Es ist noch in keinem Store angelegt, zu kaufen gibt es also nichts." },
      { frage: "Zählt ein Film oder eine Disc?", antwort: "Gezählt werden Exemplare, also deine Stücke. Läuft ein Abo später ab, bleiben die 40 zuerst erfassten sichtbar; Ausfuhr und Sicherung gehen immer." },
      { frage: "Brauche ich ein Konto oder einen Schlüssel?", antwort: "Nein. Die Filmdaten kommen ohne Anmeldung aus Wikidata und Wikipedia. Ein TMDb-Schlüssel ist freiwillig und wird nur auf dem Gerät gespeichert." },
      { frage: "Was, wenn der Barcode nicht gefunden wird?", antwort: "Nicht jeder Code steht im Warenkatalog. Dann führt die App durch Fotos von Vorder- und Rückseite, oder du trägst den Film von Hand ein. Der Katalog erlaubt rund 100 Abfragen am Tag mit etwa elf Sekunden Abstand; danach geht es am nächsten Tag weiter, Titelsuche und Handeingabe bleiben möglich." },
      { frage: "Was geht von meiner Sammlung hinaus?", antwort: "Titel, Jahr, Format, Ausgabe, Freigabe, Genres, Bewertung, Gesehen, Favorit, die Cover-Adresse aus dem Netz und ob ein Exemplar verliehen ist — nie Kaufpreis, Kaufdatum, Standort, Notizen oder eigene Fotos. Diesen Auszug schickt die App nur, wenn du Freunde verbunden hast: per HTTPS über ntfy.sh bzw. ntfy.envs.net, nicht Ende-zu-Ende-verschlüsselt, zusammen mit einer zufälligen Kennung deiner App und deinem Anzeigenamen. Außerdem fragt die App den Barcode bei UPCitemdb ab, auch beim Öffnen eines Films, dem ein Preis fehlt, und Filmtitel bei Wikidata, Wikipedia und dem Filmkatalog Cinemeta, mit eigenem Schlüssel auch bei TMDb." },
      { frage: "Auf welchen Geräten läuft YourFilm?", antwort: "Auf Android-Handys und -Tablets ab Android 7.0. Eine iPhone-Fassung ab iOS 15.5 ist vorbereitet, aber noch nicht verfügbar. Die App spricht Deutsch und Englisch; sie startet auf Deutsch, umgestellt wird in den Einstellungen. Hell oder dunkel richtet sich nach dem Gerät." },
      { frage: "Wann kommt die App in die Stores?", antwort: "YourFilm ist im Test, die APK zum Ausprobieren gibt es hier auf der Seite. In Google Play und im App Store steht die App noch nicht; bis dahin kann sich am Umfang noch einiges ändern." }
    ],
    abschluss: { titel: "Deine Sammlung, sauber geordnet.", text: "Vom Barcode bis zum Regalfach.", stand: "Im Test — noch in keinem Store und nichts zu kaufen." }
  },
  en: {
    fakten: ["Android · iOS in preparation", "No account", "Free up to 40 copies"],
    blickSatz: "A database for your own DVD, Blu-ray and 4K collection: scan the barcode and the app sorts out film, edition and your copy.",
    vorteile: [
      { symbol: "barcode", titel: "Scan, don’t type", text: "The barcode on the case leads through a product catalogue and Wikidata to the film — every suggestion needs your confirmation." },
      { symbol: "ebenen", titel: "Three layers", text: "Film, release and copy stay separate: you add Blu-ray, 4K and steelbook as releases under one film." },
      { symbol: "euro", titel: "Four separate prices", text: "RRP and original shop price belong to the release, purchase price and current value to your copy — none is derived from another." },
      { symbol: "schloss", titel: "No account", text: "No account, no server of our own: the collection lives in a database on your phone. If you connect friends, an excerpt without prices, location or notes is kept for them on public relay servers." }
    ],
    erlebnis: { titel: "From barcode to shelf", kurz: "Scan", text: "The app checks the check digit, then assigns film, release and copy — shown here with made-up examples." },
    galerie: { text: "Five captures of version 2.8.0 in dark mode, with the German interface. The films shown are examples; the covers show the app’s placeholder.", bilder: [
      { titel: "The home screen", text: "Number of films, copies and formats, then Scan movie, Open collection and Search — plus Not watched yet, Lent out, Statistics and Cast & crew." },
      { titel: "The collection", text: "All films as a cover grid with quick filters, format badge and a heart for favourites; the top bar switches to a list, sorting and filters." },
      { titel: "The film page", text: "The fact sheet with year, running time, country, age rating and copies, with buttons for Favorite and Watched — below it plot, releases and cast." },
      { titel: "Room, shelf, compartment", text: "The Shelf tab arranges the collection by location; each compartment shows its films and their count. New locations are added at the top." },
      { titel: "Insights", text: "Statistics with spending and a price comparison against the RRP; two more tabs offer Filter and Search." }
    ] },
    szene: [
      { titel: "The case in front of the camera", text: "The barcode leads to the film. You confirm every suggestion.", bild: "bilder/app/yourfilm-start.webp" },
      { titel: "Film, release, copy", text: "Blu-ray, 4K and steelbook sit under one film as releases of their own.", bild: "bilder/app/yourfilm-filmseite.webp" },
      { titel: "A fixed place", text: "Room, shelf, compartment: the app knows where the disc is and who has borrowed it.", bild: "bilder/app/yourfilm-regal.webp" },
      { titel: "What the collection cost", text: "Purchase price, shop price at the time, RRP and today’s value stay separate.", bild: "bilder/app/yourfilm-statistik.webp" }
    ],
    funktionen: [
      { gruppe: "Adding", symbol: "scan", liste: [
        { symbol: "barcode", name: "Scan the barcode", text: "EAN-13, EAN-8, UPC-A, UPC-E and ISBN are recognised and checked against their check digit." },
        { symbol: "haken", name: "Confirm the match", text: "The scanner always shows a result sheet and you confirm the film. The app then fills in missing details itself; you can change any entry at any time." },
        { symbol: "stapel", name: "Duplicates reported", text: "If the barcode is already in the collection, you choose: another copy, open the existing film or cancel." },
        { symbol: "kamera", name: "Photograph the case", text: "Without a barcode match, adding guides you through front and back; title, age rating, running time, year, plot and names are read where legible and suggested to you." },
        { symbol: "stift", name: "Enter by hand", text: "Without a camera and without a connection, every film can be entered completely." },
        { symbol: "globus", name: "Film data without sign-up", text: "Title, year, running time, genres, director and cast come from Wikidata, the plot from Wikipedia. Your own TMDb key can fill gaps in covers, cast and plot." }
      ] },
      { gruppe: "Organising", symbol: "regal", liste: [
        { symbol: "film", name: "Grid or list", text: "All films as a cover grid or list, with quick filters for 4K, Blu-ray, DVD, rated 18, unwatched, favourites, steelbooks, on loan and recently added." },
        { symbol: "liste", name: "13 sort orders", text: "By title, year, purchase date, purchase price, rating, running time, age rating and more." },
        { symbol: "suche", name: "Search across everything", text: "One field searches title, original title, actors, director, genre, studio and barcode." },
        { symbol: "haus", name: "Room, shelf, compartment", text: "A freely nested location tree; tapping a shelf shows its films and compartments." },
        { symbol: "herz", name: "Favourites carousel", text: "The home screen spins exactly the films with a heart, each in its own frame colour." }
      ] },
      { gruppe: "Prices and statistics", symbol: "diagramm", liste: [
        { symbol: "euro", name: "Four separate prices", text: "RRP, original shop price, purchase price and current value sit side by side." },
        { symbol: "muenze", name: "Prices filled in", text: "RRP and original shop price are looked up by barcode — in euros only, otherwise the field stays empty." },
        { symbol: "diagramm", name: "Statistics", text: "Spending per month and year, comparison with the RRP, formats, genres, age ratings and decades." },
        { symbol: "auge", name: "Watched and rated", text: "Per copy a watched tick, date, rating and favourite heart." },
        { symbol: "export", name: "Back up and restore", text: "Films, releases, copies, purchase data, people and locations as a backup file that is checked before it is restored — with your own cover photos, without friends. The CSV table is for export only." }
      ] },
      { gruppe: "Friends and loans", symbol: "gruppe", liste: [
        { symbol: "teilen", name: "Friend code", text: "Friends connect by QR code or text — once one enters the code, both are connected. Only share the code with people who may see your list. You can remove a friend again at any time." },
        { symbol: "regal", name: "Browse collections", text: "An excerpt of the collection travels via public relay servers (ntfy) and arrives even if your apps are not open at the same time — as long as no more than twelve hours pass between your starts." },
        { symbol: "chat", name: "Ask to borrow", text: "Request a film; the owner lends or declines in the inbox." },
        { symbol: "glocke", name: "Notifications", text: "Requests, approvals, refusals and new friendships appear as a hint and as a phone notification while the app is running. The last twelve hours are caught up at the next start." },
        { symbol: "kalender", name: "Track loans", text: "Who has the disc, since when and when it is due back." }
      ] }
    ],
    schritte: [
      { titel: "Scan the barcode", text: "Hold the camera to the case — or type the digits if the code cannot be read." },
      { titel: "Confirm the match", text: "Check the suggestion and answer “What did you pay?” — or skip it." },
      { titel: "Cover and place", text: "Photograph the cover and pick room, shelf and compartment; both can be done later." }
    ],
    neu: { version: "2.9.0", datum: "26 Dec 2026", punkte: [
      "You can remove a friend again; after that they get nothing more from your collection",
      "Without connected friends, no excerpt of your collection goes online any more",
      "The backup now includes your own cover photos",
      "Similar titles are no longer mixed up, your own details no longer overwritten",
      "The new page “Your data” shows what the app looks up and when"
    ] },
    fragen: [
      { frage: "Does YourFilm cost anything?", antwort: "YourFilm is free for up to 40 copies. A “YourFilm Full” subscription for more is planned: €0.99 per four weeks (per month with Apple) or €9.99 per year. It is not set up in any store yet, so there is nothing to buy." },
      { frage: "Does it count films or discs?", antwort: "It counts copies, i.e. your items. If a subscription ends later, the first 40 copies stay visible; export and backup always work." },
      { frage: "Do I need an account or a key?", antwort: "No. Film data comes from Wikidata and Wikipedia without sign-up. A TMDb key is optional and stored only on the device." },
      { frage: "What if the barcode is not found?", antwort: "Not every code is in the product catalogue. The app then guides you through photos of front and back, or you enter the film by hand. The catalogue allows about 100 lookups per day, roughly eleven seconds apart; after that it continues the next day, while title search and manual entry still work." },
      { frage: "What of my collection leaves the device?", antwort: "Title, year, format, edition, age rating, genres, rating, watched, favourite, the online cover address and whether a copy is on loan — never purchase price, purchase date, location, notes or your own photos. The app sends this excerpt only if you have connected friends: over HTTPS via ntfy.sh or ntfy.envs.net, not end-to-end encrypted, together with a random ID of your app and your display name. The app also looks up the barcode at UPCitemdb, including when you open a film that lacks a price, and film titles at Wikidata, Wikipedia and the film catalogue Cinemeta, and with your own key at TMDb too." },
      { frage: "Which devices does YourFilm run on?", antwort: "Android phones and tablets from Android 7.0. An iPhone version for iOS 15.5 and later is prepared but not available yet. The app speaks German and English; it starts in German and can be switched in the settings. Light or dark follows the device." },
      { frage: "When will it be in the stores?", antwort: "YourFilm is in testing; the APK to try it out is here on this page. It is not yet on Google Play or the App Store; until then the scope may still change." }
    ],
    abschluss: { titel: "Your collection, neatly sorted.", text: "From barcode to shelf compartment.", stand: "In testing — not in any store yet and nothing to buy." }
  }
};
