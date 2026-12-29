/* Interactive enhancements: recommender (actividades), real Leaflet geographic map (zonas), and printable checklist (activity sheets). */
(() => {
  'use strict';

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
    reset.textContent = 'Reiniciar';
    header.append(count, reset);

    const list = document.createElement('ul');
    list.className = 'prep-checklist__list';
    const checkboxes = [];

    const update = () => {
      const done = checkboxes.filter(cb => cb.checked).length;
      count.textContent = `${done} / ${checkboxes.length} listo`;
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
    wrap.append(header, list);
    firstP.after(wrap);
  }

  // 2. Interactive 3-step activity recommender on actividades.html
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
            <span class="label">Orientación rápida · 3 clics</span>
            <h2 class="titulo">¿Qué actividad <span class="mar">te encaja?</span></h2>
            <p class="texto">Elige entorno, experiencia y tiempo disponible para ver propuestas orientativas del catálogo.</p>
          </div>
          <div class="rec-controls">
            <fieldset><legend>1. Entorno</legend>
              <div class="rec-options" data-rec-group="env">
                <button type="button" data-val="mar" aria-pressed="true">Mar y costa</button>
                <button type="button" data-val="montana" aria-pressed="false">Montaña y BTT</button>
                <button type="button" data-val="vertical" aria-pressed="false">Vertical y roca</button>
                <button type="button" data-val="aire" aria-pressed="false">Aire</button>
                <button type="button" data-val="mixto" aria-pressed="false">Combinar</button>
              </div>
            </fieldset>
            <fieldset><legend>2. Nivel</legend>
              <div class="rec-options" data-rec-group="level">
                <button type="button" data-val="inicio" aria-pressed="true">Primera vez</button>
                <button type="button" data-val="intermedio" aria-pressed="false">Intermedio</button>
                <button type="button" data-val="avanzado" aria-pressed="false">Avanzado</button>
              </div>
            </fieldset>
            <fieldset><legend>3. Tiempo</legend>
              <div class="rec-options" data-rec-group="time">
                <button type="button" data-val="corta" aria-pressed="true">1–3 h</button>
                <button type="button" data-val="media" aria-pressed="false">Media jornada</button>
                <button type="button" data-val="larga" aria-pressed="false">Día completo</button>
              </div>
            </fieldset>
          </div>
          <div class="rec-results" aria-live="polite"></div>
          <p class="rec-note">Sugerencia orientativa del proyecto académico. No sustituye valoración técnica ni reserva real.</p>
        </div>
      </div>`;

    const state = { env: 'mar', level: 'inicio', time: 'corta' };
    const resultsEl = section.querySelector('.rec-results');

    const render = () => {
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
          <h3>${item.title}</h3>
          <p>${item.why}</p>
          <a class="btn btn-mar" href="${item.href}">Ver ficha →</a>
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
    target.before(section);
  }

  // 3. Real interactive geographic map on zonas.html (Leaflet + CartoDB Voyager / OpenStreetMap with real GPS coords)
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
        <span class="label">Cartografía real · Región de Murcia</span>
        <h2 class="titulo">MAPA DE <span class="mar">ZONAS</span></h2>
        <div class="divisor"></div>
        <div class="zone-map-filters" role="group" aria-label="Filtrar zonas del mapa">
          <button type="button" data-map-filter="all" aria-pressed="true">Todas · 12</button>
          <button type="button" data-map-filter="base" aria-pressed="false">Base Águilas · 3</button>
          <button type="button" data-map-filter="cercania" aria-pressed="false">Cercanía · 1</button>
          <button type="button" data-map-filter="murcia" aria-pressed="false">Región de Murcia · 8</button>
        </div>
        <div class="zone-map-layout">
          <div class="zone-map-stage">
            <div id="nomada-leaflet-map" class="zone-leaflet-canvas" aria-label="Mapa interactivo real de las zonas de aventura en Águilas y la Región de Murcia">
              <div class="zone-map-loading">Cargando mapa de la Región de Murcia…</div>
            </div>
            <div class="zone-map-chips" role="list" aria-label="Acceso rápido a zonas"></div>
          </div>
          <aside class="zone-map-detail" aria-live="polite">
            <span class="zone-kicker"></span>
            <h3></h3>
            <dl class="zone-map-facts">
              <div><dt>Entorno</dt><dd data-zone-env></dd></div>
              <div><dt>Mejor época</dt><dd data-zone-season></dd></div>
              <div><dt>Coordenadas</dt><dd data-zone-coords></dd></div>
            </dl>
            <p></p>
            <div class="zone-map-actions">
              <a class="btn btn-mar" data-zone-cta href="#"></a>
              <a class="btn btn-outline" data-zone-gmaps href="#" target="_blank" rel="noopener noreferrer">Abrir ubicación ↗</a>
            </div>
            <small class="zone-map-disclaimer">Cartografía base © OpenStreetMap / © OpenTopoMap. Ubicaciones aproximadas de referencia académica.</small>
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
        mapEl.innerHTML = `<div class="zone-map-fallback"><strong>No se pudo cargar el mapa externo</strong><span>Puedes explorar igualmente las 12 zonas usando los botones de abajo y el enlace «Abrir ubicación ↗».</span></div>`;
      });
  }

  const run = () => {
    initChecklist();
    initRecommender();
    initZoneMap();
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      if (['mapa-interactivo', 'nomada-svg-map', 'activity-recommender', 'material-y-condiciones'].includes(id)) {
        const el = document.getElementById(id);
        if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'auto', block: 'start' }));
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();
