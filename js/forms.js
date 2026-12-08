/* ==========================================================================
   Kilimanjaro Roots Safaris - Client-Side Validation & Quote Confirmation
   Handles Contact and Free Quote forms with accessible inline errors and
   package pre-selection from ?package=<slug>.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  preselectPackageFromQuery();
  initFormValidation('freeQuoteForm', 'quote');
  initFormValidation('contactForm', 'contact');
});

function preselectPackageFromQuery() {
  const pkgSelect = document.getElementById('quotePackage');
  if (!pkgSelect) return;

  const params = new URLSearchParams(window.location.search);
  const pkgSlug = params.get('package');
  if (!pkgSlug) return;

  const matchingOpt = Array.from(pkgSelect.options).find((opt) => opt.value === pkgSlug);
  if (matchingOpt) {
    pkgSelect.value = pkgSlug;
  }
}

function initFormValidation(formId, mode) {
  const form = document.getElementById(formId);
  if (!form) return;

  const modal = document.getElementById('inquiryModal');
  const modalSummary = document.getElementById('inquiryModalSummary');
  const closeModalBtn = document.getElementById('closeInquiryModal');

  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  fields.forEach((field) => {
    field.addEventListener('input', () => clearFieldError(field));
    field.addEventListener('change', () => clearFieldError(field));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    let isValid = true;

    fields.forEach((field) => {
      const errMsg = validateField(field);
      if (errMsg) {
        showFieldError(field, errMsg);
        isValid = false;
        if (!firstInvalid) firstInvalid = field;
      } else {
        clearFieldError(field);
      }
    });

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();

    if (modal && modalSummary) {
      if (mode === 'quote') {
        const pkgEl = document.getElementById('quotePackage');
        const pkgLabel = pkgEl ? pkgEl.options[pkgEl.selectedIndex].text : 'Custom Tanzania Safari';
        const travelMonth = String(formData.get('travelMonth') || 'Flexible');
        const travelers = String(formData.get('travelers') || '2');
        const comfort = String(formData.get('comfortTier') || 'Mid-Range');

        modalSummary.innerHTML =
          '<strong>Traveller:</strong> ' + escapeHtml(fullName) + '<br />' +
          '<strong>Email:</strong> ' + escapeHtml(email) + '<br />' +
          '<strong>Phone / WhatsApp:</strong> ' + escapeHtml(phone) + '<br />' +
          '<strong>Safari Selection:</strong> ' + escapeHtml(pkgLabel) + '<br />' +
          '<strong>Travel Window:</strong> ' + escapeHtml(travelMonth) + ' (' + escapeHtml(travelers) + ' travellers, ' + escapeHtml(comfort) + ')';
      } else {
        const subject = String(formData.get('subject') || 'General Safari Inquiry');
        modalSummary.innerHTML =
          '<strong>Name:</strong> ' + escapeHtml(fullName) + '<br />' +
          '<strong>Email:</strong> ' + escapeHtml(email) + '<br />' +
          '<strong>Topic:</strong> ' + escapeHtml(subject);
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (closeModalBtn) closeModalBtn.focus();
    }

    form.reset();
  });

  if (modal && closeModalBtn) {
    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };

    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
}

function validateField(field) {
  const val = field.value.trim();

  if (field.hasAttribute('required') && !val) {
    return 'Please complete this field.';
  }

  if (field.type === 'email' && val) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(val)) {
      return 'Please enter a valid email address.';
    }
  }

  if (field.type === 'tel' && val) {
    const digits = val.replace(/\D/g, '');
    if (digits.length < 7) {
      return 'Please enter a valid phone or WhatsApp number.';
    }
  }

  if (field.type === 'number' && val) {
    const num = Number(val);
    const min = field.min ? Number(field.min) : -Infinity;
    const max = field.max ? Number(field.max) : Infinity;
    if (Number.isNaN(num) || num < min || num > max) {
      return `Please enter a number between ${min} and ${max}.`;
    }
  }

  if (field.tagName === 'TEXTAREA' && field.hasAttribute('required') && val.length < 10) {
    return 'Please share at least a short sentence so our team can assist you.';
  }

  return '';
}

function showFieldError(field, message) {
  field.classList.add('is-invalid');
  field.setAttribute('aria-invalid', 'true');
  const group = field.closest('.form-group');
  const errorEl = group ? group.querySelector('.field-error') : null;
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(field) {
  field.classList.remove('is-invalid');
  field.removeAttribute('aria-invalid');
  const group = field.closest('.form-group');
  const errorEl = group ? group.querySelector('.field-error') : null;
  if (errorEl) errorEl.textContent = '';
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
