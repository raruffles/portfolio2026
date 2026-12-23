(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5512992595234';

  function trackEvent(eventName, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });
  }

  // 1. Hero video & reduced-motion control
  const video = document.getElementById('video');
  const pauseBtn = document.getElementById('pause');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function syncPauseButton() {
    if (!video || !pauseBtn) return;
    const isPaused = video.paused;
    pauseBtn.textContent = isPaused ? '▶' : 'Ⅱ';
    pauseBtn.setAttribute('aria-label', isPaused ? 'Reproduzir vídeo' : 'Pausar vídeo');
  }

  if (video && pauseBtn) {
    video.playbackRate = 0.55;
    if (reducedMotion.matches) {
      video.pause();
      document.body.classList.add('no-motion');
    }
    pauseBtn.addEventListener('click', async () => {
      if (video.paused) {
        document.body.classList.remove('no-motion');
        try {
          await video.play();
        } catch {
          // Autoplay/play blocked by browser policy
        }
      } else {
        video.pause();
      }
      syncPauseButton();
    });
    video.addEventListener('play', syncPauseButton);
    video.addEventListener('pause', syncPauseButton);
    syncPauseButton();
  }

  // 2. Booking form — Validation (America/Sao_Paulo) & WhatsApp
  const form = document.getElementById('book');
  const dateInput = document.getElementById('date');
  const peopleInput = document.getElementById('people');
  const typeSelect = document.getElementById('type');

  const dateField = document.getElementById('field-date');
  const dateError = document.getElementById('error-date');
  const peopleField = document.getElementById('field-people');
  const peopleError = document.getElementById('error-people');

  let bookingStarted = false;

  function getSaoPauloToday() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  }

  function formatDateBR(isoDate) {
    if (!isoDate) return 'A definir';
    const parts = isoDate.split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : 'A definir';
  }

  function buildWhatsAppMessage() {
    const dataText = formatDateBR(dateInput.value);
    const peopleText = peopleInput.value.trim() || '2';
    const typeText = typeSelect.value;
    return [
      'Olá! Conheci a Coast Tours pelo site e gostaria de consultar a disponibilidade de um passeio de lancha saindo da Praia da Tabatinga.',
      `Data: ${dataText}`,
      `Pessoas: ${peopleText}`,
      `Modalidade: ${typeText}`,
      'Obrigado!',
    ].join('\n');
  }

  function setFieldError(fieldWrapper, errorEl, message) {
    if (!fieldWrapper || !errorEl) return;
    if (message) {
      fieldWrapper.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      fieldWrapper.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateDate() {
    const today = getSaoPauloToday();
    dateInput.min = today;
    const val = dateInput.value.trim();
    if (!val) {
      setFieldError(dateField, dateError, '');
      return true;
    }
    if (val < today) {
      setFieldError(
        dateField,
        dateError,
        'Escolha uma data a partir de hoje ou deixe em branco (a definir).'
      );
      return false;
    }
    setFieldError(dateField, dateError, '');
    return true;
  }

  function validatePeople() {
    const raw = peopleInput.value.trim();
    if (!raw) {
      setFieldError(peopleField, peopleError, 'Informe a quantidade de pessoas.');
      return false;
    }
    const num = Number(raw);
    if (!Number.isInteger(num) || num < 1 || num > 999) {
      setFieldError(
        peopleField,
        peopleError,
        'Informe um número inteiro positivo de pessoas (ex.: 2).'
      );
      return false;
    }
    setFieldError(peopleField, peopleError, '');
    return true;
  }

  if (form && dateInput && peopleInput && typeSelect) {
    dateInput.min = getSaoPauloToday();

    form.addEventListener('focusin', () => {
      if (!bookingStarted) {
        bookingStarted = true;
        trackEvent('booking_start');
      }
    });

    dateInput.addEventListener('input', validateDate);
    peopleInput.addEventListener('input', validatePeople);

    const modalityCards = document.querySelectorAll('.modality-card');

    function syncModalityCards() {
      modalityCards.forEach((card) => {
        card.setAttribute('aria-pressed', String(card.dataset.tour === typeSelect.value));
      });
    }

    typeSelect.addEventListener('change', () => {
      syncModalityCards();
      trackEvent('tour_select', { modality: typeSelect.value });
    });

    modalityCards.forEach((card) => {
      card.addEventListener('click', () => {
        const selected = card.dataset.tour;
        typeSelect.value = selected;
        syncModalityCards();
        trackEvent('tour_select', { modality: selected, source: 'card' });
      });
    });

    syncModalityCards();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateOk = validateDate();
      const peopleOk = validatePeople();

      if (!dateOk) {
        dateInput.focus();
        return;
      }
      if (!peopleOk) {
        peopleInput.focus();
        return;
      }

      const message = buildWhatsAppMessage();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      trackEvent('booking_submit_valid', {
        modality: typeSelect.value,
        has_date: Boolean(dateInput.value),
      });

      trackEvent('whatsapp_click', { modality: typeSelect.value });
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // 3. Interactive Destinations switcher
  const destImg = document.getElementById('dest-img');
  const destButtons = document.querySelectorAll('.dest-btn');

  destButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      destButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      if (destImg && btn.dataset.img) {
        destImg.src = btn.dataset.img;
        destImg.alt = btn.dataset.alt || destImg.alt;
      }
    });
  });

  // 4. Hide mobile floating CTA when Hero or Booking section is visible
  const heroEl = document.querySelector('.hero');
  const bookingEl = document.getElementById('agendamento');
  let heroVisible = true;
  let bookingVisible = false;

  function syncMobileCta() {
    document.body.classList.toggle('hide-mobile-cta', heroVisible || bookingVisible);
  }

  if ('IntersectionObserver' in window) {
    if (heroEl) {
      new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0].isIntersecting;
          syncMobileCta();
        },
        { threshold: 0.25 }
      ).observe(heroEl);
    }
    if (bookingEl) {
      new IntersectionObserver(
        (entries) => {
          bookingVisible = entries[0].isIntersecting;
          syncMobileCta();
        },
        { threshold: 0.15 }
      ).observe(bookingEl);
    }

    if (!reducedMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  }
})();
