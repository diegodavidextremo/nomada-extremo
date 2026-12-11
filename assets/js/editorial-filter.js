(() => {
  const filter = document.getElementById('editorial-filter');
  const list = document.getElementById('editorial-guide-list');
  const status = document.getElementById('editorial-filter-status');
  if (!filter || !list || !status) return;

  const query = filter.elements.namedItem('query');
  const discipline = filter.elements.namedItem('discipline');
  const cards = [...list.querySelectorAll('[data-discipline]')];
  const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

  function applyFilter() {
    const terms = normalize(query.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const matchesDiscipline = !discipline.value || card.dataset.discipline === discipline.value;
      const matchesQuery = terms.every((term) => normalize(card.dataset.search).includes(term));
      card.hidden = !matchesDiscipline || !matchesQuery;
      if (!card.hidden) visible++;
    }

    status.hidden = !terms.length && !discipline.value;
    status.textContent = visible === 0 ? 'No hay guías que coincidan. Prueba otra búsqueda.' : `${visible} ${visible === 1 ? 'disciplina' : 'disciplinas'}`;
  }

  filter.hidden = false;
  query.addEventListener('input', applyFilter);
  discipline.addEventListener('change', applyFilter);
  filter.addEventListener('submit', (event) => {
    event.preventDefault();
    applyFilter();
  });
  applyFilter();
})();
