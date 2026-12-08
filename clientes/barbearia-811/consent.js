/**
 * Barbearia 811 — Gerenciador de Consentimento (Cookies & Cache Local — LGPD)
 * Sem dependências externas, zero innerHTML com dados externos, WCAG 2.2 AA.
 */

(() => {
  const CONSENT_KEY = 'b811_consent_v1';
  const PREFS_KEY = 'b811_prefs_v1';

  const DEFAULT_CONSENT = Object.freeze({
    essential: true,
    preferences: false,
    analytics: false,
    updatedAt: null,
  });

  function readConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed !== 'object' || !parsed) return null;
      return {
        essential: true,
        preferences: Boolean(parsed.preferences),
        analytics: Boolean(parsed.analytics),
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      };
    } catch {
      return null;
    }
  }

  function saveConsent(next) {
    const payload = {
      essential: true,
      preferences: Boolean(next.preferences),
      analytics: Boolean(next.analytics),
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
      if (!payload.preferences) {
        localStorage.removeItem(PREFS_KEY);
      }
    } catch {
      // Storage indisponível (navegação privada restrita)
    }
    window.dispatchEvent(new CustomEvent('b811:consent-change', { detail: payload }));
    return payload;
  }

  function clearAllLocalCache() {
    try {
      localStorage.removeItem(PREFS_KEY);
      localStorage.removeItem(CONSENT_KEY);
      sessionStorage.clear();
    } catch {
      // Ignora em modo privado restrito
    }
    if ('caches' in window) {
      caches.keys().then((keys) => keys.forEach((k) => caches.delete(k))).catch(() => {});
    }
  }

  function resolvePolicyHref(slug) {
    const isSub = /\/(privacidade|termos|cookies|sobre-o-site|jacarei-sjc)(\/|$)/.test(location.pathname);
    return isSub ? `../${slug}/` : `${slug}/`;
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'checked') node.checked = Boolean(v);
      else if (k === 'disabled') node.disabled = Boolean(v);
      else node.setAttribute(k, String(v));
    });
    children.forEach((c) => {
      if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  function buildUI() {
    // 1. Discreet pure B&W bottom banner
    const banner = el('div', {
      id: 'cookie-banner',
      class: 'consent-banner',
      role: 'region',
      'aria-label': 'Aviso de privacidade, cookies e cache local',
      hidden: '',
    });

    const copy = el('div', { class: 'consent-copy' }, [
      el('strong', { text: 'Cookies, cache e privacidade (LGPD)' }),
      el('p', {}, [
        'Usamos cache técnico para carregamento rápido e não ativamos rastreamento sem sua escolha. Leia a ',
        el('a', { href: resolvePolicyHref('privacidade'), text: 'Privacidade' }),
        ' e a ',
        el('a', { href: resolvePolicyHref('cookies'), text: 'Política de Cookies' }),
        '.',
      ]),
    ]);

    const btnAccept = el('button', { type: 'button', class: 'btn btn-sm', text: 'Aceitar todos' });
    const btnEssential = el('button', { type: 'button', class: 'btn btn-outline btn-sm', text: 'Só essenciais' });
    const btnPrefs = el('button', { type: 'button', class: 'consent-link-btn', text: 'Preferências' });

    const actions = el('div', { class: 'consent-actions' }, [btnAccept, btnEssential, btnPrefs]);
    banner.appendChild(el('div', { class: 'consent-inner wrap' }, [copy, actions]));

    // 2. Native <dialog> preferences modal
    const dialog = el('dialog', {
      id: 'cookie-dialog',
      class: 'modal consent-modal',
      'aria-labelledby': 'consent-dialog-title',
    });

    const closeBtn = el('button', {
      type: 'button',
      class: 'modal-close',
      'aria-label': 'Fechar preferências de cookies e cache',
    }, [el('i', { class: 'bi bi-x-lg', 'aria-hidden': 'true' })]);

    const togglePrefs = el('input', { type: 'checkbox', id: 'ck-prefs', class: 'consent-check' });
    const toggleAnalytics = el('input', { type: 'checkbox', id: 'ck-analytics', class: 'consent-check' });
    const statusEl = el('p', { class: 'modal-status', 'aria-live': 'polite' });

    function makeOption(title, desc, badge, inputEl, inputId) {
      const head = el('div', { class: 'consent-opt-head' }, [
        el('label', { for: inputId || '', class: 'consent-opt-title', text: title }),
        badge
          ? el('span', { class: 'consent-opt-badge', text: badge })
          : inputEl,
      ]);
      return el('div', { class: 'consent-opt' }, [
        head,
        el('p', { class: 'consent-opt-desc', text: desc }),
      ]);
    }

    const btnSave = el('button', { type: 'button', class: 'btn btn-sm', text: 'Salvar escolhas' });
    const btnAcceptAllModal = el('button', { type: 'button', class: 'btn btn-outline btn-sm', text: 'Aceitar todos' });
    const btnClear = el('button', { type: 'button', class: 'consent-link-btn', text: 'Limpar cache local' });

    const inner = el('div', { class: 'modal-inner' }, [
      el('div', { class: 'modal-head' }, [
        el('div', {}, [
          el('span', { class: 'eyebrow', text: 'LGPD · Controle de dados' }),
          el('h2', { id: 'consent-dialog-title', text: 'Cookies & cache' }),
        ]),
        closeBtn,
      ]),
      el('p', {
        class: 'muted',
        text: 'Escolha o que este navegador pode guardar localmente. Nenhuma informação pessoal é vendida ou enviada a terceiros sem sua ação.',
      }),
      makeOption(
        'Essenciais & cache técnico',
        'Mantém imagens, fontes e vídeos rápidos no navegador e registra esta escolha de consentimento (chave b811_consent_v1).',
        'Sempre ativo'
      ),
      makeOption(
        'Preferências de visualização (cache local)',
        'Lembra sua escolha de modo P&B/Cor e último serviço marcado no montador de WhatsApp (chave b811_prefs_v1).',
        null,
        togglePrefs,
        'ck-prefs'
      ),
      makeOption(
        'Métricas anônimas de acesso (opcional)',
        'Reservado para estatísticas agregadas futuras (ex.: páginas mais vistas). Atualmente nenhum script de rastreamento está ativo.',
        null,
        toggleAnalytics,
        'ck-analytics'
      ),
      el('div', { class: 'consent-modal-actions' }, [btnSave, btnAcceptAllModal, btnClear]),
      statusEl,
    ]);

    dialog.appendChild(inner);
    document.body.appendChild(banner);
    document.body.appendChild(dialog);

    function hideBanner() {
      banner.hidden = true;
      banner.classList.remove('is-open');
      document.body.classList.remove('has-consent-banner');
    }

    function showBanner() {
      banner.hidden = false;
      document.body.classList.add('has-consent-banner');
      requestAnimationFrame(() => banner.classList.add('is-open'));
    }

    function openPreferences() {
      const current = readConsent() || DEFAULT_CONSENT;
      togglePrefs.checked = current.preferences;
      toggleAnalytics.checked = current.analytics;
      statusEl.textContent = current.updatedAt
        ? `Última escolha salva em ${new Date(current.updatedAt).toLocaleString('pt-BR')}.`
        : 'Nenhuma preferência salva ainda.';
      dialog.showModal();
    }

    btnAccept.addEventListener('click', () => {
      saveConsent({ preferences: true, analytics: true });
      hideBanner();
    });

    btnEssential.addEventListener('click', () => {
      saveConsent({ preferences: false, analytics: false });
      hideBanner();
    });

    btnPrefs.addEventListener('click', openPreferences);
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    btnSave.addEventListener('click', () => {
      saveConsent({ preferences: togglePrefs.checked, analytics: toggleAnalytics.checked });
      statusEl.textContent = 'Preferências salvas neste navegador.';
      hideBanner();
      setTimeout(() => { if (dialog.open) dialog.close(); }, 350);
    });

    btnAcceptAllModal.addEventListener('click', () => {
      togglePrefs.checked = true;
      toggleAnalytics.checked = true;
      saveConsent({ preferences: true, analytics: true });
      statusEl.textContent = 'Todas as categorias aceitas.';
      hideBanner();
      setTimeout(() => { if (dialog.open) dialog.close(); }, 350);
    });

    btnClear.addEventListener('click', () => {
      clearAllLocalCache();
      togglePrefs.checked = false;
      toggleAnalytics.checked = false;
      statusEl.textContent = 'Cache local e preferências removidos com sucesso.';
      showBanner();
    });

    // Global triggers on footer / cookies page
    document.querySelectorAll('.js-open-consent').forEach((trigger) => {
      trigger.addEventListener('click', openPreferences);
    });

    document.querySelectorAll('.js-clear-cache').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        clearAllLocalCache();
        showBanner();
        const fb = document.getElementById('cache-feedback');
        if (fb) fb.textContent = 'Cache local e consentimento limpos neste navegador.';
      });
    });

    // Update optional status readout on /cookies page
    const statusTarget = document.getElementById('consent-live-status');
    function syncStatusReadout() {
      if (!statusTarget) return;
      const c = readConsent();
      if (!c) {
        statusTarget.textContent = 'Aguardando sua escolha (apenas cache técnico essencial ativo).';
        return;
      }
      const parts = ['Essenciais: ativo'];
      parts.push(`Preferências: ${c.preferences ? 'ativo' : 'desativado'}`);
      parts.push(`Métricas anônimas: ${c.analytics ? 'ativo' : 'desativado'}`);
      statusTarget.textContent = parts.join(' · ');
    }
    syncStatusReadout();
    window.addEventListener('b811:consent-change', syncStatusReadout);

    // Show banner only if user has not decided yet
    if (!readConsent()) {
      showBanner();
    }

    // Apply Web Share / WhatsApp share buttons if present
    document.querySelectorAll('.js-share-wa').forEach((btn) => {
      btn.addEventListener('click', () => {
        const shareUrl = 'https://barbearia-811.vercel.app/';
        const shareText = `Confira o site da Barbearia 811 por Edinho Santos (Jardim Sul, SJC) — cortes, degradê, barba, infantil e antes e depois real: ${shareUrl}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
      });
    });

    document.querySelectorAll('.js-copy-site-url').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const url = 'https://barbearia-811.vercel.app/';
        const fb = document.getElementById('share-feedback');
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(url);
          } else {
            const ta = document.createElement('textarea');
            ta.value = url;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          if (fb) fb.textContent = 'Link copiado: https://barbearia-811.vercel.app/';
        } catch {
          if (fb) fb.textContent = 'Copie manualmente: https://barbearia-811.vercel.app/';
        }
      });
    });
  }

  window.B811Consent = Object.freeze({
    read: readConsent,
    canStorePrefs: () => Boolean(readConsent()?.preferences),
    savePref: (key, value) => {
      if (!readConsent()?.preferences) return;
      try {
        const cur = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
        localStorage.setItem(PREFS_KEY, JSON.stringify({ ...cur, [key]: value }));
      } catch {
        // Ignora
      }
    },
    getPref: (key) => {
      if (!readConsent()?.preferences) return null;
      try {
        const cur = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
        return key in cur ? cur[key] : null;
      } catch {
        return null;
      }
    },
  });

  document.addEventListener('DOMContentLoaded', buildUI);
})();
