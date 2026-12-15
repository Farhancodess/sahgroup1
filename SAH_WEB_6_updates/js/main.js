(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav-toggle');
  const dropdowns = [...document.querySelectorAll('.dd')];

  const setDropdown = (dd, open) => {
    dd.classList.toggle('open', open);
    dd.querySelector('.dd-btn').setAttribute('aria-expanded', open);
  };
  const closeDropdowns = except => dropdowns.forEach(dd => { if (dd !== except) setDropdown(dd, false); });
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    if (!open) closeDropdowns();
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  dropdowns.forEach(dd => {
    dd.querySelector('.dd-btn').addEventListener('click', () => {
      const open = !dd.classList.contains('open');
      closeDropdowns(dd);
      setDropdown(dd, open);
    });
    dd.querySelectorAll('.dd-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const openDd = dropdowns.find(dd => dd.classList.contains('open'));
    setMenu(false);
    if (openDd) openDd.querySelector('.dd-btn').focus();
  });

  // Hero logo: tilt follows the pointer (skipped for touch and reduced motion)
  const art = document.querySelector('.hero-art');
  const canTilt = matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (art && canTilt) {
    art.addEventListener('pointermove', e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      art.style.setProperty('--ry', (-14 + x * 24) + 'deg');
      art.style.setProperty('--rx', (6 - y * 18) + 'deg');
    });
    art.addEventListener('pointerleave', () => {
      art.style.removeProperty('--ry');
      art.style.removeProperty('--rx');
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
