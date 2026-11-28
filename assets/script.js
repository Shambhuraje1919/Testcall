// Bolega India demo pages — small progressive enhancements.

document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.mobile-nav');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '×' : '☰';
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        btn.textContent = '☰';
      });
    });
  }

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (item) { observer.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('in'); });
  }

  // FAQ: keep only one answer open at a time per page
  document.querySelectorAll('.faq').forEach(function (group) {
    group.querySelectorAll('details').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) {
          group.querySelectorAll('details').forEach(function (other) {
            if (other !== d) other.open = false;
          });
        }
      });
    });
  });

  // Sticky header shadow on scroll
  var head = document.querySelector('.site-head');
  if (head) {
    window.addEventListener('scroll', function () {
      head.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // Interactive conversation tabs
  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-tab]');
    var panels = group.querySelectorAll('[data-panel]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var target = b.dataset.tab;
        btns.forEach(function (x) {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-selected', x === b ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.dataset.panel === target);
        });
      });
    });
  });

  // Pricing toggle (India / International) — demo only, no live prices invented
  var toggle = document.querySelectorAll('[data-currency]');
  toggle.forEach(function (b) {
    b.addEventListener('click', function () {
      toggle.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      document.querySelectorAll('[data-price-inr]').forEach(function (el) {
        el.textContent = b.dataset.currency === 'inr' ? el.dataset.priceInr : el.dataset.priceUsd;
      });
    });
  });
});
