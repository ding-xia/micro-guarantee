/* Project page behaviour: the "Worth a try?" card and the section highlight in the nav. */
(function () {
  'use strict';

  // "Worth a try?": show what study participants did once the visitor has chosen.
  const add = document.getElementById('btn-add');
  const pass = document.getElementById('btn-pass');
  const reveal = document.getElementById('reveal');
  const verdict = document.getElementById('reveal-verdict');
  const aside = document.getElementById('reveal-aside');

  const copy = {
    add: {
      verdict: 'You added it. So did most participants.',
      aside:
        'They added it when they doubted the advice, and also when they were confident in the action but unsure it would succeed.',
    },
    pass: {
      verdict: 'You passed. Most participants did not.',
      aside:
        'Where participants explained declining, the dispute felt too small to protect (a CNY 120 pharmacy charge) or the cap seemed too low.',
    },
  };

  // Where the result goes: beside the card when the two columns sit side by side (wide
  // screens), directly under the buttons when they are stacked (phones).
  const intro = document.getElementById('try-intro');
  const card = document.getElementById('try-card');
  const link = document.getElementById('try-link');

  function place() {
    if (!intro || !card || !link) return;
    const sideBySide = Math.abs(intro.getBoundingClientRect().top - card.getBoundingClientRect().top) < 4;
    if (sideBySide) {
      if (reveal.parentNode !== intro) intro.appendChild(reveal);
    } else if (reveal.parentNode !== card) {
      card.insertBefore(reveal, link);
    }
  }

  function choose(choice) {
    add.setAttribute('aria-pressed', choice === 'add' ? 'true' : 'false');
    pass.setAttribute('aria-pressed', choice === 'pass' ? 'true' : 'false');
    add.style.borderColor = choice === 'add' ? '#ffffff' : '#f1d9a4';
    pass.style.borderColor = choice === 'pass' ? '#f1d9a4' : '#7f978d';
    verdict.textContent = copy[choice].verdict;
    aside.textContent = copy[choice].aside;
    place();
    reveal.hidden = false;
    // Bring the result fully into view if it is cut off.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reveal.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }

  if (add && pass && reveal) {
    add.addEventListener('click', function () {
      choose('add');
    });
    pass.addEventListener('click', function () {
      choose('pass');
    });
    window.addEventListener('resize', place);
  }

  // Nav on a narrow screen: show an arrow on whichever side has more links to swipe to.
  const nav = document.getElementById('site-nav');
  const left = document.getElementById('nav-left');
  const right = document.getElementById('nav-right');

  if (nav && left && right) {
    const update = function () {
      const rest = nav.scrollWidth - nav.clientWidth - nav.scrollLeft;
      left.hidden = nav.scrollLeft < 8;
      right.hidden = rest < 8;
    };
    const step = function (direction) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      nav.scrollBy({ left: direction * nav.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
    };
    left.addEventListener('click', function () {
      step(-1);
    });
    right.addEventListener('click', function () {
      step(1);
    });
    nav.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    update();
  }

  // Nav: mark the section that is currently on screen.
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const byId = {};
  links.forEach(function (link) {
    byId[link.getAttribute('href').slice(1)] = link;
  });
  const sections = Object.keys(byId)
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.removeAttribute('aria-current');
          });
          byId[entry.target.id].setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach(function (section) {
      spy.observe(section);
    });
  }
})();
