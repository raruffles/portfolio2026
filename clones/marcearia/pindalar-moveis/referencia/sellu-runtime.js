/* ==========================================================================
   CÓPIA SINCRONIZADA DO JS ORIGINAL DE Sellu/index.html
   Com Fallbacks Seguros, Carregamento por SITE_CONFIG & Zero Travamentos
   ========================================================================== */

(function () {
  var cfg = window.SITE_CONFIG || {};
  var slug = cfg.slug || 'default';
  var langStorageKey = 'marcenaria_site_lang_' + slug;

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }

  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  } catch (e) {}

  // Preloader failsafe (nunca congela tela)
  setTimeout(function () {
    var el = document.querySelector('.preloader');
    if (el) { el.style.display = 'none'; }
  }, 4500);

  // LENIS Smooth Scroll (inicia com Webflow ou fallback DOMContentLoaded)
  var lenis = null;
  var lenisStarted = false;
  function startLenis() {
    if (lenisStarted) return;
    if (typeof window.Lenis !== 'function') return;
    if (window.Webflow && window.Webflow.env && window.Webflow.env('editor') !== undefined) return;
    lenisStarted = true;
    lenis = new window.Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.7,
      gestureOrientation: 'vertical',
      normalizeWheel: false,
      smoothTouch: false
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (typeof window.Webflow !== 'undefined') {
      startLenis();
    } else {
      setTimeout(startLenis, 600);
    }
  });

  // GSAP Globals & matchMedia
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  var hasSplitText = typeof window.SplitText !== 'undefined';
  var mm = hasGsap ? window.gsap.matchMedia() : null;

  if (hasGsap) {
    if (hasScrollTrigger && hasSplitText) {
      window.gsap.registerPlugin(window.SplitText, window.ScrollTrigger);
    } else if (hasScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    } else if (hasSplitText) {
      window.gsap.registerPlugin(window.SplitText);
    }
    window.gsap.defaults({ ease: 'sine.inOut', duration: 1.6 });
    window.gsap.config({ force3D: true, autoSleep: 60 });
  }

  var startupNav = document.querySelector('.navbar-wrap');
  if (startupNav) startupNav.style.pointerEvents = 'auto';

  // Smooth scroll para links internos (#hero, #studio, #projects, #process, #contato)
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('onclick')) return;
    var hash = link.getAttribute('href');
    if (!hash || hash.length < 2) return;
    var target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    if (typeof window.closeSelluDrawer === 'function') window.closeSelluDrawer();
    target.scrollIntoView({ behavior: 'smooth' });
  });

  // ========= TEXT SPLIT REVEAL ON SCROLL (Com proteção try/catch + refresh on load)
  function initTextSplitReveal() {
    if (!hasGsap || !hasSplitText || !hasScrollTrigger) return;
    document.querySelectorAll('[data-split]').forEach(function (el) {
      if (window.innerWidth <= 767 && el.closest('.process-blocks')) {
        el.removeAttribute('data-split');
        return;
      }
      if (!/^(H[1-6]|LI)$/.test(el.tagName)) el.setAttribute('role', 'text');
      try {
        window.SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: function (self) {
            return window.gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true
              }
            });
          }
        });
      } catch (e) {}
    });
  }

  // ========= FOOTER REVEAL
  function initFooterReveal() {
    if (!hasGsap || !hasScrollTrigger) return;
    var footer = document.querySelector('.section_footer');
    var letters = document.querySelectorAll('.footer-letter');
    var line = document.querySelector('.footer-line');
    if (!footer || !letters.length) return;

    window.gsap.set(letters, { opacity: 0, yPercent: 110 });
    if (line) window.gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });

    var footerTl = window.gsap.timeline({
      scrollTrigger: { trigger: footer, start: 'top 85%', once: true }
    });
    footerTl.to(letters, { opacity: 1, duration: 0.4, yPercent: 0, stagger: 0.03, ease: 'power1.out' }, 0);
    if (line) footerTl.to(line, { scaleX: 1, duration: 1, ease: 'power2.out' }, 0);
  }

  // ========= LUXURY MOBILE DRAWER CONTROLLER (funciona no mobile/tablet <= 991px)
  window.openSelluDrawer = function () {
    var drawer = document.getElementById('selluMobileDrawer');
    if (!drawer) return;
    drawer.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    if (lenis && typeof lenis.stop === 'function') lenis.stop();
  };

  window.closeSelluDrawer = function () {
    var drawer = document.getElementById('selluMobileDrawer');
    if (!drawer) return;
    drawer.classList.remove('is-active');
    document.body.style.overflow = '';
    if (lenis && typeof lenis.start === 'function') lenis.start();
  };

  window.toggleSelluDrawer = function () {
    var drawer = document.getElementById('selluMobileDrawer');
    if (!drawer) return;
    if (drawer.classList.contains('is-active')) {
      window.closeSelluDrawer();
    } else {
      window.openSelluDrawer();
    }
  };

  // ========= CAROUSEL SLIDE SWAP (.section_words)
  function initWordsSlider() {
    var SPLIT = '.words-testi-content p, .words-source p, .learn-more-link p';
    var items = Array.prototype.slice.call(document.querySelectorAll('.words-list > .words-items'));
    if (!items.length) return;

    var wordsList = document.querySelector('.words-list');
    var prevBtn = document.querySelector('[words-prev]');
    var nextBtn = document.querySelector('[words-next]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canSplit = hasGsap && hasSplitText;
    var splits = [];

    function buildSplits() {
      if (!canSplit) return;
      try {
        splits.forEach(function (s) { s.revert(); });
        splits = items.map(function (item) {
          return new window.SplitText(item.querySelectorAll(SPLIT), {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line'
          });
        });
      } catch (e) {
        canSplit = false;
      }
    }

    buildSplits();
    if (hasGsap) {
      items.forEach(function (item) {
        item.classList.remove('is-active', 'is-prev');
        window.gsap.set(item, { autoAlpha: 0 });
      });
    }
    document.documentElement.classList.add('words-ready');

    var current = -1;
    var tl = null;

    function goTo(index) {
      index = (index + items.length) % items.length;
      if (index === current) return;

      if (!hasGsap) {
        items.forEach(function (item, i) {
          item.classList.toggle('is-prev', i === current);
          item.classList.toggle('is-active', i === index);
          item.style.visibility = i === index ? 'visible' : 'hidden';
          item.style.opacity = i === index ? '1' : '0';
        });
        current = index;
        return;
      }

      if (tl) tl.kill();
      var incoming = items[index];
      var outgoing = current > -1 ? items[current] : null;
      var isMobile = window.innerWidth <= 991;

      items.forEach(function (item, i) {
        item.classList.remove('is-active', 'is-prev');
        if (i === current) item.classList.add('is-prev');
        if (i === index) item.classList.add('is-active');
      });

      var images = incoming.querySelectorAll('.words-big-img, .words-thumbnail');
      var lines = (canSplit && splits[index]) ? splits[index].lines : [];

      if (isMobile) {
        window.gsap.set(images, { clipPath: 'none' });
        window.gsap.set(wordsList, { position: 'relative', height: 'auto' });
        window.gsap.set(items, { clearProps: 'position,top,left,width,height' });
        if (lines.length) window.gsap.set(lines, { yPercent: 0 });
        if (outgoing) window.gsap.set(outgoing, { autoAlpha: 0 });
        window.gsap.set(incoming, { autoAlpha: 1 });
      } else {
        window.gsap.set(items, { clearProps: 'position,top,left,width,height' });
        if (wordsList) window.gsap.set(wordsList, { clearProps: 'position,height' });
        if (outgoing) {
          window.gsap.set(outgoing.querySelectorAll('.words-testi-block, .words-block-limit.is-small'), { autoAlpha: 0 });
        }
        window.gsap.set(incoming, { autoAlpha: 1 });
        window.gsap.set(incoming.querySelectorAll('.words-testi-block, .words-block-limit.is-small'), { autoAlpha: 1 });
        if (lines.length) window.gsap.set(lines, { yPercent: 110 });
        window.gsap.set(images, { opacity: 0 });
      }

      tl = window.gsap.timeline({
        defaults: { ease: 'power2.out', duration: reduce ? 0.01 : 0.7 },
        onComplete: function () {
          items.forEach(function (item, i) {
            item.classList.remove('is-prev');
            if (i !== current) window.gsap.set(item, { autoAlpha: 0 });
          });
          window.gsap.set(items[current], { autoAlpha: 1 });
        }
      });

      if (!isMobile) {
        tl.to(images, { opacity: 1, duration: reduce ? 0.01 : 0.25, stagger: reduce ? 0 : 0.05 }, 0);
        if (lines.length) {
          tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0.01 : 0.2, stagger: reduce ? 0 : 0.035 }, reduce ? 0 : 0.1);
        }
      }

      current = index;
    }

    function bind(el, delta) {
      if (!el) return;
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', function () { goTo(current + delta); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(current + delta); }
      });
    }

    bind(prevBtn, -1);
    bind(nextBtn, 1);

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var active = current;
        buildSplits();
        current = -1;
        goTo(active);
      }, 250);
    });

    goTo(0);
  }

  // ========= HOME / PRELOADER / HERO TEXT LINE-REVEAL
  function initHeroSplit() {
    var heroText = document.querySelector('[data-hero-split]');
    var preloader = document.querySelector('.preloader');
    var preloaderBg = document.querySelector('.preloader-bg');
    var navLogo = document.querySelector('.nav-logo-el');

    if (!hasGsap) {
      if (preloader) preloader.style.display = 'none';
      if (preloaderBg) preloaderBg.style.display = 'none';
      return;
    }

    function playSplit() {
      if (!heroText || !hasSplitText) return;
      try {
        window.SplitText.create(heroText, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: function (self) {
            window.gsap.set(self.lines, { yPercent: 110 });
            window.gsap.to(self.lines, {
              yPercent: 0,
              duration: 1,
              delay: 0.15,
              stagger: 0.08,
              ease: 'power4.out',
              onComplete: function () {
                if (hasScrollTrigger) window.ScrollTrigger.refresh();
              }
            });
          }
        });
      } catch (e) {}
    }

    function revealNavLogo() {
      if (navLogo) window.gsap.to(navLogo, { yPercent: 0, duration: 0.8, ease: 'power3.out' });
    }

    function playPreloaderExit() {
      var exitTl = window.gsap.timeline();
      if (preloader) {
        exitTl.to(preloader, { yPercent: -100, duration: 0.75, ease: 'power3.in', onComplete: revealNavLogo });
        exitTl.to(preloader, { autoAlpha: 0, duration: 0.01 });
        exitTl.set(preloader, { display: 'none' });
      } else {
        revealNavLogo();
      }
      playSplit();
    }

    var preloaderLogo = preloader ? preloader.querySelector('.preloader-logo') : null;
    if (!preloaderLogo) {
      if (preloaderBg) window.gsap.to(preloaderBg, { autoAlpha: 0, duration: 0.3 });
      return playPreloaderExit();
    }

    var originalLetters = preloaderLogo.querySelectorAll('.preloader-letter');
    if (!originalLetters.length) return playPreloaderExit();

    var duplicateWrap = document.createElement('div');
    duplicateWrap.setAttribute('aria-hidden', 'true');
    duplicateWrap.style.cssText = 'position:absolute;top:0;left:0;width:100%;';
    duplicateWrap.innerHTML = preloaderLogo.innerHTML;
    preloaderLogo.style.position = 'relative';
    preloaderLogo.style.overflow = 'hidden';
    preloaderLogo.appendChild(duplicateWrap);

    var duplicateLetters = duplicateWrap.querySelectorAll('.preloader-letter');
    window.gsap.set(originalLetters, { yPercent: 200 });
    window.gsap.set(duplicateLetters, { yPercent: 100 });
    if (preloaderBg) window.gsap.to(preloaderBg, { autoAlpha: 0, duration: 0.3 });

    var logoTl = window.gsap.timeline({ onComplete: playPreloaderExit });
    logoTl.to(originalLetters, { yPercent: 0, duration: 0.85, ease: 'power2.out', stagger: 0.04 }, 0)
      .to(duplicateLetters, { yPercent: -104, duration: 0.85, ease: 'power2.out', stagger: 0.04 }, 0)
      .set(duplicateLetters, { autoAlpha: 0 });
  }

  // ========= HOME / FEATURED / IMAGE SWAP
  function initFeaturedSwap() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.featured-items'));
    if (!items.length) return;

    items.forEach(function (item, i) {
      var num = item.querySelector('[featured-numbered]');
      if (num) num.textContent = ('0' + (i + 1)).slice(-2);
    });

    if (window.matchMedia('(max-width: 767px)').matches) return;
    document.documentElement.classList.add('featured-ready');

    var current = -1;
    function setActive(index) {
      if (index === current || index < 0 || index >= items.length) return;
      items.forEach(function (item, i) {
        item.classList.remove('is-active', 'is-prev');
        if (i === current) item.classList.add('is-prev');
        if (i === index) item.classList.add('is-active');
        var img = item.querySelector('.featured-image');
        if (img) img.style.display = (i === index) ? 'block' : 'none';
      });
      current = index;
    }

    items.forEach(function (item, i) {
      item.addEventListener('mouseenter', function () { setActive(i); });
      item.addEventListener('focusin', function () { setActive(i); });
      item.addEventListener('click', function () { setActive(i); });
    });

    setActive(0);

    if (mm && hasScrollTrigger) {
      mm.add('(min-width: 768px) and (max-width: 1032px)', function () {
        var clicked = false;
        items.forEach(function (item, i) {
          window.ScrollTrigger.create({
            trigger: item,
            start: 'top 70%',
            end: 'bottom 70%',
            onToggle: function (self) {
              if (!self.isActive || clicked) return;
              setActive(i);
            }
          });
          item.addEventListener('click', function () { clicked = true; setActive(i); });
        });
      });
    }
  }

  // ========= HORIZONTAL ROW TEXT SPLIT (Sem colisão em nav-logo!)
  function initHorizSplit() {
    if (!hasGsap || !hasSplitText || !hasScrollTrigger) return;
    document.querySelectorAll('.horiz_row-card-el').forEach(function (card) {
      var splitEl = card.querySelector('[data-horiz-split]');
      if (!splitEl) return;
      try {
        window.SplitText.create(splitEl, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: function (self) {
            return window.gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.05,
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true
              }
            });
          }
        });
      } catch (e) {}
    });
  }

  // ========= TRADUÇÃO PT / EN CONFIGURADA POR CLIENTE
  window.currentLang = safeGet(langStorageKey) || 'pt';

  window.applyLanguage = function (lang) {
    var dictMap = cfg.translations;
    if (!dictMap || !dictMap[lang]) return;
    window.currentLang = lang;
    safeSet(langStorageKey, lang);
    var dict = dictMap[lang];

    ['langDisplay', 'langDisplayMob', 'langDisplayDrawer'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = dict.langDisplay || lang.toUpperCase();
    });

    Object.keys(dict).forEach(function (id) {
      if (id === 'langDisplay') return;
      var el = document.getElementById(id);
      if (!el) return;
      var val = dict[id];
      if (typeof val === 'string' && val.indexOf('<') !== -1) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
  };

  window.toggleLanguage = function () {
    var nextLang = window.currentLang === 'pt' ? 'en' : 'pt';
    window.applyLanguage(nextLang);
  };

  // ========= MODAL DE CONSULTA DE PROJETO (4 ETAPAS)
  var currentEnquiryStep = 1;

  window.openProjectEnquiryModal = function (preselectedType) {
    var modal = document.getElementById('projectEnquiryModal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var form = document.getElementById('projectEnquiryForm');
    var success = document.getElementById('enquirySuccessState');
    if (form) form.style.display = 'block';
    if (success) success.style.display = 'none';

    if (preselectedType) {
      modal.querySelectorAll('input[name="projectType"]').forEach(function (r) {
        if (r.value.toLowerCase().indexOf(preselectedType.toLowerCase()) !== -1) r.checked = true;
      });
    }
    window.goToEnquiryStep(1);
  };

  window.closeProjectEnquiryModal = function () {
    var modal = document.getElementById('projectEnquiryModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  window.goToEnquiryStep = function (step) {
    currentEnquiryStep = step;
    document.querySelectorAll('.dt-step-panel').forEach(function (p) {
      p.classList.toggle('is-active', parseInt(p.getAttribute('data-step'), 10) === step);
    });
    var progressBar = document.getElementById('modalProgressBar');
    var progressText = document.getElementById('modalProgressText');
    var isEn = window.currentLang === 'en';
    if (progressBar) progressBar.style.width = (step * 25) + '%';
    if (progressText) {
      progressText.textContent = isEn ? ('Question ' + step + ' of 4') : ('Pergunta ' + step + ' de 4');
    }
  };

  window.autoAdvanceStep = function (step) {
    setTimeout(function () {
      if (currentEnquiryStep === step && currentEnquiryStep < 4) window.goToEnquiryStep(step + 1);
    }, 240);
  };

  window.handleEnquirySubmit = function (e) {
    e.preventDefault();
    var form = document.getElementById('projectEnquiryForm');
    if (!form) return;
    var fd = new FormData(form);

    var projectType = fd.get('projectType') || 'Móveis Planejados';
    var projectLocation = fd.get('projectLocation') || (cfg.cityRegion || 'Região');
    var projectArea = fd.get('projectArea') || 'Sob medida';
    var projectTimeline = fd.get('projectTimeline') || 'Imediato';
    var clientName = (fd.get('clientName') || '').toString().trim();
    var clientWhatsapp = (fd.get('clientWhatsapp') || '').toString().trim();
    var projectNotes = (fd.get('projectNotes') || '').toString().trim();

    if (!clientName || !clientWhatsapp) {
      window.alert(window.currentLang === 'en' ? 'Please provide your name and phone number.' : 'Por favor, informe seu nome e WhatsApp.');
      return;
    }

    var brandName = cfg.brandName || 'Marcenaria';
    var waNumber = (cfg.whatsappDigits || '').replace(/\D/g, '');
    var isEn = window.currentLang === 'en';
    var message = isEn
      ? 'Hello ' + brandName + ' team! I would like to enquire about:\n\nName: ' + clientName + '\nPhone: ' + clientWhatsapp + '\nProject: ' + projectType + '\nLocation: ' + projectLocation + '\nEstimated Area: ' + projectArea + '\nTimeline: ' + projectTimeline + (projectNotes ? '\nNotes: ' + projectNotes : '')
      : 'Olá, equipe da ' + brandName + '! Gostaria de solicitar uma consultoria para móveis sob medida:\n\nNome: ' + clientName + '\nWhatsApp: ' + clientWhatsapp + '\nTipo de Projeto: ' + projectType + '\nLocalização: ' + projectLocation + '\nMetragem Estimada: ' + projectArea + '\nPrevisão de Início: ' + projectTimeline + (projectNotes ? '\nObservações: ' + projectNotes : '');

    if (waNumber) {
      window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
    }

    form.style.display = 'none';
    var successState = document.getElementById('enquirySuccessState');
    if (successState) successState.style.display = 'block';
  };

  // ESC fecha drawer e modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      window.closeSelluDrawer();
      window.closeProjectEnquiryModal();
    }
  });

  // Boot completo
  document.addEventListener('DOMContentLoaded', function () {
    var menuBtn = document.querySelector('.navber_menu-button');
    if (menuBtn) {
      menuBtn.setAttribute('role', 'button');
      menuBtn.setAttribute('aria-label', 'Abrir menu de navegação');
      menuBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.toggleSelluDrawer();
      });
    }

    initHeroSplit();
    initWordsSlider();
    initFeaturedSwap();
    initTextSplitReveal();
    initFooterReveal();
    initHorizSplit();
    if (window.currentLang === 'en') window.applyLanguage('en');

    window.addEventListener('load', function () {
      if (hasScrollTrigger) window.ScrollTrigger.refresh();
    });
  });
})();
