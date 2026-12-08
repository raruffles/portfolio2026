(() => {
  'use strict';

  const WA_PHONE = '5512988644922';
  const HERO_INTERVAL_MS = 6000;
  const SCROLL_DEBOUNCE_MS = 120;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.documentElement.classList.add('js');

  const icons = {
    pause:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m8 5 12 7-12 7Z"/></svg>',
  };

  function buildWaUrl(message) {
    return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
  }

  function safePlay(video) {
    if (!video) return;
    const promise = video.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header & Floating WhatsApp FAB
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.querySelector('.header:not(.inner-header)');
    const fab = document.querySelector('.wa-fab');
    if (!header && !fab) return;

    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 40);
      if (fab) fab.classList.toggle('is-visible', y > 320);
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Disclosure
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const nav = document.querySelector('.mobile-nav');
    if (!nav) return;

    const closeNav = (returnFocus = false) => {
      if (!nav.hasAttribute('open')) return;
      nav.removeAttribute('open');
      if (returnFocus) {
        const summary = nav.querySelector('summary');
        if (summary) summary.focus();
      }
    };

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeNav(false));
    });

    document.addEventListener('click', (event) => {
      if (nav.hasAttribute('open') && !nav.contains(event.target)) {
        closeNav(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.hasAttribute('open')) {
        closeNav(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero 3-Scene Zero-Shift Carousel
     ------------------------------------------------------------------------ */
  function initHeroCarousel() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const scenes = [...hero.querySelectorAll('.scene')];
    const copies = [...hero.querySelectorAll('.hero-slide-copy')];
    const tabs = [...hero.querySelectorAll('.slide-tabs button')];
    const pauseBtn = hero.querySelector('.pause');
    const prevBtn = hero.querySelector('.hero-prev');
    const nextBtn = hero.querySelector('.hero-next');
    const badgeNote = hero.querySelector('[data-hero-note]');
    const videoBadge = hero.querySelector('[data-hero-video-badge]');
    const statusEl = hero.querySelector('[data-hero-status]');
    const video = hero.querySelector('video');
    const total = scenes.length;

    if (!total) return;

    let current = 0;
    let timer = null;
    let playing = !reduceMotion.matches;
    let touchStartX = null;

    const stopTimer = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const restartProgressBar = () => {
      hero.classList.remove('is-playing');
      if (playing && !reduceMotion.matches) {
        // Force reflow to restart active tab progress cleanly
        void hero.offsetWidth;
        hero.classList.add('is-playing');
      }
    };

    const syncPauseButton = () => {
      if (!pauseBtn) return;
      pauseBtn.setAttribute(
        'aria-label',
        playing ? 'Pausar apresentação de destaques' : 'Reproduzir apresentação de destaques'
      );
      pauseBtn.setAttribute('aria-pressed', String(!playing));
      pauseBtn.innerHTML = playing ? icons.pause : icons.play;
    };

    const scheduleNext = () => {
      stopTimer();
      if (playing && !document.hidden) {
        timer = setTimeout(() => show((current + 1) % total, false), HERO_INTERVAL_MS);
      }
    };

    const show = (index, announce = false) => {
      current = ((index % total) + total) % total;

      scenes.forEach((el, j) => el.classList.toggle('active', j === current));
      copies.forEach((el, j) => {
        const isActive = j === current;
        el.classList.toggle('active', isActive);
        el.setAttribute('aria-hidden', String(!isActive));
        if ('inert' in el) el.inert = !isActive;
      });
      tabs.forEach((btn, j) => btn.setAttribute('aria-pressed', String(j === current)));

      if (badgeNote) badgeNote.hidden = current !== 2;
      if (videoBadge) videoBadge.hidden = current !== 1;

      if (video) {
        if (current === 1 && playing && !document.hidden && !reduceMotion.matches) {
          video.currentTime = 0;
          safePlay(video);
        } else {
          video.pause();
        }
      }

      if (announce && statusEl) {
        const label = tabs[current]?.textContent?.replace(/^\d+\s*/, '').trim() || '';
        statusEl.textContent = `Slide ${current + 1} de ${total}: ${label}`;
      }

      restartProgressBar();
      scheduleNext();
    };

    tabs.forEach((btn, i) => btn.addEventListener('click', () => show(i, true)));
    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1, true));

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        playing = !playing;
        syncPauseButton();
        if (!playing) {
          stopTimer();
          hero.classList.remove('is-playing');
          if (video) video.pause();
        } else {
          if (current === 1 && video && !reduceMotion.matches) safePlay(video);
          restartProgressBar();
          scheduleNext();
        }
      });
    }

    hero.addEventListener('keydown', (event) => {
      if (event.target.closest('a, input, textarea, select')) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        show(current + 1, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        show(current - 1, true);
      }
    });

    hero.addEventListener(
      'touchstart',
      (event) => {
        if (event.touches.length === 1) touchStartX = event.touches[0].clientX;
      },
      { passive: true }
    );

    hero.addEventListener(
      'touchend',
      (event) => {
        if (touchStartX === null || !event.changedTouches.length) return;
        const delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 48) {
          show(delta < 0 ? current + 1 : current - 1, true);
        }
      },
      { passive: true }
    );

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopTimer();
        hero.classList.remove('is-playing');
        if (video) video.pause();
      } else if (playing) {
        if (current === 1 && video && !reduceMotion.matches) safePlay(video);
        restartProgressBar();
        scheduleNext();
      }
    });

    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) {
        playing = false;
        stopTimer();
        hero.classList.remove('is-playing');
        if (video) video.pause();
        syncPauseButton();
      }
    });

    syncPauseButton();
    show(0, false);

    // Subtle pointer parallax on desktop hero media (respects reduced motion)
    if (!reduceMotion.matches && window.matchMedia('(hover: hover)').matches) {
      let pRaf = false;
      let targetX = 0;
      let targetY = 0;
      hero.addEventListener(
        'pointermove',
        (event) => {
          const rect = hero.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          targetX = (-nx * 16).toFixed(1);
          targetY = (-ny * 10).toFixed(1);
          if (!pRaf) {
            pRaf = true;
            requestAnimationFrame(() => {
              hero.style.setProperty('--px', `${targetX}px`);
              hero.style.setProperty('--py', `${targetY}px`);
              pRaf = false;
            });
          }
        },
        { passive: true }
      );
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--px', '0px');
        hero.style.setProperty('--py', '0px');
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Accessible Scroll-Snap Portfolio Carousel + Category Filters
        (Follows Modern Web Guidance carousel specification)
     ------------------------------------------------------------------------ */
  function initMediaCarousels() {
    document.querySelectorAll('[data-carousel-root]').forEach((root) => {
      const track = root.querySelector('.carousel-track');
      const prevBtn = root.querySelector('[data-direction="previous"]');
      const nextBtn = root.querySelector('[data-direction="next"]');
      const markersNav = root.querySelector('.carousel-markers');
      const counterEl = root.querySelector('.carousel-counter');
      const statusEl = root.querySelector('[role="status"]');
      const filterBtns = [...root.querySelectorAll('.filter-btn')];
      const allSlides = [...track.querySelectorAll('.media-card')];

      if (!track || !allSlides.length) return;

      let activeIndex = 0;
      let settledIndex = 0;
      let pendingTarget = null;
      let pendingStartScroll = null;
      let rafPending = false;
      let scrollDebounce = null;
      let userInteracted = false;

      const getVisibleSlides = () => allSlides.filter((card) => !card.hidden);

      const formatNum = (n) => String(n).padStart(2, '0');

      const updateSlideAriaLabels = () => {
        const visible = getVisibleSlides();
        visible.forEach((slide, i) => {
          slide.setAttribute('aria-label', `${i + 1} de ${visible.length}`);
        });
      };

      const computeNearestIndex = () => {
        const visible = getVisibleSlides();
        if (!visible.length) return 0;
        const left = track.scrollLeft;
        let bestIdx = 0;
        let bestDist = Infinity;
        visible.forEach((slide, i) => {
          const dist = Math.abs(slide.offsetLeft - left);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        return bestIdx;
      };

      const syncMarkersAndCounter = (idx) => {
        const visible = getVisibleSlides();
        const total = visible.length || 1;
        const clamped = Math.max(0, Math.min(idx, total - 1));
        if (markersNav) {
          [...markersNav.querySelectorAll('button')].forEach((btn, i) => {
            if (i === clamped) {
              btn.setAttribute('aria-current', 'true');
            } else {
              btn.removeAttribute('aria-current');
            }
          });
        }
        if (counterEl) {
          counterEl.textContent = `${formatNum(clamped + 1)} / ${formatNum(total)}`;
        }
      };

      const syncButtons = () => {
        const visible = getVisibleSlides();
        const atStart = track.scrollLeft <= 4;
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        const single = visible.length <= 1;

        if (prevBtn) {
          const wasFocused = document.activeElement === prevBtn;
          prevBtn.disabled = single;
          if (prevBtn.disabled && wasFocused && nextBtn && !nextBtn.disabled) {
            nextBtn.focus();
          }
          prevBtn.dataset.atEdge = String(atStart);
        }
        if (nextBtn) {
          const wasFocused = document.activeElement === nextBtn;
          nextBtn.disabled = single;
          if (nextBtn.disabled && wasFocused && prevBtn && !prevBtn.disabled) {
            prevBtn.focus();
          }
          nextBtn.dataset.atEdge = String(atEnd);
        }
      };

      const scrollToSlide = (targetIdx) => {
        const visible = getVisibleSlides();
        if (!visible.length) return;
        const total = visible.length;
        const wrapped = ((targetIdx % total) + total) % total;
        const slide = visible[wrapped];
        const delta = slide.offsetLeft - track.scrollLeft;

        userInteracted = true;
        pendingTarget = wrapped;
        pendingStartScroll = track.scrollLeft;
        activeIndex = wrapped;
        syncMarkersAndCounter(wrapped);

        track.scrollBy({
          left: delta,
          behavior: reduceMotion.matches ? 'auto' : 'smooth',
        });

        if (Math.abs(delta) < 1 || reduceMotion.matches) {
          handleSettled();
        }
      };

      const buildMarkers = () => {
        if (!markersNav) return;
        const visible = getVisibleSlides();
        markersNav.innerHTML = '';
        visible.forEach((slide, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const title = slide.dataset.markerName || `Slide ${i + 1}`;
          btn.setAttribute('aria-label', `Ir para ${i + 1} de ${visible.length}: ${title}`);
          if (i === 0) btn.setAttribute('aria-current', 'true');
          btn.addEventListener('click', () => scrollToSlide(i));
          markersNav.appendChild(btn);
        });
      };

      const handleSettled = () => {
        if (
          pendingTarget !== null &&
          pendingStartScroll !== null &&
          Math.abs(track.scrollLeft - pendingStartScroll) < 1 &&
          computeNearestIndex() !== pendingTarget
        ) {
          return;
        }

        const visible = getVisibleSlides();
        const nearest = pendingTarget !== null ? pendingTarget : computeNearestIndex();
        pendingTarget = null;
        pendingStartScroll = null;
        activeIndex = nearest;
        syncMarkersAndCounter(nearest);
        syncButtons();

        if (userInteracted && nearest !== settledIndex && statusEl && visible[nearest]) {
          const title = visible[nearest].dataset.markerName || '';
          statusEl.textContent = `Slide ${nearest + 1} de ${visible.length}${title ? `: ${title}` : ''}`;
        }
        settledIndex = nearest;
      };

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          const base = pendingTarget !== null ? pendingTarget : computeNearestIndex();
          scrollToSlide(base - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const base = pendingTarget !== null ? pendingTarget : computeNearestIndex();
          scrollToSlide(base + 1);
        });
      }

      track.addEventListener(
        'scroll',
        () => {
          if (pendingTarget === null && !rafPending) {
            userInteracted = true;
            rafPending = true;
            requestAnimationFrame(() => {
              const idx = computeNearestIndex();
              if (idx !== activeIndex) {
                activeIndex = idx;
                syncMarkersAndCounter(idx);
              }
              rafPending = false;
            });
          }

          if (!('onscrollend' in window)) {
            clearTimeout(scrollDebounce);
            scrollDebounce = setTimeout(handleSettled, SCROLL_DEBOUNCE_MS);
          }
        },
        { passive: true }
      );

      if ('onscrollend' in window) {
        track.addEventListener('scrollend', handleSettled);
      }

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.dataset.filter || 'all';
          filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

          allSlides.forEach((card) => {
            const cats = (card.dataset.category || '').split(/\s+/);
            const shouldShow = filter === 'all' || cats.includes(filter);
            card.hidden = !shouldShow;
            if (!shouldShow) {
              const vid = card.querySelector('video');
              if (vid) vid.pause();
            }
          });

          pendingTarget = null;
          pendingStartScroll = null;
          activeIndex = 0;
          settledIndex = 0;
          track.scrollTo({ left: 0, behavior: 'auto' });
          updateSlideAriaLabels();
          buildMarkers();
          syncMarkersAndCounter(0);
          syncButtons();

          if (statusEl) {
            const count = getVisibleSlides().length;
            statusEl.textContent = `Filtro ${btn.textContent.trim()}: ${count} ${count === 1 ? 'registro exibido' : 'registros exibidos'}.`;
          }
        });
      });

      window.addEventListener('resize', syncButtons, { passive: true });
      updateSlideAriaLabels();
      buildMarkers();
      syncMarkersAndCounter(0);
      syncButtons();
    });
  }

  /* ------------------------------------------------------------------------
     5. Color Toggle on Desktop Galleries + Inline Video Card Controls
     ------------------------------------------------------------------------ */
  function initGalleryInteractions() {
    document.querySelectorAll('[data-color-toggle]').forEach((btn) => {
      const targetSel = btn.dataset.colorToggle;
      const target = targetSel ? document.querySelector(targetSel) : btn.closest('section');
      if (!target) return;

      btn.addEventListener('click', () => {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(next));
        target.classList.toggle('is-full-color', next);
        btn.textContent = next ? 'Ver em P&B' : 'Ver em cores';
      });
    });

    // Inline video players (portfolio cards + barbearia inner hero)
    document.querySelectorAll('[data-video-box]').forEach((box) => {
      const video = box.querySelector('video');
      const toggle = box.querySelector('.video-toggle-btn');
      if (!video) return;

      let userPaused = false;

      const syncBtn = () => {
        if (!toggle) return;
        const isPlaying = !video.paused && !video.ended;
        toggle.setAttribute('aria-label', isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo');
        toggle.setAttribute('aria-pressed', String(isPlaying));
        toggle.innerHTML = isPlaying ? icons.pause : icons.play;
      };

      if (toggle) {
        toggle.addEventListener('click', (event) => {
          event.stopPropagation();
          if (video.paused) {
            userPaused = false;
            safePlay(video);
          } else {
            userPaused = true;
            video.pause();
          }
        });
      }

      video.addEventListener('play', syncBtn);
      video.addEventListener('pause', syncBtn);

      if (!reduceMotion.matches && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !userPaused && !document.hidden) {
                safePlay(video);
              } else {
                video.pause();
              }
            });
          },
          { threshold: 0.4 }
        );
        io.observe(video);
      }

      syncBtn();
    });
  }

  /* ------------------------------------------------------------------------
     6. Native <dialog closedby="any"> Lightbox Viewer
        (Includes mandatory Safari light-dismiss coordinate fallback)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const dialog = document.getElementById('media-lightbox');
    if (!dialog) return;

    const titleEl = dialog.querySelector('[data-lb-title]');
    const subEl = dialog.querySelector('[data-lb-sub]');
    const stageEl = dialog.querySelector('[data-lb-stage]');
    const waLink = dialog.querySelector('[data-lb-wa]');
    const closeBtn = dialog.querySelector('[data-lb-close]');
    const prevBtn = dialog.querySelector('[data-lb-prev]');
    const nextBtn = dialog.querySelector('[data-lb-next]');

    let activeItems = [];
    let currentIndex = 0;

    const clearStage = () => {
      const vid = stageEl.querySelector('video');
      if (vid) vid.pause();
      stageEl.innerHTML = '';
    };

    const renderItem = (idx) => {
      if (!activeItems.length) return;
      currentIndex = ((idx % activeItems.length) + activeItems.length) % activeItems.length;
      const item = activeItems[currentIndex];
      clearStage();

      const type = item.dataset.lbType || 'image';
      const src = item.dataset.lbSrc || '';
      const title = item.dataset.lbTitle || 'Registro do estúdio';
      const sub = item.dataset.lbSub || 'Espaço Origem · SJC';
      const alt = item.dataset.lbAlt || title;
      const poster = item.dataset.lbPoster || '';
      const waText =
        item.dataset.lbWa ||
        `Olá! Vi "${title}" no site do Espaço Origem e gostaria de consultar valores e horários.`;

      if (titleEl) titleEl.textContent = title;
      if (subEl) subEl.textContent = sub;
      if (waLink) waLink.href = buildWaUrl(waText);

      if (type === 'video') {
        const video = document.createElement('video');
        video.src = src;
        if (poster) video.poster = poster;
        video.controls = true;
        video.playsInline = true;
        video.loop = true;
        video.muted = true;
        video.setAttribute('aria-label', alt);
        stageEl.appendChild(video);
        if (!reduceMotion.matches) safePlay(video);
      } else {
        const img = document.createElement('img');
        img.src = src;
        img.alt = alt;
        img.decoding = 'async';
        stageEl.appendChild(img);
      }

      const showNav = activeItems.length > 1;
      if (prevBtn) prevBtn.hidden = !showNav;
      if (nextBtn) nextBtn.hidden = !showNav;
    };

    document.querySelectorAll('[data-lb-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const scope = trigger.closest('section') || document;
        activeItems = [...scope.querySelectorAll('[data-lb-trigger]')].filter(
          (el) => !el.closest('[hidden]')
        );
        const startIdx = Math.max(0, activeItems.indexOf(trigger));
        renderItem(startIdx);
        dialog.showModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    if (prevBtn) prevBtn.addEventListener('click', () => renderItem(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderItem(currentIndex + 1));

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' && activeItems.length > 1) {
        event.preventDefault();
        renderItem(currentIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeItems.length > 1) {
        event.preventDefault();
        renderItem(currentIndex - 1);
      }
    });

    dialog.addEventListener('close', clearStage);

    // Mandatory fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Contextual Quick-Quote WhatsApp Builder (Zero-backend CRO)
     ------------------------------------------------------------------------ */
  function initWaBuilders() {
    document.querySelectorAll('[data-wa-builder]').forEach((builder) => {
      const serviceName = builder.dataset.waService || 'atendimento';
      const groups = [...builder.querySelectorAll('[data-chip-group]')];
      const noteInput = builder.querySelector('[data-wa-note]');
      const previewEl = builder.querySelector('[data-wa-preview]');
      const submitLink = builder.querySelector('[data-wa-submit]');

      if (!submitLink) return;

      const update = () => {
        const parts = [`Olá! Quero agendar/orçar ${serviceName} no Estúdio Espaço Origem (SJC).`];
        groups.forEach((group) => {
          const label = group.dataset.chipLabel;
          const active = group.querySelector('.chip-btn[aria-pressed="true"]');
          if (label && active) {
            parts.push(`${label}: ${active.textContent.trim()}.`);
          }
        });
        const note = noteInput ? noteInput.value.trim() : '';
        if (note) {
          parts.push(`Detalhes: ${note}`);
        }
        const message = parts.join(' ');
        if (previewEl) previewEl.textContent = `"${message}"`;
        submitLink.href = buildWaUrl(message);
      };

      groups.forEach((group) => {
        const chips = [...group.querySelectorAll('.chip-btn')];
        chips.forEach((chip) => {
          chip.addEventListener('click', () => {
            chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
            update();
          });
        });
      });

      if (noteInput) {
        noteInput.addEventListener('input', update);
      }

      update();
    });
  }

  /* ------------------------------------------------------------------------
     8. Subtle Scroll Reveal (Never hides above-the-fold content)
     ------------------------------------------------------------------------ */
  function initReveal() {
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;

    const nodes = [...document.querySelectorAll('.reveal')];
    const pending = new Set();

    const unlock = (el) => {
      if (!pending.has(el)) return;
      el.classList.remove('pending');
      pending.delete(el);
      observer.unobserve(el);
    };

    const sweep = () => {
      const limit = window.innerHeight + 160;
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top <= limit) {
          unlock(el);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            unlock(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '140px 0px 140px 0px' }
    );

    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight + 40) {
        el.classList.add('pending');
        pending.add(el);
        observer.observe(el);
      }
    });

    if (pending.size) {
      let ticking = false;
      const onScroll = () => {
        if (!pending.size) {
          window.removeEventListener('scroll', onScroll);
          return;
        }
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            sweep();
            ticking = false;
          });
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(sweep, 60));
      window.addEventListener('resize', sweep, { passive: true });
    }
  }

  initScrollChrome();
  initMobileNav();
  initHeroCarousel();
  initMediaCarousels();
  initGalleryInteractions();
  initLightbox();
  initWaBuilders();
  initReveal();

  // LGPD Cookie & Cache Consent Banner
  (function initConsentBanner() {
    var KEY = 'eo_consent_v1';
    try {
      if (localStorage.getItem(KEY)) return;
    } catch (e) {
      return;
    }
    var isSub = /\/(tatuagem|barbearia|body-piercing|o-espaco|contato|privacidade)\b/.test(location.pathname);
    var privHref = isSub ? '../privacidade/index.html' : 'privacidade/index.html';
    var bar = document.createElement('aside');
    bar.className = 'consent-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Preferências de cookies e cache');
    bar.innerHTML =
      '<p>Utilizamos cookies essenciais e cache local para melhorar a velocidade e sua experiência, conforme a LGPD. Leia nossa <a href="' + privHref + '">Política de Privacidade</a>.</p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="consent-btn consent-btn-primary" data-consent="all">Aceitar cookies e cache</button>' +
      '<button type="button" class="consent-btn" data-consent="essential">Apenas essenciais</button>' +
      '</div>';
    bar.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-consent]');
      if (!btn) return;
      try { localStorage.setItem(KEY, btn.getAttribute('data-consent')); } catch (e) {}
      bar.remove();
    });
    document.body.appendChild(bar);
  })();

})();
