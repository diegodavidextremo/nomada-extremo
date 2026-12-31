/* Nómada Extremo: arquitectura de navegación y búsqueda local accesible. */
(function () {
  'use strict';
  if (window.__noextGlobalSearchReady) return;
  window.__noextGlobalSearchReady = true;

  const navGroups = [
  {
    "label": "Experiencias",
    "href": "actividades.html",
    "columns": [
      [
        "Catálogo",
        [
          "Actividades",
          "actividades.html"
        ],
        [
          "Packs y bonos",
          "packs.html"
        ],
        [
          "Viajes",
          "viajes.html"
        ]
      ],
      [
        "Formatos",
        [
          "Nómada Naturista",
          "naturistas.html"
        ],
        [
          "Guía de actividades",
          "guia-actividades.html"
        ],
        [
          "Grupos, centros y empresas",
          "grupos.html"
        ]
      ]
    ]
  },
  {
    "label": "Aprender",
    "href": "formacion-gmn.html",
    "columns": [
      [
        "Curso activo",
        [
          "2.º GMN",
          "segundo-gmn.html"
        ],
        [
          "Formación GMN",
          "formacion-gmn.html"
        ]
      ],
      [
        "Progresar",
        [
          "Escuela Nómada",
          "escuela.html"
        ],
        [
          "Logbook",
          "logbook.html"
        ],
        [
          "Credenciales",
          "certificaciones.html"
        ]
      ]
    ]
  },
  {
    "label": "Preparar",
    "href": "seguridad.html",
    "columns": [
      [
        "Criterio",
        [
          "Seguridad y escalas",
          "seguridad.html"
        ],
        [
          "Material y marcas",
          "material.html"
        ],
        [
          "Zonas de aventura",
          "zonas.html"
        ]
      ],
      [
        "Método",
        [
          "Cómo funciona",
          "como-funciona.html"
        ],
        [
          "Formularios",
          "formularios.html"
        ],
        [
          "Alquiler orientativo",
          "alquiler.html"
        ]
      ]
    ]
  },
  {
    "label": "Proyecto",
    "href": "proyecto-intermodular.html",
    "columns": [
      [
        "Memoria central",
        [
          "Proyecto intermodular",
          "proyecto-intermodular.html"
        ],
        [
          "Marco académico",
          "proyecto-academico.html"
        ],
        [
          "Proyecto completo",
          "proyecto-completo.html"
        ]
      ],
      [
        "Visión y estudio",
        [
          "Base y campamento",
          "base-campamento.html"
        ],
        [
          "Horizonte Nómada",
          "horizonte-nomada.html"
        ],
        [
          "Sostenibilidad",
          "sostenibilidad.html"
        ],
        [
          "Transparencia y financiación",
          "transparencia-financiacion.html"
        ]
      ]
    ]
  },
  {
    "label": "Marca",
    "href": "quienes-somos.html",
    "columns": [
      [
        "Identidad",
        [
          "Fundador",
          "fundador.html"
        ],
        [
          "Equipo",
          "equipo.html"
        ],
        [
          "Quiénes somos",
          "quienes-somos.html"
        ]
      ],
      [
        "Compartir",
        [
          "Audiovisual outdoor",
          "audiovisual.html"
        ],
        [
          "Blog y lecturas",
          "blog.html"
        ],
        [
          "Comunidad Nómada",
          "comunidad.html"
        ],
        [
          "Naturaleza Nómada",
          "naturaleza.html"
        ]
      ]
    ]
  }
];

  const searchItems = [
    ['2.º GMN','Aprender','Curso activo 2026-2027, matrícula y profesorado.','segundo-gmn.html','GM2','segundo 2026 2027 profesores matrícula'],
    ['Inicio','Marca','Portada y visión general del proyecto.','index.html','IN','portada home aventura'],
    ['Actividades','Experiencias','Catálogo por medio, nivel, territorio y formato.','actividades.html','EX','deportes catálogo mar montaña aire vertical kayak snorkel buceo escalada ferrata rapel parapente paramotor btt coasteering barranquismo rafting e-foil wingfoil kitesurf windsurf'],
    ['Guía de actividades','Experiencias','Comparativas y criterios para elegir cada experiencia.','guia-actividades.html','GU','comparar puenting snorkel trekking'],
    ['Packs y bonos','Experiencias','Combinaciones, formatos especiales y bonos regalo.','packs.html','PK','packs regalo premium'],
    ['Zonas de aventura','Territorio','Águilas, Murcia y salidas especiales de referencia.','zonas.html','ZO','lugares zonas águilas murcia'],
    ['Viajes','Experiencias','Rutas y escapadas futuras conectadas con la aventura.','viajes.html','VI','viajar escapadas rutas'],
    ['Grupos y empresas','Experiencias','Propuestas para familias, centros, grupos y empresas.','grupos.html','GR','colegios familias empresas'],
    ['Material y marcas','Preparación','Equipamiento técnico, proveedores y criterios de compra.','material.html','MA','equipo cascos cuerdas marcas'],
    ['Alquiler orientativo','Preparación','Qué material podría alquilarse y bajo qué control.','alquiler.html','AL','alquilar material'],
    ['Escuela Nómada','Escuela','Itinerarios formativos y progresión por disciplinas.','escuela.html','ES','cursos formación rutas'],
    ['Formación GMN','Escuela','Aprendizaje, profesorado y evolución académica GMN.','formacion-gmn.html','GM','gmn profesores agradecimientos módulos'],
    ['Seguridad y seguros','Seguridad','Gestión del riesgo, documentación y protocolos.','seguridad.html','SE','riesgo seguro emergencia permisos'],
    ['Certificaciones','Escuela','Credenciales internas y referencias formativas.','certificaciones.html','CE','credenciales insignias'],
    ['Formularios','Documentación','Documentación previa y modelos de información.','formularios.html','FO','documentos salud consentimiento'],
    ['Comunidad','Comunidad','Participación, historias y ecosistema de marca.','comunidad.html','CO','personas historias'],
    ['Logbook','Comunidad','Cuaderno digital de aventuras, progreso e insignias.','logbook.html','LO','registro diario badges'],
    ['Blog y lecturas','Contenido','Artículos técnicos, territorio y cultura outdoor.','blog.html','BL','artículos historias criterio'],
    ['Naturaleza Nómada','Naturaleza','Interpretación y mínimo impacto.','naturaleza.html','NA','medio ambiente educación'],
    ['Sostenibilidad','Naturaleza','Criterios ambientales y relación responsable con el entorno.','sostenibilidad.html','SO','impacto residuos conservación'],
    ['Nómada Naturista','Naturismo','Línea respetuosa basada en privacidad y consentimiento.','naturistas.html','NN','naturismo privacidad kayak yoga'],
    ['Audiovisual','Contenido','Foto, vídeo, POV, 360 y narrativa outdoor.','audiovisual.html','AV','cámara drone fpv reels'],
    ['Quiénes somos','Universo','Identidad, valores y estructura de la marca.','quienes-somos.html','QS','marca identidad'],
    ['Fundador','Universo','Historia y visión de Diego David Extremo.','fundador.html','DD','diego creador'],
    ['Equipo','Universo','Dirección y especialistas por disciplina.','equipo.html','EQ','nuria guías instructores'],
    ['Base y campamento','Universo','Visión conceptual de espacios operativos futuros.','base-campamento.html','BA','hangar instalaciones'],
    ['Horizonte Nómada','Horizonte','Conceptos futuros, tecnología y colaboraciones soñadas.','horizonte-nomada.html','HN','futuro ideas vehículos tecnología'],
    ['Proyecto completo','Proyecto','Arquitectura, servicios y visión integral.','proyecto-completo.html','PR','proyecto total'],
    ['Proyecto intermodular','Proyecto','Defensa académica, objetivos, DAFO y planificación.','proyecto-intermodular.html','PI','intermodular dafo memoria'],
    ['Proyecto académico','Proyecto','Marco no operativo y planteamiento educativo.','proyecto-academico.html','PA','académico conceptual'],
    ['Transparencia y financiación','Proyecto','Escenarios económicos, fases e inversión.','transparencia-financiacion.html','TF','dinero costes inversión'],
    ['Tecnología','Proyecto','Herramientas digitales y arquitectura tecnológica.','tecnologia.html','TE','digital app software'],
    ['Cómo funciona','Proyecto','Recorrido desde la solicitud hasta el cierre.','como-funciona.html','CF','método proceso'],
    ['Preguntas frecuentes','Ayuda','Respuestas sobre actividades y funcionamiento.','faq.html','FAQ','dudas ayuda'],
    ['Contacto','Ayuda','Canales de contacto y solicitud orientativa.','contacto.html','CT','email whatsapp telegram']
  ].map(([title,category,description,href,icon,aliases]) => ({title,category,description,href,icon,aliases}));

  const copy = {
    es:{placeholder:'Buscar actividades, zonas, escuela, seguridad…',quick:'Accesos rápidos',emptyTitle:'No encontramos coincidencias',emptyText:'Prueba con otra actividad, zona o tema.',close:'Cerrar buscador',clear:'Limpiar',search:'Buscar en Nómada Extremo',open:'Abrir buscador',keys:'Flechas para navegar · Intro para abrir',escape:'Esc para cerrar',generic:'Abre la página para explorar esta sección.',universe:'Universo'},
    en:{placeholder:'Search activities, areas, school, safety…',quick:'Quick access',emptyTitle:'No matches found',emptyText:'Try another activity, area or topic.',close:'Close search',clear:'Clear',search:'Search Nómada Extremo',open:'Open search',keys:'Arrows to navigate · Enter to open',escape:'Esc to close',generic:'Open the page to explore this section.',universe:'Universe'},
    nl:{placeholder:'Zoek activiteiten, gebieden, school, veiligheid…',quick:'Snelle toegang',emptyTitle:'Geen resultaten gevonden',emptyText:'Probeer een andere activiteit, regio of onderwerp.',close:'Zoeken sluiten',clear:'Wissen',search:'Zoeken in Nómada Extremo',open:'Zoeken openen',keys:'Pijltjestoetsen om te navigeren · Enter om te openen',escape:'Esc om te sluiten',generic:'Open de pagina om deze sectie te bekijken.',universe:'Universum'},
    fr:{placeholder:'Rechercher activités, zones, école, sécurité…',quick:'Accès rapides',emptyTitle:'Aucun résultat',emptyText:'Essayez une autre activité, zone ou sujet.',close:'Fermer la recherche',clear:'Effacer',search:'Rechercher dans Nómada Extremo',open:'Ouvrir la recherche',keys:'Flèches pour naviguer · Entrée pour ouvrir',escape:'Échap pour fermer',generic:'Ouvrez la page pour explorer cette section.',universe:'Univers'},
    de:{placeholder:'Aktivitäten, Gebiete, Schule, Sicherheit suchen…',quick:'Schnellzugriff',emptyTitle:'Keine Treffer gefunden',emptyText:'Versuche eine andere Aktivität oder Region.',close:'Suche schließen',clear:'Leeren',search:'Nómada Extremo durchsuchen',open:'Suche öffnen',keys:'Pfeiltasten zum Navigieren · Enter zum Öffnen',escape:'Esc zum Schließen',generic:'Öffne die Seite, um diesen Bereich zu erkunden.',universe:'Universum'},
    it:{placeholder:'Cerca attività, zone, scuola, sicurezza…',quick:'Accessi rapidi',emptyTitle:'Nessun risultato',emptyText:'Prova un’altra attività, zona o argomento.',close:'Chiudi ricerca',clear:'Cancella',search:'Cerca in Nómada Extremo',open:'Apri ricerca',keys:'Frecce per navigare · Invio per aprire',escape:'Esc per chiudere',generic:'Apri la pagina per esplorare questa sezione.',universe:'Universo'},
    pt:{placeholder:'Pesquisar atividades, zonas, escola, segurança…',quick:'Acessos rápidos',emptyTitle:'Nenhum resultado',emptyText:'Tente outra atividade, zona ou tema.',close:'Fechar pesquisa',clear:'Limpar',search:'Pesquisar no Nómada Extremo',open:'Abrir pesquisa',keys:'Setas para navegar · Enter para abrir',escape:'Esc para fechar',generic:'Abra a página para explorar esta secção.',universe:'Universo'}
  };
  const navigationCopy = {
    'Experiencias':['Experiences','Expériences','Erlebnisse','Esperienze','Experiências','Ervaringen'],
    'Aprender':['Learn','Apprendre','Lernen','Imparare','Aprender','Leren'],
    'Preparar':['Prepare','Préparer','Vorbereiten','Preparare','Preparar','Voorbereiden'],
    'Proyecto':['Project','Projet','Projekt','Progetto','Projeto','Project'],
    'Descubrir':['Discover','Découvrir','Entdecken','Scoprire','Descobrir','Ontdekken'],
    'Catálogo':['Catalog','Catalogue','Katalog','Catalogo','Catálogo','Catalogus'],
    'Formatos':['Formats','Formats','Formate','Formati','Formatos','Formaten'],
    'Seguridad y escalas':['Safety & scales','Sécurité et échelles','Sicherheit & Skalen','Sicurezza e scale','Segurança e escalas','Veiligheid en schalen'],
    'Explorar':['Explore','Explorer','Entdecken','Esplorare','Explorar','Verkennen'],
    'Curso activo':['Active year','Année active','Aktuelles Jahr','Anno attivo','Ano ativo','Actief jaar'],
    'Progresar':['Progress','Progresser','Fortschritt','Progresso','Progredir','Vooruitgang'],
    'Combinar':['Combine','Combiner','Kombinieren','Combinare','Combinar','Combineren'],
    'Criterio':['Criteria','Critère','Kriterien','Criterio','Critério','Criteria'],
    'Método':['Method','Méthode','Methode','Metodo','Método','Methode'],
    'Memoria central':['Core report','Mémoire centrale','Hauptbericht','Memoria centrale','Memória central','Hoofdverslag'],
    'Visión y estudio':['Vision & study','Vision et étude','Vision & Studie','Visione e studio','Visão e estudo','Visie en studie'],
    'Identidad':['Identity','Identité','Identität','Identità','Identidade','Identiteit'],
    'Compartir':['Share','Partager','Teilen','Condividere','Partilhar','Delen'],
    'Registrar':['Record','Enregistrer','Dokumentieren','Registrare','Registar','Vastleggen'],
    'Cuidar':['Care','Prendre soin','Schützen','Proteggere','Cuidar','Zorg'],
    'Marca':['Brand','Marque','Marke','Brand','Marca','Merk'],
    'Crear':['Create','Créer','Gestalten','Creare','Criar','Creëren'],
    'Documentar':['Document','Documenter','Dokumentieren','Documentare','Documentar','Documenteren'],
    'Validar':['Validate','Valider','Validieren','Validar','Validar','Valideren'],
    'Catálogo de actividades':['Activity catalogue','Catalogue des activités','Aktivitätenkatalog','Catalogo delle attività','Catálogo de atividades','Activiteitencatalogus'],
    'Guía y comparativas':['Guide and comparisons','Guide et comparatifs','Guide und Vergleiche','Guida e confronti','Guia e comparações','Gids en vergelijkingen'],
    'Alquiler orientativo':['Rental guide','Guide de location','Mietübersicht','Guida al noleggio','Guia de aluguer','Huurindicatie'],
    'Credenciales':['Credentials','Certifications','Nachweise','Credenziali','Credenciais','Certificaten'],
    'Comunidad Nómada':['Nomad Community','Communauté Nomade','Nomaden-Community','Comunità Nomade','Comunidade Nomade','Nomad Community']
  };

  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
  const slugify = value => norm(value).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  const lang = () => { const value=(document.documentElement.lang||'es').slice(0,2); return copy[value]?value:'es'; };
  const ui = key => copy[lang()][key] || copy.es[key];
  const tr = value => typeof window.noextTranslate === 'function' ? window.noextTranslate(value) : value;
  const navText = source => {
    if (lang()==='es') return source;
    const index={en:0,fr:1,de:2,it:3,pt:4,nl:5}[lang()];
    return navigationCopy[source]?.[index] || tr(source);
  };

  function linkMarkup(link) {
    const [title,href] = link;
    return `<a href="${href}"${title==='Horizonte Nómada'?' translate="no"':''}><strong data-nav-source="${title}">${title}</strong></a>`;
  }

  function buildNavigation() {
    const menu = document.querySelector('#nav .nav-menu');
    if (menu) {
      menu.classList.add('nav-menu--architecture');
      menu.innerHTML = `<li><a href="index.html">Inicio</a></li>${navGroups.map(group => `
        <li class="nav-mega-parent">
          <a href="${group.href}" class="has-drop" aria-haspopup="true" aria-expanded="false" data-nav-source="${group.label}"${group.label==='Universo'?' data-nav-group="universe"':''}>${group.label}</a>
          <div class="nav-mega${group.columns.length===2?' nav-mega--compact':''}" aria-label="${group.label}">
            ${group.columns.map((column,index)=>`<section${index===2?' class="nav-mega__featured"':''}><span class="nav-mega__eyebrow" data-nav-source="${column[0]}">${column[0]}</span>${column.slice(1).map(linkMarkup).join('')}</section>`).join('')}
          </div>
        </li>`).join('')}<li><a href="contacto.html">Contacto</a></li>`;
      const trigger = document.createElement('button');
      trigger.className = 'nav-search-trigger';
      trigger.type = 'button';
      trigger.dataset.globalSearchOpen = '';
      trigger.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg><span class="nav-search-trigger__key">K</span>';
      menu.after(trigger);
    }

    const mobile = document.getElementById('mobileNav');
    const switcher = mobile?.querySelector('.language-switcher');
    if (mobile && switcher) {
      [...mobile.children].forEach(child => {
        if (child !== switcher && !child.classList.contains('nav-mobile-close')) child.remove();
      });
      const search = document.createElement('button');
      search.className = 'nav-mobile-search';
      search.type = 'button';
      search.dataset.globalSearchOpen = '';
      search.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg><span>Buscar en Nómada Extremo</span><kbd>Ctrl K</kbd>';
      switcher.after(search);
      search.insertAdjacentHTML('afterend','<div class="nav-academic-shortcuts"><a href="proyecto-intermodular.html" data-nav-source="Proyecto intermodular">Proyecto intermodular</a><a href="segundo-gmn.html" data-nav-source="2.º GMN">2.º GMN</a></div>');
      navGroups.forEach(group => {
        const details = document.createElement('details');
        details.className = 'nav-mobile-group';
        const links = group.columns.flatMap(column => column.slice(1));
        details.innerHTML = `<summary data-nav-source="${group.label}">${group.label}</summary><div>${links.map(link => `<a href="${link[1]}" data-nav-source="${link[0]}"${link[0]==='Horizonte Nómada'?' translate="no"':''}>${link[0]}</a>`).join('')}</div>`;
        mobile.appendChild(details);
      });
      mobile.insertAdjacentHTML('beforeend','<a href="index.html">Inicio</a><a href="contacto.html">Contacto</a>');
    }

    const parents = [...document.querySelectorAll('.nav-mega-parent')];
    const closeMegas = except => parents.forEach(parent => {
      if (parent===except) return;
      parent.classList.remove('is-open');
      parent.querySelector(':scope > a')?.setAttribute('aria-expanded','false');
    });
    parents.forEach(parent => parent.querySelector(':scope > a')?.addEventListener('click', event => {

      event.preventDefault();
      const open=!parent.classList.contains('is-open');
      parent.classList.remove('is-dismissed');
      closeMegas(parent);
      parent.classList.toggle('is-open',open);
      event.currentTarget.setAttribute('aria-expanded',String(open));
    }));
    parents.forEach(parent => {
      const anchor=parent.querySelector(':scope > a');
      parent.addEventListener('mouseenter',()=>{parent.classList.remove('is-dismissed');anchor.setAttribute('aria-expanded','true');});
      parent.addEventListener('focusin',()=>{if(!parent.classList.contains('is-dismissed'))anchor.setAttribute('aria-expanded','true');});
      parent.addEventListener('focusout',event=>{if(!parent.contains(event.relatedTarget)){parent.classList.remove('is-open');anchor.setAttribute('aria-expanded','false');}});
      parent.addEventListener('mouseleave',()=>{if(!parent.contains(document.activeElement))anchor.setAttribute('aria-expanded','false');});
      anchor.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();closeMegas(parent);parent.classList.remove('is-dismissed');parent.classList.add('is-open');anchor.setAttribute('aria-expanded','true');parent.querySelector('.nav-mega a')?.focus();}});
    });
    document.addEventListener('click', event => { if(!event.target.closest('.nav-mega-parent')) closeMegas(); });
    document.addEventListener('keydown', event => { if(event.key==='Escape'){ const parent=document.activeElement.closest('.nav-mega-parent');closeMegas();parents.forEach(p=>p.classList.add('is-dismissed'));parent?.querySelector(':scope > a')?.focus();} });
  }

  buildNavigation();

  const overlay=document.createElement('div');
  overlay.className='global-search';
  overlay.setAttribute('aria-hidden','true');
  overlay.dataset.noTranslate='';
  overlay.innerHTML=`<section class="global-search__dialog" role="dialog" aria-modal="true" aria-labelledby="global-search-title">
    <h2 id="global-search-title" class="sr-only">Buscar en Nómada Extremo</h2>
    <div class="global-search__head"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg><input class="global-search__input" type="text" role="searchbox" inputmode="search" autocomplete="off" spellcheck="false" aria-autocomplete="list" aria-controls="global-search-results"><button class="global-search__clear" type="button" hidden aria-label="Limpiar">Limpiar</button><button class="global-search__close" type="button">&times;</button></div>
    <div class="global-search__body"><div class="global-search__section global-search__start"><div class="global-search__label"><span data-search-label="quick"></span></div><div class="global-search__quick"></div></div><div class="global-search__results" id="global-search-results" role="listbox"></div></div>
    <footer class="global-search__foot"><span data-search-label="keys"></span><span><kbd>Esc</kbd> <span data-search-label="escape"></span></span></footer>
  </section>`;
  document.body.appendChild(overlay);

  const dialog=overlay.querySelector('.global-search__dialog');
  const input=overlay.querySelector('.global-search__input');
  const clearButton=overlay.querySelector('.global-search__clear');
  const results=overlay.querySelector('.global-search__results');
  const start=overlay.querySelector('.global-search__start');
  const quick=overlay.querySelector('.global-search__quick');
  const closeButton=overlay.querySelector('.global-search__close');
  let activeIndex=-1;
  let current=[];
  let previousFocus=null;
  let externalLoaded=false;
  let externalLoading=null;
  const allSearchItems=[...searchItems];

  const mergeExternalIndex=async()=>{
    if(externalLoaded)return;
    if(externalLoading)return externalLoading;
    externalLoading=(async()=>{
      try{
        const [assistantRes,specsRes]=await Promise.all([
          fetch('assets/data/assistant-index.json?v=20261229').catch(()=>null),
          fetch('assets/data/activity-specs.json?v=20261229').catch(()=>null)
        ]);
        const existingHrefs=new Set(allSearchItems.map(i=>i.href));
        if(specsRes&&specsRes.ok){
          const specs=await specsRes.json();
          Object.entries(specs).forEach(([name,spec])=>{
            const displayName=name.charAt(0)+name.slice(1).toLowerCase().replace(/\bssi\b/i,'SSI').replace(/\bbtt\b/i,'BTT').replace(/\bsup\b/i,'SUP').replace(/\btravesias\b/gi,'travesías').replace(/\btravesia\b/gi,'travesía');
            const href=spec.ficha||('actividades.html#'+slugify(name));
            if(existingHrefs.has(href))return;
            existingHrefs.add(href);
            allSearchItems.push({
              title:displayName,
              category:spec.familia||'Actividad',
              description:`${spec.duracion||''}${spec.tecnico?' · '+spec.tecnico:''}${spec.zona?' · '+spec.zona:''}`.replace(/^ · /,'')||'Ver ficha técnica y condiciones.',
              href,
              icon:'AC',
              aliases:`${name} ${spec.familia||''} ${spec.zona||''} ${spec.tecnico||''} ${spec.versiones||''} ${spec.temporada||''}`,
              kind:'activity'
            });
          });
        }
        if(assistantRes&&assistantRes.ok){
          const data=await assistantRes.json();
          (data.pages||[]).forEach(p=>{
            if(!p.href||p.href==='404.html'||existingHrefs.has(p.href))return;
            existingHrefs.add(p.href);
            const isArticle=p.href.startsWith('articulo-');
            const isMaterial=p.href.startsWith('articulo-material-');
            const isDestinos=p.href.startsWith('articulo-destinos-');
            allSearchItems.push({
              title:p.title,
              category:isMaterial?'Material':(isDestinos?'Destinos':(isArticle?'Artículo':'Sección')),
              description:(p.keywords||'').slice(0,115)+(p.keywords&&p.keywords.length>115?'…':''),
              href:p.href,
              icon:isMaterial?'MT':(isDestinos?'DE':(isArticle?'AR':'PG')),
              aliases:p.keywords||'',
              kind:isArticle?'article':'page'
            });
          });
        }
        externalLoaded=true;
        if(overlay.classList.contains('is-open')&&input.value.trim())render();
      }catch(_){/* keep curated searchItems as fallback */}
    })();
    return externalLoading;
  };

  const updateCopy=()=>{
    input.placeholder=ui('placeholder');
    input.setAttribute('aria-label',ui('search'));
    clearButton.textContent=ui('clear');
    clearButton.setAttribute('aria-label',ui('clear'));
    closeButton.setAttribute('aria-label',ui('close'));
    overlay.querySelector('#global-search-title').textContent=ui('search');
    overlay.querySelectorAll('[data-search-label]').forEach(node=>node.textContent=ui(node.dataset.searchLabel));
    document.querySelectorAll('[data-global-search-open]').forEach(button=>{button.setAttribute('aria-label',ui('open'));button.title=`${ui('open')} (Ctrl + K)`;});
    document.querySelectorAll('[data-nav-source]').forEach(node=>node.textContent=navText(node.dataset.navSource));
  };
  const renderQuick=()=>{
    quick.innerHTML='';
    ['Kayak','Buceo','Vía ferrata','Proyecto intermodular','Seguridad','Logbook','Horizonte Nómada'].forEach(term=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=tr(term);
      button.addEventListener('click',()=>{input.value=term;render();input.focus();});
      quick.appendChild(button);
    });
  };
  const setActive=index=>{
    const links=[...results.querySelectorAll('.global-search__result')];
    if(!links.length){activeIndex=-1;return;}
    activeIndex=Math.max(0,Math.min(index,links.length-1));
    links.forEach((link,position)=>{const active=position===activeIndex;link.classList.toggle('is-active',active);link.setAttribute('aria-selected',String(active));});
    links[activeIndex].scrollIntoView({block:'nearest'});
  };
  const scoreItem=(item,term,tokens)=>{
    const titleN=norm(item.title);
    const titleTrN=norm(tr(item.title));
    const catN=norm(item.category);
    const descN=norm(item.description);
    const aliasN=norm(item.aliases||'');
    const haystack=`${titleN} ${titleTrN} ${catN} ${descN} ${aliasN}`;
    if(!tokens.every(tok=>haystack.includes(tok)))return 0;
    let score=0;
    if(titleN===term||titleTrN===term)score+=200;
    else if(titleN.startsWith(term)||titleTrN.startsWith(term))score+=120;
    else if(titleN.includes(term)||titleTrN.includes(term))score+=80;
    if(item.kind==='activity')score+=35;
    if(item.href==='actividades.html'&&tokens.some(t=>haystack.includes(t)))score+=15;
    if(item.href==='naturistas.html'&&!term.includes('natur'))score-=10;
    if(catN.includes(term))score+=25;
    if(descN.includes(term))score+=15;
    tokens.forEach(tok=>{if(titleN.includes(tok)||titleTrN.includes(tok))score+=20;if(aliasN.includes(tok))score+=6;});
    return score;
  };
  const render=()=>{
    const raw=input.value.trim();
    clearButton.hidden=!raw;
    const term=norm(raw);
    activeIndex=-1;
    if(!term){start.hidden=false;results.innerHTML='';renderQuick();return;}
    start.hidden=true;
    const tokens=term.split(/\s+/).filter(Boolean);
    current=allSearchItems
      .map(item=>({item,score:scoreItem(item,term,tokens)}))
      .filter(entry=>entry.score>0)
      .sort((a,b)=>b.score-a.score)
      .slice(0,18)
      .map(entry=>entry.item);
    if(!current.length){results.innerHTML=`<div class="global-search__empty"><strong>${esc(ui('emptyTitle'))}</strong><span>${esc(ui('emptyText'))}</span></div>`;return;}
    results.innerHTML=current.map((item,index)=>{
      const translatedDescription=tr(item.description);
      const description=lang()!=='es'&&item.kind!=='activity'&&item.kind!=='article'&&translatedDescription===item.description?ui('generic'):translatedDescription;
      return `<a class="global-search__result" href="${item.href}" role="option" aria-selected="false" data-search-index="${index}"><span class="global-search__icon" aria-hidden="true">${item.icon}</span><span class="global-search__copy"><strong>${esc(tr(item.title))}</strong><small>${esc(description)}</small></span><span class="global-search__category">${esc(tr(item.category))}</span></a>`;
    }).join('');
    setActive(0);
  };
  const open=()=>{
    if(overlay.classList.contains('is-open'))return;
    mergeExternalIndex();
    previousFocus=document.activeElement;updateCopy();renderQuick();overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');document.body.classList.add('global-search-open');requestAnimationFrame(()=>input.focus());
  };
  const close=()=>{
    if(!overlay.classList.contains('is-open'))return;
    overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('global-search-open');input.value='';render();previousFocus?.focus?.({preventScroll:true});
  };

  document.addEventListener('click',event=>{if(event.target.closest('[data-global-search-open]')){event.preventDefault();open();}});
  clearButton.addEventListener('click',()=>{input.value='';render();input.focus();});
  closeButton.addEventListener('click',close);
  overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
  input.addEventListener('input',render);
  input.addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'){event.preventDefault();setActive(activeIndex+1);}
    if(event.key==='ArrowUp'){event.preventDefault();setActive(activeIndex-1);}
    if(event.key==='Enter'&&activeIndex>=0){event.preventDefault();results.querySelectorAll('.global-search__result')[activeIndex]?.click();}
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLocaleLowerCase()==='k'){event.preventDefault();overlay.classList.contains('is-open')?close():open();return;}
    if(event.key==='Escape'&&overlay.classList.contains('is-open'))close();
    if(event.key==='Tab'&&overlay.classList.contains('is-open')){
      const focusable=[...dialog.querySelectorAll('button,input,a[href]')].filter(node=>node.offsetParent!==null);
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  window.addEventListener('noext:languagechange',()=>{updateCopy();render();});
  new MutationObserver(()=>{updateCopy();render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.setTimeout(()=>{updateCopy();render();},500);
  updateCopy();
  render();
})();
