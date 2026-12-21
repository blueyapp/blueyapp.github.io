/* Site shell: builds the left icon rail from the page's own nav
   links and marks the current section in both. Styles: /shell.css */
(function () {
  const ICONS = {
    home:   '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    watch:  '<rect x="2.5" y="7" width="19" height="13.5" rx="2.5"/><path d="m16.5 2.5-4.5 4.5-4.5-4.5"/>',
    live:   '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.48M7.76 16.24a6 6 0 0 1 0-8.48M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
    music:  '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    listen: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    app:    '<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M11 18h2"/>',
    sun:    '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon:   '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  };
  const svg = (name, cls) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${ICONS[name]}</svg>`;

  // "/watch/episodes.html" -> "watch"; "/" -> "home"
  function section(path) {
    const p = (path || '/').replace(/\.html$/, '').replace(/\/index$/, '/').replace(/\/+$/, '') || '/';
    if (p === '/') return 'home';
    return p.split('/')[1].toLowerCase();
  }

  function init() {
    const navLinks = document.querySelectorAll('.top-nav .nav-links > a, .top-nav > a');
    if (!navLinks.length || document.querySelector('.bl-rail')) return;
    const here = section(location.pathname);

    navLinks.forEach(a => {
      if (section(new URL(a.href, location.href).pathname) === here) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
      }
    });

    const rail = document.createElement('aside');
    rail.className = 'bl-rail';
    rail.setAttribute('aria-label', 'Site');

    const logo = document.createElement('a');
    logo.className = 'bl-rail__logo';
    logo.href = '/';
    logo.setAttribute('aria-label', "Bluey's World home");
    logo.innerHTML = '<img src="/bluey-star.ico" alt="" width="40" height="40">';
    rail.appendChild(logo);

    const nav = document.createElement('nav');
    nav.className = 'bl-rail__nav';
    navLinks.forEach(a => {
      const key = section(new URL(a.href, location.href).pathname);
      const item = document.createElement('a');
      item.className = 'bl-rail__item' + (key === here ? ' is-active' : '');
      item.href = a.getAttribute('href');
      const label = a.textContent.trim();
      item.dataset.label = label;
      item.setAttribute('aria-label', label);
      if (key === here) item.setAttribute('aria-current', 'page');
      item.innerHTML = svg(ICONS[key] ? key : 'watch');
      nav.appendChild(item);
    });
    rail.appendChild(nav);

    const spacer = document.createElement('div');
    spacer.className = 'bl-rail__spacer';
    rail.appendChild(spacer);

    // Theme button: forwards to the page's own toggle so each page's
    // theme logic (and its localStorage key) stays the one in charge.
    const pageToggle = document.getElementById('darkToggle');
    if (pageToggle) {
      const theme = document.createElement('button');
      theme.type = 'button';
      theme.className = 'bl-rail__item bl-rail__theme';
      theme.dataset.label = 'Light / dark';
      theme.setAttribute('aria-label', 'Toggle dark mode');
      theme.innerHTML = svg('sun', 'sun') + svg('moon', 'moon');
      theme.addEventListener('click', () => pageToggle.click());
      rail.appendChild(theme);
    }

    document.body.prepend(rail);
  }

  // Solid nav bar after scrolling a little (styles in shell.css).
  function onScroll() { document.body.classList.toggle('bl-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('DOMContentLoaded', onScroll);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else { init(); onScroll(); }
})();
