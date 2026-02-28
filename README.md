# D&D 2024 Character Sheet

Modulaire character sheet voor D&D 5e (2024 Player's Handbook).

## Bestandsstructuur

```
/
├── index.html          — HTML structuur + tabs (geen inline CSS/JS meer)
├── css/
│   └── style.css       — Alle styling (thema-variabelen, componenten, responsive)
├── js/
│   ├── data.js         — State-object + alle 2024 PHB data (klassen, species, features)
│   ├── logic.js        — Berekeningen (ability modifiers, proficiency bonus, skill mods)
│   ├── render.js       — Alle render-functies (UI updaten op basis van state)
│   ├── settings.js     — Thema, multi-karakter beheer, tabs
│   └── storage.js      — Opslaan/laden (localStorage + JSON export/import)
└── data/               — (leeg, klaar voor stap 2: spells.json, classes.json)
```

## Hoe te gebruiken

Open `index.html` in een browser. Werkt volledig offline.

> ⚠️ Door browser-beveiligingsregels (CORS) werkt `fetch()` alleen wanneer je
> de bestanden via een lokale server serveert, niet via `file://`. Gebruik bijv.:
> ```
> npx serve .
> ```
> of de Live Server extensie in VS Code.

## Volgende stappen (Stap 2)

- `data/spells.json` — Spellenlijst laden i.p.v. handmatig invoeren
- `data/classes.json` — Klasse-data (spell slots, hit dice) data-driven maken
- `data/config.json` — Configuratie welke klassen/opties actief zijn

