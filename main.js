(function () {
  'use strict';

  /* ============================================================
     PRELOADER
  ============================================================ */
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(() => preloader.classList.add('is-hidden'), 300);
    }
  });

  /* ============================================================
     HEADER — blur au scroll
  ============================================================ */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrolled = window.scrollY > 12;
    header.classList.toggle('is-scrolled', scrolled);
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     MENU MOBILE (hamburger)
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ============================================================
     SMOOTH SCROLL pour tous les liens d'ancrage
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  /* ============================================================
     NAVIGATION ACTIVE — met en surbrillance la section visible
  ============================================================ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));

  /* ============================================================
     SCROLL REVEAL — apparition des éléments au scroll
  ============================================================ */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================================================
     BARRES DE PROGRESSION ANIMÉES
  ============================================================ */
  const skillFills = document.querySelectorAll('.skill-bar__fill');
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const value = el.getAttribute('data-value') || 0;
          requestAnimationFrame(() => { el.style.width = `${value}%`; });
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillFills.forEach((el) => skillObserver.observe(el));

  /* ============================================================
     FILTRES DE PROJETS
  ============================================================ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filtersEmpty = document.getElementById('filtersEmpty');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        const match = filter === 'all' || categories.split(' ').includes(filter);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      filtersEmpty.hidden = visibleCount !== 0;
    });
  });

  /* ============================================================
     FORMULAIRE DE CONTACT — validation + simulation d'envoi
  ============================================================ */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  function validateField(field) {
    const group = field.closest('.form-group');
    let valid = field.value.trim().length > 0;

    if (field.type === 'email' && valid) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    }

    group.classList.toggle('has-error', !valid);
    return valid;
  }

  if (form) {
    form.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formSuccess.hidden = true;

      const fields = Array.from(form.querySelectorAll('input, textarea'));
      const allValid = fields.map(validateField).every(Boolean);
      if (!allValid) return;

      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      // Simulation d'un envoi réseau (à remplacer par un vrai endpoint / service d'emailing)
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        formSuccess.hidden = false;
        form.reset();
      }, 1400);
    });
  }

})();
