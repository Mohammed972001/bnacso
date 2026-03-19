/* ============================================================
   BANAEXO — Misc: Smooth Scroll, Load More, Play Button
   ============================================================ */

'use strict';

/* ---- Smooth Scroll for Anchor Links ---- */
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

/* ---- Load More — Portfolio Page ---- */
(function initLoadMorePortfolio() {
  const btn = document.getElementById('load-more-portfolio');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'تم تحميل جميع المشاريع';
    btn.disabled = true;
    btn.style.opacity = '0.6';
  });
})();

/* ---- Load More — Home Projects ---- */
(function initLoadMoreProjects() {
  const btn = document.getElementById('load-more-projects');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'لا توجد مشاريع أخرى';
    btn.disabled = true;
    btn.style.opacity = '0.6';
  });
})();

/* ---- Play Button (video placeholder) ---- */
document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('سيتم تشغيل الفيديو قريباً');
  });
});
