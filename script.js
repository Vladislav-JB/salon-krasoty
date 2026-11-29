(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- слайдер-обложка ---- */
  var slides = document.querySelectorAll('.hero__slide');
  if (slides.length > 1 && !reduce) {
    var cur = 0;
    setInterval(function () {
      slides[cur].classList.remove('is-active');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-active');
    }, 2400);
  }

  /* ---- печатающаяся строка ---- */
  var typed = document.getElementById('typed');
  if (typed && !reduce && 'IntersectionObserver' in window) {
    var full = typed.textContent;
    var started = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || started) return;
        started = true;
        io.disconnect();
        typed.textContent = '';
        var n = 0;
        (function step() {
          typed.textContent = full.slice(0, ++n);
          if (n < full.length) setTimeout(step, 45);
        })();
      });
    }, { threshold: 0.4 });
    io.observe(typed);
  }

  /* ---- FAQ ---- */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      var body = document.getElementById(btn.getAttribute('aria-controls'));
      if (body) {
        if (open) body.setAttribute('hidden', '');
        else body.removeAttribute('hidden');
      }
    });
  });

  /* ---- мобильное меню ---- */
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  var overlay = document.getElementById('overlay');
  var closeBtn = document.getElementById('mnav-close');

  function setMenu(open) {
    if (!mnav || !overlay || !burger) return;
    mnav.classList.toggle('is-open', open);
    overlay.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!mnav.classList.contains('is-open'));
    });
    overlay.addEventListener('click', function () { setMenu(false); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    mnav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---- панель записи ---- */
  var bk = document.getElementById('bk');
  var bkOv = document.getElementById('bk-overlay');
  var bkForm = document.getElementById('bk-form');
  var bkDone = document.getElementById('bk-done');
  var bkLastFocus = null;

  function setBk(open) {
    if (!bk || !bkOv) return;
    bk.classList.toggle('is-open', open);
    bkOv.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      bkLastFocus = document.activeElement;
      var first = bk.querySelector('select, input, button');
      if (first) setTimeout(function () { first.focus(); }, 350);
    } else if (bkLastFocus && bkLastFocus.focus) {
      bkLastFocus.focus();
    }
  }

  document.querySelectorAll('[data-bk]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      setBk(true);
    });
  });

  if (bk) {
    var bkClose = document.getElementById('bk-close');
    if (bkClose) bkClose.addEventListener('click', function () { setBk(false); });
    if (bkOv) bkOv.addEventListener('click', function () { setBk(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bk.classList.contains('is-open')) setBk(false);
    });

    if (bkForm) {
      bkForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!bkForm.checkValidity()) { bkForm.reportValidity(); return; }
        bkForm.hidden = true;
        bkDone.hidden = false;
      });
    }
    var again = document.getElementById('bk-again');
    if (again) {
      again.addEventListener('click', function () {
        bkForm.reset();
        bkForm.hidden = false;
        bkDone.hidden = true;
      });
    }
  }
})();
