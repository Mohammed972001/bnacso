/* ============================================================
   BANAEXO — Tabs: About Tabs, Portfolio Filter, Icon Nav
   ============================================================ */

'use strict';

/* ---- About Tabs (mission / vision / values) ---- */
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

/* ---- Portfolio Filter Tabs ---- */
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

/* ---- Icon Nav Strip ---- */
(function initIconNav() {
  const items = document.querySelectorAll('.icon-nav-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
})();
