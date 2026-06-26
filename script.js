/* ============================================================
  AdRoyal — script.js
  Vanilla JavaScript — no frameworks, GitHub Pages compatible

  Modules:
  1. Navbar scroll shadow + active link tracking
  2. Mobile hamburger menu
  3. Scroll fade-in (IntersectionObserver)
  4. Contact form (JS alert — no backend)
  5. Back to top button
  6. Stats counter animation
  7. Smooth anchor scroll with header offset
============================================================ */


/* ── 1. NAVBAR: SCROLL SHADOW + ACTIVE LINK ── */
(function initNavbar() {
  const header   = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Add scrolled class for shadow
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    highlightActiveLink();
  }, { passive: true });

  // Highlight nav link based on scroll position
  function highlightActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top  = section.offsetTop;
      const h    = section.offsetHeight;
      const id   = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link && scrollY >= top && scrollY < top + h) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  // Inject active link style
  const style = document.createElement('style');
  style.textContent = `.nav-link.active { color: #A78BFA; }`;
  document.head.appendChild(style);
})();


/* ── 2. MOBILE HAMBURGER MENU ── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const closeItems = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

  const open = () => {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () =>
    mobileNav.classList.contains('open') ? close() : open()
  );
  closeItems.forEach(item => item.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();


/* ── 3. SCROLL FADE-IN (IntersectionObserver) ── */
(function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── 4. CONTACT FORM — JS ALERT (no backend on GitHub Pages) ── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert('Please fill in all required fields before sending.');
      return;
    }

    // Alert — replace this block with Formspree or EmailJS for a real form
    alert(`Thank you, ${name}!\n\nPlease contact us directly at:\ncontact@addroyal.com\n\nWe'll get back to you as soon as possible.`);

    form.reset();
  });
})();


/* ── 5. BACK TO TOP BUTTON ── */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );
})();


/* ── 6. STATS COUNTER ANIMATION ── */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  if (!('IntersectionObserver' in window)) return;

  function animateCounter(el, endVal, suffix, duration) {
    const start = performance.now();
    (function tick(now) {
      const p     = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = Math.floor(endVal * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const txt = el.dataset.original || el.textContent;
      if (!el.dataset.original) el.dataset.original = txt;
      const num    = parseFloat(txt.replace(/[^0-9.]/g, ''));
      const suffix = txt.replace(/[\d,.]/g, '').trim();
      if (!isNaN(num)) animateCounter(el, num, suffix, 1600);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
})();


/* ── 7. SMOOTH ANCHOR SCROLL (with header offset) ── */
(function initSmoothAnchors() {
  const HEADER_HEIGHT = 68;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href   = this.getAttribute('href');
      if (href === '#') return; // skip placeholder links
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
