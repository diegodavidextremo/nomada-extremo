const fs = require('node:fs');
const path = require('node:path');
const guides = require('./editorial-guides.json');
const photos = require('./editorial-photos.json');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => fs.writeFileSync(path.join(root, file), content, 'utf8');
const origin = 'https://diegodavidextremo.github.io/nomada-extremo/';
const stylesheet = '<link rel="stylesheet" href="assets/css/editorial.css?v=20261211-5">';
const article = (type, key) => `articulo-${type}-${key}.html`;
const esc = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const thumbnail = (key) => `<img class="editorial-media" src="assets/images/editorial/${key}-384.webp" width="384" height="216" alt="" loading="lazy" decoding="async">`;

function photo(key) {
  const image = photos[key];
  if (!key) return '';
  if (!image) throw new Error(`Missing editorial photo metadata for ${key}`);
  const file = `assets/images/editorial/${image.file}`;
  return `<figure class="editorial-photo">
    <a class="editorial-photo-open" href="${file}" aria-label="Ampliar foto de ${esc(image.caption)}">
      <img src="${file}" width="${image.width}" height="${image.height}" alt="${esc(image.alt || image.caption)}" loading="lazy" decoding="async">
    </a>
    <figcaption><span>${esc(image.caption)}</span><small><a href="${esc(image.source)}">${esc(image.author)}</a> · <a href="${esc(image.licenseUrl)}">${esc(image.license)}</a>${image.edit === false ? '' : ' · reducida para web'}</small></figcaption>
  </figure>`;
}

function gearCard(key, [item, description], index) {
  const realDescender = key === 'barranquismo' && index === 2;
  const source = realDescender ? photos.kongOka : key === 'escalada' && index === 4 ? photos.grigri : null;
  const file = realDescender ? `assets/images/editorial/${source.file}` : `assets/images/editorial/catalogo/${key}-${index + 1}.webp`;
  const alt = source ? source.caption : `Ilustración de ${item.toLowerCase()}`;
  const credit = source ? `<figcaption><a href="${esc(source.source)}">${esc(source.author)}</a> · <a href="${esc(source.licenseUrl)}">${esc(source.license)}</a>${source.edit === false ? '' : ' · fondo editado'}</figcaption>` : '';
  return `<article class="editorial-card editorial-gear-card">
    <figure class="editorial-gear-media">
      <img src="${file}" width="${realDescender ? source.width : 400}" height="${realDescender ? source.height : 400}" alt="${esc(alt)}" loading="lazy" decoding="async">${credit}
    </figure>
    <div class="editorial-card-body"><h3>${esc(item)}</h3><p>${esc(description)}</p></div>
  </article>`;
}

function destinationCard([place, region, type, features, check, source, , photoKey]) {
  return `<article class="editorial-card">${photo(photoKey)}<div class="editorial-card-body">
    <h3>${esc(place)}</h3><p class="editorial-place-region">${esc(region)}</p>
    <dl class="editorial-specs"><div><dt>Modalidad o grado</dt><dd>${esc(type)}</dd></div><div><dt>Qué encontrarás</dt><dd>${esc(features)}</dd></div><div><dt>Antes de ir</dt><dd>${esc(check)}</dd></div></dl>
    <div class="editorial-links"><a href="${esc(source)}" aria-label="Consultar información de ${esc(place)}">Consultar fuente</a></div>
  </div></article>`;
}

function destinationGroups(places) {
  const groups = Map.groupBy(places, (place) => place[8]);
  return `<nav class="editorial-links editorial-levels" aria-label="Niveles y modalidades">${[...groups.keys()].map((level, index) => `<a href="#nivel-${index + 1}">${esc(level)}</a>`).join('')}</nav>
  ${[...groups].map(([level, entries], index) => `<section class="editorial-level" id="nivel-${index + 1}"><h2>${esc(level)}</h2><div class="editorial-grid editorial-destinations">${entries.map(destinationCard).join('\n')}</div></section>`).join('\n')}
  <div class="editorial-article-copy"><p>Comprueba las condiciones actuales, los accesos y la información del gestor local antes de organizar la visita.</p></div>`;
}

function updateRegion(html, name, content, before) {
  const start = `<!-- ${name} -->`;
  const end = `<!-- /${name} -->`;
  const region = `${start}\n${content}\n${end}`;
  const startIndex = html.indexOf(start);
  if (startIndex >= 0) {
    const endIndex = html.indexOf(end, startIndex);
    if (endIndex < 0) throw new Error(`Incomplete region ${name}`);
    return html.slice(0, startIndex) + region + html.slice(endIndex + end.length);
  }
  if (!html.includes(before)) throw new Error(`Missing insertion point for ${name}`);
  return html.replace(before, `${region}\n${before}`);
}

function addStylesheet(html) {
  const existing = /<link rel="stylesheet" href="assets\/css\/editorial\.css\?v=[^"]+">/;
  return existing.test(html) ? html.replace(existing, stylesheet) : html.replace('</head>', `${stylesheet}\n</head>`);
}

const founderPhotos = [
  'Salto en el Peñón', 'Salto en el Balcón', 'Salto en la Cueva', 'Esquina del Castillo · el lugar',
  'Esquina del Castillo · el salto', 'Escalada en roca', 'Sentado en la Cabeza del Indio',
  'Las Calicas · voltereta', 'Las Calicas · salto a la valla'
];
let founder = read('fundador.html');
if (!founder.includes('2009-06-28')) {
  founder = founder.replace('Experiencias personales · 2022–2026', 'Experiencias personales · 2009–2026')
    .replace('Siete momentos de aventura y formación, ordenados por fecha.', 'Del Castillo y el Peñón a la montaña, el mar y el aire.')
    .replace('<ol class="founder-timeline">', `<ol class="founder-timeline">
      <li><time datetime="2009-06-28">28 junio 2009</time><div><h3>Mis primeros saltos y escaladas</h3><p>Con 10 años descubrí la roca y los saltos al agua en la zona del Castillo y el Peñón de Águilas.</p></div></li>
      <li><time datetime="2012-08-30">30 agosto 2012</time><div><h3>Primer salto desde La Mata</h3><p>Tenía 13 años cuando salté por primera vez desde La Mata, el punto que recuerdo como el más alto de Águilas.</p></div></li>
      <li><span><time datetime="2015-07-12">12</time> y <time datetime="2015-07-25">25 julio 2015</time></span><div><h3>Los dos últimos saltos desde La Mata</h3><p>Volví a saltar dos veces. Tenía 16 años y fueron mis últimos saltos allí.</p></div></li>`);
}
const founderContent = read('tools/editorial-founder.html').trim()
  .replace('<!-- FOUNDER_PHOTOS -->', founderPhotos.map((title) => `<figure class="editorial-photo"><div class="editorial-placeholder"><span>Foto personal próximamente</span></div><figcaption>${esc(title)}</figcaption></figure>`).join('\n      '))
  .replaceAll(/<!-- PHOTO (.+?) -->/g, (_, key) => photo(key));
const founderTimeline = founder.indexOf('id="cronologia-aventuras"');
if (founderTimeline < 0) throw new Error('Missing founder timeline');
const founderInsert = founder.indexOf('</section>', founderTimeline) + '</section>'.length;
if (!founder.includes('<!-- EDITORIAL_FOUNDER -->')) founder = founder.slice(0, founderInsert) + '\n<!-- FOUNDER_EDITORIAL_ANCHOR -->' + founder.slice(founderInsert);
write('fundador.html', addStylesheet(updateRegion(founder, 'EDITORIAL_FOUNDER', founderContent, '<!-- FOUNDER_EDITORIAL_ANCHOR -->')));

const guideIndex = `<section class="bg-crema editorial-section" id="guias-de-aventura" lang="es" translate="no">
  <div class="container">
    <header class="editorial-head">
      <h2 class="titulo">Material <span class="mar">y destinos</span></h2>
      <p>Aprende para qué sirve cada pieza de equipo y compara lugares de España donde practicar cada disciplina.</p>
    </header>
    <form class="editorial-filter" id="editorial-filter" role="search" aria-label="Buscar en las guías de aventura" hidden>
      <label>Buscar guías<input type="search" name="query" placeholder="Ej. casco, Cazorla"></label>
      <label>Disciplina<select name="discipline"><option value="">Todas</option>${guides.map(({key, name}) => `<option value="${key}">${name}</option>`).join('')}</select></label>
    </form>
    <p class="editorial-filter-status" id="editorial-filter-status" role="status" hidden></p>
    <div class="editorial-grid" id="editorial-guide-list">
      ${guides.map(({key, name, description, image, gear, places}) => `<article class="editorial-card" data-discipline="${key}" data-search="${esc([name, description, ...gear.flatMap(([item, details]) => [item, details]), ...places.flatMap(([place, region]) => [place, region])].join(' '))}">
      ${thumbnail(image)}
      <div class="editorial-card-body"><h3>${name}</h3><p>${description}</p><div class="editorial-links"><a href="${article('material', key)}" aria-label="Material de ${name.toLowerCase()}">Ver material</a><a href="${article('destinos', key)}" aria-label="Destinos de ${name.toLowerCase()} en España">Ver destinos</a></div></div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>`;
let blog = read('blog.html').replace(/<section class="bg-crema" style="padding:3rem 0;">[\s\S]*?<\/section>\r?\n/, '');
blog = updateRegion(blog, 'EDITORIAL_GUIDES', guideIndex, '<section class="bg-blanco final-section" id="articulos-destacados">');
if (!blog.includes('assets/js/editorial-filter.js')) blog = blog.replace('</body>', '<script defer src="assets/js/editorial-filter.js?v=20261211"></script>\n</body>');
write('blog.html', addStylesheet(blog));

const baseHead = read('articulo-kayak-aguilas.html').split('</head>')[0]
  .replace(/<meta name="description"[^>]+>\r?\n|<title>.*?<\/title>\r?\n|<meta property="og:image"[^\n]+\n|<link rel="canonical"[^\n]+\n/g, '');
const footer = read('articulo-kayak-aguilas.html').slice(read('articulo-kayak-aguilas.html').indexOf('<div id="footer-placeholder">'));

for (const guide of guides) {
  const {name, key, image, gearIntro, gear, questions, placesIntro, places} = guide;
  for (const type of ['material', 'destinos']) {
    const isGear = type === 'material';
    const title = isGear ? `Material de ${name.toLowerCase()}` : `${name} en España`;
    const intro = isGear ? gearIntro : placesIntro;
    const related = article(isGear ? 'destinos' : 'material', key);
    const body = isGear
      ? `<h2>Qué aporta cada pieza</h2><p class="editorial-visual-note">Las ilustraciones de estudio muestran el tipo de equipo. Las fotografías de producto llevan su crédito.</p><div class="editorial-grid editorial-gear-grid">${gear.map((item, index) => gearCard(key, item, index)).join('\n')}</div>
      <div class="editorial-article-copy"><h2>Qué preguntar antes de la salida</h2><ul>${questions.map((question) => `<li>${esc(question)}</li>`).join('')}</ul><p>Consulta las fichas del fabricante y aprende con un profesional antes de utilizar material técnico.</p></div>`
      : destinationGroups(places);
    write(article(type, key), `${baseHead}<meta name="description" content="${esc(intro)}">
<title>${title} | Nómada Extremo</title>
<meta property="og:image" content="${origin}assets/images/optimized/${image}-960.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${origin}${article(type, key)}">
${stylesheet}
</head>
<body class="site-doc">
<div id="nav-placeholder"></div>
<main class="editorial-article" lang="es" translate="no">
  <div class="container">
    <nav class="breadcrumb" aria-label="Ruta de navegación"><ul><li><a href="index.html">Inicio</a></li><li><a href="blog.html#guias-de-aventura">Blog</a></li><li>${title}</li></ul></nav>
    <header class="editorial-head"><span class="label">${isGear ? 'Guía de equipo' : 'Selección de destinos'}</span><h1 class="titulo">${title}</h1><p>${esc(intro)}</p></header>
    ${body}
    <nav class="editorial-links" aria-label="Más guías"><a href="${related}">${isGear ? `Ver destinos de ${name.toLowerCase()} en España` : `Ver material de ${name.toLowerCase()}`}</a><a href="blog.html#guias-de-aventura">Volver a todas las guías</a></nav>
  </div>
</main>
${footer}`);
  }
}

const sitemap = read('sitemap.xml');
const urls = guides.flatMap(({key}) => ['material', 'destinos'].map((type) => origin + article(type, key)));
const missing = urls.filter((url) => !sitemap.includes(`<loc>${url}</loc>`));
write('sitemap.xml', sitemap.replace('</urlset>', missing.map((url) => `  <url><loc>${url}</loc></url>\n`).join('') + '</urlset>'));
