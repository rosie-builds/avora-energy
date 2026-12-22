/* AVORA site behaviour: theme, language, nav, motion, map, charts, filters, forms */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  var THEME_KEY = 'avora-theme';
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var m = doc.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#06110F' : '#F6F4EF');
    doc.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    });
  }
  applyTheme(root.getAttribute('data-theme') || 'light');
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-theme-toggle]');
    if (!t) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (err) {}
    applyTheme(next);
  });

  /* ---------- language ---------- */
  var LANG_KEY = 'avora-lang';
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lang-toggle]');
    if (!t) return;
    var target = t.getAttribute('data-lang-toggle');
    try { localStorage.setItem(LANG_KEY, target); } catch (err) {}
  });

  /* ---------- header ---------- */
  var header = doc.querySelector('.header');
  function onScroll() {
    if (!header) return;
    var y = window.scrollY;
    header.classList.toggle('is-stuck', y > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mega menu */
  doc.querySelectorAll('.nav__item.has-mega').forEach(function (item) {
    var link = item.querySelector('.nav__link');
    if (!link) return;
    link.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: hover)').matches) return; // hover CSS handles desktop
      e.preventDefault();
      var open = item.classList.toggle('is-open');
      link.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  doc.addEventListener('click', function (e) {
    if (e.target.closest('.nav__item.has-mega')) return;
    doc.querySelectorAll('.nav__item.is-open').forEach(function (i) { i.classList.remove('is-open'); });
  });

  /* drawer */
  var drawer = doc.querySelector('.drawer');
  doc.addEventListener('click', function (e) {
    if (e.target.closest('[data-menu-open]') && drawer) {
      drawer.classList.add('is-open');
      doc.body.style.overflow = 'hidden';
      drawer.querySelector('a,button') && drawer.querySelector('a,button').focus();
    }
    if ((e.target.closest('[data-menu-close]') || e.target.closest('.drawer a')) && drawer) {
      drawer.classList.remove('is-open');
      doc.body.style.overflow = '';
    }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer) { drawer.classList.remove('is-open'); doc.body.style.overflow = ''; }
  });

  /* ---------- reveal ---------- */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var dur = 1400, t0 = null;
    if (reduce) { el.textContent = target.toFixed(dec); return; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = doc.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- emissions chart ---------- */
  var chart = doc.querySelector('[data-chart="emissions"]');
  if (chart) {
    var svg = chart.querySelector('svg');
    var line = chart.querySelector('.chart__line');
    if (line) {
      var len = line.getTotalLength ? line.getTotalLength() : 1000;
      line.style.setProperty('--len', len);
      line.style.strokeDasharray = len;
      var drawIt = function () {
        if (reduce) { line.classList.add('is-drawn'); }
        else requestAnimationFrame(function () { line.classList.add('is-drawn'); });
      };
      if ('IntersectionObserver' in window) {
        var lio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { drawIt(); lio.disconnect(); } });
        }, { threshold: 0.25 });
        lio.observe(chart);
      } else drawIt();
    }
    var readout = chart.querySelector('[data-readout]');
    var yearOut = chart.querySelector('[data-readout-year]');
    var hits = chart.querySelectorAll('.chart__hit');
    var dots = chart.querySelectorAll('.chart__dot');
    function showPoint(i) {
      var hit = hits[i]; if (!hit) return;
      var v = hit.getAttribute('data-value'), y = hit.getAttribute('data-year');
      if (readout) readout.textContent = v;
      if (yearOut) yearOut.textContent = y;
      dots.forEach(function (d, j) { d.classList.toggle('is-on', j === i); });
    }
    hits.forEach(function (h, i) {
      h.addEventListener('mouseenter', function () { showPoint(i); });
      h.addEventListener('focus', function () { showPoint(i); });
    });
    if (hits.length) showPoint(hits.length - 1);
  }

  /* ---------- bars ---------- */
  var bars = doc.querySelector('[data-bars]');
  if (bars) {
    var run = function () {
      bars.querySelectorAll('.fill').forEach(function (f) {
        f.style.width = (f.getAttribute('data-w') || 0) + '%';
      });
    };
    if ('IntersectionObserver' in window && !reduce) {
      var bio = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { run(); bio.disconnect(); } });
      }, { threshold: 0.3 });
      bio.observe(bars);
    } else run();
  }

  /* ---------- operations map ---------- */
  var map = doc.querySelector('[data-map]');
  if (map) {
    var dataEl = doc.getElementById('sites-data');
    var sites = dataEl ? JSON.parse(dataEl.textContent) : [];
    var markers = map.querySelectorAll('.map__marker');
    var panel = doc.querySelector('[data-map-panel]');
    var list = doc.querySelector('[data-map-list]');
    var chips = doc.querySelectorAll('[data-map-filter]');
    var activeFilter = 'all';
    function renderList() {
      if (!list) return;
      list.innerHTML = '';
      sites.filter(function (s) { return activeFilter === 'all' || s.segment === activeFilter; }).forEach(function (s) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.setAttribute('data-site', s.id);
        b.innerHTML = '<span>' + s.name + '</span><span class="small">' + s.country + '</span>';
        b.addEventListener('click', function () { select(s.id); });
        list.appendChild(b);
      });
    }
    function select(id) {
      var s = sites.find(function (x) { return x.id === id; });
      if (!s || !panel) return;
      markers.forEach(function (m) {
        m.classList.toggle('is-active', m.getAttribute('data-site') === id);
      });
      if (list) list.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-site') === id);
      });
      panel.innerHTML =
        '<span class="badge">' + s.segmentLabel + '</span>' +
        '<h3>' + s.name + '</h3>' +
        '<p class="small">' + s.desc + '</p>' +
        '<dl class="kv">' +
        '<dt>' + panel.getAttribute('data-l-location') + '</dt><dd>' + s.country + ' · ' + s.sea + '</dd>' +
        '<dt>' + panel.getAttribute('data-l-type') + '</dt><dd>' + s.type + '</dd>' +
        '<dt>' + panel.getAttribute('data-l-capacity') + '</dt><dd>' + s.capacity + '</dd>' +
        '<dt>' + panel.getAttribute('data-l-status') + '</dt><dd>' + s.statusLabel + '</dd>' +
        '</dl>' +
        '<a class="card__link" href="' + s.href + '">' + panel.getAttribute('data-l-more') +
        ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
    }
    markers.forEach(function (m) {
      m.addEventListener('click', function () { select(m.getAttribute('data-site')); });
      m.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(m.getAttribute('data-site')); }
      });
    });
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        activeFilter = c.getAttribute('data-map-filter');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        markers.forEach(function (m) {
          var s = sites.find(function (x) { return x.id === m.getAttribute('data-site'); });
          m.classList.toggle('is-dim', activeFilter !== 'all' && s.segment !== activeFilter);
        });
        renderList();
      });
    });
    renderList();
    if (sites.length) select(sites[0].id);
  }

  /* ---------- filters (projects, news) ---------- */
  doc.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targetSel = group.getAttribute('data-filter-group');
    var items = doc.querySelectorAll(targetSel + ' [data-tags]');
    var empty = doc.querySelector(group.getAttribute('data-empty') || '.js-empty');
    group.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        group.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        items.forEach(function (it) {
          var tags = (it.getAttribute('data-tags') || '').split(' ');
          var on = f === 'all' || tags.indexOf(f) > -1;
          it.style.display = on ? '' : 'none';
          if (on) shown++;
        });
        if (empty) empty.style.display = shown ? 'none' : 'block';
      });
    });
  });

  /* ---------- accordions ---------- */
  doc.querySelectorAll('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var acc = btn.closest('.acc');
      var open = acc.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- forms (demo only) ---------- */
  doc.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.classList.add('is-sent');
      var ok = form.querySelector('.form__success');
      if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus(); }
    });
  });

  /* ---------- year ---------- */
  doc.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
