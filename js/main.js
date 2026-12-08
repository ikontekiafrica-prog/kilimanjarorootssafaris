/* ==========================================================================
   Kilimanjaro Roots Safaris - Shared Navigation, Hero Slider & FAQ Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeroSlider();
  initScrollTopButton();
  initFaqAccordion();
});

function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('nav-overlay');
  if (!toggleBtn || !navMenu || !overlay) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('is-open', isOpen);
    overlay.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!expanded);
  });

  overlay.addEventListener('click', () => setOpen(false));

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-bg-media .hero-slide');
  if (slides.length <= 1) return;

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 5500);
}

function initScrollTopButton() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;

  const updateVisibility = () => {
    scrollBtn.classList.toggle('is-visible', window.scrollY > 360);
  };

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initFaqAccordion() {
  const toggles = document.querySelectorAll('.faq-toggle');
  if (!toggles.length) return;

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item');
      const icon = toggle.querySelector('.faq-icon i');
      if (!item) return;

      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));

      if (icon) {
        icon.classList.toggle('fa-minus', !isOpen);
        icon.classList.toggle('fa-plus', isOpen);
      }
    });
  });
}
