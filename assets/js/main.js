/* ==========================================================================
   Padaria Versailles — interações
   Sem dependências. Cada recurso é independente e falha de forma segura:
   sem JavaScript, todo o conteúdo continua visível e navegável.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cabeçalho: fundo ao rolar ---------- */
  function initHeader() {
    var header = doc.querySelector('[data-header]');
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* ---------- Menu mobile ---------- */
  function initNav() {
    var toggle = doc.querySelector('[data-nav-toggle]');
    var nav = doc.querySelector('[data-nav]');
    if (!toggle || !nav) return;
    var desktop = window.matchMedia('(min-width: 1024px)');

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.nav-toggle__label').textContent = open ? 'Fechar' : 'Menu';
      nav.classList.toggle('is-open', open);
      doc.body.classList.toggle('is-locked', open);
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && !desktop.matches) setOpen(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    desktop.addEventListener('change', function (e) {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- Animações de entrada ---------- */
  function initReveal() {
    var items = doc.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // Escalonamento suave entre itens irmãos (cartões, galeria, diferenciais)
    items.forEach(function (el) {
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > [data-reveal]') : [];
      var index = Array.prototype.indexOf.call(siblings, el);
      if (index > 0) el.style.setProperty('--reveal-delay', Math.min(index, 6) * 0.08 + 's');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Link ativo no menu conforme a seção visível ---------- */
  function initActiveSection() {
    var links = doc.querySelectorAll('.site-nav__link');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(map).forEach(function (id) {
      var section = doc.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- Mapa carregado sob demanda ---------- */
  function initMap() {
    var facade = doc.querySelector('[data-map]');
    if (!facade) return;
    var button = facade.querySelector('[data-map-load]');
    if (!button) return;
    button.addEventListener('click', function () {
      var iframe = doc.createElement('iframe');
      iframe.src = facade.getAttribute('data-src');
      iframe.title = 'Mapa com a localização da Padaria Versailles';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.setAttribute('allowfullscreen', '');
      facade.appendChild(iframe);
      iframe.focus();
    });
  }

  /* ---------- Galeria com visualizador ---------- */
  function initLightbox() {
    var dialog = doc.querySelector('[data-lightbox]');
    var gallery = doc.querySelector('[data-gallery]');
    if (!dialog || !gallery || typeof dialog.showModal !== 'function') return;

    var buttons = Array.prototype.slice.call(gallery.querySelectorAll('.gallery__btn'));
    var img = dialog.querySelector('[data-lightbox-img]');
    var caption = dialog.querySelector('[data-lightbox-caption]');
    var current = 0;
    var opener = null;

    function show(index) {
      current = (index + buttons.length) % buttons.length;
      var btn = buttons[current];
      var thumb = btn.querySelector('img');
      img.src = btn.getAttribute('data-full');
      img.alt = thumb ? thumb.alt : '';
      caption.textContent = btn.getAttribute('data-caption') + ' (' + (current + 1) + '/' + buttons.length + ')';
    }

    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        opener = btn;
        show(i);
        dialog.showModal();
        doc.body.classList.add('is-locked');
      });
    });

    dialog.querySelector('[data-lightbox-close]').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('[data-lightbox-prev]').addEventListener('click', function () { show(current - 1); });
    dialog.querySelector('[data-lightbox-next]').addEventListener('click', function () { show(current + 1); });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });

    // Fecha ao clicar fora da imagem
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });

    // Gestos de deslizar no celular
    var startX = null;
    dialog.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });

    dialog.addEventListener('close', function () {
      doc.body.classList.remove('is-locked');
      img.src = 'data:,';
      if (opener) opener.focus();
    });
  }

  /* ---------- Ano atual no rodapé ---------- */
  function initYear() {
    var el = doc.querySelector('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initHeader();
  initNav();
  initReveal();
  initActiveSection();
  initMap();
  initLightbox();
  initYear();
})();
