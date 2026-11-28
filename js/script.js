/* Meditation & Mindful Moments - interactive features */
(function () {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);

  // Responsive menu: supports keyboard and mouse activation.
  window.toggleMenu = function () {
    const nav = $('header nav');
    const button = $('.menu-toggle');
    if (!nav || !button) return;
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  };

  // Theme switch, persisted locally.
  const themeButton = $('.theme-toggle');
  const savedTheme = localStorage.getItem('mindful-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-mode');
  if (themeButton) {
    themeButton.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light mode' : '🌙 Dark mode';
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const dark = document.body.classList.contains('dark-mode');
      localStorage.setItem('mindful-theme', dark ? 'dark' : 'light');
      themeButton.textContent = dark ? '☀️ Light mode' : '🌙 Dark mode';
    });
  }

  // Highlight the current page in the navigation based on its filename.
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  const normalizedFile = currentFile === 'index.html' ? 'home.html' : currentFile;
  document.querySelectorAll('header nav a').forEach(link => {
    if (link.getAttribute('href') === normalizedFile) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Back-to-top control.
  const topButton = document.createElement('button');
  topButton.className = 'back-to-top';
  topButton.type = 'button';
  topButton.setAttribute('aria-label', 'Back to top');
  topButton.textContent = '↑';
  document.body.appendChild(topButton);
  window.addEventListener('scroll', () => topButton.classList.toggle('visible', window.scrollY > 350));
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Blog article filter.
  const blogGrid = $('.bloggrid');
  if (blogGrid) {
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'blog-search';
    search.placeholder = 'Search mindfulness articles...';
    search.setAttribute('aria-label', 'Search mindfulness articles');
    blogGrid.parentElement.insertBefore(search, blogGrid);
    const cards = Array.from(blogGrid.querySelectorAll('.card'));
    search.addEventListener('input', () => {
      const term = search.value.trim().toLowerCase();
      cards.forEach(card => card.hidden = !card.textContent.toLowerCase().includes(term));
      let empty = $('.search-empty', blogGrid.parentElement);
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'search-empty';
        empty.textContent = 'No articles match your search.';
        blogGrid.parentElement.appendChild(empty);
      }
      empty.hidden = cards.some(card => !card.hidden);
    });
  }

  // Simple five-minute mindfulness timer, inserted on the article page.
  const article = $('.article');
  if (article && !$('#mindful-timer')) {
    const timer = document.createElement('section');
    timer.id = 'mindful-timer';
    timer.className = 'mindful-timer';
    timer.innerHTML = '<h2>Try a 5-Minute Mindfulness Session</h2><p>Settle comfortably. Let your breathing remain natural, and gently return your attention whenever it wanders.</p><div class="timer-display" aria-live="polite">05:00</div><div class="timer-controls"><button type="button" class="btn timer-start">Start</button><button type="button" class="btn timer-reset">Reset</button></div><p class="timer-message" aria-live="polite">Ready when you are.</p>';
    article.appendChild(timer);
    let remaining = 300, interval = null;
    const display = $('.timer-display', timer), message = $('.timer-message', timer), start = $('.timer-start', timer), reset = $('.timer-reset', timer);
    const render = () => display.textContent = String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');
    start.addEventListener('click', () => {
      if (interval) { clearInterval(interval); interval = null; start.textContent = 'Resume'; message.textContent = 'Paused. Take your time.'; return; }
      if (remaining <= 0) return;
      start.textContent = 'Pause'; message.textContent = 'Breathe gently and notice the present moment.';
      interval = setInterval(() => { remaining--; render(); if (remaining <= 0) { clearInterval(interval); interval = null; start.textContent = 'Start'; message.textContent = 'Session complete. Take a moment before returning.'; } }, 1000);
    });
    reset.addEventListener('click', () => { if (interval) clearInterval(interval); interval = null; remaining = 300; render(); start.textContent = 'Start'; message.textContent = 'Ready when you are.'; });
    render();
  }
})();
