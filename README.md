# Portfolio – Paul Louis Niecke

Persönliche Portfolio-Seite, entstanden im Modul Web Engineering (EWEB) an der Berner Fachhochschule. Umgesetzt mit reinem HTML, CSS und JavaScript, ohne Frameworks und ohne Build-Tools.

**Live:** https://pniecke.github.io/portfolio-page/

## Features

- **Projekte aus JSON:** Die Projektkarten werden per `fetch` aus `data/projects.json` geladen und mit JavaScript gerendert.
- **Skills-Chart:** Horizontales Balkendiagramm mit [Chart.js](https://www.chartjs.org/) (per CDN eingebunden), Daten aus `data/skills.json`, Farben aus den CSS Custom Properties.
- **Kontaktformular:** Validierung mit HTML-Attributen und deutschen Fehlermeldungen über `setCustomValidity`. Beim Absenden wird eine `mailto:`-Nachricht vorbereitet, da GitHub Pages kein Backend hat.
- **GitHub-API:** Zeigt die öffentlichen Repositories inklusive Sprachen. Die kombinierten Daten werden eine Stunde lang im `localStorage` zwischengespeichert, um das Abfragelimit der API zu schonen.
- **Responsive:** CSS Grid und Flexbox, auf Mobile wird alles einspaltig.

## Dateistruktur

```
portfolio-page/
├── index.html
├── css/
│   └── styles.css
├── data/
│   ├── projects.json
│   └── skills.json
└── js/
    ├── main.js        # importiert und startet die Module
    ├── projects.js    # Projektkarten
    ├── skills.js      # Skills-Chart
    ├── github.js      # GitHub-API mit Caching
    ├── contact.js     # Formularvalidierung
    ├── footer.js      # aktuelles Jahr im Footer
    └── utils.js       # gemeinsame Hilfsfunktionen
```

## Lokal starten

Die Seite braucht einen lokalen Webserver, weil `fetch` und ES-Module nicht funktionieren, wenn `index.html` direkt als Datei (`file://`) geöffnet wird.

```
python3 -m http.server
```

Danach http://localhost:8000 im Browser öffnen. Alternativ funktionieren auch die Browser-Vorschau von IntelliJ oder die Erweiterung Live Server in VS Code.
