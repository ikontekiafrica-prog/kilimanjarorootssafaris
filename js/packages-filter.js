/* ==========================================================================
   Kilimanjaro Roots Safaris - Interactive Safari Package Filtering
   Supports category tabs, destination, budget ceiling, comfort tier,
   duration, and URL query pre-filtering (?category=... & ?destination=...).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.package-filter-item'));
  if (!cards.length) return;

  const categoryBtns = Array.from(document.querySelectorAll('[data-filter-category]'));
  const destSelect = document.getElementById('filterDestination');
  const levelSelect = document.getElementById('filterLevel');
  const budgetSelect = document.getElementById('filterBudget');
  const durationSelect = document.getElementById('filterDuration');
  const countEl = document.getElementById('filterResultCount');
  const emptyEl = document.getElementById('packagesEmptyState');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');

  let activeCategory = 'all';

  // Read URL params (?category=... or ?destination=...)
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get('category');
  const urlDestination = params.get('destination');

  if (urlCategory && categoryBtns.some((b) => b.dataset.filterCategory === urlCategory)) {
    activeCategory = urlCategory;
  }
  if (urlDestination && destSelect) {
    const matchOption = Array.from(destSelect.options).find((o) => o.value === urlDestination);
    if (matchOption) destSelect.value = urlDestination;
  }

  function syncCategoryButtons() {
    categoryBtns.forEach((btn) => {
      const isMatch = btn.dataset.filterCategory === activeCategory;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function applyFilters() {
    const destVal = destSelect ? destSelect.value : 'all';
    const levelVal = levelSelect ? levelSelect.value : 'all';
    const maxBudget = budgetSelect && budgetSelect.value !== 'all' ? Number(budgetSelect.value) : Infinity;
    const durationVal = durationSelect ? durationSelect.value : 'all';

    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCats = (card.dataset.category || '').split(' ');
      const cardDests = (card.dataset.destinations || '').split(' ');
      const cardLevel = card.dataset.level || '';
      const cardPrice = Number(card.dataset.price || 0);
      const cardDays = Number(card.dataset.duration || 0);

      const matchCategory = activeCategory === 'all' || cardCats.includes(activeCategory);
      const matchDest = destVal === 'all' || cardDests.includes(destVal);
      const matchLevel = levelVal === 'all' || cardLevel === levelVal;
      const matchBudget = cardPrice <= maxBudget;

      let matchDuration = true;
      if (durationVal === 'short') matchDuration = cardDays <= 4;
      if (durationVal === 'medium') matchDuration = cardDays >= 5 && cardDays <= 7;
      if (durationVal === 'extended') matchDuration = cardDays >= 8;

      const isVisible = matchCategory && matchDest && matchLevel && matchBudget && matchDuration;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = visibleCount === 1
        ? 'Showing 1 safari package'
        : `Showing ${visibleCount} safari packages`;
    }
    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  }

  function resetAll() {
    activeCategory = 'all';
    if (destSelect) destSelect.value = 'all';
    if (levelSelect) levelSelect.value = 'all';
    if (budgetSelect) budgetSelect.value = 'all';
    if (durationSelect) durationSelect.value = 'all';
    syncCategoryButtons();
    applyFilters();
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filterCategory || 'all';
      syncCategoryButtons();
      applyFilters();
    });
  });

  [destSelect, levelSelect, budgetSelect, durationSelect].forEach((el) => {
    if (el) el.addEventListener('change', applyFilters);
  });

  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

  syncCategoryButtons();
  applyFilters();
});
