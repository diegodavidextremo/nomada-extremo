/* Live 7-language layer (es, en, fr, de, it, pt, nl) for scales, converters, marine widget, deck & 14 guide summaries */
(() => {
  'use strict';

  const getLang = () => {
    const raw = (document.documentElement.lang || localStorage.getItem('noext-lang') || 'es').slice(0, 2).toLowerCase();
    return ['es', 'en', 'fr', 'de', 'it', 'pt', 'nl'].includes(raw) ? raw : 'es';
  };

  const UI = {
    es: {
      summaryLabel: '',
      tabs: { ferrata: 'Vía ferrata (K1–K6)', beaufort: 'Viento y mar (Beaufort)', douglas: 'Estado de la mar (Douglas)', nubes: 'Nubes (Atlas)', escalada: 'Escalada deportiva', barrancos: 'Barrancos (v / a / I–VI)' },
      periodTitle: '¿Por qué importa el periodo de ola (s)?',
      periodBody: 'Una ola de <strong>0,8 m con 4 s</strong> de periodo es mar picada y muy incómoda para kayak o SUP; en cambio, <strong>0,8 m con 10 s</strong> es mar tendida, mucho más noble y predecible. Revisa siempre <em>altura + periodo + dirección</em> juntos.',
      bftHighTitle: 'Beaufort F7–F12 (fuera de rango recreativo):',
      bftHighBody: 'F7 Frescachón (50–61 km/h · 28–33 kt) · F8 Temporal (62–74 km/h · 34–40 kt) · F9 Temporal fuerte (75–88 km/h · 41–47 kt) · F10 Temporal duro (89–102 km/h · 48–55 kt) · F11 Temporal muy duro (103–117 km/h · 56–63 kt) · F12 Huracán (≥118 km/h · ≥64 kt). Suspender toda actividad de costa, montaña expuesta o aire.',
      windTitle: 'Conversor de viento · Wind Converter',
      windDesc: 'Escribe en cualquier casilla para convertir al instante entre unidades.',
      lenTitle: 'Conversor de altura y distancia · Length Converter',
      lenDesc: 'Útil para olas, desniveles, cuerdas y visitantes internacionales.',
      units: { kt: 'nudos (kt)', m: 'metros (m)', ft: 'pies (ft)', in: 'pulgadas (in)' },
      marineLabels: ['Altura de ola', 'Periodo · Dir.', 'Viento actual', 'Agua / Aire'],
      statuses: { ok: 'Favorable', mid: 'Precaución', no: 'Aplazar' },
      acts: ['Kayak/SUP', 'Snorkel', 'Vuelo', 'Senderismo'],
      deckBtn: 'Modo presentación (5 slides)',
      deckPrev: '← Anterior',
      deckNext: 'Siguiente →'
    },
    en: {
      summaryLabel: 'English Quick Summary',
      tabs: { ferrata: 'Via ferrata (K1–K6)', beaufort: 'Wind & sea (Beaufort)', douglas: 'Sea state (Douglas)', nubes: 'Clouds (Atlas)', escalada: 'Sport climbing', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Why does wave period (s) matter?',
      periodBody: 'A <strong>0.8 m wave at 4 s</strong> period feels choppy and tiring in a kayak or SUP; <strong>0.8 m at 10 s</strong> is a much smoother, longer swell. Always check <em>height + period + direction</em> together.',
      bftHighTitle: 'Beaufort F7–F12 (above recreational range):',
      bftHighBody: 'F7 Near gale (50–61 km/h · 28–33 kt) · F8 Gale (62–74 km/h · 34–40 kt) · F9 Strong gale (75–88 km/h · 41–47 kt) · F10 Storm (89–102 km/h · 48–55 kt) · F11 Violent storm (103–117 km/h · 56–63 kt) · F12 Hurricane (≥118 km/h · ≥64 kt). Cancel all coastal, exposed mountain or air activities.',
      windTitle: 'Wind Converter',
      windDesc: 'Type into any box to convert instantly between units.',
      lenTitle: 'Height & Distance Converter',
      lenDesc: 'Handy for waves, elevation, ropes and international visitors.',
      units: { kt: 'knots (kt)', m: 'meters (m)', ft: 'feet (ft)', in: 'inches (in)' },
      marineLabels: ['Wave height', 'Period · Dir.', 'Current wind', 'Sea / Air'],
      statuses: { ok: 'Favorable', mid: 'Caution', no: 'Postpone' },
      acts: ['Kayak/SUP', 'Snorkel', 'Flight', 'Hiking'],
      deckBtn: 'Presentation mode (5 slides)',
      deckPrev: '← Previous',
      deckNext: 'Next →'
    },
    fr: {
      summaryLabel: 'Résumé rapide en français',
      tabs: { ferrata: 'Via ferrata (K1–K6)', beaufort: 'Vent et mer (Beaufort)', douglas: 'État de la mer (Douglas)', nubes: 'Nuages (Atlas)', escalada: 'Escalade sportive', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Pourquoi la période des vagues (s) compte-t-elle ?',
      periodBody: 'Une vague de <strong>0,8 m à 4 s</strong> est hachée et inconfortable en kayak ou SUP ; à <strong>10 s</strong>, c’est une houle plus longue et plus douce. Vérifiez toujours <em>hauteur + période + direction</em>.',
      bftHighTitle: 'Beaufort F7–F12 (hors usage récréatif) :',
      bftHighBody: 'F7 Grand frais (50–61 km/h · 28–33 kt) · F8 Coup de vent (62–74 km/h) · F9 Fort coup de vent (75–88 km/h) · F10 Tempête (89–102 km/h) · F11 Violente tempête (103–117 km/h) · F12 Ouragan (≥118 km/h). Annulez toute sortie côte, montagne ou air.',
      windTitle: 'Convertisseur de vent',
      windDesc: 'Saisissez une valeur pour convertir instantanément.',
      lenTitle: 'Convertisseur hauteur et distance',
      lenDesc: 'Pratique pour les vagues, dénivelés, cordes et visiteurs étrangers.',
      units: { kt: 'nœuds (kt)', m: 'mètres (m)', ft: 'pieds (ft)', in: 'pouces (in)' },
      marineLabels: ['Hauteur de vague', 'Période · Dir.', 'Vent actuel', 'Mer / Air'],
      statuses: { ok: 'Favorable', mid: 'Prudence', no: 'Reporter' },
      acts: ['Kayak/SUP', 'Snorkel', 'Vol', 'Randonnée'],
      deckBtn: 'Mode présentation (5 slides)',
      deckPrev: '← Précédent',
      deckNext: 'Suivant →'
    },
    de: {
      summaryLabel: 'Kurzzusammenfassung auf Deutsch',
      tabs: { ferrata: 'Klettersteig (K1–K6)', beaufort: 'Wind & See (Beaufort)', douglas: 'Seegang (Douglas)', nubes: 'Wolken (Atlas)', escalada: 'Sportklettern', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Warum ist die Wellenperiode (s) wichtig?',
      periodBody: 'Eine <strong>0,8-m-Welle bei 4 s</strong> ist kabbelig und anstrengend für Kajak/SUP; bei <strong>10 s</strong> rollt sie viel ruhiger. Prüfen Sie immer <em>Höhe + Periode + Richtung</em>.',
      bftHighTitle: 'Beaufort F7–F12 (außerhalb des Freizeitbereichs):',
      bftHighBody: 'F7 Steifer Wind (50–61 km/h · 28–33 kt) · F8 Stürmischer Wind (62–74 km/h) · F9 Sturm (75–88 km/h) · F10 Schwerer Sturm (89–102 km/h) · F11 Orkanartiger Sturm (103–117 km/h) · F12 Orkan (≥118 km/h). Alle Touren absagen.',
      windTitle: 'Wind-Umrechner',
      windDesc: 'In beliebiges Feld tippen, um sofort umzurechnen.',
      lenTitle: 'Höhen- & Distanz-Umrechner',
      lenDesc: 'Nützlich für Wellenhöhen, Höhenmeter, Seile und Gäste.',
      units: { kt: 'Knoten (kt)', m: 'Meter (m)', ft: 'Fuß (ft)', in: 'Zoll (in)' },
      marineLabels: ['Wellenhöhe', 'Periode · Rich.', 'Aktueller Wind', 'Wasser / Luft'],
      statuses: { ok: 'Günstig', mid: 'Vorsicht', no: 'Verschieben' },
      acts: ['Kajak/SUP', 'Schnorcheln', 'Flug', 'Wandern'],
      deckBtn: 'Präsentationsmodus (5 Folien)',
      deckPrev: '← Zurück',
      deckNext: 'Weiter →'
    },
    it: {
      summaryLabel: 'Riepilogo rapido in italiano',
      tabs: { ferrata: 'Via ferrata (K1–K6)', beaufort: 'Vento e mare (Beaufort)', douglas: 'Stato del mare (Douglas)', nubes: 'Nuvole (Atlante)', escalada: 'Arrampicata sportiva', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Perché conta il periodo dell’onda (s)?',
      periodBody: 'Un’onda di <strong>0,8 m con 4 s</strong> è ripida e faticosa in kayak o SUP; con <strong>10 s</strong> è un’onda lunga e molto più regolare. Controlla sempre <em>altezza + periodo + direzione</em>.',
      bftHighTitle: 'Beaufort F7–F12 (fuori uso ricreativo):',
      bftHighBody: 'F7 Vento forte (50–61 km/h · 28–33 kt) · F8 Burrasca (62–74 km/h) · F9 Burrasca forte (75–88 km/h) · F10 Tempesta (89–102 km/h) · F11 Tempesta violenta (103–117 km/h) · F12 Uragano (≥118 km/h). Sospendere ogni uscita.',
      windTitle: 'Convertitore di vento',
      windDesc: 'Inserisci un valore per convertire all’istante.',
      lenTitle: 'Convertitore altezza e distanza',
      lenDesc: 'Utile per onde, dislivelli, corde e visitatori stranieri.',
      units: { kt: 'nodi (kt)', m: 'metri (m)', ft: 'piedi (ft)', in: 'pollici (in)' },
      marineLabels: ['Altezza onda', 'Periodo · Dir.', 'Vento attuale', 'Acqua / Aria'],
      statuses: { ok: 'Favorevole', mid: 'Cautela', no: 'Rimandare' },
      acts: ['Kayak/SUP', 'Snorkel', 'Volo', 'Trekking'],
      deckBtn: 'Modalità presentazione (5 slide)',
      deckPrev: '← Precedente',
      deckNext: 'Avanti →'
    },
    pt: {
      summaryLabel: 'Resumo rápido em português',
      tabs: { ferrata: 'Via ferrata (K1–K6)', beaufort: 'Vento e mar (Beaufort)', douglas: 'Estado do mar (Douglas)', nubes: 'Nuvens (Atlas)', escalada: 'Escalada desportiva', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Porque importa o período da onda (s)?',
      periodBody: 'Uma onda de <strong>0,8 m com 4 s</strong> é picada e desconfortável em caiaque ou SUP; com <strong>10 s</strong> é ondulação longa e muito mais estável. Verifica sempre <em>altura + período + direção</em>.',
      bftHighTitle: 'Beaufort F7–F12 (fora de gama recreativa):',
      bftHighBody: 'F7 Vento forte (50–61 km/h · 28–33 kt) · F8 Vento muito forte (62–74 km/h) · F9 Tempestade (75–88 km/h) · F10 Temporal (89–102 km/h) · F11 Temporal violento (103–117 km/h) · F12 Furacão (≥118 km/h). Cancelar toda a atividade.',
      windTitle: 'Conversor de vento',
      windDesc: 'Escreve em qualquer campo para converter de imediato.',
      lenTitle: 'Conversor de altura e distância',
      lenDesc: 'Útil para ondas, desníveis, cordas e visitantes internacionais.',
      units: { kt: 'nós (kt)', m: 'metros (m)', ft: 'pés (ft)', in: 'polegadas (in)' },
      marineLabels: ['Altura de onda', 'Período · Dir.', 'Vento atual', 'Água / Ar'],
      statuses: { ok: 'Favorável', mid: 'Precaução', no: 'Adiar' },
      acts: ['Caiaque/SUP', 'Snorkel', 'Voo', 'Caminhada'],
      deckBtn: 'Modo apresentação (5 slides)',
      deckPrev: '← Anterior',
      deckNext: 'Seguinte →'
    },
    nl: {
      summaryLabel: 'Korte samenvatting in het Nederlands',
      tabs: { ferrata: 'Klettersteig (K1–K6)', beaufort: 'Wind & zee (Beaufort)', douglas: 'Zeegang (Douglas)', nubes: 'Wolken (Atlas)', escalada: 'Sportklimmen', barrancos: 'Canyoning (v / a / I–VI)' },
      periodTitle: 'Waarom is de golfperiode (s) belangrijk?',
      periodBody: 'Een golf van <strong>0,8 m met 4 s</strong> is kort en onrustig voor kajak of SUP; met <strong>10 s</strong> is de deining langer en veel rustiger. Controleer altijd <em>hoogte + periode + richting</em>.',
      bftHighTitle: 'Beaufort F7–F12 (buiten recreatief bereik):',
      bftHighBody: 'F7 Harde wind (50–61 km/h · 28–33 kt) · F8 Stormachtig (62–74 km/h) · F9 Storm (75–88 km/h) · F10 Zware storm (89–102 km/h) · F11 Zeer zware storm (103–117 km/h) · F12 Orkaan (≥118 km/h). Alle activiteiten annuleren.',
      windTitle: 'Windomrekenaar',
      windDesc: 'Typ in een vakje om direct om te rekenen.',
      lenTitle: 'Hoogte- & afstandsomrekenaar',
      lenDesc: 'Handig voor golven, hoogtemeters, touwen en internationale bezoekers.',
      units: { kt: 'knopen (kt)', m: 'meter (m)', ft: 'voet (ft)', in: 'inch (in)' },
      marineLabels: ['Golfhoogte', 'Periode · Rich.', 'Huidige wind', 'Water / Lucht'],
      statuses: { ok: 'Gunstig', mid: 'Voorzichtig', no: 'Uitstellen' },
      acts: ['Kajak/SUP', 'Snorkelen', 'Vlucht', 'Wandelen'],
      deckBtn: 'Presentatiemodus (5 slides)',
      deckPrev: '← Vorige',
      deckNext: 'Volgende →'
    }
  };

  // Concise localized summaries for ALL 14 guides (8 editorial + 6 new blog guides)
  const SUMMARIES = {
    'articulo-material-barranquismo.html': {
      en: 'Essential canyoning gear explained: helmet, abrasion-resistant harness, canyon descender, lanyards, semi-static rope, wetsuit, drainage backpack and dry barrel.',
      fr: 'Équipement essentiel de canyoning : casque, baudrier renforcé, descendeur, longes, corde semi-statique, combinaison néoprène, sac de drainage et bidon étanche.',
      de: 'Wichtige Canyoning-Ausrüstung: Helm, abriebfester Gurt, Abseilgerät, Verbindungsmittel, halbstatisches Seil, Neoprenanzug, Rucksack und wasserdichte Tonne.',
      it: 'Attrezzatura essenziale per canyoning: casco, imbrago rinforzato, discensore, longe, corda semistatica, muta, zaino forato e bidone stagno.',
      pt: 'Equipamento essencial de canyoning: capacete, arnês reforçado, descensor, cabos, corda semiestática, fato de neopreno, mochila de drenagem e bidão estanque.',
      nl: 'Essentiële canyoning-uitrusting: helm, slijtvast harnas, afdaalapparaat, leeflijnen, semi-statisch touw, wetsuit, afwaterende rugzak en waterdichte ton.'
    },
    'articulo-destinos-barranquismo.html': {
      en: 'Selected Spanish canyons grouped by difficulty and water presence—from beginner aquatic routes (Formiga, Peonera) to advanced and dry gorges.',
      fr: 'Canyons espagnols classés par niveau et présence d’eau : initiation (Formiga, Peonera), intermédiaire (Río Verde, Balcés), avancé et secs.',
      de: 'Ausgewählte spanische Schluchten nach Schwierigkeit und Wasserführung: Einstieg (Formiga, Peonera), Mittelstufe, Fortgeschrittene und trockene Schluchten.',
      it: 'Canyon spagnoli per livello e portata d’acqua: iniziazione (Formiga, Peonera), intermedi (Río Verde, Balcés), avanzati e secchi.',
      pt: 'Barrancos espanhóis agrupados por nível e caudal: iniciação (Formiga, Peonera), intermédio (Río Verde, Balcés), avançado e secos.',
      nl: 'Spaanse canyons ingedeeld op niveau en waterstand: beginners (Formiga, Peonera), gevorderd en droge kloven.'
    },
    'articulo-material-escalada.html': {
      en: 'Core sport climbing equipment: adjustable harness, lightweight helmet, climbing shoes, dynamic rope, GRIGRI belay device, locking carabiners and quickdraws.',
      fr: 'Matériel d’escalade sportive : baudrier réglable, casque léger, chaussons, corde dynamique, assureur GRIGRI, mousquetons à verrouillage et dégaines.',
      de: 'Sportkletter-Grundausrüstung: verstellbarer Gurt, leichter Helm, Kletterschuhe, dynamisches Seil, Sicherungsgerät (GRIGRI), Schraubkarabiner und Expressen.',
      it: 'Attrezzatura da arrampicata sportiva: imbrago regolabile, casco leggero, scarpette, corda dinamica, assicuratore GRIGRI, moschettoni e rinvii.',
      pt: 'Equipamento de escalada desportiva: arnês regulável, capacete leve, pés-de-gato, corda dinâmica, GRIGRI, mosquetões e fitas expressas.',
      nl: 'Sportklimuitrusting: verstelbaar harnas, lichte helm, klimschoenen, dynamisch touw, GRIGRI-zekerapparaat, schroefkarabiners en setjes.'
    },
    'articulo-destinos-escalada.html': {
      en: 'Notable Spanish sport climbing crags ordered by profile—from beginner walls (Cazorla, El Chorro) to renowned schools (Siurana, Margalef, Rodellar).',
      fr: 'Écoles d’escalade espagnoles par profil : initiation (Cazorla, El Chorro) et sites majeurs (Siurana, Margalef, Rodellar).',
      de: 'Spanische Klettergebiete nach Profil: Einsteigerwände (Cazorla, El Chorro) bis zu Klassikern (Siurana, Margalef, Rodellar).',
      it: 'Falesie spagnole per profilo: iniziazione (Cazorla, El Chorro) e grandi scuole (Siurana, Margalef, Rodellar).',
      pt: 'Escolas de escalada em Espanha por perfil: iniciação (Cazorla, El Chorro) e setores de referência (Siurana, Margalef, Rodellar).',
      nl: 'Spaanse klimgebieden per niveau: beginners (Cazorla, El Chorro) tot topgebieden (Siurana, Margalef, Rodellar).'
    },
    'articulo-material-espeleologia.html': {
      en: 'Caving essentials: helmet with primary and backup lights, protective suit, gloves, knee pads, vertical SRT kit (STOP, ASCENSION, CROLL) and cave care.',
      fr: 'Matériel de spéléologie : casque avec lampe principale et secours, combinaison, gants, genouillères et kit vertical (STOP, ASCENSION, CROLL).',
      de: 'Höhlenausrüstung: Helm mit Haupt- und Ersatzlampe, Schutzanzug, Handschuhe, Knieschoner und Vertikalset (STOP, ASCENSION, CROLL).',
      it: 'Attrezzatura da speleologia: casco con luce principale e di riserva, tuta, guanti, ginocchiere e kit verticale (STOP, ASCENSION, CROLL).',
      pt: 'Equipamento de espeleologia: capacete com luz principal e reserva, fato, luvas, joelheiras e kit vertical (STOP, ASCENSION, CROLL).',
      nl: 'Speleologie-uitrusting: helm met hoofd- en reservelamp, overall, handschoenen, kniebeschermers en verticaal klim/afdaalmateriaal.'
    },
    'articulo-destinos-espeleologia.html': {
      en: 'Spanish caves organized by visit format—show caves (Nerja, El Soplao), active speleotourism (Cueva del Puerto) and adventure traverses (Valporquero, La Leze).',
      fr: 'Grottes espagnoles par format : visite touristique (Nerja, El Soplao), spéléotourisme (Cueva del Puerto) et aventure (Valporquero, La Leze).',
      de: 'Spanische Höhlen nach Format: Schauhöhlen (Nerja, El Soplao), Speläotourismus (Cueva del Puerto) und Abenteuertouren (Valporquero, La Leze).',
      it: 'Grotte spagnole per formato: turistiche (Nerja, El Soplao), speleoturismo (Cueva del Puerto) e avventura (Valporquero, La Leze).',
      pt: 'Grutas espanholas por formato: turísticas (Nerja, El Soplao), espeleoturismo (Cueva del Puerto) e aventura (Valporquero, La Leze).',
      nl: 'Spaanse grotten per bezoekvorm: toeristische grotten (Nerja, El Soplao), speleotoerisme en avontuurlijke tochten.'
    },
    'articulo-material-via-ferrata.html': {
      en: 'Via ferrata kit: energy-absorbing lanyard set, climbing harness, helmet, fingerless gloves, approach shoes and compact backpack.',
      fr: 'Kit via ferrata : longe à absorbeur d’énergie, baudrier, casque, gants, chaussures d’approche et petit sac à dos.',
      de: 'Klettersteig-Set: Falldämpfer-Set, Klettergurt, Helm, Handschuhe, Zustiegsschuhe und kompakter Rucksack.',
      it: 'Kit da via ferrata: set con dissipatore di energia, imbrago, casco, guanti, scarpe da avvicinamento e zaino compatto.',
      pt: 'Kit de via ferrata: dissipador de energia, arnês, capacete, luvas, calçado de aproximação e mochila compacta.',
      nl: 'Klettersteig-set: valdemperset, klimgordel, helm, handschoenen, approachschoenen en compacte rugzak.'
    },
    'articulo-destinos-via-ferrata.html': {
      en: 'Twelve Spanish via ferratas covering two routes per Hüsler grade from K1 to K6, with representative color photographs.',
      fr: 'Douze vias ferratas en Espagne couvrant deux exemples par cotation Hüsler, de K1 à K6.',
      de: 'Zwölf spanische Klettersteige mit je zwei Beispielen pro Hüsler-Grad von K1 bis K6.',
      it: 'Dodici vie ferrate in Spagna con due esempi per ogni grado Hüsler da K1 a K6.',
      pt: 'Doze vias ferratas em Espanha com dois exemplos por grau Hüsler, de K1 a K6.',
      nl: 'Twaalf Spaanse klettersteigen met twee voorbeelden per Hüsler-graad van K1 tot K6.'
    },
    'articulo-primera-actividad.html': {
      en: 'Practical guide to choosing your first outdoor adventure based on environment (water, land, rock, air), fitness, fear of heights, season and what is included.',
      fr: 'Guide pratique pour choisir votre première activité outdoor selon le milieu, la forme physique, le vertige, la saison et le matériel inclus.',
      de: 'Praxisleitfaden für die erste Outdoor-Aktivität nach Umgebung, Fitness, Höhenangst, Saison und inbegriffener Ausrüstung.',
      it: 'Guida pratica per scegliere la prima attività outdoor in base a ambiente, allenamento, vertigini, stagione e dotazioni incluse.',
      pt: 'Guia prático para escolher a primeira atividade outdoor segundo ambiente, condição física, vertigem, época e material incluído.',
      nl: 'Praktische gids voor je eerste outdoor-activiteit op basis van omgeving, conditie, hoogtevrees, seizoen en inbegrepen materiaal.'
    },
    'articulo-cabo-cope.html': {
      en: 'Packing checklist for a Cabo Cope coastal hike: grippy shoes, layers, windbreaker, 1.5–2 L water, high-SPF sun protection and downloadable A4 field sheet.',
      fr: 'Check-list pour une randonnée à Cabo Cope : chaussures adhérentes, coupe-vent, 1,5 à 2 L d’eau, protection solaire et fiche terrain A4.',
      de: 'Packliste für eine Küstenwanderung am Cabo Cope: griffige Schuhe, Windjacke, 1,5–2 L Wasser, Sonnenschutz und druckbares A4-Feldblatt.',
      it: 'Checklist per un’escursione a Cabo Cope: scarpe con grip, giacca antivento, 1,5–2 L d’acqua, protezione solare e scheda A4.',
      pt: 'Checklist para uma caminhada em Cabo Cope: calçado aderente, corta-vento, 1,5–2 L de água, protetor solar e ficha A4.',
      nl: 'Paklijst voor een kustwandeling bij Cabo Cope: gripvolle schoenen, windjack, 1,5–2 L water, zonnebescherming en A4-veldkaart.'
    },
    'articulo-kayak-sup-coasteering.html': {
      en: 'Clear comparison between sea kayaking (distance & coves), paddleboarding/SUP (calm water & balance) and coasteering (rock scrambling & coastal adventure).',
      fr: 'Comparatif clair entre kayak de mer (distance et criques), paddle/SUP (eau calme et équilibre) et coasteering (rochers et aventure côtière).',
      de: 'Klarer Vergleich zwischen Seekajak (Distanz & Buchten), SUP (ruhiges Wasser & Balance) und Coasteering (Felsen & Küstenabenteuer).',
      it: 'Confronto chiaro tra kayak da mare (distanza e cale), SUP (acqua piatta ed equilibrio) e coasteering (rocce e avventura costiera).',
      pt: 'Comparativo claro entre caiaque de mar (distância e enseadas), SUP (água calma e equilíbrio) e coasteering (rocha e aventura costeira).',
      nl: 'Duidelijk overzicht van zeekajak (afstand en baaien), SUP (vlak water en balans) en coasteering (rotsen en kustavontuur).'
    },
    'articulo-preparar-via-ferrata.html': {
      en: 'How to prepare for a via ferrata: pick K1–K2 first, check helmet, harness, energy-absorbing lanyard and gloves, and clip carabiners one at a time.',
      fr: 'Comment préparer une via ferrata : choisir K1–K2, vérifier casque, baudrier, longe à absorbeur et gants, et mousquetonner un par un.',
      de: 'So bereitest du einen Klettersteig vor: mit K1–K2 starten, Helm, Gurt, Falldämpfer und Handschuhe prüfen, Karabiner einzeln umhängen.',
      it: 'Come prepararsi per una via ferrata: partire da K1–K2, verificare casco, imbrago, dissipatore e guanti, e moschettonare uno alla volta.',
      pt: 'Como preparar uma via ferrata: começar em K1–K2, rever capacete, arnês, dissipador e luvas, e passar os mosquetões um de cada vez.',
      nl: 'Zo bereid je een klettersteig voor: begin met K1–K2, check helm, harnas, valdemper en handschoenen, en klik karabiners één voor één om.'
    },
    'articulo-briefing-seguridad.html': {
      en: 'The 6 essentials of an outdoor safety briefing: route & weather, gear cross-check, signals, local hazards, environmental rules and cancellation criteria.',
      fr: 'Les 6 points d’un briefing de sécurité : itinéraire et météo, vérification du matériel, signaux, risques locaux, respect du milieu et critères d’annulation.',
      de: 'Die 6 Punkte eines Sicherheitsbriefings: Route & Wetter, Ausrüstungscheck, Signale, lokale Risiken, Umweltschutz und Abbruchkriterien.',
      it: 'I 6 punti di un briefing di sicurezza: percorso e meteo, controllo attrezzatura, segnali, rischi locali, ambiente e criteri di annullamento.',
      pt: 'Os 6 pontos de um briefing de segurança: percurso e meteo, verificação do material, sinais, riscos locais, ambiente e critérios de cancelamento.',
      nl: 'De 6 kernpunten van een veiligheidsbriefing: route & weer, materiaalcheck, signalen, lokale risico’s, natuurregels en annuleringsregels.'
    },
    'articulo-viento-mar-aire.html': {
      en: 'Why wind rules sea and air outings: always plan around peak gusts, check offshore vs onshore direction, and combine wave height with wave period (s).',
      fr: 'Pourquoi le vent commande en mer et dans les airs : anticiper les rafales maximales, le sens terre/mer et associer hauteur et période de vague.',
      de: 'Warum Wind Meer und Luft bestimmt: immer Böen statt Mittelwert prüfen, ab-/auflandigen Wind beachten und Wellenhöhe mit Periode kombinieren.',
      it: 'Perché il vento comanda in mare e in aria: valutare sempre le raffiche, la direzione terra/mare e combinare altezza e periodo dell’onda.',
      pt: 'Porque o vento manda no mar e no ar: planear sempre pelas rajadas, avaliar vento de terra/mar e juntar altura e período da onda.',
      nl: 'Waarom wind zee en lucht bepaalt: kijk altijd naar windstoten, aflandig/aanlandig effect en combineer golfhoogte met golfperiode.'
    }
  };

  function apply() {
    const lang = getLang();
    const copy = UI[lang] || UI.es;

    // 1. Update localized quick summary on ALL 14 guides
    const page = location.pathname.split('/').pop() || '';
    const sumMap = SUMMARIES[page];
    if (sumMap) {
      let box = document.querySelector('.editorial-en-summary');
      const text = lang === 'es' ? '' : (sumMap[lang] || sumMap.en);
      if (!text) {
        if (box) box.remove();
      } else {
        if (!box) {
          const anchor = document.querySelector('.editorial-head') || document.querySelector('main .divisor');
          if (anchor) {
            box = document.createElement('aside');
            box.className = 'editorial-en-summary';
            box.setAttribute('translate', 'no');
            anchor.insertAdjacentElement('afterend', box);
          }
        }
        if (box) {
          box.lang = lang;
          box.innerHTML = `<strong>${copy.summaryLabel}</strong>${text}`;
        }
      }
    }

    // 2. Technical scales tab labels
    document.querySelectorAll('.scales-tabs button[data-scale]').forEach(btn => {
      const k = btn.dataset.scale;
      if (copy.tabs[k]) btn.textContent = copy.tabs[k];
    });

    // 3. Wave period & Beaufort F7-F12 notes
    const notes = document.querySelectorAll('.scales-extra .scales-note');
    if (notes[0]) notes[0].innerHTML = `<strong>${copy.periodTitle}</strong> ${copy.periodBody}`;
    if (notes[1]) notes[1].innerHTML = `<strong>${copy.bftHighTitle}</strong> ${copy.bftHighBody}`;

    // 4. Wind & Length converter headings, labels and live badge prefixes
    const setLabelText = (input, text) => {
      const label = input?.parentElement;
      if (!label) return;
      for (const node of label.childNodes) {
        if (node.nodeType === 3 && node.textContent.trim()) {
          node.textContent = text;
          return;
        }
      }
      label.insertBefore(document.createTextNode(text), input);
    };
    const convs = document.querySelectorAll('#unit-converters .unit-conv-card');
    if (convs[0]) {
      const h = convs[0].querySelector('h4'); if (h) h.textContent = copy.windTitle;
      const p = convs[0].querySelector('p'); if (p) p.textContent = copy.windDesc;
      setLabelText(convs[0].querySelector('[data-wind="kt"]'), copy.units.kt);
      const bftOut = convs[0].querySelector('#wind-bft-out');
      if (bftOut && lang !== 'es') {
        const bftWord = bftOut.textContent.match(/F\d+/);
        if (bftWord) bftOut.textContent = `Beaufort ${bftWord[0]} · ${copy.windTitle.split('·')[0].trim()}`;
      }
    }
    if (convs[1]) {
      const h = convs[1].querySelector('h4'); if (h) h.textContent = copy.lenTitle;
      const p = convs[1].querySelector('p'); if (p) p.textContent = copy.lenDesc;
      ['m', 'ft', 'in'].forEach(k => setLabelText(convs[1].querySelector(`[data-len="${k}"]`), copy.units[k]));
      const lenOut = convs[1].querySelector('#len-douglas-out');
      if (lenOut && lang !== 'es') {
        const dMatch = lenOut.textContent.match(/D\d+(?:–D\d+)?/);
        if (dMatch) lenOut.textContent = `Douglas ${dMatch[0]}`;
      }
    }

    // 5. Marine widget stat labels, sub-words & traffic light labels
    const mStats = document.querySelectorAll('#aguilas-marine-live .marine-stat span');
    mStats.forEach((el, i) => { if (copy.marineLabels[i]) el.textContent = copy.marineLabels[i]; });
    const gustWords = { es: 'rachas', en: 'gusts', fr: 'rafales', de: 'Böen', it: 'raffiche', pt: 'rajadas', nl: 'stoten' };
    const airWords = { es: 'Aire:', en: 'Air:', fr: 'Air :', de: 'Luft:', it: 'Aria:', pt: 'Ar:', nl: 'Lucht:' };
    document.querySelectorAll('#aguilas-marine-live .marine-stat small').forEach(el => {
      if (lang === 'es') return;
      el.textContent = el.textContent
        .replace(/rachas/g, gustWords[lang] || 'gusts')
        .replace(/Aire:/g, airWords[lang] || 'Air:');
    });
    const mMeta = document.querySelector('#aguilas-marine-live .marine-meta span:last-child');
    if (mMeta) {
      const official = { es: 'Oficial', en: 'Official', fr: 'Officiel', de: 'Offiziell', it: 'Ufficiale', pt: 'Oficial', nl: 'Officieel' };
      mMeta.textContent = `Open-Meteo Marine · ${official[lang] || 'Official'}: Portus`;
    }
    document.querySelectorAll('#aguilas-marine-live .marine-pill').forEach((el, i) => {
      const b = el.querySelector('b');
      if (copy.acts[i] && el.firstChild) el.firstChild.textContent = copy.acts[i];
      if (b) {
        if (el.classList.contains('marine-pill--ok')) b.textContent = copy.statuses.ok;
        else if (el.classList.contains('marine-pill--mid')) b.textContent = copy.statuses.mid;
        else if (el.classList.contains('marine-pill--no')) b.textContent = copy.statuses.no;
      }
    });

    // 6. Deck button & controls
    const deckBtn = document.getElementById('open-deck-btn');
    if (deckBtn) deckBtn.textContent = copy.deckBtn;
    const prev = document.querySelector('[data-deck-prev]');
    const next = document.querySelector('[data-deck-next]');
    if (prev) prev.textContent = copy.deckPrev;
    if (next) next.textContent = copy.deckNext;
  }

  // Re-apply on load, after async marine widget renders, and whenever user clicks a flag
  const run = () => {
    apply();
    setTimeout(apply, 1800);
    setTimeout(apply, 4000);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  window.addEventListener('noext:languagechange', () => setTimeout(apply, 60));
})();
