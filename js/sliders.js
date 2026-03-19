/* ============================================================
   BANAEXO — Sliders: Services, Portfolio, CTA Banner
   ============================================================ */

'use strict';

/* ---- Services Slider ---- */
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

  const getMax = () => Math.max(0, cards.length - visibleCount());
  const getCardWidth = () => cards.length === 0 ? 0 : cards[0].offsetWidth + 24;

  function updateSlider() {
    current = Math.min(current, getMax());
    const dir = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = `translateX(${dir * current * getCardWidth()}px)`;
  }

  prevBtn.addEventListener('click', () => { current = Math.min(current + 1, getMax()); updateSlider(); });
  nextBtn.addEventListener('click', () => { current = Math.max(current - 1, 0); updateSlider(); });
  window.addEventListener('resize', updateSlider);
})();

/* ---- Portfolio Slider (dark section) ---- */
(function initPortfolioSlider() {
  const track = document.getElementById('port-slider-track');
  const prevBtn = document.getElementById('port-prev');
  const nextBtn = document.getElementById('port-next');
  if (!track || !prevBtn || !nextBtn) return;

  let current = 0;
  const slides = track.children;

  const visibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const getMax = () => Math.max(0, slides.length - visibleCount());
  const slideWidth = () => slides.length === 0 ? 0 : slides[0].offsetWidth + 20;

  function updateSlider() {
    current = Math.min(current, getMax());
    const dir = document.documentElement.dir === 'rtl' ? 1 : -1;
    track.style.transform = `translateX(${dir * current * slideWidth()}px)`;
  }

  prevBtn.addEventListener('click', () => { current = Math.min(current + 1, getMax()); updateSlider(); });
  nextBtn.addEventListener('click', () => { current = Math.max(current - 1, 0); updateSlider(); });
  window.addEventListener('resize', updateSlider);
})();

/* ---- CTA Banner Message Slider ---- */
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

  titleEl.style.transition = 'opacity 0.3s';
  subEl.style.transition = 'opacity 0.3s';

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

  const prevBtn = document.getElementById('cta-prev');
  const nextBtn = document.getElementById('cta-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { idx = (idx - 1 + messages.length) % messages.length; update(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { idx = (idx + 1) % messages.length; update(); });
})();
