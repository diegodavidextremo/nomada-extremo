/* NÓMADA EXTREMO — filtros combinables del catálogo */
(function(){
  'use strict';
  const panel=document.querySelector('.activities-filter-section .filter-panel');
  const cards=[...document.querySelectorAll('.ficha')];
  const results = document.getElementById('resultados-actividades');
  if(!panel||!results||!cards.length)return;
  const resultGrid = results.querySelector('.fichas-grid');
  const positions = new Map(cards.map(card => {
    const marker = document.createComment('catalog card position');
    card.before(marker);
    return [card, marker];
  }));
  const sections = new Set(cards.map(card => card.closest('section')).filter(Boolean));
  const norm=v=>String(v||'').toLocaleLowerCase('es-ES').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
  const dimNames={zona:'zona',medio:'medio',nivel:'nivel',tipo:'tipo',duracion:'duracion',grabacion:'grabacion',temporada:'temporada',validacion:'validacion'};
  const sectionMap={montana:['montaña','montaña','otoño-invierno'],vertical:['cuerda','vertical','otoño-invierno'],mar:['mar','agua','primavera-verano'],buceo:['mar','agua','todo el año'],aire:['aire','aire','todo el año'],barrancos:['río','agua','primavera-verano'],btt:['rueda','btt','otoño-invierno'],foil:['mar','agua','primavera-verano'],multiaventura:['montaña','multiaventura','todo el año']};
  const zones=['Águilas','Sierra Almenara','Cabo Cope','Almadenes','Sierra Espuña','Mazarrón','Mar Menor','Totana','Ricote'];
  cards.forEach(card=>{
    const section=card.closest('section'); const id=section?.id||''; const text=norm(card.textContent); const sectionText=norm(section?.textContent);
    const mapped=sectionMap[id]||['montaña','multiaventura','todo el año'];
    card.dataset.medio=mapped[0]; card.dataset.tipo=mapped[1]; card.dataset.temporada=mapped[2];
    card.dataset.nivel=norm(card.dataset.levels||card.querySelector('.nivel-badge')?.textContent||'iniciación');
    card.dataset.zona=zones.filter(z=>sectionText.includes(norm(z))).map(norm).join(',')||'aguilas';
    const tags=[...card.querySelectorAll('.ficha-tag')].map(x=>norm(x.textContent));
    card.dataset.duracion=tags.find(x=>/h|dia|jornada|semana/.test(x))||'medio dia';
    card.dataset.grabacion=card.querySelector('.ficha-badges')?'si':'parcial';
    card.dataset.validacion=/extremo|avanzado|tecnic|operador|proveedor/.test(text)?'requiere tecnica':'no requiere tecnica';
  });
  const selected=new Map();
  const groups=[...panel.querySelectorAll('.filter-group')];
  groups.forEach((group,index)=>{
    const key=dimNames[norm(group.querySelector('strong')?.textContent)]; if(!key)return;
    selected.set(key,new Set());
    group.querySelectorAll('.filter-chip').forEach(chip=>{
      chip.setAttribute('role','button'); chip.setAttribute('tabindex','0'); chip.setAttribute('aria-pressed','false'); chip.dataset.filterDimension=key; chip.dataset.filterValue=norm(chip.textContent);
      const toggle=()=>{const set=selected.get(key),v=chip.dataset.filterValue;set.has(v)?set.delete(v):set.add(v);chip.classList.toggle('is-active',set.has(v));chip.setAttribute('aria-pressed',String(set.has(v)));apply();};
      chip.addEventListener('click',toggle);chip.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
    });
  });
  let query='';
  const search=document.createElement('label');search.className='catalog-search';search.innerHTML='<span>Buscar actividad o modalidad</span><input type="search" placeholder="Buscar actividad o modalidad" autocomplete="off">';panel.prepend(search);search.querySelector('input').addEventListener('input',event=>{query=norm(event.target.value);apply();});
  const tools=document.createElement('div'); tools.className='activity-filter-tools'; tools.innerHTML='<p class="activity-filter-count" aria-live="polite"></p><button class="btn btn-outline activity-filter-clear" type="button">Limpiar filtros</button>';
  panel.append(tools);
  const empty=document.createElement('div');empty.className='activity-filter-empty';empty.hidden=true;empty.setAttribute('role','status');empty.textContent='No hay actividades que coincidan con esta combinación. Prueba a limpiar algún filtro.';
  const featured = document.querySelector('#top-fichas');
  const familyNav = document.querySelector('.catalog-navigation');
  results.append(empty);
  const share = document.createElement('div');
  share.className = 'catalog-share';
  share.setAttribute('data-no-translate', '');
  share.innerHTML = '<button class="btn btn-outline" type="button"></button><label hidden><span></span><input type="url" readonly></label><p role="status"></p>';
  results.prepend(share);
  const shareButton = share.querySelector('button');
  const shareFallback = share.querySelector('label');
  const shareInput = share.querySelector('input');
  const shareStatus = share.querySelector('[role="status"]');
  let shareMessage = '';
  const hasFilters = () => Boolean(query || [...selected.values()].some(values => values.size));
  const matches=(card,key,values)=>!values.size||[...values].some(v=>norm(card.dataset[key]).split(',').some(item=>item.includes(v)||v.includes(item)));
  const translate=source=>window.noextTranslate?.(source)||source;
  function updateShareLabels(){
    shareButton.textContent = translate('Copiar enlace a estos resultados');
    shareFallback.querySelector('span').textContent = translate('Enlace a los resultados');
    shareStatus.textContent = shareMessage ? translate(shareMessage) : '';
  }
  shareButton.addEventListener('click', async () => {
    const url = new URL(location.href);
    url.hash = '';
    try {
      await navigator.clipboard.writeText(url.href);
      shareFallback.hidden = true;
      shareMessage = 'Enlace copiado';
    } catch {
      shareInput.value = url.href;
      shareFallback.hidden = false;
      shareMessage = 'Selecciona y copia el enlace.';
      shareInput.focus();
      shareInput.select();
    }
    updateShareLabels();
  });
  function updateLabels(){tools.querySelector('.activity-filter-clear').textContent=translate('Limpiar filtros');tools.querySelector('.activity-filter-clear').hidden=!hasFilters();tools.querySelector('.activity-filter-count').textContent=visibleCount+' '+translate(visibleCount===1?'propuesta encontrada':'propuestas encontradas');empty.textContent=translate('No hay actividades que coincidan con esta combinación. Prueba a limpiar algún filtro.');}
  let visibleCount=cards.length;
  const selectedMatches=card=>[...selected].every(([k,v])=>matches(card,k,v))&&(!query||norm(card.dataset.search+' '+card.textContent).includes(query));
  function apply(){
    saveFilters();
    const filtered = hasFilters();
    visibleCount = 0;
    for (const card of cards) {
      const show = !filtered || selectedMatches(card);
      card.hidden = !show;
      if (show) visibleCount++;
      if (filtered && show) {
        if (resultGrid.children[visibleCount - 1] !== card) {
          resultGrid.insertBefore(card, resultGrid.children[visibleCount - 1] || null);
        }
      } else {
        const marker = positions.get(card);
        if (marker.nextSibling !== card) marker.after(card);
      }
    }
    for (const section of sections) section.hidden = filtered;
    results.hidden = !filtered;
    resultGrid.hidden = visibleCount === 0;
    empty.hidden = visibleCount !== 0;
    if (featured) featured.hidden = filtered;
    if (familyNav) familyNav.hidden = filtered;
    shareFallback.hidden = true;
    shareMessage = '';
    updateShareLabels();
    updateLabels();
  }
  tools.querySelector('button').addEventListener('click',()=>{query='';search.querySelector('input').value='';selected.forEach(s=>s.clear());panel.querySelectorAll('.filter-chip').forEach(c=>{c.classList.remove('is-active');c.setAttribute('aria-pressed','false');});apply();});
  window.addEventListener('noext:languagechange',updateLabels);
  window.addEventListener('noext:languagechange',updateShareLabels);
  document.querySelectorAll('.catalog-navigation a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.catalog-navigation details').open=false;}));
  function saveFilters(){
    const url=new URL(location.href);
    url.searchParams.delete('q');if(query)url.searchParams.set('q',query);
    selected.forEach((values,key)=>{url.searchParams.delete('f-'+key);if(values.size)url.searchParams.set('f-'+key,[...values].join('|'));});
    history.replaceState(null,'',url);
  }
  const restored=new URLSearchParams(location.search);
  query=norm(restored.get('q'));search.querySelector('input').value=restored.get('q')||'';
  selected.forEach((values,key)=>{for(const value of (restored.get('f-'+key)||'').split('|').filter(Boolean))values.add(value);});
  const filterGroups = panel.querySelector('.filter-groups');
  if (filterGroups && [...selected.values()].some(values => values.size)) filterGroups.open = true;
  panel.querySelectorAll('.filter-chip').forEach(chip=>{const active=selected.get(chip.dataset.filterDimension)?.has(chip.dataset.filterValue)||false;chip.classList.toggle('is-active',active);chip.setAttribute('aria-pressed',String(active));});
  apply();
})();
