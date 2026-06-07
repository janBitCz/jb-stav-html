# JB-STAV — statický web

Jednoduchý statický web pro stavební firmu JB-STAV (Liberecký kraj).
**Žádný build, žádný server, žádné `npm run dev`.** Otevři `index.html` přímo v prohlížeči (dvojklik nebo `open index.html`).

## Soubory

- `index.html` — celá struktura stránky (Hero, Služby, Proč my, Reference, Kontakt, Patička)
- `styles.css` — veškerý styl
- `script.js` — vykreslení dat (služby, reference), mobilní menu, plynulý scroll, validace a odeslání kontaktního formuláře

## Jak to funguje

- Obsah služeb a referencí je v `script.js` jako JS pole (`buildingServices`, `techServices`, `whyUsPoints`, `references`) — uprav přímo tam, žádný CMS.
- Ikony jsou inline SVG ve `script.js` (objekt `icons`), styl podobný lucide-react.
- Kontaktní formulář nemá backend — po validaci otevře e-mailového klienta s předvyplněnou zprávou (`mailto:`).

## Co dělat při úpravách

- Pro úpravu textu/sekcí edituj přímo `index.html`.
- Pro úpravu vzhledu edituj `styles.css` (žádný Tailwind, čisté CSS třídy).
- Pro úpravu seznamu služeb/referencí edituj pole v horní části `script.js`.

## Historie

Tento web vznikl jako náhrada za Next.js 16 verzi (ve složce `../jb-stav`), která měla extrémně pomalý dev start (8+ minut kvůli bugu Turbopacku s detekcí workspace rootu). Pro jednoduchý prezentační web bylo jednodušší přejít na čisté HTML/CSS/JS.
