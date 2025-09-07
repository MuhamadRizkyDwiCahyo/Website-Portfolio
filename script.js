(function () {
  const docEl = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const nav = document.querySelector('.site-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  docEl.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'light' ? '🌞' : '🌙'; 

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = docEl.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      docEl.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeIcon.textContent = next === 'light' ? '🌞' : '🌙';
      
      // Add smooth transition effect
      docEl.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        docEl.style.transition = '';
      }, 300);
    });
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.setAttribute('aria-expanded', String(!expanded));
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = Array.from(navList?.querySelectorAll('a') || []);
  const activeById = new Map();
  navLinks.forEach(link => activeById.set(link.getAttribute('href')?.slice(1), link));

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const link = activeById.get(id);
      if (!link) return;
      if (entry.isIntersecting) link.classList.add('active'); else link.classList.remove('active');
    });
  }, { rootMargin: '-50% 0px -40% 0px', threshold: 0.01 });

  sections.forEach(s => spy.observe(s));

  const revealEls = document.querySelectorAll('.reveal');
  const rev = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach(el => rev.observe(el));

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();


