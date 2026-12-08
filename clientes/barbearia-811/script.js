/**
 * Barbearia 811 — Edinho Santos (São José dos Campos, SP)
 * Interações leves, acessíveis (WCAG 2.2 AA) e sem dependências externas.
 */

const SITE_CONFIG = Object.freeze({
  brand: 'Barbearia 811',
  barber: 'Edinho Santos',
  // Preencher com DDI + DDD + número (somente dígitos), ex.: '5512999999999'
  whatsapp: '',
  instagram: '',
  address: 'Rua Roberto Romeo Nogueira, 23 — Jardim Sul, São José dos Campos — SP, CEP 12236-481',
});

const BA_PAIRS = Object.freeze({
  perfil: {
    beforeSrc: 'assets/transformacao-antes-perfil.webp',
    beforeAlt: 'Antes da transformação capilar — perfil esquerdo na Barbearia 811',
    afterSrc: 'assets/transformacao-depois-perfil.webp',
    afterAlt: 'Depois da transformação capilar com volume natural integrado ao degradê — perfil esquerdo',
    hint: 'Perfil esquerdo · mesmo ângulo e cliente real',
  },
  costas: {
    beforeSrc: 'assets/transformacao-antes-costas.webp',
    beforeAlt: 'Antes da transformação capilar — vista traseira na cadeira da Barbearia 811',
    afterSrc: 'assets/transformacao-depois-costas.webp',
    afterAlt: 'Depois da transformação capilar com acabamento em degradê traseiro',
    hint: 'Vista traseira · mesmo ângulo e cliente real',
  },
});

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
function buildWhatsAppUrl(phoneDigits, message) {
  const clean = String(phoneDigits || '').replace(/\D/g, '');
  if (clean.length < 10) return '';
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

/* --------------------------------------------------------------------------
   1. Accessible Mobile Navigation Drawer (with focus trap & ESC)
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const openBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('nav-backdrop');
  if (!openBtn || !drawer || !backdrop) return;

  const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled])';
  let lastFocused = null;

  function setDrawerState(isOpen) {
    drawer.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);

    if (isOpen) {
      lastFocused = document.activeElement;
      const first = closeBtn || drawer.querySelector(focusableSelector);
      if (first) first.focus();
    } else if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  }

  openBtn.addEventListener('click', () => setDrawerState(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawerState(false));
  backdrop.addEventListener('click', () => setDrawerState(false));

  drawer.querySelectorAll('a, .js-book').forEach((el) => {
    el.addEventListener('click', () => setDrawerState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (!drawer.classList.contains('open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setDrawerState(false);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(drawer.querySelectorAll(focusableSelector));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Service Card Dual-Angle Real Photo Toggle
   -------------------------------------------------------------------------- */
function makeIcon(biClass) {
  const i = document.createElement('i');
  i.className = `bi ${biClass}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function initServicePhotoSwap() {
  document.querySelectorAll('.service-photo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = !btn.classList.contains('swapped');
      btn.classList.toggle('swapped', next);
      btn.setAttribute('aria-pressed', String(next));
      const hint = btn.querySelector('.photo-swap-hint');
      if (hint) {
        hint.replaceChildren(
          makeIcon(next ? 'bi-arrow-counterclockwise' : 'bi-arrow-left-right'),
          document.createTextNode(next ? ' Voltar foto' : ' Outro ângulo')
        );
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Before / After Transformation Comparer
   -------------------------------------------------------------------------- */
function initBeforeAfter() {
  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const imgBefore = document.getElementById('ba-before-img');
  const imgAfter = document.getElementById('ba-after-img');
  const caption = document.getElementById('ba-angle-caption');
  const tabButtons = document.querySelectorAll('[data-ba-angle]');
  if (!stage || !range || !imgBefore || !imgAfter) return;

  function updatePos(val) {
    const clamped = Math.max(4, Math.min(96, Number(val) || 50));
    stage.style.setProperty('--pos', `${clamped}%`);
    range.setAttribute('aria-valuetext', `${clamped}% antes, ${100 - clamped}% depois`);
  }

  range.addEventListener('input', (e) => updatePos(e.target.value));
  updatePos(range.value);

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.baAngle;
      const pair = BA_PAIRS[key];
      if (!pair) return;

      tabButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      imgBefore.src = pair.beforeSrc;
      imgBefore.alt = pair.beforeAlt;
      imgAfter.src = pair.afterSrc;
      imgAfter.alt = pair.afterAlt;
      if (caption) caption.textContent = pair.hint;
      range.value = '50';
      updatePos(50);
    });
  });
}

/* --------------------------------------------------------------------------
   4. Portfolio Category Filter & Inline Video Controls
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.media-card');
  const countEl = document.getElementById('portfolio-count');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      let visible = 0;
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = target === 'todos' || cats.includes(target);
        card.hidden = !show;
        if (show) visible += 1;

        const vid = card.querySelector('video');
        if (!show && vid && !vid.paused) {
          vid.pause();
          syncInlineVideoBtn(card, false);
        }
      });

      if (countEl) {
        countEl.textContent = `Exibindo ${visible} ${visible === 1 ? 'registro real' : 'registros reais'} do acervo.`;
      }
    });
  });
}

function syncInlineVideoBtn(card, isPlaying) {
  const btn = card.querySelector('.video-inline-btn');
  card.classList.toggle('is-playing', isPlaying);
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(isPlaying));
  btn.setAttribute('aria-label', isPlaying ? 'Pausar prévia do vídeo' : 'Reproduzir prévia do vídeo');
  btn.replaceChildren(makeIcon(isPlaying ? 'bi-pause-fill' : 'bi-play-fill'));
}

function initColorToggles() {
  const pairs = [
    { key: 'baColor', btnId: 'ba-color-toggle', targetId: 'ba-stage', labelOff: 'Ver em cor', labelOn: 'Voltar P&B' },
    { key: 'portfolioColor', btnId: 'portfolio-color-toggle', targetId: 'portfolio-grid', labelOff: 'Cor original', labelOn: 'Modo P&B' },
  ];
  pairs.forEach(({ key, btnId, targetId, labelOff, labelOn }) => {
    const btn = document.getElementById(btnId);
    const target = document.getElementById(targetId);
    if (!btn || !target) return;

    const applyState = (isColor) => {
      target.classList.toggle('is-color', isColor);
      btn.setAttribute('aria-pressed', String(isColor));
      btn.textContent = isColor ? labelOn : labelOff;
    };

    const saved = window.B811Consent?.getPref(key);
    if (saved === true) applyState(true);

    btn.addEventListener('click', () => {
      const next = !target.classList.contains('is-color');
      applyState(next);
      window.B811Consent?.savePref(key, next);
    });
  });
}

function initInlineVideos() {
  document.querySelectorAll('.media-card[data-type="video"]').forEach((card) => {
    const vid = card.querySelector('video');
    const toggle = card.querySelector('.video-inline-btn');
    if (!vid || !toggle) return;

    toggle.addEventListener('click', async (event) => {
      event.stopPropagation();
      if (vid.paused) {
        try {
          await vid.play();
          syncInlineVideoBtn(card, true);
        } catch {
          syncInlineVideoBtn(card, false);
        }
      } else {
        vid.pause();
        syncInlineVideoBtn(card, false);
      }
    });

    if (!REDUCED_MOTION.matches && window.matchMedia('(hover: hover)').matches) {
      card.addEventListener('mouseenter', () => {
        vid.play().then(() => syncInlineVideoBtn(card, true)).catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        vid.pause();
        syncInlineVideoBtn(card, false);
      });
    }
  });
}

/* --------------------------------------------------------------------------
   5. Native <dialog> Media Lightbox (Photos + Videos, Keyboard & Swipe)
   -------------------------------------------------------------------------- */
function initLightbox(openBookingWithMessage) {
  const dialog = document.getElementById('lightbox-dialog');
  const stage = document.getElementById('lb-stage');
  const titleEl = document.getElementById('lb-title');
  const descEl = document.getElementById('lb-desc');
  const counterEl = document.getElementById('lb-counter');
  const closeBtn = document.getElementById('lb-close');
  const prevBtn = document.getElementById('lb-prev');
  const nextBtn = document.getElementById('lb-next');
  const bookBtn = document.getElementById('lb-book');
  if (!dialog || !stage) return;

  let activeCards = [];
  let currentIndex = 0;
  let touchStartX = 0;

  function clearStageMedia() {
    stage.querySelectorAll('img, video').forEach((node) => {
      if (node.tagName === 'VIDEO') node.pause();
      node.remove();
    });
  }

  function renderSlide(index) {
    if (!activeCards.length) return;
    currentIndex = (index + activeCards.length) % activeCards.length;
    const card = activeCards[currentIndex];
    const type = card.dataset.type || 'image';
    const src = card.dataset.src || '';
    const poster = card.dataset.poster || '';
    const title = card.dataset.title || 'Registro real — Barbearia 811';
    const desc = card.dataset.desc || '';

    clearStageMedia();

    if (type === 'video') {
      const video = document.createElement('video');
      video.src = src;
      if (poster) video.poster = poster;
      video.controls = true;
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', title);
      stage.appendChild(video);
      if (!REDUCED_MOTION.matches) {
        video.play().catch(() => {});
      }
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = title;
      img.decoding = 'async';
      stage.appendChild(img);
    }

    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${activeCards.length}`;
    if (bookBtn) {
      bookBtn.dataset.service = title;
    }
  }

  function openForCard(card) {
    activeCards = Array.from(document.querySelectorAll('.media-card:not([hidden])'));
    const idx = activeCards.indexOf(card);
    if (idx === -1) {
      activeCards = [card];
      renderSlide(0);
    } else {
      renderSlide(idx);
    }
    dialog.showModal();
  }

  document.querySelectorAll('.media-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.media-card');
      if (card) openForCard(card);
    });
  });

  // Dedicated button in Before/After section to launch the 360° reveal video directly
  const openRevealBtn = document.getElementById('open-reveal-video');
  if (openRevealBtn) {
    openRevealBtn.addEventListener('click', () => {
      const revealCard = document.getElementById('card-video-revelacao');
      if (revealCard) {
        const allCards = Array.from(document.querySelectorAll('.media-card'));
        activeCards = allCards;
        renderSlide(Math.max(0, allCards.indexOf(revealCard)));
        dialog.showModal();
      }
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const ref = bookBtn.dataset.service || 'um corte do portfólio';
      dialog.close();
      openBookingWithMessage(
        `Olá, ${SITE_CONFIG.barber}! Vi "${ref}" no site da ${SITE_CONFIG.brand} e gostaria de agendar um horário parecido. Quais horários estão disponíveis?`
      );
    });
  }

  dialog.addEventListener('close', clearStageMedia);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    }
  });

  stage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
      renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   6. WhatsApp Message Builder + Booking Dialog
   -------------------------------------------------------------------------- */
function initBooking() {
  const modal = document.getElementById('booking-dialog');
  const modalMsg = document.getElementById('booking-msg');
  const modalStatus = document.getElementById('booking-status');
  const modalCopy = document.getElementById('booking-copy');
  const modalClose = document.getElementById('booking-close');
  const customPhoneInput = document.getElementById('booking-phone-input');
  const customSendBtn = document.getElementById('booking-send-direct');

  const previewEl = document.getElementById('wa-preview');
  const nameInput = document.getElementById('client-name');
  const builderSend = document.getElementById('builder-send');
  const builderCopy = document.getElementById('builder-copy');
  const builderStatus = document.getElementById('builder-status');

  const state = {
    service: 'Corte masculino',
    style: 'Degradê / Fade',
    period: 'Qualquer horário',
    name: '',
  };

  let activeModalMessage = '';

  function composeBuilderMessage() {
    const greeting = state.name.trim()
      ? `Olá, ${SITE_CONFIG.barber}! Sou ${state.name.trim()}.`
      : `Olá, ${SITE_CONFIG.barber}!`;
    const stylePart = state.style && state.style !== 'Quero sugestão'
      ? ` (${state.style})`
      : ' (gostaria de sugestão de estilo na cadeira)';
    const periodPart = state.period === 'Qualquer horário'
      ? 'Tenho flexibilidade de horário.'
      : `Prefiro no período da ${state.period.toLowerCase()}.`;
    return `${greeting} Gostaria de agendar ${state.service.toLowerCase()}${stylePart} na ${SITE_CONFIG.brand}. ${periodPart} Quais horários estão disponíveis?`;
  }

  function refreshPreview() {
    if (previewEl) {
      previewEl.textContent = composeBuilderMessage();
    }
  }

  function openBooking(message) {
    activeModalMessage = message;
    const url = buildWhatsAppUrl(SITE_CONFIG.whatsapp, message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (!modal) return;
    if (modalMsg) modalMsg.textContent = message;
    if (modalStatus) modalStatus.textContent = '';
    modal.showModal();
  }

  // Chip selectors in builder
  document.querySelectorAll('[data-pick-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.pickGroup;
      const value = btn.dataset.pickValue || '';
      document.querySelectorAll(`[data-pick-group="${group}"]`).forEach((el) => {
        el.setAttribute('aria-pressed', String(el === btn));
      });
      if (group in state) {
        state[group] = value;
        refreshPreview();
      }
    });
  });

  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      state.name = e.target.value;
      refreshPreview();
    });
  }

  if (builderSend) {
    builderSend.addEventListener('click', () => openBooking(composeBuilderMessage()));
  }

  if (builderCopy) {
    builderCopy.addEventListener('click', async () => {
      try {
        await copyText(composeBuilderMessage());
        if (builderStatus) builderStatus.textContent = 'Mensagem copiada. Cole direto no WhatsApp da Barbearia 811.';
      } catch {
        if (builderStatus) builderStatus.textContent = 'Selecione o texto acima para copiar manualmente.';
      }
    });
  }

  // Global CTA buttons (.js-book)
  document.querySelectorAll('.js-book').forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service;
      const msg = service
        ? `Olá, ${SITE_CONFIG.barber}! Gostaria de agendar ${service.toLowerCase()} na ${SITE_CONFIG.brand}. Quais horários e valores disponíveis?`
        : `Olá, ${SITE_CONFIG.barber}! Gostaria de agendar um horário na ${SITE_CONFIG.brand}. Quais horários estão disponíveis?`;
      openBooking(msg);
    });
  });

  // Modal controls
  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  if (modalCopy) {
    modalCopy.addEventListener('click', async () => {
      try {
        await copyText(activeModalMessage);
        if (modalStatus) modalStatus.textContent = 'Mensagem copiada com sucesso.';
      } catch {
        if (modalStatus) modalStatus.textContent = 'Selecione o texto acima para copiar.';
      }
    });
  }

  if (customSendBtn && customPhoneInput) {
    customSendBtn.addEventListener('click', () => {
      const digits = customPhoneInput.value.replace(/\D/g, '');
      const full = digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
      const url = buildWhatsAppUrl(full, activeModalMessage);
      if (!url) {
        if (modalStatus) modalStatus.textContent = 'Digite um número com DDD (ex.: 12999999999) para testar o envio.';
        customPhoneInput.focus();
        return;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  refreshPreview();
  return openBooking;
}

function initBaseSafeAnchors() {
  if (!document.querySelector('base')) return;
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const hash = link.getAttribute('href');
    if (!hash || hash.length < 2) return;
    link.addEventListener('click', (event) => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', `${location.pathname}${hash}`);
    });
  });
}

function initStickyMobileBar() {
  const bar = document.querySelector('.mobile-bar');
  const hero = document.getElementById('inicio');
  if (!bar || !hero || !('IntersectionObserver' in window)) {
    if (bar) bar.classList.add('is-visible');
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const show = !entry.isIntersecting;
        bar.classList.toggle('is-visible', show);
        document.body.classList.toggle('has-mobile-bar', show);
      });
    },
    { threshold: 0.15 }
  );
  io.observe(hero);
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initBaseSafeAnchors();
  initMobileDrawer();
  initServicePhotoSwap();
  initBeforeAfter();
  initPortfolioFilters();
  initInlineVideos();
  initColorToggles();
  initStickyMobileBar();
  const openBooking = initBooking();
  initLightbox(openBooking);
});
