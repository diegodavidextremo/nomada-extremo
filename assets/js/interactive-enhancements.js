/* Interactive enhancements: recommender (actividades), SVG zone map (zonas), and printable checklist (activity sheets). */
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

  // 3. Lightweight interactive SVG map on zonas.html
  function initZoneMap() {
    const tierSection = document.getElementById('mapa-territorial-ampliado');
    if (!tierSection || document.getElementById('nomada-svg-map')) return;

    const zones = [
      { id: 'aguilas', name: 'Águilas (base)', x: 162, y: 274, tier: '01 · Base', desc: 'Calas, puerto, Isla del Fraile, senderos y litoral cercano para kayak, snorkel, BTT y rutas interpretativas.', href: 'actividades.html#mar', label: 'Ver actividades de mar' },
      { id: 'cope', name: 'Cabo Cope y Calabardina', x: 196, y: 264, tier: '01 · Base', desc: 'Referencia para kayak, coasteering controlado, snorkel y senderismo costero.', href: 'kayak-mar.html', label: 'Ver Kayak de mar' },
      { id: 'cuatrocalas', name: 'Cuatro Calas', x: 132, y: 288, tier: '01 · Base', desc: 'Calas someras ideales para snorkel, iniciación y educación ambiental.', href: 'snorkel-aventura.html', label: 'Ver Snorkel' },
      { id: 'almenara', name: 'Sierra de la Almenara', x: 174, y: 224, tier: '02 · Cercanía', desc: 'Senderismo, crestas suaves, orientación y BTT con vistas al Mediterráneo.', href: 'senderismo-guiado.html', label: 'Ver Senderismo' },
      { id: 'mazarron', name: 'Mazarrón y La Azohía', x: 256, y: 248, tier: '03 · Murcia', desc: 'Costa salvaje, cuevas costeras, kayak y buceo en salidas especiales.', href: 'bautismo-buceo.html', label: 'Ver Buceo' },
      { id: 'tinoso', name: 'Cabo Tiñoso', x: 282, y: 260, tier: '03 · Murcia', desc: 'Acantilado técnico para kayak avanzado y fotografía marina con mar estable.', href: 'actividades.html#mar', label: 'Ver Mar y Costa' },
      { id: 'espuna', name: 'Sierra Espuña', x: 210, y: 158, tier: '03 · Murcia', desc: 'Montaña, barrancos secos, vías ferratas, escalada y rápel técnico.', href: 'via-ferrata.html', label: 'Ver Vía ferrata' },
      { id: 'almadenes', name: 'Almadenes y Calasparra', x: 154, y: 74, tier: '03 · Murcia', desc: 'Cañón interior, rafting, kayak de río y espeleoaventura.', href: 'actividades.html#barrancos', label: 'Ver Barrancos y río' },
      { id: 'ricote', name: 'Valle de Ricote y Cieza', x: 248, y: 88, tier: '03 · Murcia', desc: 'Rutas interpretativas, BTT y agua interior en salidas de jornada.', href: 'actividades.html#btt', label: 'Ver BTT' },
      { id: 'cresta', name: 'Cresta del Gallo', x: 300, y: 132, tier: '03 · Murcia', desc: 'Roca próxima a Murcia para escalada, rápel y progresión vertical.', href: 'actividades.html#vertical', label: 'Ver Vertical' },
      { id: 'marmenor', name: 'Mar Menor', x: 382, y: 204, tier: '03 · Murcia', desc: 'Laguna litoral para windsurf, wingfoil, kitesurf y SUP según normativa y viento.', href: 'actividades.html#foil', label: 'Ver Foil y viento' },
      { id: 'palos', name: 'Cabo de Palos', x: 406, y: 238, tier: '03 · Murcia', desc: 'Referente de buceo y formación SSI mediante centros autorizados.', href: 'open-water.html', label: 'Ver Open Water SSI' }
    ];

    const wrapper = document.createElement('section');
    wrapper.id = 'nomada-svg-map';
    wrapper.className = 'zone-map-section bg-blanco';
    wrapper.innerHTML = `
      <div class="container">
        <span class="label">Mapa esquemático interactivo</span>
        <h2 class="titulo">EXPLORA <span class="mar">EL TERRITORIO</span></h2>
        <div class="divisor"></div>
        <div class="zone-map-layout">
          <div class="zone-map-canvas">
            <svg viewBox="0 0 470 330" role="img" aria-label="Mapa esquemático de zonas de aventura de Águilas y la Región de Murcia">
              <rect width="470" height="330" rx="16" fill="#dceaf0"/>
              <path d="M25,20 L315,20 L370,65 L408,145 L430,225 L410,250 L365,246 L310,268 L260,252 L212,268 L165,280 L122,296 L78,312 L25,312 Z" fill="#f3f0e7" stroke="#9ab2b7" stroke-width="2"/>
              <path d="M368,175 Q395,180 398,215 Q388,236 370,228 Z" fill="#b7d7e6" stroke="#7da3b4" stroke-width="1.5"/>
              <text x="58" y="56" fill="#6f8990" font-size="11" font-weight="700" letter-spacing="1.5">REGIÓN DE MURCIA</text>
              <text x="335" y="294" fill="#3a6b82" font-size="11" font-weight="700" letter-spacing="2">MAR MEDITERRÁNEO</text>
              <text x="394" y="170" fill="#3a6b82" font-size="9" font-weight="600">Mar Menor</text>
              <g class="zone-pins"></g>
            </svg>
          </div>
          <aside class="zone-map-detail" aria-live="polite">
            <span class="zone-kicker"></span>
            <h3></h3>
            <p></p>
            <a class="btn btn-mar" href="#"></a>
            <small class="zone-map-disclaimer">Mapa esquemático orientativo (no cartografía náutica ni topográfica oficial).</small>
          </aside>
        </div>
      </div>`;

    const svgNS = 'http://www.w3.org/2000/svg';
    const pinsGroup = wrapper.querySelector('.zone-pins');
    const detail = wrapper.querySelector('.zone-map-detail');

    const selectZone = z => {
      detail.querySelector('.zone-kicker').textContent = z.tier;
      detail.querySelector('h3').textContent = z.name;
      detail.querySelector('p').textContent = z.desc;
      const link = detail.querySelector('a');
      link.href = z.href;
      link.textContent = z.label + ' →';
      pinsGroup.querySelectorAll('g').forEach(g => {
        const active = g.dataset.zone === z.id;
        g.classList.toggle('is-active', active);
        g.setAttribute('aria-pressed', String(active));
      });
    };

    zones.forEach(z => {
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'zone-pin' + (z.id === 'aguilas' ? ' is-base' : ''));
      g.setAttribute('transform', `translate(${z.x},${z.y})`);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', z.name);
      g.dataset.zone = z.id;

      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('r', z.id === 'aguilas' ? '10' : '7.5');
      const t = document.createElementNS(svgNS, 'text');
      t.setAttribute('x', z.x > 330 ? '-12' : '12');
      t.setAttribute('y', '4');
      t.setAttribute('text-anchor', z.x > 330 ? 'end' : 'start');
      t.textContent = z.name.split(' (')[0].split(' y ')[0];
      g.append(c, t);

      g.addEventListener('click', () => selectZone(z));
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectZone(z); }
      });
      pinsGroup.append(g);
    });

    selectZone(zones[0]);
    tierSection.before(wrapper);
  }

  const run = () => {
    initChecklist();
    initRecommender();
    initZoneMap();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();
