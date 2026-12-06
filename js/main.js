/**
 * RAYKON SOLAR — Application Entry & Interactive Business Workflows
 */

import {
  CONTACT_CONFIG,
  SERVICES_DATA,
  PROJECTS_DATA,
  WHY_US_REASONS,
} from './config.js';
import { initIntroExperience } from './intro.js';
import { initScrollytelling, revealHeroSequence } from './scroll.js';

function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  grid.innerHTML =
    SERVICES_DATA.map(
      (svc) => `
      <article class="service-card reveal" data-category="${svc.category}">
        <div class="service-card-media">
          <img src="${svc.image}" alt="${svc.alt}" loading="lazy">
          <span class="service-card-code">${svc.code}</span>
        </div>
        <div class="service-card-body">
          <h3>${svc.title}</h3>
          <p>${svc.description}</p>
          <div class="service-card-foot">
            <button type="button" class="service-quote-btn" data-service="${svc.title}">
              Request Quote <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `
    ).join('') +
    `
      <article class="service-cta-card reveal" data-category="cta-all">
        <div>
          <span class="eyebrow eyebrow-light">Custom Solar Assessment</span>
          <h3>Need a system sized for your exact load?</h3>
          <p>Speak directly with our Kurnool &amp; Anantapur engineering team for a free rooftop or industrial site survey.</p>
        </div>
        <div>
          <button type="button" class="btn btn-primary btn-block" id="services-cta-survey-btn">
            Schedule Free Site Survey →
          </button>
        </div>
      </article>
    `;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS_DATA.map(
    (proj) => `
      <article class="project-card reveal${proj.featured ? ' is-featured' : ''}">
        <img src="${proj.image}" alt="${proj.alt}" class="project-card-img" loading="lazy">
        <div class="project-card-scrim" aria-hidden="true"></div>
        <div class="project-card-content">
          <span class="project-kwp">${proj.capacity}</span>
          <h3 class="project-name">${proj.name}</h3>
          <p class="project-meta">${proj.sector} · ${proj.location}</p>
        </div>
      </article>
    `
  ).join('');
}

function renderWhyReasons() {
  const list = document.getElementById('why-reasons-list');
  if (!list) return;

  list.innerHTML = WHY_US_REASONS.map(
    (reason, idx) => `
      <li class="why-row reveal">
        <span class="why-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="why-text">${reason}</span>
      </li>
    `
  ).join('');
}

function initServiceFilters() {
  const tabs = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
  const cards = () => Array.from(document.querySelectorAll('.service-card'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      cards().forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-filtered-out', !match);
        if (match) {
          card.classList.add('is-in');
        }
      });
      const ctaCard = document.querySelector('.service-cta-card');
      if (ctaCard) {
        ctaCard.classList.toggle('is-filtered-out', filter !== 'all');
        if (filter === 'all') ctaCard.classList.add('is-in');
      }
    });
  });

  // Service card "Request Quote" -> pre-select in Contact form & scroll smoothly
  const servicesGrid = document.getElementById('services-grid');
  const serviceSelect = document.getElementById('cf-service');
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('cf-name');

  if (servicesGrid) {
    servicesGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.service-quote-btn');
      if (!btn) return;
      const selectedService = btn.dataset.service;
      if (serviceSelect && selectedService) {
        const opt = Array.from(serviceSelect.options).find((o) => o.value === selectedService);
        if (opt) serviceSelect.value = selectedService;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        window.setTimeout(() => {
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 500);
      }
    });
  }
}

function initMobileDrawer(openSurveyModal) {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const mobileSurveyBtn = document.getElementById('mobile-survey-btn');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  if (mobileSurveyBtn) {
    mobileSurveyBtn.addEventListener('click', () => {
      closeDrawer();
      openSurveyModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

function initModals() {
  const solarModal = document.getElementById('solarModal');
  const surveyModal = document.getElementById('surveyModal');

  function openModal(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  const openProjectsBtn = document.getElementById('openProjectsBtn');
  const closeSolarBtn = document.getElementById('closeSolarModal');
  if (openProjectsBtn) openProjectsBtn.addEventListener('click', () => openModal(solarModal));
  if (closeSolarBtn) closeSolarBtn.addEventListener('click', () => closeModal(solarModal));
  if (solarModal) {
    solarModal.addEventListener('click', (e) => {
      if (e.target === solarModal) closeModal(solarModal);
    });
  }

  const surveyTriggers = [
    document.getElementById('nav-survey-btn'),
    document.getElementById('about-survey-btn'),
    document.getElementById('surya-survey-btn'),
    document.getElementById('contactSurveyBtn'),
    document.getElementById('services-cta-survey-btn'),
  ].filter(Boolean);

  surveyTriggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(surveyModal));
  });

  const closeSurveyBtn = document.getElementById('closeSurveyModal');
  if (closeSurveyBtn) closeSurveyBtn.addEventListener('click', () => closeModal(surveyModal));
  if (surveyModal) {
    surveyModal.addEventListener('click', (e) => {
      if (e.target === surveyModal) closeModal(surveyModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (solarModal && solarModal.classList.contains('is-open')) closeModal(solarModal);
      if (surveyModal && surveyModal.classList.contains('is-open')) closeModal(surveyModal);
    }
  });

  return {
    openSurveyModal: () => openModal(surveyModal),
    closeSurveyModal: () => closeModal(surveyModal),
  };
}

function normalizePhoneDigits(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function validateEnquiryFields({ nameEl, phoneEl, locationEl, nameErr, phoneErr, locationErr }) {
  let valid = true;

  const clearErr = (input, errEl) => {
    input.classList.remove('is-invalid');
    if (errEl) errEl.textContent = '';
  };
  const setErr = (input, errEl, msg) => {
    input.classList.add('is-invalid');
    if (errEl) errEl.textContent = msg;
    valid = false;
  };

  clearErr(nameEl, nameErr);
  clearErr(phoneEl, phoneErr);
  clearErr(locationEl, locationErr);

  const name = nameEl.value.trim();
  const phoneDigits = normalizePhoneDigits(phoneEl.value.trim());
  const location = locationEl.value.trim();

  if (name.length < 2) {
    setErr(nameEl, nameErr, 'Please enter your full name.');
  }
  if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
    setErr(phoneEl, phoneErr, 'Enter a valid 10-digit Indian mobile number.');
  }
  if (location.length < 2) {
    setErr(locationEl, locationErr, 'Please enter your village, town, or district.');
  }

  return { valid, name, phone: phoneDigits, location };
}

function initForms(closeSurveyModal) {
  // 1. Modal Survey Form (Preserved original WhatsApp workflow + validation)
  const surveyForm = document.getElementById('surveyForm');
  if (surveyForm) {
    const sfName = document.getElementById('sf-name');
    const sfPhone = document.getElementById('sf-phone');
    const sfLocation = document.getElementById('sf-location');
    const sfFeedback = document.getElementById('sf-feedback');

    surveyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (sfFeedback) {
        sfFeedback.hidden = true;
        sfFeedback.classList.remove('is-error');
      }

      const result = validateEnquiryFields({
        nameEl: sfName,
        phoneEl: sfPhone,
        locationEl: sfLocation,
        nameErr: document.getElementById('sf-name-error'),
        phoneErr: document.getElementById('sf-phone-error'),
        locationErr: document.getElementById('sf-location-error'),
      });

      if (!result.valid) {
        if (sfFeedback) {
          sfFeedback.textContent = 'Please check the highlighted fields before continuing.';
          sfFeedback.classList.add('is-error');
          sfFeedback.hidden = false;
        }
        return;
      }

      const message =
        `New Site Survey Request\n` +
        `Name: ${result.name}\n` +
        `Phone: ${result.phone}\n` +
        `Location: ${result.location}`;
      const waUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (sfFeedback) {
        sfFeedback.textContent =
          'WhatsApp opened with your site survey request. If it did not open, call us directly at +91 89777 28273.';
        sfFeedback.hidden = false;
      }
      surveyForm.reset();
      window.setTimeout(closeSurveyModal, 1400);
    });
  }

  // 2. Inline Contact Enquiry Form
  const contactForm = document.getElementById('contactEnquiryForm');
  if (contactForm) {
    const cfName = document.getElementById('cf-name');
    const cfPhone = document.getElementById('cf-phone');
    const cfLocation = document.getElementById('cf-location');
    const cfService = document.getElementById('cf-service');
    const cfNotes = document.getElementById('cf-notes');
    const cfFeedback = document.getElementById('cf-feedback');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cfFeedback) {
        cfFeedback.hidden = true;
        cfFeedback.classList.remove('is-error');
      }

      const result = validateEnquiryFields({
        nameEl: cfName,
        phoneEl: cfPhone,
        locationEl: cfLocation,
        nameErr: document.getElementById('cf-name-error'),
        phoneErr: document.getElementById('cf-phone-error'),
        locationErr: document.getElementById('cf-location-error'),
      });

      if (!result.valid) {
        if (cfFeedback) {
          cfFeedback.textContent = 'Please fill in your name, valid 10-digit mobile number, and location.';
          cfFeedback.classList.add('is-error');
          cfFeedback.hidden = false;
        }
        return;
      }

      const service = cfService ? cfService.value : 'General Solar Consultation';
      const notes = cfNotes ? cfNotes.value.trim() : '';

      const message =
        `New Site Survey Request (RAYKON SOLAR)\n` +
        `Name: ${result.name}\n` +
        `Phone: ${result.phone}\n` +
        `Location: ${result.location}\n` +
        `Solution: ${service}` +
        (notes ? `\nNotes: ${notes}` : '');

      const waUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (cfFeedback) {
        cfFeedback.textContent =
          'Request prepared in WhatsApp for +91 89777 28273. You can also call us directly if preferred.';
        cfFeedback.hidden = false;
      }
      contactForm.reset();
    });
  }
}

function bootstrap() {
  renderServices();
  renderProjects();
  renderWhyReasons();
  initServiceFilters();

  const { openSurveyModal, closeSurveyModal } = initModals();
  initMobileDrawer(openSurveyModal);
  initForms(closeSurveyModal);
  initScrollytelling();

  initIntroExperience({
    onComplete: revealHeroSequence,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
