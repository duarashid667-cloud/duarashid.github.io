/* ===================================================
   DUA RASHID PORTFOLIO — COMPONENTS JS
   Swiper sliders, Blog category filter, Marquee
   =================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initTestimonialSlider();
  initLogoSlider();
  initBlogCategoryFilter();
  initMarquee();
});

/* ─── TESTIMONIAL SWIPER ──────────────────────────── */
function initTestimonialSlider() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.testimonials-swiper', {
    slidesPerView: 1,
    spaceBetween: 28,
    loop: true,
    speed: 700,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
    a11y: {
      prevSlideMessage: 'Previous testimonial',
      nextSlideMessage: 'Next testimonial',
    },
  });
}

/* ─── LOGO MARQUEE SLIDER ─────────────────────────── */
function initLogoSlider() {
  const track = document.querySelector('.clients-track');
  if (!track) return;
  // Clone for infinite marquee
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
}

/* ─── MARQUEE PAUSE ON HOVER ──────────────────────── */
function initMarquee() {
  const logos = document.querySelector('.clients-logos');
  if (!logos) return;
  logos.addEventListener('mouseenter', () => {
    logos.querySelectorAll('.clients-track').forEach(t => {
      t.style.animationPlayState = 'paused';
    });
  });
  logos.addEventListener('mouseleave', () => {
    logos.querySelectorAll('.clients-track').forEach(t => {
      t.style.animationPlayState = 'running';
    });
  });
}

/* ─── BLOG CATEGORY FILTER ────────────────────────── */
function initBlogCategoryFilter() {
  const tabs  = document.querySelectorAll('.blog-filter-tab');
  const posts = document.querySelectorAll('.blog-card-wrap');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-cat');

      posts.forEach(post => {
        const postCat = post.getAttribute('data-cat');
        post.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (cat === 'all' || postCat === cat) {
          post.style.opacity   = '1';
          post.style.transform = 'scale(1)';
          post.style.display   = '';
        } else {
          post.style.opacity   = '0';
          post.style.transform = 'scale(0.96)';
          setTimeout(() => { if (postCat !== cat) post.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

/* ─── VIDEO TESTIMONIAL MODAL ─────────────────────── */
function initVideoModal() {
  document.querySelectorAll('.video-testimonial').forEach(card => {
    card.addEventListener('click', () => {
      showToast('🎥 Video coming soon! Check back later.', 'success');
    });
  });
}

document.addEventListener('DOMContentLoaded', initVideoModal);

/* ─── BEFORE/AFTER SLIDER ─────────────────────────── */
function initBeforeAfter() {
  const sliders = document.querySelectorAll('.before-after');
  sliders.forEach(slider => {
    const handle = slider.querySelector('.ba-handle');
    const before = slider.querySelector('.ba-before');
    if (!handle || !before) return;

    let isDragging = false;

    handle.addEventListener('mousedown', () => isDragging = true);
    document.addEventListener('mouseup',  () => isDragging = false);
    slider.addEventListener('mousemove', e => {
      if (!isDragging) return;
      const rect = slider.getBoundingClientRect();
      const pct  = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(Math.max(pct, 0), 100);
      before.style.width  = clamped + '%';
      handle.style.left   = clamped + '%';
    });

    // Touch support
    handle.addEventListener('touchstart', () => isDragging = true, { passive: true });
    document.addEventListener('touchend', () => isDragging = false);
    slider.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const rect = slider.getBoundingClientRect();
      const pct  = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(Math.max(pct, 0), 100);
      before.style.width  = clamped + '%';
      handle.style.left   = clamped + '%';
    }, { passive: true });
  });
}

document.addEventListener('DOMContentLoaded', initBeforeAfter);

/* ─── COPY EMAIL ──────────────────────────────────── */
document.querySelectorAll('[data-copy]').forEach(el => {
  el.addEventListener('click', () => {
    const text = el.getAttribute('data-copy');
    navigator.clipboard.writeText(text).then(() => {
      if (typeof showToast === 'function') {
        showToast('📋 Copied to clipboard!', 'success');
      }
    });
  });
});

/* ─── SCROLL TO SECTION ───────────────────────────── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─── IMAGE LIGHTBOX ──────────────────────────────── */
function initLightbox() {
  const portfolioImgs = document.querySelectorAll('.portfolio-img');
  portfolioImgs.forEach(img => {
    img.addEventListener('click', () => {
      const lb = document.createElement('div');
      lb.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.92);
        z-index:99999;display:flex;align-items:center;
        justify-content:center;cursor:zoom-out;padding:20px;
        animation:fadeIn 0.3s ease;
      `;
      const lbImg = document.createElement('img');
      lbImg.src = img.src;
      lbImg.style.cssText = `
        max-width:90vw;max-height:90vh;border-radius:12px;
        box-shadow:0 20px 60px rgba(0,0,0,0.8);
        animation:scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1);
      `;
      lb.appendChild(lbImg);
      lb.addEventListener('click', () => lb.remove());
      document.body.appendChild(lb);
    });
  });
}

document.addEventListener('DOMContentLoaded', initLightbox);
