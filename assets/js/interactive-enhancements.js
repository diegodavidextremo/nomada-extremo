/* Interactive enhancements (7 languages): checklist, 3-step recommender, real Leaflet OSM map, favorites ("Mi lista"), and pilot viability calculator. */
(() => {
  'use strict';

  const supported = ['es', 'en', 'fr', 'de', 'it', 'pt', 'nl'];
  const getLang = () => {
    const raw = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
    return supported.includes(raw) ? raw : 'es';
  };

  const I18N = {
    es: {
      ready: 'listo', reset: 'Reiniciar',
      recKicker: 'Orientación rápida · 3 clics', recTitleA: '¿Qué actividad', recTitleB: 'te encaja?',
      recLead: 'Elige entorno, experiencia y tiempo disponible para ver propuestas orientativas del catálogo.',
      recEnv: '1. Entorno', recLevel: '2. Nivel', recTime: '3. Tiempo',
      envMar: 'Mar y costa', envMontana: 'Montaña y BTT', envVertical: 'Vertical y roca', envAire: 'Aire', envMixto: 'Combinar',
      lvlInicio: 'Primera vez', lvlIntermedio: 'Intermedio', lvlAvanzado: 'Avanzado',
      tCorta: '1–3 h', tMedia: 'Media jornada', tLarga: 'Día completo',
      seeCard: 'Ver ficha →', recNote: 'Sugerencia orientativa del proyecto académico. No sustituye valoración técnica ni reserva real.',
      mapKicker: 'Cartografía real · Región de Murcia', mapTitleA: 'MAPA DE', mapTitleB: 'ZONAS',
      fAll: 'Todas · 12', fBase: 'Base Águilas · 3', fNear: 'Cercanía · 1', fMurcia: 'Región de Murcia · 8',
      lblEnv: 'Entorno', lblSeason: 'Mejor época', lblCoords: 'Coordenadas', openLoc: 'Abrir ubicación ↗',
      mapLoading: 'Cargando mapa de la Región de Murcia…',
      mapFallbackT: 'No se pudo cargar el mapa externo', mapFallbackP: 'Puedes explorar las 12 zonas usando los botones de abajo y el enlace «Abrir ubicación ↗».',
      mapDisclaimer: 'Cartografía base © OpenStreetMap / © OpenTopoMap. Ubicaciones aproximadas de referencia académica.',
      favSave: 'Guardar', favSaved: 'Guardada', favTitle: 'Mi lista de aventuras', favOpen: 'Ver lista', favClear: 'Vaciar lista', favPrint: 'Imprimir lista', favRemove: 'Quitar', favEmpty: 'Todavía no has guardado ninguna actividad.',
      calcKicker: 'Simulación académica interactiva', calcTitle: 'Calculadora orientativa de viabilidad del piloto',
      calcLead: 'Ajusta los parámetros para estimar ingresos, costes y punto de equilibrio (valores ficticios de demostración).',
      cOutings: 'Salidas del piloto', cPeople: 'Personas / salida', cPrice: 'Precio orientativo / p.', cVar: 'Coste variable / p.', cFix: 'Coste fijo / salida',
      rRev: 'Ingresos estimados', rCost: 'Costes totales', rNet: 'Resultado neto', rBreak: 'Punto de equilibrio', rPerOuting: 'pers./salida',
      calcNote: 'Cálculo orientativo en cliente para la defensa de 2.º GMN. No constituye contabilidad ni presupuesto comercial real.'
    },
    en: {
      ready: 'ready', reset: 'Reset',
      recKicker: 'Quick guide · 3 clicks', recTitleA: 'Which activity', recTitleB: 'suits you?',
      recLead: 'Pick environment, experience and time available to see indicative picks from the catalogue.',
      recEnv: '1. Environment', recLevel: '2. Level', recTime: '3. Time',
      envMar: 'Sea & coast', envMontana: 'Mountain & MTB', envVertical: 'Vertical & rock', envAire: 'Air', envMixto: 'Combine',
      lvlInicio: 'First time', lvlIntermedio: 'Intermediate', lvlAvanzado: 'Advanced',
      tCorta: '1–3 h', tMedia: 'Half day', tLarga: 'Full day',
      seeCard: 'View card →', recNote: 'Indicative suggestion for the academic project. Does not replace technical assessment or real booking.',
      mapKicker: 'Real cartography · Region of Murcia', mapTitleA: 'ZONE', mapTitleB: 'MAP',
      fAll: 'All · 12', fBase: 'Águilas base · 3', fNear: 'Nearby · 1', fMurcia: 'Murcia region · 8',
      lblEnv: 'Environment', lblSeason: 'Best season', lblCoords: 'Coordinates', openLoc: 'Open location ↗',
      mapLoading: 'Loading Region of Murcia map…',
      mapFallbackT: 'External map could not be loaded', mapFallbackP: 'You can still explore all 12 zones with the buttons below and «Open location ↗».',
      mapDisclaimer: 'Base map © OpenStreetMap / © OpenTopoMap. Approximate academic reference locations.',
      favSave: 'Save', favSaved: 'Saved', favTitle: 'My adventure list', favOpen: 'View list', favClear: 'Clear list', favPrint: 'Print list', favRemove: 'Remove', favEmpty: 'You have not saved any activities yet.',
      calcKicker: 'Interactive academic simulation', calcTitle: 'Indicative pilot viability calculator',
      calcLead: 'Adjust the sliders to estimate revenue, costs and break-even (demo figures).',
      cOutings: 'Pilot outings', cPeople: 'People / outing', cPrice: 'Indicative price / p.', cVar: 'Variable cost / p.', cFix: 'Fixed cost / outing',
      rRev: 'Estimated revenue', rCost: 'Total costs', rNet: 'Net result', rBreak: 'Break-even', rPerOuting: 'people/outing',
      calcNote: 'Indicative client-side calculation for 2nd GMN presentation. Not real accounting or commercial quote.'
    },
    fr: {
      ready: 'prêt', reset: 'Réinitialiser',
      recKicker: 'Guide rapide · 3 clics', recTitleA: 'Quelle activité', recTitleB: 'vous convient ?',
      recLead: 'Choisissez milieu, niveau et durée pour voir des suggestions indicatives du catalogue.',
      recEnv: '1. Milieu', recLevel: '2. Niveau', recTime: '3. Durée',
      envMar: 'Mer et côte', envMontana: 'Montagne et VTT', envVertical: 'Vertical et roche', envAire: 'Air', envMixto: 'Combiner',
      lvlInicio: 'Débutant', lvlIntermedio: 'Intermédiaire', lvlAvanzado: 'Avancé',
      tCorta: '1–3 h', tMedia: 'Demi-journée', tLarga: 'Journée complète',
      seeCard: 'Voir la fiche →', recNote: 'Suggestion indicative du projet académique. Ne remplace pas un avis technique ni une réservation.',
      mapKicker: 'Cartographie réelle · Murcie', mapTitleA: 'CARTE DES', mapTitleB: 'ZONES',
      fAll: 'Toutes · 12', fBase: 'Base Águilas · 3', fNear: 'Proche · 1', fMurcia: 'Région de Murcie · 8',
      lblEnv: 'Milieu', lblSeason: 'Meilleure saison', lblCoords: 'Coordonnées', openLoc: 'Ouvrir le lieu ↗',
      mapLoading: 'Chargement de la carte…',
      mapFallbackT: 'Carte externe indisponible', mapFallbackP: 'Explorez les 12 zones avec les boutons ci-dessous.',
      mapDisclaimer: 'Fond © OpenStreetMap / © OpenTopoMap. Localisations approximatives à titre académique.',
      favSave: 'Enregistrer', favSaved: 'Enregistrée', favTitle: 'Ma liste d’aventures', favOpen: 'Voir la liste', favClear: 'Vider', favPrint: 'Imprimer', favRemove: 'Retirer', favEmpty: 'Aucune activité enregistrée.',
      calcKicker: 'Simulation académique', calcTitle: 'Calculateur indicatif de viabilité du pilote',
      calcLead: 'Ajustez les paramètres pour estimer revenus, coûts et seuil de rentabilité.',
      cOutings: 'Sorties du pilote', cPeople: 'Personnes / sortie', cPrice: 'Prix indicatif / p.', cVar: 'Coût variable / p.', cFix: 'Coût fixe / sortie',
      rRev: 'Revenus estimés', rCost: 'Coûts totaux', rNet: 'Résultat net', rBreak: 'Seuil d’équilibre', rPerOuting: 'pers./sortie',
      calcNote: 'Estimation indicative locale pour la soutenance 2.º GMN.'
    },
    de: {
      ready: 'bereit', reset: 'Zurücksetzen',
      recKicker: 'Schnellwahl · 3 Klicks', recTitleA: 'Welche Aktivität', recTitleB: 'passt zu dir?',
      recLead: 'Wähle Umgebung, Niveau und Zeit für passende Vorschläge aus dem Katalog.',
      recEnv: '1. Umgebung', recLevel: '2. Niveau', recTime: '3. Zeit',
      envMar: 'Meer & Küste', envMontana: 'Berge & MTB', envVertical: 'Vertikal & Fels', envAire: 'Luft', envMixto: 'Kombinieren',
      lvlInicio: 'Erstes Mal', lvlIntermedio: 'Mittel', lvlAvanzado: 'Fortgeschritten',
      tCorta: '1–3 h', tMedia: 'Halbtag', tLarga: 'Ganztag',
      seeCard: 'Aktivität ansehen →', recNote: 'Unverbindlicher Vorschlag des Studienprojekts.',
      mapKicker: 'Echte Karte · Region Murcia', mapTitleA: 'GEBIETS', mapTitleB: 'KARTE',
      fAll: 'Alle · 12', fBase: 'Basis Águilas · 3', fNear: 'Nähe · 1', fMurcia: 'Region Murcia · 8',
      lblEnv: 'Umgebung', lblSeason: 'Beste Zeit', lblCoords: 'Koordinaten', openLoc: 'Ort öffnen ↗',
      mapLoading: 'Karte wird geladen…',
      mapFallbackT: 'Externe Karte nicht verfügbar', mapFallbackP: 'Nutze die Schaltflächen unten für alle 12 Gebiete.',
      mapDisclaimer: 'Kartendaten © OpenStreetMap / © OpenTopoMap. Ungefähre Referenzpunkte.',
      favSave: 'Merken', favSaved: 'Gemerkt', favTitle: 'Meine Abenteuerliste', favOpen: 'Liste öffnen', favClear: 'Leeren', favPrint: 'Drucken', favRemove: 'Entfernen', favEmpty: 'Noch keine Aktivitäten gespeichert.',
      calcKicker: 'Akademische Simulation', calcTitle: 'Orientierungsrechner für das Pilotprojekt',
      calcLead: 'Passe die Werte an, um Erlöse, Kosten und Break-even zu schätzen.',
      cOutings: 'Pilot-Ausflüge', cPeople: 'Personen / Ausflug', cPrice: 'Richtpreis / P.', cVar: 'Variable Kosten / P.', cFix: 'Fixkosten / Ausflug',
      rRev: 'Geschätzter Umsatz', rCost: 'Gesamtkosten', rNet: 'Nettoergebnis', rBreak: 'Break-even', rPerOuting: 'Pers./Ausflug',
      calcNote: 'Unverbindliche Berechnung für die Präsentation 2.º GMN.'
    },
    it: {
      ready: 'pronto', reset: 'Azzera',
      recKicker: 'Guida rapida · 3 clic', recTitleA: 'Quale attività', recTitleB: 'fa per te?',
      recLead: 'Scegli ambiente, livello e tempo per scoprire proposte indicative del catalogo.',
      recEnv: '1. Ambiente', recLevel: '2. Livello', recTime: '3. Tempo',
      envMar: 'Mare e costa', envMontana: 'Montagna e MTB', envVertical: 'Verticale e roccia', envAire: 'Aria', envMixto: 'Combina',
      lvlInicio: 'Prima volta', lvlIntermedio: 'Intermedio', lvlAvanzado: 'Avanzato',
      tCorta: '1–3 h', tMedia: 'Mezza giornata', tLarga: 'Intera giornata',
      seeCard: 'Vedi scheda →', recNote: 'Suggerimento indicativo del progetto accademico.',
      mapKicker: 'Cartografia reale · Murcia', mapTitleA: 'MAPPA DELLE', mapTitleB: 'ZONE',
      fAll: 'Tutte · 12', fBase: 'Base Águilas · 3', fNear: 'Vicine · 1', fMurcia: 'Regione di Murcia · 8',
      lblEnv: 'Ambiente', lblSeason: 'Periodo ideale', lblCoords: 'Coordinate', openLoc: 'Apri luogo ↗',
      mapLoading: 'Caricamento mappa…',
      mapFallbackT: 'Mappa esterna non disponibile', mapFallbackP: 'Usa i pulsanti qui sotto per esplorare le 12 zone.',
      mapDisclaimer: 'Mappa base © OpenStreetMap / © OpenTopoMap. Posizioni indicative.',
      favSave: 'Salva', favSaved: 'Salvata', favTitle: 'La mia lista avventure', favOpen: 'Apri lista', favClear: 'Svuota', favPrint: 'Stampa', favRemove: 'Rimuovi', favEmpty: 'Nessuna attività salvata.',
      calcKicker: 'Simulazione accademica', calcTitle: 'Calcolatore indicativo del pilota',
      calcLead: 'Regola i parametri per stimare ricavi, costi e pareggio.',
      cOutings: 'Uscite pilota', cPeople: 'Persone / uscita', cPrice: 'Prezzo indic. / p.', cVar: 'Costo var. / p.', cFix: 'Costo fisso / uscita',
      rRev: 'Ricavi stimati', rCost: 'Costi totali', rNet: 'Risultato netto', rBreak: 'Pareggio', rPerOuting: 'pers./uscita',
      calcNote: 'Stima indicativa locale per la presentazione 2.º GMN.'
    },
    pt: {
      ready: 'pronto', reset: 'Reiniciar',
      recKicker: 'Guia rápido · 3 cliques', recTitleA: 'Que atividade', recTitleB: 'te encaixa?',
      recLead: 'Escolhe meio, experiência e tempo disponível para ver sugestões do catálogo.',
      recEnv: '1. Meio', recLevel: '2. Nível', recTime: '3. Tempo',
      envMar: 'Mar e costa', envMontana: 'Montanha e BTT', envVertical: 'Vertical e rocha', envAire: 'Ar', envMixto: 'Combinar',
      lvlInicio: 'Primeira vez', lvlIntermedio: 'Intermédio', lvlAvanzado: 'Avançado',
      tCorta: '1–3 h', tMedia: 'Meio dia', tLarga: 'Dia completo',
      seeCard: 'Ver ficha →', recNote: 'Sugestão orientativa do projeto académico.',
      mapKicker: 'Cartografia real · Múrcia', mapTitleA: 'MAPA DE', mapTitleB: 'ZONAS',
      fAll: 'Todas · 12', fBase: 'Base Águilas · 3', fNear: 'Perto · 1', fMurcia: 'Região de Múrcia · 8',
      lblEnv: 'Meio', lblSeason: 'Melhor época', lblCoords: 'Coordenadas', openLoc: 'Abrir local ↗',
      mapLoading: 'A carregar mapa…',
      mapFallbackT: 'Mapa externo indisponível', mapFallbackP: 'Explora as 12 zonas com os botões abaixo.',
      mapDisclaimer: 'Mapa base © OpenStreetMap / © OpenTopoMap. Localizações aproximadas.',
      favSave: 'Guardar', favSaved: 'Guardada', favTitle: 'A minha lista de aventuras', favOpen: 'Ver lista', favClear: 'Limpar', favPrint: 'Imprimir', favRemove: 'Remover', favEmpty: 'Ainda não guardaste atividades.',
      calcKicker: 'Simulação académica', calcTitle: 'Calculadora orientativa de viabilidade',
      calcLead: 'Ajusta os valores para estimar receitas, custos e ponto de equilíbrio.',
      cOutings: 'Saídas do piloto', cPeople: 'Pessoas / saída', cPrice: 'Preço indic. / p.', cVar: 'Custo var. / p.', cFix: 'Custo fixo / saída',
      rRev: 'Receitas estimadas', rCost: 'Custos totais', rNet: 'Resultado líquido', rBreak: 'Ponto de equilíbrio', rPerOuting: 'pess./saída',
      calcNote: 'Estimativa orientativa para apresentação 2.º GMN.'
    },
    nl: {
      ready: 'klaar', reset: 'Opnieuw',
      recKicker: 'Snelle keuze · 3 klikken', recTitleA: 'Welke activiteit', recTitleB: 'past bij jou?',
      recLead: 'Kies omgeving, niveau en beschikbare tijd voor suggesties uit de catalogus.',
      recEnv: '1. Omgeving', recLevel: '2. Niveau', recTime: '3. Tijd',
      envMar: 'Zee & kust', envMontana: 'Bergen & MTB', envVertical: 'Verticaal & rots', envAire: 'Lucht', envMixto: 'Combineren',
      lvlInicio: 'Eerste keer', lvlIntermedio: 'Gemiddeld', lvlAvanzado: 'Gevorderd',
      tCorta: '1–3 u', tMedia: 'Halve dag', tLarga: 'Hele dag',
      seeCard: 'Bekijk fiche →', recNote: 'Indicatieve suggestie voor het studieproject.',
      mapKicker: 'Echte kaart · Regio Murcia', mapTitleA: 'GEBIEDEN', mapTitleB: 'KAART',
      fAll: 'Alle · 12', fBase: 'Basis Águilas · 3', fNear: 'Dichtbij · 1', fMurcia: 'Regio Murcia · 8',
      lblEnv: 'Omgeving', lblSeason: 'Beste tijd', lblCoords: 'Coördinaten', openLoc: 'Locatie openen ↗',
      mapLoading: 'Kaart laden…',
      mapFallbackT: 'Externe kaart niet beschikbaar', mapFallbackP: 'Gebruik de knoppen hieronder voor alle 12 gebieden.',
      mapDisclaimer: 'Kaart © OpenStreetMap / © OpenTopoMap. Indicatieve locaties.',
      favSave: 'Bewaren', favSaved: 'Bewaard', favTitle: 'Mijn avonturenlijst', favOpen: 'Bekijk lijst', favClear: 'Legen', favPrint: 'Afdrukken', favRemove: 'Verwijderen', favEmpty: 'Je hebt nog geen activiteiten bewaard.',
      calcKicker: 'Academische simulatie', calcTitle: 'Indicatieve haalbaarheidscalculator',
      calcLead: 'Pas de waarden aan voor een schatting van omzet, kosten en break-even.',
      cOutings: 'Pilot-tochten', cPeople: 'Personen / tocht', cPrice: 'Richtprijs / p.', cVar: 'Var. kosten / p.', cFix: 'Vaste kosten / tocht',
      rRev: 'Geschatte omzet', rCost: 'Totale kosten', rNet: 'Nettoresultaat', rBreak: 'Break-even', rPerOuting: 'pers./tocht',
      calcNote: 'Indicatieve berekening voor de 2.º GMN-presentatie.'
    }
  };
  const tr = key => (I18N[getLang()] || I18N.es)[key] || I18N.es[key] || key;

  const updaters = [];
  window.addEventListener('noext:languagechange', () => updaters.forEach(fn => fn()));

  // 1. Interactive & printable preparation checklist on .site-activity pages
  function initChecklist() {
    if (!document.body.classList.contains('site-activity')) return;
    const panel = document.getElementById('material-y-condiciones');
    if (!panel || panel.querySelector('.prep-checklist')) return;
    const firstP = panel.querySelector('p');
    if (!firstP) return;
    const raw = firstP.textContent.replace(/\.$/, '').trim();
    const parts = raw.split(/,\s*|\s+y\s+/i).map(s => s.trim()).filter(s => s.length >= 2);
    if (parts.length < 2) return;

    const key = 'noext-checklist:' + (location.pathname.split('/').pop() || 'activity');
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { saved = {}; }

    const wrap = document.createElement('div');
    wrap.className = 'prep-checklist';
    const header = document.createElement('div');
    header.className = 'prep-checklist__head';
    const count = document.createElement('span');
    count.className = 'prep-checklist__count';
    count.setAttribute('aria-live', 'polite');
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'prep-checklist__reset';
    header.append(count, reset);

    const list = document.createElement('ul');
    list.className = 'prep-checklist__list';
    const checkboxes = [];

    const update = () => {
      const done = checkboxes.filter(cb => cb.checked).length;
      count.textContent = `${done} / ${checkboxes.length} ${tr('ready')}`;
      reset.textContent = tr('reset');
    };

    parts.forEach((labelText, idx) => {
      const clean = labelText.charAt(0).toUpperCase() + labelText.slice(1);
      const li = document.createElement('li');
      const label = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(saved[idx]);
      cb.addEventListener('change', () => {
        saved[idx] = cb.checked;
        try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) {}
        label.classList.toggle('is-checked', cb.checked);
        update();
      });
      const span = document.createElement('span');
      span.textContent = clean;
      label.classList.toggle('is-checked', cb.checked);
      label.append(cb, span);
      li.append(label);
      list.append(li);
      checkboxes.push(cb);
    });

    reset.addEventListener('click', () => {
      saved = {};
      try { localStorage.removeItem(key); } catch (_) {}
      checkboxes.forEach(cb => {
        cb.checked = false;
        cb.closest('label')?.classList.remove('is-checked');
      });
      update();
    });

    update();
    updaters.push(update);
    wrap.append(header, list);
    firstP.after(wrap);
  }

  // 2. Favorites ("Mi lista de aventuras") in localStorage
  function initFavorites() {
    const FAV_KEY = 'noext-favorites';
    const readFavs = () => { try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]') || []; } catch (_) { return []; } };
    const saveFavs = list => { try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (_) {} };
    const isFav = href => readFavs().some(item => item.href === href);
    const toggleFav = item => {
      const list = readFavs();
      const idx = list.findIndex(x => x.href === item.href);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(item);
      saveFavs(list);
      refreshUI();
    };

    const buttons = [];
    let bar = null;
    let modal = null;

    const makeBtn = (item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fav-btn';
      btn.dataset.favHref = item.href;
      btn.addEventListener('click', () => toggleFav(item));
      buttons.push({ btn, item });
      return btn;
    };

    // Attach buttons on catalog cards
    if (document.body.classList.contains('actividades-page')) {
      document.querySelectorAll('.ficha[id]').forEach(card => {
        const title = card.querySelector('.ficha-titulo')?.textContent.trim();
        const detail = card.querySelector('a.catalog-detail-link');
        const href = detail ? detail.getAttribute('href') : ('actividades.html#' + card.id);
        if (!title) return;
        const body = card.querySelector('.ficha-cuerpo');
        if (body && !card.querySelector('.fav-btn')) {
          body.append(makeBtn({ title, href }));
        }
      });

      const host = document.getElementById('filtros-actividades')?.querySelector('.container');
      if (host) {
        bar = document.createElement('div');
        bar.className = 'fav-bar';
        bar.hidden = true;
        bar.innerHTML = `<strong data-fav-summary></strong><div class="fav-bar-actions"><button type="button" class="btn btn-mar" data-fav-open style="font-size:.7rem;min-height:38px;"></button></div>`;
        host.append(bar);
      }
    }

    // Attach button on individual activity sheet
    if (document.body.classList.contains('site-activity')) {
      const actions = document.querySelector('.nomada-hero-actions');
      const title = document.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim();
      const href = location.pathname.split('/').pop() || 'index.html';
      if (actions && title && !actions.querySelector('.fav-btn')) {
        actions.append(makeBtn({ title, href }));
      }
    }

    const ensureModal = () => {
      if (modal) return modal;
      modal = document.createElement('div');
      modal.className = 'fav-modal-backdrop';
      modal.hidden = true;
      modal.innerHTML = `<section class="fav-modal" role="dialog" aria-modal="true" aria-labelledby="fav-modal-title"><div class="fav-modal__head"><h3 id="fav-modal-title"></h3><button type="button" class="fav-modal__close" aria-label="Cerrar">×</button></div><ul class="fav-modal__list"></ul><div class="fav-modal__foot"><button type="button" class="btn btn-mar" data-fav-print></button><button type="button" class="btn btn-outline" data-fav-clear></button></div></section>`;
      document.body.append(modal);
      modal.querySelector('.fav-modal__close').addEventListener('click', () => { modal.hidden = true; });
      modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
      modal.querySelector('[data-fav-print]').addEventListener('click', () => window.print());
      modal.querySelector('[data-fav-clear]').addEventListener('click', () => { saveFavs([]); refreshUI(); });
      return modal;
    };

    if (bar) {
      bar.querySelector('[data-fav-open]').addEventListener('click', () => {
        ensureModal().hidden = false;
        refreshUI();
      });
    }

    function refreshUI() {
      const list = readFavs();
      buttons.forEach(({ btn, item }) => {
        const active = list.some(x => x.href === item.href);
        btn.setAttribute('aria-pressed', String(active));
        btn.textContent = (active ? '★ ' : '☆ ') + tr(active ? 'favSaved' : 'favSave');
      });
      if (bar) {
        bar.hidden = list.length === 0;
        bar.querySelector('[data-fav-summary]').textContent = `${tr('favTitle')}: ${list.length}`;
        bar.querySelector('[data-fav-open]').textContent = tr('favOpen');
      }
      if (modal) {
        modal.querySelector('#fav-modal-title').textContent = tr('favTitle');
        modal.querySelector('[data-fav-print]').textContent = tr('favPrint');
        modal.querySelector('[data-fav-clear]').textContent = tr('favClear');
        const ul = modal.querySelector('.fav-modal__list');
        ul.replaceChildren();
        if (!list.length) {
          const li = document.createElement('li');
          li.textContent = tr('favEmpty');
          ul.append(li);
        } else {
          list.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = item.href;
            a.textContent = item.title;
            const rm = document.createElement('button');
            rm.type = 'button';
            rm.className = 'fav-modal__remove';
            rm.textContent = tr('favRemove');
            rm.addEventListener('click', () => toggleFav(item));
            li.append(a, rm);
            ul.append(li);
          });
        }
      }
    }

    if (buttons.length) {
      refreshUI();
      updaters.push(refreshUI);
    }
  }

  // 3. Interactive 3-step activity recommender on actividades.html (7 languages)
  function initRecommender() {
    if (!document.body.classList.contains('actividades-page')) return;
    const target = document.getElementById('top-fichas');
    if (!target || document.getElementById('activity-recommender')) return;

    const catalog = [
      { id: 'senderismo', title: 'Senderismo guiado', env: 'montana', level: 'inicio', time: 'media', href: 'senderismo-guiado.html', why: 'Ruta interpretativa por costa y sierra mediterránea sin experiencia previa.' },
      { id: 'btt', title: 'Rutas BTT', env: 'montana', level: 'intermedio', time: 'media', href: 'btt-costera.html', why: 'Recorrido en bicicleta por senderos costeros y sierra de Águilas.' },
      { id: 'kayak', title: 'Kayak de mar', env: 'mar', level: 'inicio', time: 'corta', href: 'kayak-mar.html', why: 'Calas mediterráneas y lectura básica del mar desde el primer día.' },
      { id: 'snorkel', title: 'Snorkel de aventura', env: 'mar', level: 'inicio', time: 'corta', href: 'snorkel-aventura.html', why: 'Primer contacto marino con mínimo impacto y grupos reducidos.' },
      { id: 'coasteering', title: 'Coasteering', env: 'mar', level: 'intermedio', time: 'media', href: 'coasteering.html', why: 'Roca, agua y saltos opcionales validados con centro especializado.' },
      { id: 'bautismo', title: 'Bautismo de buceo', env: 'mar', level: 'inicio', time: 'corta', href: 'bautismo-buceo.html', why: 'Primera inmersión supervisada hasta 6 m con instructor SSI.' },
      { id: 'openwater', title: 'Open Water SSI', env: 'mar', level: 'intermedio', time: 'larga', href: 'open-water.html', why: 'Curso de iniciación certificable mediante centro autorizado SSI.' },
      { id: 'ferrata', title: 'Vía ferrata', env: 'vertical', level: 'intermedio', time: 'media', href: 'via-ferrata.html', why: 'Progresión equipada con cable de vida, casco y arnés.' },
      { id: 'rapel', title: 'Rápel técnico', env: 'vertical', level: 'intermedio', time: 'media', href: 'rapel.html', why: 'Control de descenso por cuerda con supervisión técnica.' },
      { id: 'escalada', title: 'Escalada deportiva', env: 'vertical', level: 'avanzado', time: 'larga', href: 'actividades.html#escalada-deportiva', why: 'Pared y técnica de aseguramiento con centro colaborador.' },
      { id: 'parapente', title: 'Parapente biplaza', env: 'aire', level: 'inicio', time: 'corta', href: 'parapente.html', why: 'Vuelo libre silencioso sujeto a viento y piloto habilitado.' },
      { id: 'paramotor', title: 'Paramotor / Paratrike', env: 'aire', level: 'inicio', time: 'corta', href: 'paramotor.html', why: 'Vuelo panorámico motorizado muy cómodo para primera vez.' },
      { id: 'multi', title: 'Multiaventura', env: 'mixto', level: 'inicio', time: 'larga', href: 'multiaventura.html', why: 'Combinación adaptable de mar y montaña para familias o grupos.' },
      { id: 'packhs', title: 'Pack Horizonte Salvaje', env: 'mixto', level: 'inicio', time: 'larga', href: 'packs.html#pack-horizonte-salvaje', why: 'Senderismo costero, kayak y snorkel en una sola jornada.' },
      { id: 'packcv', title: 'Pack Costa Vertical', env: 'vertical', level: 'intermedio', time: 'larga', href: 'packs.html#pack-costa-vertical', why: 'Vía ferrata, rápel y costa en un pack de progresión.' }
    ];

    const section = document.createElement('section');
    section.id = 'activity-recommender';
    section.className = 'rec-section bg-crema';
    section.innerHTML = `
      <div class="container">
        <div class="rec-card">
          <div class="rec-head">
            <span class="label" data-rec-i18n="recKicker"></span>
            <h2 class="titulo"><span data-rec-i18n="recTitleA"></span> <span class="mar" data-rec-i18n="recTitleB"></span></h2>
            <p class="texto" data-rec-i18n="recLead"></p>
          </div>
          <div class="rec-controls">
            <fieldset><legend data-rec-i18n="recEnv"></legend>
              <div class="rec-options" data-rec-group="env">
                <button type="button" data-val="mar" data-rec-i18n="envMar" aria-pressed="true"></button>
                <button type="button" data-val="montana" data-rec-i18n="envMontana" aria-pressed="false"></button>
                <button type="button" data-val="vertical" data-rec-i18n="envVertical" aria-pressed="false"></button>
                <button type="button" data-val="aire" data-rec-i18n="envAire" aria-pressed="false"></button>
                <button type="button" data-val="mixto" data-rec-i18n="envMixto" aria-pressed="false"></button>
              </div>
            </fieldset>
            <fieldset><legend data-rec-i18n="recLevel"></legend>
              <div class="rec-options" data-rec-group="level">
                <button type="button" data-val="inicio" data-rec-i18n="lvlInicio" aria-pressed="true"></button>
                <button type="button" data-val="intermedio" data-rec-i18n="lvlIntermedio" aria-pressed="false"></button>
                <button type="button" data-val="avanzado" data-rec-i18n="lvlAvanzado" aria-pressed="false"></button>
              </div>
            </fieldset>
            <fieldset><legend data-rec-i18n="recTime"></legend>
              <div class="rec-options" data-rec-group="time">
                <button type="button" data-val="corta" data-rec-i18n="tCorta" aria-pressed="true"></button>
                <button type="button" data-val="media" data-rec-i18n="tMedia" aria-pressed="false"></button>
                <button type="button" data-val="larga" data-rec-i18n="tLarga" aria-pressed="false"></button>
              </div>
            </fieldset>
          </div>
          <div class="rec-results" aria-live="polite"></div>
          <p class="rec-note" data-rec-i18n="recNote"></p>
        </div>
      </div>`;

    const state = { env: 'mar', level: 'inicio', time: 'corta' };
    const resultsEl = section.querySelector('.rec-results');
    const localTx = text => (getLang() !== 'es' && typeof window.noextTranslate === 'function' ? window.noextTranslate(text) : text);

    const render = () => {
      section.querySelectorAll('[data-rec-i18n]').forEach(el => { el.textContent = tr(el.dataset.recI18n); });
      const scored = catalog
        .map(item => ({
          item,
          score: (item.env === state.env ? 5 : (item.env === 'mixto' ? 2 : 0))
               + (item.level === state.level ? 3 : 0)
               + (item.time === state.time ? 2 : 0)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(x => x.item);

      resultsEl.innerHTML = scored.map(item => `
        <article class="rec-result">
          <h3>${localTx(item.title)}</h3>
          <p>${localTx(item.why)}</p>
          <a class="btn btn-mar" href="${item.href}">${tr('seeCard')}</a>
        </article>`).join('');
    };

    section.querySelectorAll('.rec-options button').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.rec-options');
        const key = group.dataset.recGroup;
        state[key] = btn.dataset.val;
        group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        render();
      });
    });

    render();
    updaters.push(render);
    target.before(section);
  }

  // 4. Real interactive geographic map on zonas.html (Leaflet + OpenStreetMap + OpenTopoMap)
  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    return new Promise((resolve, reject) => {
      const cssId = 'leaflet-cdn-css';
      if (!document.getElementById(cssId)) {
        const link = document.createElement('link');
        link.id = cssId;
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        link.crossOrigin = '';
        document.head.appendChild(link);
      }
      const existing = document.getElementById('leaflet-cdn-js');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.L));
        existing.addEventListener('error', reject);
        return;
      }
      const script = document.createElement('script');
      script.id = 'leaflet-cdn-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.crossOrigin = '';
      script.async = true;
      script.onload = () => (window.L ? resolve(window.L) : reject(new Error('Leaflet missing')));
      script.onerror = () => reject(new Error('Leaflet CDN unavailable'));
      document.head.appendChild(script);
    });
  }

  function initZoneMap() {
    const tierSection = document.getElementById('mapa-territorial-ampliado');
    if (!tierSection || document.getElementById('mapa-interactivo')) return;

    const zones = [
      { id: 'aguilas', name: 'Águilas (base)', short: 'Águilas', group: 'base', coords: [37.4061, -1.5829], tier: '01 · Base principal', season: 'Todo el año', env: 'Costa y litoral', desc: 'Calas, puerto, Isla del Fraile, senderos y litoral cercano para kayak, snorkel, BTT y rutas interpretativas.', href: 'actividades.html#mar', label: 'Ver actividades de mar' },
      { id: 'cope', name: 'Cabo Cope y Calabardina', short: 'Cabo Cope', group: 'base', coords: [37.4285, -1.4956], tier: '01 · Base principal', season: 'Abril – octubre', env: 'Roca, costa y calas', desc: 'Referencia para kayak, coasteering controlado, snorkel y senderismo costero.', href: 'kayak-mar.html', label: 'Ver Kayak de mar' },
      { id: 'cuatrocalas', name: 'Cuatro Calas', short: 'Cuatro Calas', group: 'base', coords: [37.3792, -1.6305], tier: '01 · Base principal', season: 'Mayo – octubre', env: 'Cala, arena y roca', desc: 'Calas someras ideales para snorkel, iniciación y educación ambiental.', href: 'snorkel-aventura.html', label: 'Ver Snorkel' },
      { id: 'almenara', name: 'Sierra de la Almenara', short: 'Almenara', group: 'cercania', coords: [37.5080, -1.5730], tier: '02 · Entorno próximo', season: 'Otoño – primavera', env: 'Montaña costera', desc: 'Senderismo, crestas suaves, orientación y BTT con vistas al Mediterráneo.', href: 'senderismo-guiado.html', label: 'Ver Senderismo' },
      { id: 'mazarron', name: 'Mazarrón y La Azohía', short: 'La Azohía', group: 'murcia', coords: [37.5625, -1.1780], tier: '03 · Región de Murcia', season: 'Primavera y otoño', env: 'Costa salvaje y buceo', desc: 'Costa salvaje, cuevas costeras, kayak y buceo en salidas especiales.', href: 'bautismo-buceo.html', label: 'Ver Buceo' },
      { id: 'tinoso', name: 'Cabo Tiñoso', short: 'Cabo Tiñoso', group: 'murcia', coords: [37.5378, -1.1066], tier: '03 · Región de Murcia', season: 'Mar en calma', env: 'Acantilado técnico', desc: 'Acantilado técnico para kayak avanzado y fotografía marina con mar estable.', href: 'actividades.html#mar', label: 'Ver Mar y Costa' },
      { id: 'espuna', name: 'Sierra Espuña', short: 'Sierra Espuña', group: 'murcia', coords: [37.8685, -1.5535], tier: '03 · Región de Murcia', season: 'Otoño – primavera', env: 'Montaña y vertical', desc: 'Montaña, barrancos secos, vías ferratas, escalada y rápel técnico.', href: 'via-ferrata.html', label: 'Ver Vía ferrata' },
      { id: 'almadenes', name: 'Almadenes y Calasparra', short: 'Almadenes', group: 'murcia', coords: [38.2345, -1.6130], tier: '03 · Región de Murcia', season: 'Según caudal', env: 'Cañón y río', desc: 'Cañón interior, rafting, kayak de río y espeleoaventura.', href: 'actividades.html#barrancos', label: 'Ver Barrancos y río' },
      { id: 'ricote', name: 'Valle de Ricote y Cieza', short: 'Ricote / Cieza', group: 'murcia', coords: [38.1520, -1.3680], tier: '03 · Región de Murcia', season: 'Floración y otoño', env: 'Río y huerta', desc: 'Rutas interpretativas, BTT y agua interior en salidas de jornada.', href: 'actividades.html#btt', label: 'Ver BTT' },
      { id: 'cresta', name: 'Cresta del Gallo', short: 'Cresta del Gallo', group: 'murcia', coords: [37.9347, -1.0736], tier: '03 · Región de Murcia', season: 'Otoño – primavera', env: 'Roca y vertical', desc: 'Roca próxima a Murcia para escalada, rápel y progresión vertical.', href: 'actividades.html#vertical', label: 'Ver Vertical' },
      { id: 'marmenor', name: 'Mar Menor', short: 'Mar Menor', group: 'murcia', coords: [37.7340, -0.7880], tier: '03 · Región de Murcia', season: 'Primavera y verano', env: 'Laguna y viento', desc: 'Laguna litoral para windsurf, wingfoil, kitesurf y SUP según normativa y viento.', href: 'actividades.html#foil', label: 'Ver Foil y viento' },
      { id: 'palos', name: 'Cabo de Palos', short: 'Cabo de Palos', group: 'murcia', coords: [37.6347, -0.6975], tier: '03 · Región de Murcia', season: 'Mayo – noviembre', env: 'Reserva y buceo', desc: 'Referente de buceo y formación SSI mediante centros autorizados.', href: 'open-water.html', label: 'Ver Open Water SSI' }
    ];

    const wrapper = document.createElement('section');
    wrapper.id = 'mapa-interactivo';
    wrapper.className = 'zone-map-section bg-blanco';
    wrapper.innerHTML = `
      <span id="nomada-svg-map" aria-hidden="true"></span>
      <div class="container">
        <span class="label" data-map-i18n="mapKicker"></span>
        <h2 class="titulo"><span data-map-i18n="mapTitleA"></span> <span class="mar" data-map-i18n="mapTitleB"></span></h2>
        <div class="divisor"></div>
        <div class="zone-map-filters" role="group" aria-label="Filtrar zonas del mapa">
          <button type="button" data-map-filter="all" data-map-i18n="fAll" aria-pressed="true"></button>
          <button type="button" data-map-filter="base" data-map-i18n="fBase" aria-pressed="false"></button>
          <button type="button" data-map-filter="cercania" data-map-i18n="fNear" aria-pressed="false"></button>
          <button type="button" data-map-filter="murcia" data-map-i18n="fMurcia" aria-pressed="false"></button>
        </div>
        <div class="zone-map-layout">
          <div class="zone-map-stage">
            <div id="nomada-leaflet-map" class="zone-leaflet-canvas" aria-label="Mapa interactivo real de las zonas de aventura en Águilas y la Región de Murcia">
              <div class="zone-map-loading" data-map-i18n="mapLoading"></div>
            </div>
            <div class="zone-map-chips" role="list" aria-label="Acceso rápido a zonas"></div>
          </div>
          <aside class="zone-map-detail" aria-live="polite">
            <span class="zone-kicker"></span>
            <h3></h3>
            <dl class="zone-map-facts">
              <div><dt data-map-i18n="lblEnv"></dt><dd data-zone-env></dd></div>
              <div><dt data-map-i18n="lblSeason"></dt><dd data-zone-season></dd></div>
              <div><dt data-map-i18n="lblCoords"></dt><dd data-zone-coords></dd></div>
            </dl>
            <p></p>
            <div class="zone-map-actions">
              <a class="btn btn-mar" data-zone-cta href="#"></a>
              <a class="btn btn-outline" data-zone-gmaps data-map-i18n="openLoc" href="#" target="_blank" rel="noopener noreferrer"></a>
            </div>
            <small class="zone-map-disclaimer" data-map-i18n="mapDisclaimer"></small>
          </aside>
        </div>
      </div>`;

    tierSection.before(wrapper);

    const chipsHost = wrapper.querySelector('.zone-map-chips');
    const detail = wrapper.querySelector('.zone-map-detail');
    const mapEl = wrapper.querySelector('#nomada-leaflet-map');
    let map = null;
    let activeId = zones[0].id;
    let currentFilter = 'all';
    const markers = new Map();

    const applyMapLabels = () => {
      wrapper.querySelectorAll('[data-map-i18n]').forEach(el => { el.textContent = tr(el.dataset.mapI18n); });
    };

    const pinStyle = (z, isActive) => ({
      radius: isActive ? 10 : (z.group === 'base' ? 8 : 6.5),
      fillColor: isActive ? '#d97f2b' : (z.group === 'base' ? '#c59a6b' : '#1e4a6b'),
      color: isActive ? '#0f2d3b' : '#ffffff',
      weight: isActive ? 3 : 2.5,
      opacity: 1,
      fillOpacity: 0.95
    });

    const renderDetail = z => {
      activeId = z.id;
      detail.querySelector('.zone-kicker').textContent = z.tier;
      detail.querySelector('h3').textContent = z.name;
      detail.querySelector('[data-zone-env]').textContent = z.env;
      detail.querySelector('[data-zone-season]').textContent = z.season;
      detail.querySelector('[data-zone-coords]').textContent = `${z.coords[0].toFixed(4)}, ${z.coords[1].toFixed(4)}`;
      detail.querySelector('p').textContent = z.desc;
      const cta = detail.querySelector('[data-zone-cta]');
      cta.href = z.href;
      cta.textContent = z.label + ' →';
      const gm = detail.querySelector('[data-zone-gmaps]');
      gm.href = `https://www.openstreetmap.org/?mlat=${z.coords[0]}&mlon=${z.coords[1]}#map=13/${z.coords[0]}/${z.coords[1]}`;
      chipsHost.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zone === z.id)));
      if (map && window.L) {
        markers.forEach((m, id) => {
          const item = zones.find(x => x.id === id);
          if (item) {
            m.setStyle(pinStyle(item, id === z.id));
            if (id === z.id) m.bringToFront();
          }
        });
      }
    };

    const focusZone = (z, pan = true) => {
      renderDetail(z);
      if (map && pan) {
        const zoom = z.group === 'base' ? 12 : Math.max(map.getZoom(), 10);
        map.flyTo(z.coords, zoom, { duration: 0.55 });
        const m = markers.get(z.id);
        if (m) m.openPopup();
      }
    };

    const renderChips = filter => {
      chipsHost.replaceChildren();
      const visible = filter === 'all' ? zones : zones.filter(z => z.group === filter);
      visible.forEach(z => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.zone = z.id;
        btn.className = 'zone-chip' + (z.group === 'base' ? ' is-base' : '');
        btn.textContent = z.short;
        btn.setAttribute('aria-pressed', String(z.id === activeId));
        btn.addEventListener('click', () => focusZone(z, true));
        chipsHost.append(btn);
      });
    };

    const applyFilter = filter => {
      currentFilter = filter;
      wrapper.querySelectorAll('[data-map-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mapFilter === filter)));
      renderChips(filter);
      const visible = filter === 'all' ? zones : zones.filter(z => z.group === filter);
      if (map && window.L) {
        markers.forEach((m, id) => {
          const show = visible.some(z => z.id === id);
          if (show && !map.hasLayer(m)) m.addTo(map);
          if (!show && map.hasLayer(m)) map.removeLayer(m);
        });
        if (visible.length === 1) map.flyTo(visible[0].coords, 12, { duration: 0.45 });
        else if (visible.length > 1) map.fitBounds(window.L.latLngBounds(visible.map(z => z.coords)).pad(0.18), { maxZoom: 12 });
      }
      if (!visible.some(z => z.id === activeId) && visible[0]) renderDetail(visible[0]);
    };

    wrapper.querySelectorAll('[data-map-filter]').forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.mapFilter));
    });

    applyMapLabels();
    updaters.push(applyMapLabels);
    renderChips('all');
    renderDetail(zones[0]);

    loadLeaflet()
      .then(L => {
        mapEl.replaceChildren();
        map = L.map(mapEl, { scrollWheelZoom: false, zoomControl: true }).setView([37.75, -1.25], 9);
        const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18
        });
        const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap · &copy; OpenTopoMap',
          maxZoom: 17
        });
        osm.addTo(map);
        L.control.layers({ 'Mapa (OSM)': osm, 'Topográfico': topo }, null, { position: 'topright', collapsed: true }).addTo(map);

        zones.forEach(z => {
          const m = L.circleMarker(z.coords, pinStyle(z, z.id === activeId))
            .bindPopup(`<strong>${z.name}</strong><br><small>${z.env} · ${z.season}</small>`)
            .on('click', () => focusZone(z, false))
            .addTo(map);
          markers.set(z.id, m);
        });

        const activeMarker = markers.get(activeId);
        if (activeMarker) activeMarker.bringToFront();

        map.fitBounds(L.latLngBounds(zones.map(z => z.coords)).pad(0.16), { maxZoom: 10 });
        setTimeout(() => map.invalidateSize(), 250);
        if (currentFilter !== 'all') applyFilter(currentFilter);
      })
      .catch(() => {
        mapEl.innerHTML = `<div class="zone-map-fallback"><strong>${tr('mapFallbackT')}</strong><span>${tr('mapFallbackP')}</span></div>`;
      });
  }

  // 5. Interactive pilot viability calculator on proyecto-intermodular.html
  function initPilotCalculator() {
    const section = document.getElementById('viabilidad');
    if (!section || document.getElementById('pilot-viability-calc')) return;

    const card = document.createElement('div');
    card.id = 'pilot-viability-calc';
    card.className = 'pilot-calc';
    card.innerHTML = `
      <div class="pilot-calc__head">
        <span class="label" data-calc-i18n="calcKicker"></span>
        <h3 data-calc-i18n="calcTitle"></h3>
        <p data-calc-i18n="calcLead"></p>
      </div>
      <div class="pilot-calc__inputs">
        <div class="pilot-calc__field"><label for="pc-outings"><span data-calc-i18n="cOutings"></span><output id="pc-outings-o">6</output></label><input id="pc-outings" type="range" min="1" max="24" value="6"></div>
        <div class="pilot-calc__field"><label for="pc-people"><span data-calc-i18n="cPeople"></span><output id="pc-people-o">10</output></label><input id="pc-people" type="range" min="2" max="20" value="10"></div>
        <div class="pilot-calc__field"><label for="pc-price"><span data-calc-i18n="cPrice"></span><output id="pc-price-o">25 €</output></label><input id="pc-price" type="range" min="10" max="80" step="5" value="25"></div>
        <div class="pilot-calc__field"><label for="pc-var"><span data-calc-i18n="cVar"></span><output id="pc-var-o">6 €</output></label><input id="pc-var" type="range" min="0" max="30" step="1" value="6"></div>
        <div class="pilot-calc__field"><label for="pc-fix"><span data-calc-i18n="cFix"></span><output id="pc-fix-o">90 €</output></label><input id="pc-fix" type="range" min="0" max="300" step="10" value="90"></div>
      </div>
      <div class="pilot-calc__results" aria-live="polite">
        <div class="pilot-calc__kpi"><span data-calc-i18n="rRev"></span><strong id="pc-rev">0 €</strong></div>
        <div class="pilot-calc__kpi"><span data-calc-i18n="rCost"></span><strong id="pc-cost">0 €</strong></div>
        <div class="pilot-calc__kpi pilot-calc__kpi--accent"><span data-calc-i18n="rNet"></span><strong id="pc-net">0 €</strong></div>
        <div class="pilot-calc__kpi"><span data-calc-i18n="rBreak"></span><strong id="pc-break">0</strong></div>
      </div>
      <p class="pilot-calc__note" data-calc-i18n="calcNote"></p>`;

    const update = () => {
      card.querySelectorAll('[data-calc-i18n]').forEach(el => { el.textContent = tr(el.dataset.calcI18n); });
      const outings = +card.querySelector('#pc-outings').value;
      const people = +card.querySelector('#pc-people').value;
      const price = +card.querySelector('#pc-price').value;
      const varCost = +card.querySelector('#pc-var').value;
      const fixCost = +card.querySelector('#pc-fix').value;

      card.querySelector('#pc-outings-o').textContent = outings;
      card.querySelector('#pc-people-o').textContent = people;
      card.querySelector('#pc-price-o').textContent = `${price} €`;
      card.querySelector('#pc-var-o').textContent = `${varCost} €`;
      card.querySelector('#pc-fix-o').textContent = `${fixCost} €`;

      const rev = outings * people * price;
      const cost = outings * (fixCost + people * varCost);
      const net = rev - cost;
      const margin = price - varCost;
      const breakEven = margin > 0 ? Math.ceil(fixCost / margin) : '—';

      const fmt = n => n.toLocaleString('es-ES') + ' €';
      card.querySelector('#pc-rev').textContent = fmt(rev);
      card.querySelector('#pc-cost').textContent = fmt(cost);
      card.querySelector('#pc-net').textContent = (net > 0 ? '+' : '') + fmt(net);
      card.querySelector('#pc-break').textContent = typeof breakEven === 'number' ? `${breakEven} ${tr('rPerOuting')}` : '—';
    };

    card.querySelectorAll('input[type="range"]').forEach(r => r.addEventListener('input', update));
    section.append(card);
    update();
    updaters.push(update);
  }

  // 6. Interactive technical scales (Ferratas, Beaufort, Douglas, Clouds, Climbing, Canyoning)
  function initTechScales() {
    const host = document.getElementById('tech-scales-root');
    if (!host || host.dataset.ready) return;
    host.dataset.ready = '1';

    const svgWrap = (bg, inner) =>
      `<svg viewBox="0 0 240 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect width="240" height="135" fill="${bg}"/>${inner}</svg>`;

    const seaSvg = (level, sky = '#dcecf4', sea = '#1d5d7a', deep = '#113a4e', waveY = 82, amp = 0, foam = false, wind = 0) => {
      const pts = [];
      for (let x = 0; x <= 240; x += 12) {
        const y = waveY + Math.sin((x / 240) * Math.PI * (2 + Math.min(level, 5))) * amp;
        pts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
      }
      const line = pts.join(' ');
      const crest = foam
        ? Array.from({ length: Math.min(level + 1, 6) }, (_, i) => {
            const cx = 22 + i * 38;
            const cy = waveY - amp * 0.72 + (i % 2 ? 4 : -2);
            return `<path d="M${cx - 10},${cy} q6,-5 14,-2 q5,-3 8,2" fill="none" stroke="#fff" stroke-width="${level >= 5 ? 3 : 2}" stroke-linecap="round" opacity=".9"/>`;
          }).join('')
        : '';
      const windLines = wind > 0
        ? Array.from({ length: wind }, (_, i) => {
            const wy = 24 + i * 13;
            const wx = 18 + (i % 2) * 32;
            const wl = 42 + level * 8;
            return `<path d="M${wx},${wy} h${wl}" stroke="#3e6b7c" stroke-width="2" stroke-linecap="round" opacity=".45"/><path d="M${wx + wl},${wy} q6,0 5,-5" fill="none" stroke="#3e6b7c" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>`;
          }).join('')
        : '';
      const sun = level <= 2
        ? `<circle cx="195" cy="30" r="14" fill="#f7d27a" opacity=".9"/>`
        : level >= 5
          ? `<path d="M25,28 q18,-18 42,-8 q20,-16 48,-2 q22,-10 42,6 q18,-6 32,8 q-8,12 -26,12 h-118 q-18,0 -20,-16Z" fill="#5e7684" opacity=".65"/>`
          : '';
      return svgWrap(
        sky,
        `${sun}${windLines}<path d="${line} L240,135 L0,135 Z" fill="${sea}"/><path d="M0,${waveY + 24} Q60,${waveY + 18 + amp * 0.3} 120,${waveY + 26} T240,${waveY + 22} L240,135 L0,135 Z" fill="${deep}" opacity=".45"/><path d="${line}" fill="none" stroke="#e9f6fb" stroke-width="${amp >= 10 ? 3 : 2}" opacity=".85"/>${crest}`
      );
    };

    const rockSvg = (profilePath, color = '#6f7e82', holdColor = '#e3be8e', angleLabel = '', extra = '') =>
      svgWrap(
        '#e8eff2',
        `<path d="M0,135 L0,20 ${profilePath} L240,135 Z" fill="${color}"/><path d="M0,20 ${profilePath}" fill="none" stroke="#46575c" stroke-width="2.5"/>${extra}<circle cx="88" cy="86" r="4" fill="${holdColor}"/><circle cx="118" cy="58" r="4" fill="${holdColor}"/><text x="16" y="24" font-family="sans-serif" font-size="11" font-weight="700" fill="#1e4a6b">${angleLabel}</text>`
      );

    const cloudSvg = (type) => {
      const band = (y, h, label) =>
        `<rect x="0" y="${y}" width="240" height="${h}" fill="#fff" opacity=".2"/><line x1="0" y1="${y}" x2="240" y2="${y}" stroke="#1e4a6b" stroke-dasharray="4 4" stroke-opacity=".22"/><text x="8" y="${y + 12}" font-family="sans-serif" font-size="9" font-weight="700" fill="#1e4a6b" opacity=".75">${label}</text>`;
      const ground = `<path d="M0,122 Q55,112 115,120 T240,118 L240,135 L0,135 Z" fill="#3a6b5c"/>`;
      const shapes = {
        ci: `<path d="M35,34 q30,-10 58,-2 M82,42 q38,-14 74,-3 M120,28 q35,-10 68,2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".95"/>`,
        ac: `<g fill="#f5f8fa" stroke="#a6bac7" stroke-width="1"><ellipse cx="52" cy="64" rx="18" ry="8"/><ellipse cx="86" cy="62" rx="22" ry="9"/><ellipse cx="126" cy="66" rx="20" ry="8"/><ellipse cx="164" cy="63" rx="22" ry="9"/><ellipse cx="198" cy="67" rx="16" ry="7"/></g>`,
        cu: `<g fill="#fff" stroke="#b5c9d6" stroke-width="1"><path d="M62,98 h94 a16,16 0 0 0 -4,-30 a24,24 0 0 0 -42,-12 a20,20 0 0 0 -38,10 a16,16 0 0 0 -10,32Z"/></g>`,
        st: `<rect x="0" y="76" width="240" height="24" fill="#c7d2d9"/><rect x="0" y="84" width="240" height="16" fill="#aebcc6" opacity=".8"/><path d="M40,104 l-4,10 M84,104 l-4,10 M132,104 l-4,10 M180,104 l-4,10" stroke="#5b84a1" stroke-width="1.5" opacity=".6"/>`,
        ns: `<rect x="0" y="48" width="240" height="46" fill="#6f7f8c"/><path d="M0,74 Q60,64 120,76 T240,70 L240,96 L0,96 Z" fill="#52626f"/><path d="M36,96 l-5,18 M68,96 l-5,18 M100,96 l-5,18 M132,96 l-5,18 M164,96 l-5,18 M196,96 l-5,18" stroke="#31688f" stroke-width="2" stroke-linecap="round"/>`,
        cb: `<path d="M58,100 h122 a14,14 0 0 0 2,-26 l-18,-26 h28 q10,-12 -6,-24 h-126 q-16,12 -6,24 h28 l-18,26 a14,14 0 0 0 2,26Z" fill="#5d6b78"/><path d="M74,24 h84 l16,14 h-116Z" fill="#e9eff2"/><path d="M118,98 l-10,16 h10 l-8,15" fill="none" stroke="#f5b82e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M80,102 l-4,15 M152,102 l-4,15" stroke="#2c6387" stroke-width="2"/>`
      };
      const sky = type === 'cb' ? '#b8c8d4' : type === 'ns' ? '#a5b5c1' : type === 'st' ? '#d4dee5' : '#cce4f4';
      return svgWrap(sky, `${band(14, 28, 'ALTA · 6–12 km')}${band(48, 30, 'MEDIA · 2–6 km')}${band(82, 34, 'BAJA · 0–2 km')}${shapes[type]}${ground}`);
    };

    const canyonSvg = (mode) => {
      const walls = `<path d="M0,0 H78 L92,88 L112,135 H0Z" fill="#6b635a"/><path d="M240,0 H164 L150,88 L130,135 H240Z" fill="#57514a"/>`;
      const waterCalm = `<rect x="92" y="102" width="56" height="33" fill="#2d7c98"/>`;
      const waterFast = `<rect x="86" y="88" width="68" height="47" fill="#1d5d7a"/><path d="M98,94 q12,8 0,16 M124,92 q14,10 -2,20 M142,96 q10,8 -4,18" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
      const rope = mode === 'v1'
        ? `<line x1="88" y1="16" x2="106" y2="92" stroke="#e9c496" stroke-width="2.5"/>`
        : mode === 'v3'
          ? `<line x1="84" y1="10" x2="102" y2="62" stroke="#e9c496" stroke-width="2.5"/><line x1="102" y1="62" x2="120" y2="112" stroke="#e9c496" stroke-width="2.5"/><circle cx="102" cy="62" r="3" fill="#fff"/>`
          : '';
      const flow = mode === 'a1'
        ? `${waterCalm}<path d="M104,114 q16,-4 32,0" stroke="#bce6f5" stroke-width="2" fill="none"/>`
        : mode === 'a3'
          ? `<path d="M110,58 q18,22 22,52" stroke="#5db4d1" stroke-width="8" fill="none" opacity=".8"/><rect x="88" y="96" width="64" height="39" fill="#216a87"/><path d="M104,104 q16,-6 32,0" stroke="#fff" stroke-width="2.2" fill="none"/>`
          : mode === 'a5'
            ? `<path d="M106,36 q22,26 16,66" stroke="#7dd0ea" stroke-width="14" fill="none"/>${waterFast}`
            : mode === 'comp'
              ? `<path d="M0,0 H96 L108,135 H0Z" fill="#46413c"/><path d="M240,0 H144 L132,135 H240Z" fill="#3a3632"/><rect x="104" y="102" width="32" height="33" fill="#174d64"/><text x="120" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#e9c496">I–VI</text>`
              : waterCalm;
      return svgWrap('#d8e6ed', `${mode === 'comp' ? '' : walls}${flow}${rope}`);
    };

    const ferrataSvg = (k) => {
      const configs = {
        1: ['L55,120 L185,68 L240,68', '45°', '<path d="M85,108 h14 M112,96 h14 M140,84 h14" stroke="#1e4a6b" stroke-width="2.5"/>'],
        2: ['L70,120 L120,62 L210,56 L240,56', '65°', '<path d="M88,98 h14 M102,82 h14 M116,68 h14" stroke="#1e4a6b" stroke-width="2.5"/>'],
        3: ['L90,120 L105,48 L155,48 L240,48', '80° + puente', '<path d="M106,52 Q165,78 212,50" fill="none" stroke="#c59a6b" stroke-width="3"/>'],
        4: ['L100,120 L105,82 L88,46 L160,34 L240,34', 'Extraplomo', '<path d="M102,94 h14 M96,70 h14 M92,50 h14" stroke="#d97f2b" stroke-width="2.5"/>'],
        5: ['L112,120 L110,80 L80,38 L155,24 L240,24', 'Atlético', '<path d="M108,92 h14 M96,68 h14 M86,46 h14" stroke="#d97f2b" stroke-width="2.5"/>'],
        6: ['L125,120 L120,76 L72,34 L140,18 L240,18', 'Techo / K6', '<path d="M116,92 h14 M98,64 h14 M80,40 h14" stroke="#9b3232" stroke-width="2.5"/>']
      };
      const [path, label, extra] = configs[k];
      return rockSvg(path, k >= 5 ? '#59666b' : '#6f7e82', k >= 5 ? '#d97f2b' : '#e3be8e', label, extra);
    };

    const climbSvg = (lvl) => {
      const configs = {
        1: ['L60,125 L170,40 L240,40', 'Placa tumbada'],
        2: ['L110,125 L118,32 L240,32', 'Vertical fácil'],
        3: ['L120,125 L108,30 L240,30', 'Ligero desplome'],
        4: ['L126,125 L94,28 L240,28', 'Desplome técnico'],
        5: ['L134,125 L76,26 L240,26', 'Gran desplome'],
        6: ['L144,125 L136,78 L58,28 L240,28', 'Techo / Élite']
      };
      const [path, label] = configs[lvl];
      return rockSvg(path, lvl >= 4 ? '#55656b' : '#738285', lvl >= 5 ? '#9b3232' : '#e3be8e', label,
        `<path d="M115,125 L105,65" stroke="#e9c496" stroke-width="2" stroke-dasharray="4 3"/>`);
    };

    const datasets = [
      {
        id: 'ferrata',
        label: 'Vía ferrata (K1–K6)',
        badge: 'Progresión vertical equipada',
        title: 'Escala Hüsler · K1 a K6',
        tip: 'Valora exposición, fuerza de brazos y longitud total del tramo antes de elegir grado. Un paso corto K4 puede exigir más cabeza que fuerza.',
        image: 'assets/images/editorial/hermida.webp',
        imageAlt: 'Vía ferrata vertical equipada en montaña',
        ctaHref: 'articulo-destinos-via-ferrata.html',
        ctaLabel: 'Ver destinos de vía ferrata',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19 10 5l4 8 3-4 3 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 13h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
        items: [
          ['K1', 'Iniciación', 'Baja exposición, peldaños próximos y pendiente suave.', 'low', 1, '45°', ferrataSvg(1)],
          ['K2', 'Poco difícil', 'Pasos verticales cortos y primeros tramos aéreos cómodos.', 'low', 2, '65°', ferrataSvg(2)],
          ['K3', 'Algo difícil', 'Mayor verticalidad, puentes y esfuerzo moderado de brazos.', 'mid', 3, 'Vertical', ferrataSvg(3)],
          ['K4', 'Difícil', 'Tramos extraplomados cortos, resistencia y buena lectura del vértigo.', 'mid', 4, 'Extraplomo', ferrataSvg(4)],
          ['K5', 'Muy difícil', 'Largo, atlético y sostenido; requiere experiencia y técnica.', 'high', 5, 'Atlético', ferrataSvg(5)],
          ['K6', 'Extremadamente difícil', 'Desplomes mantenidos y máxima exigencia física y mental.', 'ext', 6, 'Máximo', ferrataSvg(6)]
        ]
      },
      {
        id: 'beaufort',
        label: 'Viento y mar (Beaufort)',
        badge: 'Viento en nudos y km/h',
        title: 'Escala Beaufort · F0 a F6+',
        tip: 'Incluye el equivalente en nudos (kt) y km/h. En costa y aire la dirección del viento (tierra vs mar) importa tanto como la fuerza.',
        image: 'assets/images/optimized/waterman-weekend-640.webp',
        imageAlt: 'Condiciones de viento y mar en la costa mediterránea',
        ctaHref: '#referencia-meteo',
        ctaLabel: 'Ver AEMET, Windguru y Windy',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h11a3 3 0 1 0-3-3M3 14h15a2.5 2.5 0 1 1-2.5 2.5M3 18h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        items: [
          ['F0–F1', 'Calma · Ventana ideal', '0–5 nudos · 0–9 km/h. Mar llano o rizado; ideal para snorkel, kayak y vuelo suave.', 'low', 1, '0–9 km/h', seaSvg(0, '#e2f1f8', '#2a7999', '#164c64', 86, 1, false, 0)],
          ['F2', 'Brisa ligera', '6–10 nudos · 11–19 km/h. Olas pequeñas; buenas condiciones de iniciación con control de vuelta.', 'low', 2, '11–19 km/h', seaSvg(1, '#dceef7', '#236e8c', '#134257', 84, 3, false, 1)],
          ['F3', 'Brisa moderada', '11–16 nudos · 20–29 km/h. Borreguillos aislados; valorar grupo, ruta y alternativa en abrigo.', 'mid', 3, '20–29 km/h', seaSvg(2, '#d2e4ee', '#1e607c', '#10384a', 82, 5, true, 2)],
          ['F4', 'Bonancible', '17–21 nudos · 30–39 km/h. Olas más largas y espuma; exige experiencia o cambio de actividad.', 'mid', 4, '30–39 km/h', seaSvg(3, '#c5d7e2', '#1b536b', '#0f2f3f', 80, 8, true, 3)],
          ['F5', 'Fresquito', '22–27 nudos · 40–50 km/h. Mar gruesa; no apto para iniciación, revisar aplazamiento.', 'high', 5, '40–50 km/h', seaSvg(4, '#b2c4cf', '#184458', '#0d2633', 78, 11, true, 4)],
          ['F6+', 'Fresco / Temporal', '≥28 nudos · ≥51 km/h. Viento fuerte y oleaje peligroso; cancelación operativa.', 'ext', 6, '≥51 km/h', seaSvg(6, '#96aab7', '#133748', '#0a1f2a', 76, 15, true, 5)]
        ]
      },
      {
        id: 'douglas',
        label: 'Estado de la mar (Douglas)',
        badge: 'Altura de ola en metros',
        title: 'Escala Douglas · D0 a D9',
        tip: 'Mide el estado de la mar por la altura significativa de ola (mar de viento o mar de fondo). Úsala junto a Beaufort y el periodo de ola.',
        image: 'assets/images/optimized/mar-de-acero-640.webp',
        imageAlt: 'Oleaje y estado del mar mediterráneo',
        ctaHref: 'https://www.puertos.es/es-es/oceanografia/Paginas/portus.aspx',
        ctaLabel: 'Consultar oleaje en Puertos',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 14c2.5-3 5-3 7.5 0s5 3 7.5 0 4.5-3 5-2M2 18c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 4.5-2.5 5-1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
        items: [
          ['D0', 'Calma · Llana', 'Superficie como un espejo. Óptima para kayak, SUP, snorkel y bautismos.', 'low', 1, '0 m', seaSvg(0, '#e3f2fa', '#287a9c', '#154e66', 86, 0.5, false, 0)],
          ['D1–D2', 'Rizada / Marejadilla', 'Ondulación suave sin espuma continua. Buenas condiciones de iniciación.', 'low', 2, '0–0,5 m', seaSvg(1, '#dcecf5', '#216e8f', '#134459', 84, 3, false, 0)],
          ['D3', 'Marejada', 'Olas cortas con crestas visibles. Valorar entradas/salidas en cala y estabilidad.', 'mid', 3, '0,5–1,25 m', seaSvg(2, '#d2e2ec', '#1d5d7a', '#10394b', 81, 6, true, 1)],
          ['D4', 'Fuerte marejada', 'Olas bien definidas y espuma frecuente. Limita kayak y coasteering a nivel medio.', 'mid', 4, '1,25–2,5 m', seaSvg(3, '#c2d3de', '#184e68', '#0d2e3f', 79, 9, true, 2)],
          ['D5–D6', 'Gruesa / Muy gruesa', 'Crestas altas y rompientes intensas. No apta para actividades recreativas de costa.', 'high', 5, '2,5–6 m', seaSvg(5, '#a8bcc8', '#144156', '#0b2532', 76, 13, true, 3)],
          ['D7–D9', 'Arbolada / Montañosa', 'Temporal marítimo severo. Peligro extremo; suspender toda salida.', 'ext', 6, '> 6 m', seaSvg(6, '#8ea1ae', '#103242', '#091b25', 74, 17, true, 4)]
        ]
      },
      {
        id: 'nubes',
        label: 'Nubes (Atlas)',
        badge: 'Lectura del cielo y altitud',
        title: 'Principales géneros de nubes',
        tip: 'Observar la altura, la forma y la evolución de las nubes anticipa cambios de viento, lluvia o tormenta antes de que lleguen a la zona.',
        image: 'assets/images/optimized/cielo-nomada-640.webp',
        imageAlt: 'Formación de nubes en el cielo sobre entorno natural',
        ctaHref: 'https://www.aemet.es/es/eltiempo/prediccion/municipios/aguilas-id30003',
        ctaLabel: 'Ver avisos en AEMET · Águilas',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17h11a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 8a3.8 3.8 0 0 0-1 9Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
        items: [
          ['Ci', 'Cirros', 'Filamentos blancos muy altos. Buen tiempo actual, pero suelen avisar de frente en 24–48 h.', 'low', 1, '6–12 km', cloudSvg('ci')],
          ['Cu', 'Cúmulos', 'Nubes de algodón con base plana. Buen tiempo mientras no crezcan en vertical.', 'low', 2, '0,5–2 km', cloudSvg('cu')],
          ['Ac', 'Altocúmulos', 'Bancos empedrados en capas medias. Con calor húmedo pueden anunciar tormenta.', 'mid', 3, '2–6 km', cloudSvg('ac')],
          ['St', 'Estratos', 'Manto gris bajo y uniforme. Niebla en cumbres, poca visibilidad y llovizna.', 'mid', 3, '0–2 km', cloudSvg('st')],
          ['Ns', 'Nimboestratos', 'Capa oscura y densa que tapa el sol. Lluvia o nieve persistente y roca resbaladiza.', 'high', 5, '0–4 km', cloudSvg('ns')],
          ['Cb', 'Cumulonimbo', 'Torre vertical con yunque. Tormenta eléctrica, rachas violentas y granizo: buscar refugio.', 'ext', 6, '0,5–12+ km', cloudSvg('cb')]
        ]
      },
      {
        id: 'escalada',
        label: 'Escalada deportiva',
        badge: 'Escala francesa de dificultad',
        title: 'Grados deportivos · 3 a 9a+',
        tip: 'El grado orienta sobre el paso más difícil o la continuidad de la vía, pero no mide la calidad de la roca ni el tipo de aseguramiento.',
        image: 'assets/images/editorial/escalada.jpg',
        imageAlt: 'Escalada deportiva en pared de roca',
        ctaHref: 'articulo-destinos-escalada.html',
        ctaLabel: 'Ver escuelas de escalada',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V8l5-4 4 6 5-3v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="11" r="1.4" fill="currentColor"/><circle cx="14" cy="15" r="1.4" fill="currentColor"/></svg>',
        items: [
          ['3–4+', 'Iniciación', 'Presas grandes, inclinación amable y aprendizaje del aseguramiento.', 'low', 1, 'Placa', climbSvg(1)],
          ['5–5+', 'Básico', 'Rutas más verticales que piden equilibrio, pies y calma.', 'low', 2, 'Vertical', climbSvg(2)],
          ['6a–6b+', 'Intermedio', 'Presas menores, lectura de secuencia y continuidad moderada.', 'mid', 3, 'Desplome', climbSvg(3)],
          ['6c–7a+', 'Avanzado', 'Exige fuerza de dedos, técnica precisa y gestión de caídas.', 'high', 4, 'Técnico', climbSvg(4)],
          ['7b–8a+', 'Alto rendimiento', 'Entrenamiento específico, desplomes y gran exigencia técnica.', 'ext', 5, 'Fuerte', climbSvg(5)],
          ['8b–9a+', 'Élite', 'Grado reservado a escaladores de muy alto nivel.', 'ext', 6, 'Techo', climbSvg(6)]
        ]
      },
      {
        id: 'barrancos',
        label: 'Barrancos (v / a / I–VI)',
        badge: 'Cotación francesa de descenso',
        title: 'Vertical (v), acuático (a) y compromiso (I–VI)',
        tip: 'La dificultad real se lee combinando las tres letras. Un caudal que sube tras tormentas transforma por completo un barranco sencillo.',
        image: 'assets/images/editorial/formiga.webp',
        imageAlt: 'Descenso de barrancos en cañón acuático',
        ctaHref: 'articulo-destinos-barranquismo.html',
        ctaLabel: 'Ver destinos de barranquismo',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v10a4 4 0 0 0 8 0V4M4 19c2 1.2 4 1.2 6 0s4-1.2 6 0 4 1.2 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        items: [
          ['v1–v2', 'Vertical baja', 'Rápeles cortos o destrepes sencillos; ideal para descubrir la cuerda.', 'low', 1, 'Vertical', canyonSvg('v1')],
          ['v3–v4', 'Vertical media', 'Rápeles encadenados y maniobras que exigen control y ritmo.', 'mid', 3, 'Vertical', canyonSvg('v3')],
          ['a1–a2', 'Acuático bajo', 'Poca corriente o caudal estacional; neopreno según temperatura.', 'low', 2, 'Agua baja', canyonSvg('a1')],
          ['a3–a4', 'Acuático medio', 'Corriente apreciable, saltos o toboganes que requieren valoración.', 'mid', 4, 'Corriente', canyonSvg('a3')],
          ['a5–a7', 'Acuático alto', 'Caudal fuerte, movimientos de agua complejos y alto compromiso.', 'ext', 6, 'Caudal alto', canyonSvg('a5')],
          ['I–VI', 'Compromiso', 'Duración, escapatorias y aislamiento del entorno (de I a VI).', 'high', 5, 'Entorno', canyonSvg('comp')]
        ]
      }
    ];

    const tabs = document.createElement('div');
    tabs.className = 'scales-tabs';
    tabs.setAttribute('role', 'tablist');
    const hero = document.createElement('div');
    hero.className = 'scale-hero';
    const grid = document.createElement('div');
    grid.className = 'scales-grid';
    grid.setAttribute('role', 'tabpanel');

    const meter = (level, tone) =>
      `<div class="scale-meter" aria-label="Nivel ${level} de 6">${Array.from({ length: 6 }, (_, i) =>
        `<span class="scale-meter__seg${i < level ? ` is-on is-${tone}` : ''}"></span>`
      ).join('')}</div>`;

    const show = ds => {
      tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.scale === ds.id)));
      const ext = ds.ctaHref.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
      hero.innerHTML = `
        <figure class="scale-hero__media">
          <img src="${ds.image}" alt="${ds.imageAlt}" loading="lazy" decoding="async">
        </figure>
        <div class="scale-hero__body">
          <span class="scale-hero__badge">${ds.badge}</span>
          <h3>${ds.title}</h3>
          <p>${ds.tip}</p>
          <a class="scale-hero__link" href="${ds.ctaHref}"${ext}>${ds.ctaLabel} →</a>
        </div>`;
      grid.innerHTML = ds.items.map(([grade, title, desc, tone, level, metric, visual]) => `
        <article class="scale-card scale-card--${tone}">
          <figure class="scale-card__visual">${visual}</figure>
          <div class="scale-card__head">
            <span class="scale-card__grade">${grade}</span>
            <span class="scale-card__metric">${metric}</span>
            <span class="scale-card__icon">${ds.icon}</span>
          </div>
          ${meter(level, tone)}
          <strong class="scale-card__title">${title}</strong>
          <p>${desc}</p>
        </article>`).join('');
    };

    datasets.forEach(ds => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.scale = ds.id;
      btn.setAttribute('role', 'tab');
      btn.textContent = ds.label;
      btn.addEventListener('click', () => show(ds));
      tabs.append(btn);
    });

    show(datasets[0]);
    host.append(tabs, hero, grid);
  }

  // 7. Fullscreen 5-slide presentation deck on proyecto-intermodular.html
  function initPresentationDeck() {
    const trigger = document.getElementById('open-deck-btn');
    if (!trigger || document.getElementById('deck-overlay')) return;

    const slides = [
      {
        num: 'Diapositiva 01 / 05 · Problema',
        title: '¿POR QUÉ NÓMADA EXTREMO?',
        text: 'En Águilas conviven mar, montaña, roca y cielo, pero la oferta y la preparación para el visitante suelen estar dispersas.',
        points: [
          'Falta una entrada clara que oriente por nivel, entorno y tiempo disponible.',
          'Muchas personas no saben qué material llevar ni qué condiciones vigilar.',
          'Las experiencias se entienden mejor cuando unen aventura, formación y cultura outdoor.'
        ]
      },
      {
        num: 'Diapositiva 02 / 05 · Propuesta',
        title: 'UNA MARCA CON MÉTODO',
        text: 'Nómada Extremo conecta catálogo, escuela, seguridad, logística y audiovisual en una arquitectura digital clara.',
        points: [
          '33 experiencias agrupadas en 8 familias, con distinción entre equipo propio y centro colaborador.',
          'Mapa real OpenStreetMap + Topográfico de 12 zonas, buscador local y 7 idiomas.',
          'Checklist interactiva e imprimible en cada ficha + enlaces oficiales de meteorología.'
        ]
      },
      {
        num: 'Diapositiva 03 / 05 · Piloto',
        title: 'EMPEZAR PEQUEÑO Y REALISTA',
        text: 'Antes de crecer, el proyecto plantea un piloto acotado de 3 meses para validar logística, seguridad y acogida.',
        points: [
          '6 salidas en 3 meses: senderismo interpretativo, orientación y BTT de iniciación.',
          'Fichas de campo imprimibles A4: Cabo Cope, Sierra Almenara y Cuatro Calas.',
          'Seguimiento semanal del documento de clase en 2.º GMN.'
        ]
      },
      {
        num: 'Diapositiva 04 / 05 · Viabilidad',
        title: 'SIMULACIÓN ECONÓMICA EN VIVO',
        text: 'En la sección de viabilidad de esta página puedes ajustar en tiempo real el escenario del piloto con la calculadora interactiva.',
        points: [
          'Ejemplo base: 6 salidas × 10 personas × 25 € = 1.500 € de ingresos estimados.',
          'Costes de ejemplo: 6 × (90 € fijos + 10 × 6 € variables) = 900 €.',
          'Resultado orientativo: +600 € · punto de equilibrio en 5 participantes por salida.'
        ]
      },
      {
        num: 'Diapositiva 05 / 05 · Estado actual',
        title: 'HONESTIDAD Y SIGUIENTES PASOS',
        text: 'Nómada Extremo es actualmente un proyecto académico no operativo desarrollado en el IES Europa de Águilas (2.º GMN, 2026–2027).',
        points: [
          'Sin reservas, cobros, ventas ni acuerdos comerciales cerrados todavía.',
          'Web PWA offline-ready (Service Worker) para poder presentarla incluso sin conexión.',
          'Siguiente paso: seguir completando la memoria intermodular y las guías editoriales.'
        ]
      }
    ];

    const overlay = document.createElement('div');
    overlay.id = 'deck-overlay';
    overlay.className = 'deck-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Presentación de Nómada Extremo');
    overlay.innerHTML = `
      <div class="deck-top">
        <span class="deck-brand">NÓMADA EXTREMO · 2.º GMN · 2026–2027</span>
        <button type="button" class="deck-close" aria-label="Cerrar presentación">×</button>
      </div>
      <div class="deck-stage">
        <article class="deck-slide">
          <span class="deck-slide__num"></span>
          <h2></h2>
          <p></p>
          <ul></ul>
        </article>
      </div>
      <div class="deck-foot">
        <div class="deck-dots" aria-label="Progreso"></div>
        <div class="deck-nav">
          <button type="button" data-deck-prev>← Anterior</button>
          <button type="button" data-deck-next>Siguiente →</button>
        </div>
      </div>`;
    document.body.append(overlay);

    let idx = 0;
    const numEl = overlay.querySelector('.deck-slide__num');
    const h2El = overlay.querySelector('h2');
    const pEl = overlay.querySelector('p');
    const ulEl = overlay.querySelector('ul');
    const dotsEl = overlay.querySelector('.deck-dots');
    const prevBtn = overlay.querySelector('[data-deck-prev]');
    const nextBtn = overlay.querySelector('[data-deck-next]');

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'deck-dot';
      dot.setAttribute('aria-label', `Diapositiva ${i + 1}`);
      dot.addEventListener('click', () => { idx = i; render(); });
      dotsEl.append(dot);
    });

    const render = () => {
      const s = slides[idx];
      numEl.textContent = s.num;
      h2El.textContent = s.title;
      pEl.textContent = s.text;
      ulEl.innerHTML = s.points.map(pt => `<li>${pt}</li>`).join('');
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === slides.length - 1;
      dotsEl.querySelectorAll('button').forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    };

    const openDeck = () => {
      idx = 0;
      render();
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      overlay.querySelector('.deck-close').focus();
    };
    const closeDeck = () => {
      overlay.hidden = true;
      document.body.style.overflow = '';
      trigger.focus();
    };

    trigger.addEventListener('click', openDeck);
    overlay.querySelector('.deck-close').addEventListener('click', closeDeck);
    prevBtn.addEventListener('click', () => { if (idx > 0) { idx--; render(); } });
    nextBtn.addEventListener('click', () => { if (idx < slides.length - 1) { idx++; render(); } });
    document.addEventListener('keydown', e => {
      if (overlay.hidden) return;
      if (e.key === 'Escape') closeDeck();
      if (e.key === 'ArrowRight' && idx < slides.length - 1) { idx++; render(); }
      if (e.key === 'ArrowLeft' && idx > 0) { idx--; render(); }
    });
  }

  const run = () => {
    initChecklist();
    initFavorites();
    initRecommender();
    initZoneMap();
    initPilotCalculator();
    initTechScales();
    initPresentationDeck();
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      if (['mapa-interactivo', 'nomada-svg-map', 'activity-recommender', 'material-y-condiciones', 'pilot-viability-calc', 'escalas-tecnicas'].includes(id)) {
        const el = document.getElementById(id);
        if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'auto', block: 'start' }));
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();
