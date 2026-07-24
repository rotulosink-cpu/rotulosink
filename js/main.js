(function () {
  'use strict';

  /* ── Ticker dynamic population ── */
  var tickerItems = [
    'Rótulos Luminosos','Rotulación Vehicular','Letreros LED',
    'Impresión de Gran Formato','Vinil Decorativo','Banners y Toldos',
    'Señalética','Plotter de Corte'
  ];
  var track = document.getElementById('tickerTrack');
  if (track) {
    var html = '';
    for (var r = 0; r < 2; r++) {
      for (var i = 0; i < tickerItems.length; i++) {
        html += '<span class="ticker-item">' + tickerItems[i] + '</span><span class="ticker-sep">&middot;</span>';
      }
    }
    track.innerHTML = html;
  }

  /* ── Touch detection ── */
  var isTouch = ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  /* ── Custom cursor (desktop only) ── */
  var dot = document.getElementById('cursor-dot');
  var ring = document.getElementById('cursor-ring');
  var mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    if (!isTouch) requestAnimationFrame(animateRing);
  }

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) { dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px'; }
  });

  if (!isTouch) {
    animateRing();

    var hoverEls = document.querySelectorAll('a, button, .service-card, .port-item');
    for (var h = 0; h < hoverEls.length; h++) {
      hoverEls[h].addEventListener('mouseenter', function () {
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.opacity = '1';
      });
      hoverEls[h].addEventListener('mouseleave', function () {
        ring.style.width = '36px';
        ring.style.height = '36px';
        ring.style.opacity = '0.6';
      });
    }
  }

  /* ── Mobile nav toggle ── */
  var hamburger = document.getElementById('hamburger');
  var navMenu   = document.getElementById('nav-menu');
  var navLinks  = navMenu ? navMenu.querySelectorAll('a') : [];

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });

    for (var l = 0; l < navLinks.length; l++) {
      navLinks[l].addEventListener('click', function () {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Abrir menú');
      });
    }
  }

  /* ═══════════════════════════════════════════
     SCROLL EFFECTS
     ═══════════════════════════════════════════ */

  var ticking = false;
  var docEl = document.documentElement;
  var progressBar = document.getElementById('scroll-progress');
  var parallaxEls = document.querySelectorAll('[data-parallax]');

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        var scrollH = docEl.scrollHeight - docEl.clientHeight;
        if (scrollH <= 0) { ticking = false; return; }
        var scrolled = docEl.scrollTop;

        /* ── Progress bar ── */
        if (progressBar) {
          progressBar.style.width = (scrolled / scrollH * 100) + '%';
        }

        /* ── Parallax ── */
        for (var p = 0; p < parallaxEls.length; p++) {
          var el = parallaxEls[p];
          var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
          var rect = el.parentNode.getBoundingClientRect();
          var elCenter = rect.top + rect.height / 2;
          var viewCenter = window.innerHeight / 2;
          var offset = (elCenter - viewCenter) * speed;
          el.style.transform = 'translateY(' + offset + 'px)';
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Scroll-reveal (IntersectionObserver) ── */
  var reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      for (var e = 0; e < entries.length; e++) {
        if (entries[e].isIntersecting) {
          entries[e].target.classList.add('in');
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    for (var i = 0; i < reveals.length; i++) {
      observer.observe(reveals[i]);
    }
  } else {
    for (var i = 0; i < reveals.length; i++) {
      reveals[i].classList.add('in');
    }
  }

  /* ── Form submission ── */
  var form   = document.getElementById('contactForm');
  var submit = document.getElementById('submitBtn');

  if (form && submit) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = document.getElementById('nombre');
      if (nombre && !nombre.value.trim()) { nombre.focus(); return; }

      submit.textContent = '¡Solicitud Enviada!';
      submit.classList.add('success');

      setTimeout(function () {
        submit.textContent = 'Enviar Solicitud';
        submit.classList.remove('success');
      }, 4000);

      form.reset();
    });
  }

})();
