/* ============================================================
   BANAEXO - Arabic Construction Website
   Main JavaScript
   ============================================================ */

'use strict';

/* ---- Utility: Arabic numerals ---- */
function toArabicNumerals(num) {
  return String(num).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

/* ============================================================
   STICKY HEADER
   ============================================================ */
(function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
})();

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Close on nav link click
  mobileNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    }
  });
})();

/* ============================================================
   SERVICES SLIDER
   ============================================================ */
(function initServicesSlider() {
  const track = document.getElementById('services-track');
  const prevBtn = document.getElementById('services-prev');
  const nextBtn = document.getElementById('services-next');
  if (!track || !prevBtn || !nextBtn) return;

  let current = 0;
  const cards = track.children;
  const visibleCount = () => {
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 4;
  };

  function getMax() {
    return Math.max(0, cards.length - visibleCount());
  }

  function getCardWidth() {
    if (cards.length === 0) return 0;
    return cards[0].offsetWidth + 24; // card width + gap
  }

  function updateSlider() {
    const max = getMax();
    current = Math.min(current, max);
    // RTL: move in opposite direction
    const dir = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = `translateX(${dir * current * getCardWidth()}px)`;
  }

  prevBtn.addEventListener('click', () => {
    current = Math.min(current + 1, getMax());
    updateSlider();
  });
  nextBtn.addEventListener('click', () => {
    current = Math.max(current - 1, 0);
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);
})();

/* ============================================================
   PORTFOLIO SLIDER (dark section)
   ============================================================ */
(function initPortfolioSlider() {
  const track = document.getElementById('port-slider-track');
  const prevBtn = document.getElementById('port-prev');
  const nextBtn = document.getElementById('port-next');
  if (!track || !prevBtn || !nextBtn) return;

  let current = 0;
  const slides = track.children;

  function visibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getMax() {
    return Math.max(0, slides.length - visibleCount());
  }

  function slideWidth() {
    if (slides.length === 0) return 0;
    return slides[0].offsetWidth + 20; // gap
  }

  function updateSlider() {
    const max = getMax();
    current = Math.min(current, max);
    const dir = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = `translateX(${dir * current * slideWidth()}px)`;
  }

  prevBtn.addEventListener('click', () => {
    current = Math.min(current + 1, getMax());
    updateSlider();
  });
  nextBtn.addEventListener('click', () => {
    current = Math.max(current - 1, 0);
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);
})();

/* ============================================================
   ABOUT TABS
   ============================================================ */
(function initAboutTabs() {
  const tabs = document.querySelectorAll('.about-tab');
  const contents = document.querySelectorAll('.about-tab-content');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById(target);
      if (content) content.classList.add('active');
    });
  });
})();

/* ============================================================
   PORTFOLIO FILTER TABS
   ============================================================ */
(function initPortfolioFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const items = document.querySelectorAll('.portfolio-item');
  if (!tabs.length || !items.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      items.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = toArabicNumerals(Math.floor(current).toLocaleString());
        }, 16);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   ICON NAV STRIP
   ============================================================ */
(function initIconNav() {
  const items = document.querySelectorAll('.icon-nav-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
})();

/* ============================================================
   JOB APPLICATION FORM
   ============================================================ */
(function initJobForm() {
  const form = document.getElementById('job-form');
  const successMsg = document.getElementById('form-success');
  if (!form) return;

  // File input label update
  const fileInput = document.getElementById('cv-file');
  const fileText = document.getElementById('file-text');
  if (fileInput && fileText) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileText.textContent = fileInput.files[0].name;
      }
    });
    // Click on the wrapper opens file dialog
    const fileWrap = document.getElementById('file-wrap');
    if (fileWrap) {
      fileWrap.addEventListener('click', () => fileInput.click());
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate required fields
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
        field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
      }
    });

    if (!valid) {
      // Scroll to first invalid
      const firstInvalid = form.querySelector('[required]:invalid, [required][style*="border-color: rgb(239"]');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Simulate submission
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'جاري الإرسال...';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('show');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1200);
  });
})();

/* ============================================================
   NEWSLETTER FORM
   ============================================================ */
document.querySelectorAll('.footer-newsletter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (input && input.value.trim()) {
      btn.textContent = 'تم!';
      btn.style.background = '#22c55e';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'إرسال';
        btn.style.background = '';
      }, 2500);
    }
  });
});

/* ============================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   FADE IN ANIMATION (intersection observer)
   ============================================================ */
(function initFadeIn() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  `;
  document.head.appendChild(style);

  const els = document.querySelectorAll(
    '.service-card, .feature-card, .team-card, .project-card, .blog-card, .about-service-card, .portfolio-item'
  );
  els.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => observer.observe(el));
})();

/* ============================================================
   LOAD MORE - Portfolio
   ============================================================ */
(function initLoadMore() {
  const btn = document.getElementById('load-more-portfolio');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'تم تحميل جميع المشاريع';
    btn.disabled = true;
    btn.style.opacity = '0.6';
  });
})();

/* ============================================================
   LOAD MORE - Projects (home)
   ============================================================ */
(function initLoadMoreProjects() {
  const btn = document.getElementById('load-more-projects');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'لا توجد مشاريع أخرى';
    btn.disabled = true;
    btn.style.opacity = '0.6';
  });
})();

/* ============================================================
   PLAY BUTTON (video mock)
   ============================================================ */
document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('سيتم تشغيل الفيديو قريباً');
  });
});

/* ============================================================
   CTA BANNER SLIDER (arrows just for visual)
   ============================================================ */
(function initCtaBannerSlider() {
  const messages = [
    { title: 'مشروعك المثالي', sub: 'يبدأ هنا' },
    { title: 'جودة لا تُنافس', sub: 'ابنِ بثقة' },
    { title: 'خبرة ٢٥ عاماً', sub: 'في خدمتك' },
  ];
  let idx = 0;
  const titleEl = document.getElementById('cta-banner-title');
  const subEl = document.getElementById('cta-banner-sub2');
  if (!titleEl || !subEl) return;

  function update() {
    titleEl.style.opacity = '0';
    subEl.style.opacity = '0';
    setTimeout(() => {
      titleEl.textContent = messages[idx].title;
      subEl.textContent = messages[idx].sub;
      titleEl.style.opacity = '1';
      subEl.style.opacity = '1';
    }, 300);
  }

  titleEl.style.transition = 'opacity 0.3s';
  subEl.style.transition = 'opacity 0.3s';

  const prevBtn = document.getElementById('cta-prev');
  const nextBtn = document.getElementById('cta-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { idx = (idx - 1 + messages.length) % messages.length; update(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { idx = (idx + 1) % messages.length; update(); });
})();
