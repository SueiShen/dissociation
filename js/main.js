(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- 標題列：捲動樣式 + 手機選單 ---------- */
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.site-nav a');

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
  });
  navLinks.forEach(a => a.addEventListener('click', () => {
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- 導覽列：標示目前區塊 ---------- */
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && sectionObserver.observe(s));

  /* ---------- 主視覺：消散棋盤格 ---------- */
  // 中央格子密集，越靠近邊緣越稀疏、越小、越淡
  const checker = document.querySelector('.hero-checker');
  function drawChecker() {
    if (!checker) return;
    const dpr = window.devicePixelRatio || 1;
    const w = checker.clientWidth, h = checker.clientHeight;
    checker.width = w * dpr; checker.height = h * dpr;
    const ctx = checker.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#9a92aa';
    const cell = Math.max(28, Math.round(Math.min(w, h) / 16));
    let seed = 7;                                    // 固定亂數種子，每次畫面都一樣
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
    for (let r = 0; r * cell < h; r++) {
      for (let c = 0; c * cell < w; c++) {
        if ((r + c) % 2) continue;
        const cx = (c + .5) * cell, cy = (r + .5) * cell;
        const d = Math.hypot((cx - w / 2) / (w / 2), (cy - h / 2) / (h / 2)) / Math.SQRT2 * 1.25;
        const fade = 1 - smooth(.15, 1, d);
        if (rand() > fade * 1.15) continue;
        const size = cell * (.35 + .65 * fade);
        ctx.globalAlpha = .03 + .11 * fade;
        ctx.fillRect(c * cell + (cell - size) / 2, r * cell + (cell - size) / 2, size, size);
      }
    }
  }
  drawChecker();
  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawChecker, 150); });

  /* ---------- 進場動畫 ---------- */
  const pending = new Set(document.querySelectorAll('.reveal'));
  function checkReveal() {
    const limit = window.innerHeight * 0.9;
    pending.forEach(el => {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('visible');
        pending.delete(el);
      }
    });
    if (!pending.size) window.removeEventListener('scroll', checkReveal);
  }
  window.addEventListener('scroll', checkReveal, { passive: true });
  window.addEventListener('resize', checkReveal);
  window.addEventListener('load', checkReveal);
  checkReveal();

  /* ---------- 角色切換（依 .char-panel 自動產生頭像選單） ---------- */
  const panels = document.querySelectorAll('.char-panel');
  const tabsWrap = document.querySelector('.char-tabs');
  const tabs = [...panels].map((panel, i) => {
    const btn = document.createElement('button');
    btn.className = 'char-tab';
    const name = panel.querySelector('.char-name')?.textContent || '角色 ' + (i + 1);
    btn.setAttribute('aria-label', name);
    btn.innerHTML = `<img src="${panel.dataset.thumb}" alt="">`;
    btn.addEventListener('click', () => showChar(i));
    tabsWrap.appendChild(btn);
    return btn;
  });
  function showChar(index) {
    panels.forEach((p, i) => p.classList.toggle('active', i === index));
    tabs.forEach((t, i) => t.classList.toggle('active', i === index));
  }
  if (panels.length) showChar(0);

  /* ---------- CG 放大檢視 ---------- */
  const items = [...document.querySelectorAll('.cg-item')];
  const lb = document.querySelector('.lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  let current = 0;

  function openLb(i) {
    current = (i + items.length) % items.length;
    const img = items[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = items[current].querySelector('figcaption')?.textContent || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  items.forEach((item, i) => item.addEventListener('click', () => openLb(i)));
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', () => openLb(current - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => openLb(current + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(current - 1);
    if (e.key === 'ArrowRight') openLb(current + 1);
  });
})();
