/* Shared progressive enhancements: no account, tracking or commercial submission. */
(() => {
  'use strict';
  const run = () => {
    const tr = source => window.noextTranslate?.(source) || source;
    const indexTargets = new Map();
    const headingLabel = h => {
      const copy = h.cloneNode(true);
      copy.querySelectorAll('br').forEach(br=>br.replaceWith(document.createTextNode(' ')));
      const authored = h.dataset.indexLabel || h.closest('[data-chapter]')?.dataset.chapter;
      return (authored ? tr(authored) : copy.textContent).replace(/\s+/g,' ').replace(/([.!?])(?=\p{L})/gu,'$1 ').trim();
    };
    document.querySelectorAll('[data-contact-hub]').forEach(link=>{
      const peers=[...link.parentElement.querySelectorAll(':scope > [data-contact-hub]')];
      const existing=link.parentElement.querySelector(':scope > a[href^="contacto.html"]:not([data-contact-hub])');
      if(existing || peers[0]!==link)link.remove();
    });
    const backgrounds = [...document.querySelectorAll('[data-background-src]')];
    const reveal = node => {node.style.backgroundImage = 'url(' + JSON.stringify(node.dataset.backgroundSrc) + ')';};
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target);}}),{rootMargin:'300px'});
      backgrounds.forEach(node=>observer.observe(node));
    } else backgrounds.forEach(reveal);
    const tableRegions = [...document.querySelectorAll('.responsive-table,.finance-table-wrap')];
    tableRegions.forEach(region => {
      region.tabIndex = 0;
      region.setAttribute('role', 'region');
      const caption = region.querySelector('caption');
      if (caption) {
        caption.id ||= 'table-caption-' + tableRegions.indexOf(region);
        region.setAttribute('aria-labelledby', caption.id);
      } else region.setAttribute('aria-label', tr('Tabla desplazable'));
    });
    const meta = document.querySelector('.site-activity .activity-meta-list');
    if (meta) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-outline preparation-print';
      button.addEventListener('click', () => window.print());
      meta.before(button);
    }
    // Short in-page navigation for documents. Existing authored indexes always take precedence.
    const main = document.querySelector('main') || document.querySelector('#main-content');
    if (document.body.dataset.pagePurpose === 'reference' && main && !document.querySelector('.site-reading-index,.document-index,.im-index,.contact-directory')) {
      const headings = [...main.querySelectorAll('h2')].filter(h => h.textContent.trim() && !h.closest('dialog,[role="dialog"],.noext-modal'));
      if (headings.length >= 4) {
        const nav = document.createElement('nav');
        nav.className = 'document-index';
        headings.slice(0,12).forEach((h,i) => {
          h.id ||= 'document-section-' + i;
          const a = document.createElement('a');
          a.href = '#' + h.id;
          a.textContent = headingLabel(h);
          indexTargets.set(a,h);
          nav.append(a);
        });
        const intro = main.querySelector('.page-hero') || main.querySelector('h1');
        if (intro) intro.after(nav);
      }
    }
    const label = () => {
      indexTargets.forEach((heading,link)=>{link.textContent=headingLabel(heading);});
      document.querySelectorAll('.preparation-print').forEach(b => { b.textContent = tr('Imprimir preparación'); });
      document.querySelectorAll('.document-index').forEach(n => n.setAttribute('aria-label', tr('Índice de esta página')));
      tableRegions.filter(r=>!r.hasAttribute('aria-labelledby')).forEach(r=>r.setAttribute('aria-label',tr('Tabla desplazable')));
      const activeLang = (document.documentElement.lang || 'es').slice(0, 2);
      const langNotices = {
        en: 'This editorial guide is currently available in Spanish.',
        fr: 'Ce guide éditorial est actuellement disponible en espagnol.',
        de: 'Dieser Ratgeber ist derzeit auf Spanisch verfügbar.',
        it: 'Questa guida editoriale è attualmente disponibile in spagnolo.',
        pt: 'Este guia editorial está atualmente disponível em espanhol.',
        nl: 'Deze gids is momenteel beschikbaar in het Spaans.'
      };
      document.querySelectorAll('.editorial-article[lang="es"][translate="no"], #guias-de-aventura[lang="es"][translate="no"]').forEach(block => {
        let note = block.querySelector(':scope > .editorial-lang-note, :scope > .container > .editorial-lang-note');
        if (activeLang === 'es') { if (note) note.remove(); return; }
        const text = langNotices[activeLang] || langNotices.en;
        if (!note) {
          note = document.createElement('p');
          note.className = 'editorial-lang-note';
          note.style.cssText = 'margin:0 0 1.25rem;padding:.75rem 1rem;border-left:3px solid #c59a6b;background:#f3f5ef;color:#35525c;font-size:.86rem;border-radius:0 8px 8px 0;';
          const host = block.querySelector(':scope > .container') || block;
          const head = host.querySelector('.editorial-head') || host.firstElementChild;
          if (head) head.after(note); else host.prepend(note);
        }
        note.textContent = text;
        note.lang = activeLang;
      });
    };
    window.addEventListener('noext:languagechange',label);
    label();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',run,{once:true});
  else run();
})();
