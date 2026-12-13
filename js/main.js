/* ==========================================================================
   Shviraya Exports Pvt Ltd — Core Interactive Script
   Pure Vanilla JS (ES6+, zero dependencies)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* ---------- 1. Page Fade Transitions ---------- */
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-leaving');
  });

  function initPageTransitions() {
    if (prefersReducedMotion) return;
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('https://wa.me/')) {
        return;
      }

      try {
        const dest = new URL(link.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.hash) return;

        e.preventDefault();
        document.body.classList.add('is-leaving');
        setTimeout(() => {
          window.location.href = dest.href;
        }, 200);
      } catch (_) {
        // Fallback to native navigation on malformed URL
      }
    });
  }

  /* ---------- 2. Sticky Header & Mobile Drawer ---------- */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backToTop = document.getElementById('back-to-top');

    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('scrolled', y > 18);
      }
      if (backToTop) {
        backToTop.classList.toggle('visible', y > 360);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    if (toggleBtn && drawer) {
      const setDrawerState = (open) => {
        toggleBtn.setAttribute('aria-expanded', String(open));
        drawer.classList.toggle('open', open);
        drawer.setAttribute('aria-hidden', String(!open));
        document.body.style.overflow = open ? 'hidden' : '';
      };

      toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        setDrawerState(!isOpen);
      });

      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setDrawerState(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          setDrawerState(false);
          toggleBtn.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 1080 && drawer.classList.contains('open')) {
          setDrawerState(false);
        }
      });
    }
  }

  /* ---------- 3. 3D Rotating Gold Wireframe Globe ---------- */
  function initGlobes() {
    const stages = document.querySelectorAll('[data-globe-stage]');
    if (!stages.length) return;

    stages.forEach((stage) => {
      const globe = stage.querySelector('.globe-3d');
      if (!globe) return;

      if (prefersReducedMotion) {
        globe.style.transform = 'rotateX(-16deg) rotateY(28deg)';
        return;
      }

      let angleY = 18;
      let currentSpeed = 0.24;
      let targetSpeed = 0.24;

      stage.addEventListener('mouseenter', () => { targetSpeed = 0.92; });
      stage.addEventListener('mouseleave', () => { targetSpeed = 0.24; });
      stage.addEventListener('focusin', () => { targetSpeed = 0.72; });
      stage.addEventListener('focusout', () => { targetSpeed = 0.24; });

      const tick = () => {
        currentSpeed += (targetSpeed - currentSpeed) * 0.06;
        angleY = (angleY + currentSpeed) % 360;
        globe.style.transform = `rotateX(-16deg) rotateY(${angleY.toFixed(2)}deg)`;
        requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    });
  }

  /* ---------- 4. 3D Card Tilt & Radial Gold Glow ---------- */
  function initTiltCards() {
    if (prefersReducedMotion || isTouchDevice) return;
    const cards = document.querySelectorAll('[data-tilt]');
    if (!cards.length) return;

    cards.forEach((card) => {
      let rafId = null;
      let rx = 0;
      let ry = 0;
      let mx = 50;
      let my = 50;

      const applyTransform = () => {
        card.style.setProperty('--mx', `${mx}%`);
        card.style.setProperty('--my', `${my}%`);
        card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        rafId = null;
      };

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        mx = Math.max(0, Math.min(100, px * 100));
        my = Math.max(0, Math.min(100, py * 100));
        rx = (0.5 - py) * 9;
        ry = (px - 0.5) * 9;

        if (!rafId) {
          rafId = requestAnimationFrame(applyTransform);
        }
      });

      card.addEventListener('pointerleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.style.transform = '';
      });
    });
  }

  /* ---------- 5. Parallax Hero Background Orbs ---------- */
  function initParallax() {
    if (prefersReducedMotion) return;
    const items = document.querySelectorAll('[data-parallax]');
    if (!items.length) return;

    let ticking = false;
    const update = () => {
      const y = window.scrollY || 0;
      items.forEach((el) => {
        const factor = parseFloat(el.dataset.parallax || '0.18');
        el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---------- 6. Scroll Reveal & Animated Counters ---------- */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll('[data-reveal]');
    const counters = document.querySelectorAll('[data-counter]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('revealed'));
      counters.forEach((el) => {
        el.textContent = `${el.dataset.target || '0'}${el.dataset.suffix || ''}`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay ? `${el.dataset.delay}ms` : '0ms';
        el.style.setProperty('--reveal-delay', delay);
        el.classList.add('revealed');
        obs.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

    reveals.forEach((el) => revealObserver.observe(el));

    const animateCounter = (el) => {
      const target = parseInt(el.dataset.target || '0', 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ---------- 7. Product Gallery Filter (products.html) ---------- */
  function initProductFilter() {
    const filterBar = document.getElementById('product-filter-bar');
    const grid = document.getElementById('product-gallery-grid');
    const statusEl = document.getElementById('filter-status');
    if (!filterBar || !grid) return;

    const chips = Array.from(filterBar.querySelectorAll('[data-filter]'));
    const cards = Array.from(grid.querySelectorAll('[data-categories]'));

    const applyFilter = (category) => {
      chips.forEach((chip) => {
        const active = chip.dataset.filter === category;
        chip.classList.toggle('active', active);
        chip.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;

      cards.forEach((card) => {
        const cats = (card.dataset.categories || '').toLowerCase().split(/\s+/);
        const match = category === 'all' || cats.includes(category.toLowerCase());

        if (match) {
          visibleCount += 1;
          card.classList.remove('is-hidden');
          requestAnimationFrame(() => {
            card.classList.remove('is-filtering-out');
          });
        } else {
          card.classList.add('is-filtering-out');
          setTimeout(() => {
            if (card.classList.contains('is-filtering-out')) {
              card.classList.add('is-hidden');
            }
          }, prefersReducedMotion ? 0 : 240);
        }
      });

      if (statusEl) {
        const label = category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1);
        statusEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'product line' : 'product lines'} in ${label}`;
      }
    };

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      applyFilter(btn.dataset.filter);
    });

    // Support deep link e.g. products.html?category=pooja
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat && chips.some((c) => c.dataset.filter === initialCat.toLowerCase())) {
      applyFilter(initialCat.toLowerCase());
    } else {
      applyFilter('all');
    }
  }

  /* ---------- 8. Animated Process Timeline (process.html) ---------- */
  function initProcessTimeline() {
    const timeline = document.getElementById('process-timeline');
    const progressEl = document.getElementById('timeline-progress');
    if (!timeline || !progressEl) return;

    const steps = Array.from(timeline.querySelectorAll('.timeline-step'));

    const updateTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.55;
      const total = rect.height;
      const elapsed = Math.max(0, Math.min(total, viewMid - rect.top));
      const pct = total > 0 ? (elapsed / total) * 100 : 0;
      progressEl.style.height = `${pct.toFixed(1)}%`;

      steps.forEach((step) => {
        const sRect = step.getBoundingClientRect();
        step.classList.toggle('is-active', sRect.top < viewMid + 40);
      });
    };

    window.addEventListener('scroll', () => requestAnimationFrame(updateTimeline), { passive: true });
    updateTimeline();
  }

  /* ---------- 9. FAQ Accordion (process.html) ---------- */
  function initAccordions() {
    const triggers = document.querySelectorAll('.accordion-trigger');
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('open');

        // Close sibling items for clean reading rhythm
        const parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('open');
              const btn = openItem.querySelector('.accordion-trigger');
              if (btn) btn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        item.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ---------- 10. Contact Form Validation & WhatsApp / Email Dispatch ---------- */
  function initContactForm() {
    const form = document.getElementById('trade-enquiry-form');
    if (!form) return;

    const statusBox = document.getElementById('form-status');
    const interestSelect = document.getElementById('interest');
    const messageInput = document.getElementById('message');

    // Pre-fill from query string (when clicking Enquire buttons across pages)
    const params = new URLSearchParams(window.location.search);
    const qInterest = params.get('interest');
    const qProduct = params.get('product');
    if (qInterest && interestSelect) {
      const matchOption = Array.from(interestSelect.options).find(
        (opt) => opt.value.toLowerCase() === qInterest.toLowerCase()
      );
      if (matchOption) interestSelect.value = matchOption.value;
    }
    if (qProduct && messageInput && !messageInput.value.trim()) {
      messageInput.value = `Hello Shviraya Exports team, we would like to request trade specifications and an export/import quotation for: ${qProduct}.`;
    }

    const setFieldError = (fieldEl, errId, msg) => {
      const errEl = document.getElementById(errId);
      if (fieldEl) fieldEl.classList.toggle('is-invalid', Boolean(msg));
      if (fieldEl) fieldEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) errEl.textContent = msg || '';
    };

    const fieldErrorMap = [
      ['full-name', 'err-name'],
      ['email', 'err-email'],
      ['phone', 'err-phone'],
      ['country', 'err-country'],
      ['interest', 'err-interest'],
      ['message', 'err-message'],
    ];

    fieldErrorMap.forEach(([fieldId, errId]) => {
      const el = document.getElementById(fieldId);
      if (!el) return;
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => {
        if (el.classList.contains('is-invalid')) {
          setFieldError(el, errId, '');
        }
      });
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameEl = document.getElementById('full-name');
      const emailEl = document.getElementById('email');
      const phoneEl = document.getElementById('phone');
      const countryEl = document.getElementById('country');
      const interestEl = document.getElementById('interest');
      const msgEl = document.getElementById('message');

      let firstInvalid = null;

      const nameVal = (nameEl?.value || '').trim();
      if (nameVal.length < 2) {
        setFieldError(nameEl, 'err-name', 'Please enter your full name or company contact name.');
        firstInvalid = firstInvalid || nameEl;
      } else {
        setFieldError(nameEl, 'err-name', '');
      }

      const emailVal = (emailEl?.value || '').trim();
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailEl, 'err-email', 'Please enter a valid business email address.');
        firstInvalid = firstInvalid || emailEl;
      } else {
        setFieldError(emailEl, 'err-email', '');
      }

      const phoneVal = (phoneEl?.value || '').trim();
      if (phoneVal.replace(/[^\d]/g, '').length < 7) {
        setFieldError(phoneEl, 'err-phone', 'Please enter a valid phone or WhatsApp number with country code.');
        firstInvalid = firstInvalid || phoneEl;
      } else {
        setFieldError(phoneEl, 'err-phone', '');
      }

      const countryVal = (countryEl?.value || '').trim();
      if (countryVal.length < 2) {
        setFieldError(countryEl, 'err-country', 'Please specify your destination or origin country.');
        firstInvalid = firstInvalid || countryEl;
      } else {
        setFieldError(countryEl, 'err-country', '');
      }

      const interestVal = (interestEl?.value || '').trim();
      if (!interestVal) {
        setFieldError(interestEl, 'err-interest', 'Please select a product or trade service of interest.');
        firstInvalid = firstInvalid || interestEl;
      } else {
        setFieldError(interestEl, 'err-interest', '');
      }

      const msgVal = (msgEl?.value || '').trim();
      if (msgVal.length < 10) {
        setFieldError(msgEl, 'err-message', 'Please provide brief requirement details (quantity, destination port, or specifications).');
        firstInvalid = firstInvalid || msgEl;
      } else {
        setFieldError(msgEl, 'err-message', '');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const compiledText = [
        'Hello Shviraya Exports Pvt Ltd,',
        '',
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        `Phone/WhatsApp: ${phoneVal}`,
        `Country: ${countryVal}`,
        `Trade Interest: ${interestVal}`,
        `Requirement: ${msgVal}`,
      ].join('\n');

      const waUrl = `https://wa.me/919999934141?text=${encodeURIComponent(compiledText)}`;
      const mailSubject = encodeURIComponent(`Trade Enquiry: ${interestVal} — ${nameVal}`);
      const mailBody = encodeURIComponent(compiledText);
      const mailtoUrl = `mailto:Shvirayaexports@gmail.com?subject=${mailSubject}&body=${mailBody}`;

      // Open WhatsApp in a new tab and provide mailto fallback inside status banner
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (statusBox) {
        statusBox.innerHTML = '';
        const title = document.createElement('strong');
        title.textContent = 'Enquiry prepared! ';
        const desc = document.createElement('span');
        desc.textContent = 'WhatsApp has been opened with your trade details. If WhatsApp did not open, use the direct options below: ';
        const actions = document.createElement('div');
        actions.className = 'btn-group';
        actions.style.marginTop = '0.75rem';

        const waLink = document.createElement('a');
        waLink.href = waUrl;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'btn btn-whatsapp btn-sm';
        waLink.textContent = 'Open WhatsApp Chat';

        const mailLink = document.createElement('a');
        mailLink.href = mailtoUrl;
        mailLink.className = 'btn btn-outline btn-sm';
        mailLink.textContent = 'Send via Email Instead';

        actions.appendChild(waLink);
        actions.appendChild(mailLink);
        statusBox.appendChild(title);
        statusBox.appendChild(desc);
        statusBox.appendChild(actions);
        statusBox.classList.add('visible');
      }
    });
  }

  /* ---------- Initialize All Modules ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initNavigation();
    initGlobes();
    initTiltCards();
    initParallax();
    initRevealsAndCounters();
    initProductFilter();
    initProcessTimeline();
    initAccordions();
    initContactForm();
  });
})();
