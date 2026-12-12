/* =====================================================================
   BOUWPLAATS MARTINITORENSTRAAT — OPDRACHTEN EN EISEN (docent-instellingen)
   ---------------------------------------------------------------------
   Dit bestand wordt gelezen door de oefening (index.html) en door de
   docentpagina (docent.html). Pas hier opdrachten, eisen en de rubric aan.

   fases (per blok woningen, links → rechts):
     0 = fundering · 1 = casco begane grond · 2 = casco + kapconstructie
     3 = gevel en dak dicht (afbouw)

   Regeltypes (automatische controle):
     min            : van 'items' staan er minimaal 'aantal' op de bouwplaats
     max            : van 'items' staan er hooguit 'aantal' op de bouwplaats
     binnen         : elk object 'a' staat binnen 'afstand' m van een object uit 'b'
     buiten         : elk object 'a' staat minstens 'afstand' m van alle objecten uit 'b'
     zone           : minimaal 'aantal' (standaard 1) van 'items' staat in 'zone' [x0, z0, x1, z1]
     omheining      : 'dekking' % van de terreingrens is afgezet met 'items'
     binnenTerrein  : alles staat binnen het bouwterrein, behalve 'uitzonderingen'
     vrijWoningen   : niets staat in de bouwvlakken van de woningen, behalve 'uitzonderingen'
     buitenWoningen : 'items' staan minstens 'afstand' m van de bouwvlakken
     kraanbereik    : een torenkraan bereikt met zijn giek alle 6 woningen
   Afstanden worden gemeten tussen de randen van de objecten (bovenaanzicht).
   Coördinaten: x van links (-) naar rechts (+), z van de straat (-) naar achter (+).
   Het bouwterrein loopt van x -27,6 tot 27,6 en z -5 tot 28,5; de voorgevels staan op z 0.

   Objectnamen (items): zie de lijst NAMES in index.html, bijvoorbeeld
   'site-cabin' (bouwkeet), 'mesh-fence-run' (bouwhek), 'tower-crane-mast' (torenkraan).
   ===================================================================== */

const HEKKEN = ['mesh-fence-run', 'hoarding-run'];
const VERKEER = ['traffic-cone', 'arrow-board', 'temporary-traffic-light', 'crash-barrier-run'];
const PERSONEN = ['site-manager', 'surveyor', 'crane-banksman', 'groundworker', 'steel-erector'];
const MATERIAAL = ['material-pallet', 'dumpy-bag', 'precast-concrete-stack', 'scaffold-material-stack', 'rebar-assembly'];
const VOORKANT_TOEGANG = [-28, -8, 28, -1];   // strook langs de straat
const VOORKANT_UITRIT = [-28, -6, 28, 4];

window.BOUWPLAATS = {
  titel: 'Bouwplaats Martinitorenstraat 2–18',
  locatie: 'Martinitorenstraat 2–18, Tilburg',
  verbergen: [],               // objecttypen die niet in het palet verschijnen

  /* Beoordelingsrubric voor de docentpagina (score 1 t/m 4 per criterium) */
  rubric: [
    { id: 'veiligheid', naam: 'Veiligheid',
      niveaus: ['Gevaarlijke situaties (kruisend verkeer, geen afzetting)', 'Basisveiligheid, enkele risico\'s niet opgelost', 'Veilig ingericht, risico\'s grotendeels opgelost', 'Doordacht veilig: scheiding voetgangers/bouwverkeer, vluchtroutes, toezicht'] },
    { id: 'logistiek', naam: 'Logistiek en bereikbaarheid',
      niveaus: ['Aanvoer en opslag niet bereikbaar', 'Bereikbaar maar onhandig', 'Logische aanvoer, opslag en draaicirkels', 'Optimale routes, laad-/losplaats en opslag op de juiste plek'] },
    { id: 'efficientie', naam: 'Efficiënt ruimtegebruik',
      niveaus: ['Rommelig, veel loze ruimte of overvol', 'Redelijk, maar niet doordacht', 'Compact en overzichtelijk', 'Slim ingedeeld, rekening gehouden met volgende fases'] },
    { id: 'onderbouwing', naam: 'Onderbouwing',
      niveaus: ['Geen of onjuiste toelichting', 'Toelichting zonder argumenten', 'Keuzes met argumenten onderbouwd', 'Overtuigend onderbouwd met regelgeving/praktijk'] },
  ],

  opdrachten: [
    {
      id: 'fundering',
      titel: 'Opdracht 1 · Grondwerk en fundering',
      kort: 'Grondwerk',
      fases: [0, 0, 0],
      opdracht: 'De 9 rijwoningen aan de Martinitorenstraat 2–18 zijn gesloopt. Het terrein (± 55 × 33 m) is bouwrijp en de funderingen van de 6 twee-onder-een-kapwoningen worden gemaakt. Richt de bouwplaats in voor het grondwerk: omheining, een toegang met rijplaten en wielenwas aan de straat, een gronddepot op veilige afstand van de ontgraving, grondverzetmachines en de basisvoorzieningen voor het personeel. Houd de rijbaan vrij.',
      vragen: [
        'Waar ligt je in- en uitrit en waarom op die plek?',
        'Hoe voorkom je dat er modder en grond op de Martinitorenstraat komt?',
        'Waar ligt je gronddepot en hoe houd je rekening met de ontgraving en de buren?',
      ],
      regels: [
        { tekst: 'Zet de terreingrens af met bouwhekken of schutting (minimaal 90%; een opening voor de toegang mag)', type: 'omheining', items: HEKKEN, dekking: 90 },
        { tekst: 'Alles staat binnen het bouwterrein; de rijbaan blijft vrij (verkeersmaatregelen mogen erbuiten)', type: 'binnenTerrein', uitzonderingen: VERKEER.concat(HEKKEN) },
        { tekst: 'Leg rijplaten of verharding bij de in-/uitrit (minimaal 3)', type: 'zone', items: ['trench-plate', 'concrete-slab-tile', 'hardcore-tile'], zone: VOORKANT_UITRIT, aantal: 3 },
        { tekst: 'De wielenwasinstallatie staat bij de uitrit (voorzijde van het terrein)', type: 'zone', items: ['wheel-wash'], zone: VOORKANT_UITRIT },
        { tekst: 'Er staat een veiligheidsbord bij de toegang aan de straatzijde', type: 'zone', items: ['safety-sign-board'], zone: VOORKANT_TOEGANG },
        { tekst: 'Plaats een graafmachine (rups-, mini- of graaflaadcombinatie)', type: 'min', items: ['tracked-excavator', 'mini-excavator', 'backhoe-loader'], aantal: 1 },
        { tekst: 'Plaats materieel voor grondafvoer (dumper, knikdumper of wiellader)', type: 'min', items: ['site-dumper', 'articulated-dump-truck', 'wheeled-loader'], aantal: 1 },
        { tekst: 'Er is een gronddepot', type: 'min', items: ['spoil-heap'], aantal: 1 },
        { tekst: 'Het gronddepot ligt minstens 2 m van de bouwvlakken (talud van de ontgraving)', type: 'buitenWoningen', items: ['spoil-heap'], afstand: 2 },
        { tekst: 'Plaats minimaal één bouwkeet', type: 'min', items: ['site-cabin'], aantal: 1 },
        { tekst: 'Het toilet staat binnen 10 m van een bouwkeet', type: 'binnen', a: 'portable-toilet', b: ['site-cabin'], afstand: 10 },
        { tekst: 'Plaats een afvalcontainer', type: 'min', items: ['builders-skip'], aantal: 1 },
      ],
    },
    {
      id: 'ruwbouw',
      titel: 'Opdracht 2 · Ruwbouw',
      kort: 'Ruwbouw',
      fases: [2, 1, 0],
      opdracht: 'De ruwbouw is gestart. Woningen 1–2 staan casco met kapconstructie, 3–4 tot de eerste verdiepingsvloer, 5–6 hebben alleen de fundering. Richt de bouwplaats in voor de ruwbouw: kies een torenkraan die alle woningen bereikt, zet steigers langs de gevels, maak een opslagplaats voor materiaal en zorg voor de voorzieningen. Houd de rijbaan vrij en blijf met alles binnen de rode stippellijn, behalve met verkeersmaatregelen.',
      vragen: [
        'Waarom staat de torenkraan op deze plek? Denk aan bereik, fundering en de buren.',
        'Hoe komt materiaal van de vrachtwagen naar de opslag en daarna naar de woning?',
        'Welk veiligheidsrisico vond je het grootst en hoe heb je dat opgelost?',
      ],
      regels: [
        { tekst: 'Zet de terreingrens af met bouwhekken of schutting (minimaal 90%; een opening voor de toegang mag)', type: 'omheining', items: HEKKEN, dekking: 90 },
        { tekst: 'Alles staat binnen het bouwterrein. De rijbaan blijft vrij, behalve voor pionnen, pijlbord, verkeerslichten en barriers', type: 'binnenTerrein', uitzonderingen: VERKEER.concat(HEKKEN) },
        { tekst: 'De bouwvlakken van de 6 woningen en garages blijven vrij (steigers en personen mogen er wel staan)', type: 'vrijWoningen',
          uitzonderingen: ['scaffold-bay', 'formwork-wall-run', 'rebar-assembly'].concat(PERSONEN, HEKKEN) },
        { tekst: 'Plaats een torenkraan waarvan de giek alle 6 woningen bereikt', type: 'kraanbereik' },
        { tekst: 'Plaats minimaal één bouwkeet', type: 'min', items: ['site-cabin'], aantal: 1 },
        { tekst: 'Het toilet staat binnen 10 m van een bouwkeet', type: 'binnen', a: 'portable-toilet', b: ['site-cabin'], afstand: 10 },
        { tekst: 'Er staat een veiligheidsbord bij de toegang aan de straatzijde', type: 'zone', items: ['safety-sign-board'], zone: VOORKANT_TOEGANG },
        { tekst: 'De wielenwasinstallatie staat bij de uitrit (voorzijde van het terrein)', type: 'zone', items: ['wheel-wash'], zone: VOORKANT_UITRIT },
        { tekst: 'Er is een opslagplaats met minimaal 3 materiaalobjecten', type: 'min', items: MATERIAAL, aantal: 3 },
        { tekst: 'Plaats een afvalcontainer', type: 'min', items: ['builders-skip'], aantal: 1 },
        { tekst: 'Zet steigers langs de gevels (minimaal 6 steigerdelen)', type: 'min', items: ['scaffold-bay'], aantal: 6 },
        { tekst: 'De rookplek staat minstens 10 m van het aggregaat en de compressor', type: 'buiten', a: 'smoking-shelter', b: ['site-generator', 'air-compressor'], afstand: 10 },
      ],
    },
    {
      id: 'afbouw',
      titel: 'Opdracht 3 · Afbouw',
      kort: 'Afbouw',
      fases: [3, 3, 3],
      opdracht: 'Alle 6 woningen zijn wind- en waterdicht: gevels gemetseld, kozijnen en dakpannen erop. De torenkraan is afgebouwd. Richt de bouwplaats in voor de afbouw: hoogwerkers en steigers voor het gevelwerk, een verreiker voor materiaal, gescheiden afval en voldoende verlichting voor de wintermaanden. De bewoners van de buurwoningen moeten veilig langs de bouwplaats kunnen.',
      vragen: [
        'Hoe bereik je alle gevels zonder torenkraan?',
        'Hoe scheid je het afval en waar staan de containers?',
        'Wat verandert er in je inrichting ten opzichte van de ruwbouw, en waarom?',
      ],
      regels: [
        { tekst: 'Zet de terreingrens af met bouwhekken of schutting (minimaal 90%; een opening voor de toegang mag)', type: 'omheining', items: HEKKEN, dekking: 90 },
        { tekst: 'Alles staat binnen het bouwterrein; de rijbaan blijft vrij (verkeersmaatregelen mogen erbuiten)', type: 'binnenTerrein', uitzonderingen: VERKEER.concat(HEKKEN) },
        { tekst: 'De torenkraan is afgebouwd: er staat geen torenkraan meer', type: 'max', items: ['tower-crane-mast'], aantal: 0 },
        { tekst: 'De woningen zelf blijven vrij (steigers, hoogwerkers en personen mogen ertegenaan staan)', type: 'vrijWoningen',
          uitzonderingen: ['scaffold-bay', 'cherry-picker', 'scissor-lift'].concat(PERSONEN, HEKKEN) },
        { tekst: 'Plaats minimaal 2 hoogwerkers of schaarliften voor het gevelwerk', type: 'min', items: ['cherry-picker', 'scissor-lift'], aantal: 2 },
        { tekst: 'Zet steigers langs de gevels (minimaal 12 steigerdelen)', type: 'min', items: ['scaffold-bay'], aantal: 12 },
        { tekst: 'Plaats een verreiker voor het materiaaltransport', type: 'min', items: ['telehandler'], aantal: 1 },
        { tekst: 'Er is een opslagplaats met minimaal 4 materiaalobjecten', type: 'min', items: MATERIAAL, aantal: 4 },
        { tekst: 'Scheid het afval: minimaal 2 afvalcontainers', type: 'min', items: ['builders-skip'], aantal: 2 },
        { tekst: 'Zorg voor verlichting: minimaal 2 lichtmasten', type: 'min', items: ['lighting-tower'], aantal: 2 },
        { tekst: 'Plaats minimaal één bouwkeet', type: 'min', items: ['site-cabin'], aantal: 1 },
        { tekst: 'Het toilet staat binnen 10 m van een bouwkeet', type: 'binnen', a: 'portable-toilet', b: ['site-cabin'], afstand: 10 },
        { tekst: 'Er staat een veiligheidsbord bij de toegang aan de straatzijde', type: 'zone', items: ['safety-sign-board'], zone: VOORKANT_TOEGANG },
      ],
    },
  ],
};
