/* ==========================================================================
   Kilimanjaro Roots Safaris - Itinerary Day-by-Day Timeline Accordion
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.timeline-item'));
  if (!items.length) return;

  const toggleAllBtn = document.getElementById('toggleAllDaysBtn');

  function setItemState(item, open) {
    item.classList.toggle('is-open', open);
    const btn = item.querySelector('.timeline-toggle');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    const allOpen = items.every((item) => item.classList.contains('is-open'));
    const labelEl = toggleAllBtn.querySelector('span');
    const iconEl = toggleAllBtn.querySelector('i');
    if (labelEl) {
      labelEl.textContent = allOpen ? 'Collapse All Days' : 'Expand All Days';
    }
    if (iconEl) {
      iconEl.classList.toggle('fa-angles-up', allOpen);
      iconEl.classList.toggle('fa-angles-down', !allOpen);
    }
  }

  items.forEach((item) => {
    const btn = item.querySelector('.timeline-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const nextState = !item.classList.contains('is-open');
      setItemState(item, nextState);
      syncToggleAllLabel();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const allOpen = items.every((item) => item.classList.contains('is-open'));
      items.forEach((item) => setItemState(item, !allOpen));
      syncToggleAllLabel();
    });
  }

  syncToggleAllLabel();
});
