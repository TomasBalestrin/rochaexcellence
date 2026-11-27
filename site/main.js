/* Rocha Excellence , interações */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  /* header com fundo ao rolar */
  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* menu mobile */
  function closeMenu() {
    header.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
  }

  burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* revelar seções ao rolar */
  var targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('in'); });
  }

  /* FAQ: um aberto por vez */
  var faqItems = document.querySelectorAll('.faq details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* carrossel de resultados */
  (function () {
    var track = document.getElementById('gallery');
    if (!track) return;

    var prev = document.getElementById('carPrev');
    var next = document.getElementById('carNext');
    var dots = document.getElementById('carDots');
    var cards = Array.prototype.slice.call(track.querySelectorAll('.case'));
    if (!cards.length) return;

    /* quantos cards cabem por página, lido do layout real */
    function perPage() {
      var cardW = cards[0].getBoundingClientRect().width;
      if (!cardW) return 1;
      return Math.max(1, Math.round(track.clientWidth / cardW));
    }

    function pageCount() {
      return Math.max(1, Math.ceil(cards.length / perPage()));
    }

    function currentPage() {
      var per = perPage();
      var cardW = cards[0].getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var step = (cardW + gap) * per;
      if (!step) return 0;
      return Math.min(pageCount() - 1, Math.round(track.scrollLeft / step));
    }

    function buildDots() {
      dots.innerHTML = '';
      var total = pageCount();
      if (total < 2) return;
      for (var i = 0; i < total; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', 'Ir para a página ' + (i + 1) + ' de ' + total);
        b.dataset.page = String(i);
        dots.appendChild(b);
      }
    }

    function scrollToPage(i) {
      var per = perPage();
      var target = cards[Math.min(cards.length - 1, i * per)];
      if (target) track.scrollLeft = target.offsetLeft - track.offsetLeft;
    }

    function sync() {
      var page = currentPage();
      var total = pageCount();

      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.setAttribute('aria-current', i === page ? 'true' : 'false');
      });

      /* tolerância de 2px para fim de scroll em telas com zoom fracionário */
      var atStart = track.scrollLeft <= 2;
      var atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = atStart;
      if (next) next.disabled = atEnd;
      if (total < 2 && prev && next) { prev.disabled = true; next.disabled = true; }
    }

    if (prev) prev.addEventListener('click', function () { scrollToPage(currentPage() - 1); });
    if (next) next.addEventListener('click', function () { scrollToPage(currentPage() + 1); });

    dots.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) scrollToPage(Number(b.dataset.page));
    });

    /* setas do teclado quando o carrossel tem foco */
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollToPage(currentPage() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); scrollToPage(currentPage() - 1); }
    });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { sync(); ticking = false; });
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { buildDots(); sync(); }, 150);
    });

    buildDots();
    sync();
    /* as imagens são lazy: recalcular quando o layout assentar */
    window.addEventListener('load', function () { buildDots(); sync(); });
  })();

  /* ano no rodapé */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
