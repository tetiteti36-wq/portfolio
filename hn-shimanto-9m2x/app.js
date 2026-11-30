(function () {
  'use strict';

  // 1. モバイルドロワー開閉
  const toggleBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const closeTargets = document.querySelectorAll('[data-menu-close]');

  function setDrawer(open) {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      setDrawer(!drawer.classList.contains('is-open'));
    });
    closeTargets.forEach((el) => {
      el.addEventListener('click', () => setDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  // 2. 関わり方フィルタ
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const wayCards = document.querySelectorAll('[data-way-cat]');

  if (filterBtns.length && wayCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter-btn');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        wayCards.forEach((card) => {
          const cardCat = card.getAttribute('data-way-cat');
          const show = cat === 'all' || cardCat === cat;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  // 3. スクロールフェードイン
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // 4. ナビの現在地ハイライト & トップへ戻るボタン
  const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  const backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    const y = window.scrollY;
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 480);
    }
    if (sections.length) {
      let currentId = '';
      for (const sec of sections) {
        if (sec.offsetTop - 140 <= y) {
          currentId = '#' + sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === currentId);
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
