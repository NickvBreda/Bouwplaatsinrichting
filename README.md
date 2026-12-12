# Bouwplaatsinrichting · Martinitorenstraat 2–18, Tilburg

Een 3D-oefening in de browser (ook met VR-bril) waarin studenten een bouwplaats inrichten.
De oefening speelt op een echte locatie: aan de Martinitorenstraat 2–18 in Tilburg worden 9 rijwoningen
vervangen door 6 twee-onder-een-kapwoningen met geschakelde garages.

- **Oefening voor studenten:** `index.html`
- **Docentenoverzicht (nakijken):** `docent.html`

Via GitHub Pages: `https://nickvbreda.github.io/Bouwplaatsinrichting/` en `…/docent.html`.

## Opdrachten

| Opdracht | Bouwfase | Waar gaat het om |
|---|---|---|
| 1 · Grondwerk en fundering | alleen funderingen | omheining, in-/uitrit met rijplaten en wielenwas, gronddepot op afstand van de ontgraving, grondverzet |
| 2 · Ruwbouw | casco in drie stadia | torenkraan met bereik over alle woningen, steigers, opslag, voorzieningen |
| 3 · Afbouw | woningen dicht | kraan weg, hoogwerkers en steigers, verreiker, gescheiden afval, verlichting |

Elke opdracht heeft een eigen checklist die tijdens het werken automatisch wordt gecontroleerd
(bijvoorbeeld afstanden, zones, de draaicirkel van de kraan en de dekking van de omheining),
en drie toelichtingsvragen die de student bij het inleveren beantwoordt.
Directe link naar een opdracht: `index.html#fundering`, `index.html#ruwbouw`, `index.html#afbouw`.

## Voor studenten

1. Open `index.html` en kies een opdracht (rechtsboven kun je altijd wisselen).
2. Sleep objecten uit het palet op de bouwplaats. Draaien met `R`/`Q`/`E`, dupliceren met `D`,
   hekwerk trekken met `F`, meten met `M`. Je werk wordt per opdracht bewaard in je browser.
3. Klik op **📤 Inleveren**, vul je naam, klas en toelichting in en download het `.json`-bestand.
   Lever dat bestand in via Brightspace.

**VR:** open de pagina in de browser van de VR-bril (bijv. Meta Quest Browser) en kies **🥽 VR**.
Je ziet de bouwplaats als maquette op tafelhoogte, of op ware grootte (knop X).

## Voor docenten

Open `docent.html` en sleep de ingeleverde `.json`-bestanden erin. Per student zie je het bovenaanzicht,
een perspectief, de automatische checklist en de toelichting. Je beoordeelt met de rubric
(veiligheid, logistiek, ruimtegebruik, onderbouwing; 1–4), schrijft feedback en krijgt een cijfervoorstel
(40% checklist + 60% rubric, zelf aan te passen). **Bekijk in 3D** opent de bouwplaats van de student.
Met **Cijferlijst (CSV)** download je alles voor Excel of Brightspace. De bestanden worden niet geüpload;
beoordelingen worden in de browser van de docent bewaard.

### Opdrachten en eisen aanpassen

Alles staat in [`opdrachten.js`](opdrachten.js): opdrachttekst, bouwfase per blok, de eisen (met uitleg van
alle regeltypes bovenin het bestand), de toelichtingsvragen en de rubric. Na het aanpassen en opslaan op GitHub
is de oefening binnen een minuut bijgewerkt.

## Bestanden

| Bestand | Inhoud |
|---|---|
| `index.html` | de oefening (3D, checklist, inleveren, VR) |
| `docent.html` | docentenoverzicht en beoordeling |
| `opdrachten.js` | opdrachten, eisen, vragen en rubric |
| `namen.js` | Nederlandse namen en categorieën van de 3D-modellen |
| `models/` | 3D-modellen van de bouwplaatskit (glTF, als JavaScript ingepakt) |
| `lib/` | three.js r128 (MIT-licentie) |

## GitHub Pages aanzetten

*Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, map `/ (root)` → Save.*
VR werkt alleen via https, en dat regelt GitHub Pages.

## Opmerkingen

- De ligging, maten en omgeving van de Martinitorenstraat zijn schematisch (niet uit kadaster/BGT).
- De 3D-modellen komen uit een construction-site kit; de huizen en de straat zijn eigen, eenvoudige modellen.
