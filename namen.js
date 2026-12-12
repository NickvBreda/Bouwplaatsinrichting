/* Nederlandse namen + categorie per 3D-model (gedeeld door index.html en docent.html) */
const NAMES = {
  'mesh-fence-run':['Bouwhek','Afzetting & hekwerk'],'hoarding-run':['Bouwschutting','Afzetting & hekwerk'],
  'crash-barrier-run':['Verkeersbarrier','Afzetting & hekwerk'],'traffic-cone':['Pion','Afzetting & hekwerk'],
  'arrow-board':['Pijlbord','Afzetting & hekwerk'],'temporary-traffic-light':['Tijdelijk verkeerslicht','Afzetting & hekwerk'],
  'walkway-tunnel':['Voetgangerstunnel','Afzetting & hekwerk'],
  'site-cabin':['Bouwkeet','Voorzieningen'],'portable-toilet':['Toilet','Voorzieningen'],'smoking-shelter':['Rookplek','Voorzieningen'],
  'wheel-wash':['Wielenwas','Voorzieningen'],'water-bowser':['Watertank','Voorzieningen'],'safety-sign-board':['Veiligheidsbord','Voorzieningen'],
  'lighting-tower':['Lichtmast','Voorzieningen'],'builders-skip':['Afvalcontainer','Voorzieningen'],
  'tower-crane-mast':['Torenkraan','Hijsen'],'mobile-crane':['Mobiele kraan','Hijsen'],'loading-gantry':['Laadbordes','Hijsen'],
  'tracked-excavator':['Rupsgraafmachine','Grondverzet'],'mini-excavator':['Minigraver','Grondverzet'],'backhoe-loader':['Graaflaadcombinatie','Grondverzet'],
  'wheeled-loader':['Wiellader','Grondverzet'],'skid-steer-loader':['Schranklader','Grondverzet'],'crawler-bulldozer':['Bulldozer','Grondverzet'],
  'site-dumper':['Dumper','Grondverzet'],'articulated-dump-truck':['Knikdumper','Grondverzet'],'trencher':['Sleuvengraver','Grondverzet'],
  'road-roller':['Wals','Grondverzet'],'compactor-plate':['Trilplaat','Grondverzet'],'spoil-heap':['Gronddepot','Grondverzet'],'trench-bay':['Sleuf','Grondverzet'],
  'concrete-mixer-truck':['Betonmixer','Voertuigen'],'concrete-pump':['Betonpomp','Voertuigen'],'flatbed-lorry':['Vrachtwagen','Voertuigen'],
  'telehandler':['Verreiker','Materieel'],'scissor-lift':['Schaarlift','Materieel'],'cherry-picker':['Hoogwerker','Materieel'],
  'site-generator':['Aggregaat','Materieel'],'air-compressor':['Compressor','Materieel'],'cement-mixer':['Betonmolen','Materieel'],'tool-chest':['Gereedschapskist','Materieel'],
  'scaffold-bay':['Steiger','Constructie'],'steel-frame-bay':['Staalframe','Constructie'],'metal-deck-plate':['Staalplaatvloer','Constructie'],
  'rc-core-section':['Betonkern','Constructie'],'formwork-wall-run':['Wandbekisting','Constructie'],
  'material-pallet':['Materiaalpallet','Materiaal & opslag'],'dumpy-bag':['Big bag','Materiaal & opslag'],'precast-concrete-stack':['Prefab beton','Materiaal & opslag'],
  'scaffold-material-stack':['Steigermateriaal','Materiaal & opslag'],'rebar-assembly':['Wapeningskorf','Materiaal & opslag'],
  'concrete-slab-tile':['Betonplaat 4×4','Ondergrond'],'hardcore-tile':['Puinverharding','Ondergrond'],'broken-road-tile':['Wegdek','Ondergrond'],
  'mud-rut-tile':['Modderspoor','Ondergrond'],'trench-plate':['Rijplaat','Ondergrond'],
  'site-manager':['Uitvoerder','Personen'],'surveyor':['Landmeter','Personen'],'crane-banksman':['Seingever','Personen'],
  'groundworker':['Grondwerker','Personen'],'steel-erector':['Staalmonteur','Personen'],
};
const CATS=['Afzetting & hekwerk','Voorzieningen','Hijsen','Grondverzet','Voertuigen','Materieel','Constructie','Materiaal & opslag','Ondergrond','Personen'];
const nameOf=t=>(NAMES[t]||[t])[0];
