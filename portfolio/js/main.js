/* ===================================================
   DUA RASHID PORTFOLIO — MAIN JS
   Theme toggle, Cursor, Navbar, Loader, Scroll progress,
   Back-to-top, Mobile menu, Smooth scroll, Reveal
   =================================================== */
'use strict';

/* ─── LOADER ──────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    initReveal();
    initCounters();
  }, 2200);
});

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('no-scroll');

  initTheme();
  initCursor();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initMobileMenu();
  initSmoothScroll();
  initRippleButtons();
  initMagneticButtons();
  initFAQ();
  markActiveNavLink();
});

/* ─── THEME TOGGLE ────────────────────────────────── */
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  });
}

function updateThemeIcon(theme) {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = theme === 'dark'
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

/* ─── CUSTOM CURSOR ────────────────────────────────── */
function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover interactions
  const interactables = 'a, button, .btn, .service-card, .portfolio-card, .filter-tab, .card';
  document.querySelectorAll(interactables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}

/* ─── NAVBAR ──────────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ─── SCROLL PROGRESS ─────────────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = (scrollTop / docHeight) * 100;
    bar.style.width    = pct + '%';
  }, { passive: true });
}

/* ─── BACK TO TOP ─────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── MOBILE MENU ─────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
  });

  mobileNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });
}

/* ─── SMOOTH SCROLL ───────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── SCROLL REVEAL ───────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll('[data-reveal], [data-aos], .stagger-children');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('revealed');
        el.classList.add('aos-animate');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ─── ANIMATED COUNTERS ───────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-count'), 10);
  const suffix   = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.floor(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

/* ─── SKILL BARS ──────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.getAttribute('data-width') || '0%';
        setTimeout(() => { fill.style.width = width; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

document.addEventListener('DOMContentLoaded', initSkillBars);

/* ─── FAQ ACCORDION ───────────────────────────────── */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      // Close all
      items.forEach(i => i.classList.remove('active'));
      // Toggle clicked
      if (!isActive) item.classList.add('active');
    });
  });
}

/* ─── RIPPLE EFFECT ───────────────────────────────── */
function initRippleButtons() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.classList.add('ripple-container');
    btn.addEventListener('click', function(e) {
      const rect   = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      const size   = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size/2}px;
        top:  ${e.clientY - rect.top  - size/2}px;
      `;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ─── MAGNETIC BUTTONS ────────────────────────────── */
function initMagneticButtons() {
  const magnets = document.querySelectorAll('.btn-magnetic');
  magnets.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect   = btn.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ─── ACTIVE NAV LINK ─────────────────────────────── */
function markActiveNavLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ─── TYPING EFFECT ───────────────────────────────── */
function initTypingEffect(el, words, speed = 100) {
  if (!el) return;
  let wIndex = 0, cIndex = 0, deleting = false;

  function type() {
    const word = words[wIndex];
    if (!deleting) {
      el.textContent = word.slice(0, ++cIndex);
      if (cIndex === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = word.slice(0, --cIndex);
      if (cIndex === 0) {
        deleting = false;
        wIndex   = (wIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? speed / 2 : speed);
  }
  type();
}

/* ─── PARALLAX ────────────────────────────────────── */
function initParallax() {
  const els = document.querySelectorAll('[data-parallax]');
  if (!els.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    els.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-parallax') || 0.3);
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initParallax);

/* ─── PORTFOLIO FILTER ────────────────────────────── */
function initPortfolioFilter() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = (filter === 'all') || (cat === filter);
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (show) {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          card.classList.remove('hidden-item');
          requestAnimationFrame(() => {
            card.style.opacity   = '1';
            card.style.transform = 'scale(1)';
          });
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden-item'), 300);
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initPortfolioFilter);

/* ─── BLOG SEARCH ─────────────────────────────────── */
function initBlogSearch() {
  const searchInput = document.getElementById('blog-search');
  const cards       = document.querySelectorAll('.blog-card');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    cards.forEach(card => {
      const title   = card.querySelector('.blog-card-title')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('.blog-card-excerpt')?.textContent.toLowerCase() || '';
      card.style.display = (title.includes(q) || excerpt.includes(q)) ? '' : 'none';
    });
  });
}

document.addEventListener('DOMContentLoaded', initBlogSearch);

/* ─── CONTACT FORM VALIDATION ─────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const group = field.closest('.form-group');
      const val   = field.value.trim();

      group?.classList.remove('error', 'success');

      if (!val) {
        group?.classList.add('error');
        valid = false;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        group?.classList.add('error');
        valid = false;
      } else {
        group?.classList.add('success');
      }
    });

    if (valid) showFormSuccess(form);
  });
}

function showFormSuccess(form) {
  const successMsg = document.getElementById('form-success');
  if (successMsg) {
    form.style.display   = 'none';
    successMsg.style.display = 'block';
  } else {
    const msg = document.createElement('div');
    msg.style.cssText = `
      padding: 24px; background: rgba(16,185,129,0.1);
      border: 1px solid rgba(16,185,129,0.3); border-radius: 12px;
      color: #10B981; text-align: center; font-weight: 600;
      margin-top: 20px; animation: fadeInUp 0.5s ease;
    `;
    msg.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
    form.after(msg);
    form.reset();
    form.querySelectorAll('.form-group').forEach(g => g.classList.remove('success', 'error'));
  }
}

document.addEventListener('DOMContentLoaded', initContactForm);

/* ─── BOOKING FORM ────────────────────────────────── */
function initBookingForm() {
  const timeSlots = document.querySelectorAll('.time-slot:not(.disabled)');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
    });
  });

  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    const selected = document.querySelector('.time-slot.selected');
    if (!selected) {
      alert('Please select a time slot.');
      return;
    }
    const confirmation = document.getElementById('booking-confirmation');
    if (confirmation) {
      bookingForm.style.display = 'none';
      confirmation.style.display = 'block';
    }
  });
}

document.addEventListener('DOMContentLoaded', initBookingForm);

/* ─── NEWSLETTER FORM ─────────────────────────────── */
function initNewsletterForms() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const val   = input?.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        if (input) input.style.borderColor = '#EF4444';
        return;
      }
      form.innerHTML = '<p style="color:#10B981;font-weight:600;padding:12px 0;">🎉 You\'re subscribed!</p>';
    });
  });
}

document.addEventListener('DOMContentLoaded', initNewsletterForms);

/* ─── LAZY LOAD IMAGES ────────────────────────────── */
function initLazyLoad() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  imgs.forEach(img => observer.observe(img));
}

document.addEventListener('DOMContentLoaded', initLazyLoad);

/* ─── TOAST NOTIFICATION ──────────────────────────── */
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  const color = type === 'success' ? '#10B981' : '#EF4444';
  toast.style.cssText = `
    position: fixed; bottom: 120px; right: 28px; z-index: 9999;
    background: ${color}; color: #fff; padding: 14px 24px;
    border-radius: 12px; font-weight: 600; font-size: 0.875rem;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    animation: fadeInRight 0.4s ease;
    max-width: 320px; line-height: 1.4;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
