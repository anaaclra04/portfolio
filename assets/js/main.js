/* ==========================================================================
   main.js — rendering, language switching, theme, and the fun bits.
   ========================================================================== */
(function () {
  'use strict';

  var STORE_LANG = 'ac-lang';
  var STORE_THEME = 'ac-theme';
  var lang = 'en';

  /* ---------- tiny helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /** Picks the right language out of {en, pt} objects; plain strings pass through. */
  function t(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] != null ? value[lang] : value.en;
  }

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (err) { /* private browsing — just carry on */ }
    return null;
  }

  /* ---------- inline icons ---------- */
  var ICONS = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.6 4.76 6V21h-4v-5.6c0-1.34-.03-3.07-1.9-3.07-1.9 0-2.19 1.46-2.19 2.97V21h-4V9z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13zm2.2-.5 7.8 5.9L19.8 5H4.2zM20 7.2l-7.4 5.6a1 1 0 0 1-1.2 0L4 7.2V19h16V7.2z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3zM5 5h5v2H6v11h11v-4h2v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>'
  };

  /* ======================================================================
     TOAST
     ====================================================================== */
  var toastTimer;
  function toast(message) {
    var box = $('#toast');
    box.textContent = message;
    box.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove('is-visible'); }, 3200);
  }

  /* ======================================================================
     LINKS (hero, contact) — LinkedIn falls back to a reminder while the
     placeholder URL is still in data.js.
     ====================================================================== */
  function linkedinIsSet() {
    return CONFIG.linkedin.indexOf(LINKEDIN_PLACEHOLDER) === -1;
  }

  function socialLink(icon, label, href, extra) {
    var li = el('li');
    var a = el('a', 'social');
    a.href = href;
    a.innerHTML = ICONS[icon];
    a.appendChild(el('span', null, label));
    if (extra) { a.target = '_blank'; a.rel = 'noopener'; }
    li.appendChild(a);
    return li;
  }

  function renderLinks() {
    [['#heroSocials', false], ['#contactLinks', true]].forEach(function (pair) {
      var list = $(pair[0]);
      list.innerHTML = '';
      list.appendChild(socialLink('github', I18N[lang]['contact.github'], CONFIG.github, true));
      list.appendChild(socialLink('linkedin', I18N[lang]['contact.linkedin'], CONFIG.linkedin, true));
      list.appendChild(socialLink('mail', pair[1] ? I18N[lang]['contact.email'] : CONFIG.email, 'mailto:' + CONFIG.email, false));
    });

    // Guard the LinkedIn links until a real URL is filled in.
    if (!linkedinIsSet()) {
      $$('.social').forEach(function (a) {
        if (a.getAttribute('href') !== CONFIG.linkedin) return;
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          toast(I18N[lang]['toast.linkedin']);
        });
      });
    }
  }

  /* ======================================================================
     ABOUT
     ====================================================================== */
  function renderAbout() {
    var chips = $('#aboutChips');
    chips.innerHTML = '';
    CHIPS.forEach(function (chip) {
      var li = el('li', 'chip');
      li.appendChild(el('span', null, chip.emoji));
      li.appendChild(el('span', null, t(chip.label)));
      chips.appendChild(li);
    });

    var facts = $('#facts');
    facts.innerHTML = '';
    FACTS.forEach(function (fact) {
      facts.appendChild(el('dt', null, t(fact.label)));
      facts.appendChild(el('dd', null, t(fact.value)));
    });
  }

  /* ======================================================================
     STACK
     ====================================================================== */
  function renderStack() {
    var grid = $('#stackGrid');
    grid.innerHTML = '';
    STACK.forEach(function (group) {
      var card = el('article', 'stack__card');
      var head = el('div', 'stack__head');
      head.appendChild(el('span', 'stack__emoji', group.emoji));
      head.appendChild(el('h3', 'stack__title', t(group.title)));
      card.appendChild(head);

      var items = el('div', 'stack__items');
      group.items.forEach(function (item) { items.appendChild(el('span', 'pill', t(item))); });
      card.appendChild(items);
      grid.appendChild(card);
    });
  }

  /* ======================================================================
     PROJECTS
     ====================================================================== */
  var activeFilter = 'all';

  function projectCard(project) {
    var card = el('article', 'card' + (project.featured ? ' card--featured' : ''));
    card.dataset.tags = project.tags.join(' ');

    var top = el('div', 'card__top');
    top.appendChild(el('span', 'card__emoji', project.emoji));

    var titles = el('div');
    titles.appendChild(el('p', 'card__kind', t(project.kind)));
    titles.appendChild(el('h3', 'card__name', project.name));
    top.appendChild(titles);
    top.appendChild(el('span', 'card__year', project.year));
    card.appendChild(top);

    card.appendChild(el('p', 'card__blurb', t(project.blurb)));

    var tech = el('div', 'card__tech');
    project.tech.forEach(function (item) { tech.appendChild(el('span', 'pill', item)); });
    card.appendChild(tech);

    var links = el('div', 'card__links');
    if (project.repo) {
      var code = el('a', 'card__link');
      code.href = project.repo; code.target = '_blank'; code.rel = 'noopener';
      code.innerHTML = ICONS.github;
      code.appendChild(el('span', null, I18N[lang]['projects.code']));
      links.appendChild(code);
    }
    if (project.demo) {
      var live = el('a', 'card__link');
      live.href = project.demo; live.target = '_blank'; live.rel = 'noopener';
      live.innerHTML = ICONS.link;
      live.appendChild(el('span', null, I18N[lang]['projects.live']));
      links.appendChild(live);
    }
    card.appendChild(links);

    // Pink glow follows the cursor.
    card.addEventListener('pointermove', function (ev) {
      var box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (ev.clientX - box.left) + 'px');
      card.style.setProperty('--my', (ev.clientY - box.top) + 'px');
    });

    return card;
  }

  function renderProjects() {
    var filters = $('#projectFilters');
    filters.innerHTML = '';
    FILTERS.forEach(function (filter) {
      var btn = el('button', 'filter' + (filter.id === activeFilter ? ' is-active' : ''), t(filter.label));
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(filter.id === activeFilter));
      btn.addEventListener('click', function () {
        activeFilter = filter.id;
        renderProjects();
      });
      filters.appendChild(btn);
    });

    var grid = $('#projectGrid');
    grid.innerHTML = '';
    PROJECTS
      .filter(function (p) { return activeFilter === 'all' || p.tags.indexOf(activeFilter) !== -1; })
      .forEach(function (p) { grid.appendChild(projectCard(p)); });
  }

  /* ======================================================================
     RESUME
     ====================================================================== */
  function renderTimeline() {
    var list = $('#timeline');
    list.innerHTML = '';
    TIMELINE.forEach(function (entry) {
      var li = el('li', 'tl');
      li.appendChild(el('span', 'tl__when', t(entry.when)));
      li.appendChild(el('h3', 'tl__role', t(entry.role)));
      li.appendChild(el('p', 'tl__place', t(entry.place)));
      li.appendChild(el('p', 'tl__detail', t(entry.detail)));
      list.appendChild(li);
    });
  }

  /**
   * The resume PDF is optional: if it isn't in the repo yet, the button
   * turns into a friendly "coming soon" instead of a 404.
   */
  function checkResume() {
    var btn = $('#resumeDownload');
    btn.href = CONFIG.resumePdf;
    fetch(CONFIG.resumePdf, { method: 'HEAD' })
      .then(function (res) {
        if (!res.ok) throw new Error('missing');
      })
      .catch(function () {
        btn.classList.add('is-disabled');
        btn.removeAttribute('download');
        btn.setAttribute('aria-disabled', 'true');
        btn.href = CONFIG.github;
        btn.target = '_blank';
        btn.rel = 'noopener';
        $('#resumeNote').hidden = false;
      });
  }

  /* ======================================================================
     MARQUEE
     ====================================================================== */
  function renderMarquee() {
    var track = $('#marqueeTrack');
    track.innerHTML = '';
    // Rendered twice so the -50% scroll animation loops seamlessly.
    for (var pass = 0; pass < 2; pass++) {
      MARQUEE.forEach(function (word) { track.appendChild(el('span', null, word)); });
    }
  }

  /* ======================================================================
     LANGUAGE
     ====================================================================== */
  function applyStaticStrings() {
    var dict = I18N[lang];
    $$('[data-i18n]').forEach(function (node) {
      var value = dict[node.dataset.i18n];
      if (typeof value === 'string') node.textContent = value;
    });
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('.lang__btn').forEach(function (btn) {
      var on = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function setLanguage(next, announce) {
    lang = I18N[next] ? next : 'en';
    store(STORE_LANG, lang);
    applyStaticStrings();
    renderLinks();
    renderAbout();
    renderStack();
    renderProjects();
    renderTimeline();
    startGreetings();
    setPhrase(currentPhrase);
    if (announce) toast(lang === 'pt' ? 'Agora em português 🇧🇷' : 'Now in English 🇺🇸');
  }

  /* ======================================================================
     HERO GREETING ROTATOR
     ====================================================================== */
  var greetTimer;
  function startGreetings() {
    var node = $('#greeting');
    var words = I18N[lang]['hero.greetings'];
    var index = 0;
    node.textContent = words[0];
    clearInterval(greetTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    greetTimer = setInterval(function () {
      node.classList.add('is-out');
      setTimeout(function () {
        index = (index + 1) % words.length;
        node.textContent = words[index];
        node.classList.remove('is-out');
      }, 300);
    }, 3200);
  }

  /* ======================================================================
     PORTUGUESE PHRASE CARD
     ====================================================================== */
  var currentPhrase = 0;
  function setPhrase(index) {
    currentPhrase = index % PHRASES.length;
    $('#phrasePt').textContent = PHRASES[currentPhrase].pt;
    $('#phraseEn').textContent = PHRASES[currentPhrase].en;
  }

  /* ======================================================================
     THEME
     ====================================================================== */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    store(STORE_THEME, theme);
  }

  function initTheme() {
    var saved = store(STORE_THEME);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (prefersDark ? 'dark' : 'light'));
    $('#themeToggle').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  /* ======================================================================
     SCROLL: progress bar, sticky nav shadow, reveals
     ====================================================================== */
  function initScroll() {
    var bar = $('#progressBar');
    var nav = $('#nav');

    function onScroll() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      nav.classList.toggle('is-stuck', window.scrollY > 12);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

    $$('.reveal').forEach(function (node) { observer.observe(node); });
  }

  /* ======================================================================
     MOBILE MENU
     ====================================================================== */
  function initMenu() {
    var btn = $('#menuBtn');
    var links = $('#navLinks');

    btn.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    links.addEventListener('click', function (ev) {
      if (ev.target.tagName !== 'A') return;
      links.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  /* ======================================================================
     LITTLE JOYS — floating hearts from the footer
     ====================================================================== */
  function initHeart() {
    $('#heart').addEventListener('click', function (ev) {
      var box = ev.currentTarget.getBoundingClientRect();
      for (var i = 0; i < 7; i++) {
        (function (n) {
          setTimeout(function () {
            var heart = el('span', 'floating-heart', ['💗', '🎀', '💖', '🌸'][n % 4]);
            heart.style.left = (box.left + box.width / 2) + 'px';
            heart.style.top = box.top + 'px';
            heart.style.setProperty('--dx', (Math.random() * 90 - 45).toFixed(0) + 'px');
            document.body.appendChild(heart);
            setTimeout(function () { heart.remove(); }, 1500);
          }, n * 90);
        })(i);
      }
    });
  }

  /* ======================================================================
     BOOT
     ====================================================================== */
  function init() {
    $('#year').textContent = String(new Date().getFullYear());

    var savedLang = store(STORE_LANG);
    if (!savedLang && (navigator.language || '').toLowerCase().indexOf('pt') === 0) savedLang = 'pt';

    initTheme();
    renderMarquee();
    setPhrase(0);
    setLanguage(savedLang || 'en', false);
    checkResume();
    initScroll();
    initMenu();
    initHeart();

    $$('.lang__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.lang === lang) return;
        setLanguage(btn.dataset.lang, true);
      });
    });

    $('#phraseBtn').addEventListener('click', function () { setPhrase(currentPhrase + 1); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
