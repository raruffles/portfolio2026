/**
 * KRONOS ARCHITECTURAL BUREAU — Interactive Behavior Engine
 * Em conformidade com: Kononenko Architectural Bureau Template Reference,
 * Modern Web Guidance, WCAG 2.2 AA e 60fps animations
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initScrollReveal();
  initPlanTabs();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Header Scroll Shadow & Blur Transition
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.knko-header') || document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal Animations (Kononenko 60fps Style)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-on-scroll, .knko-mask-line');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        const inners = entry.target.querySelectorAll('.knko-mask-inner');
        inners.forEach(inner => inner.classList.add('is-revealed'));
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.12
  });

  elements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Technical Drawings / Blueprint Tabs (Kononenko Section 3)
   -------------------------------------------------------------------------- */
function initPlanTabs() {
  const planButtons = document.querySelectorAll('.knko-plan-btn');
  const svg = document.querySelector('.knko-plans-svg');
  if (!planButtons.length || !svg) return;

  const planSVGs = [
    // Plan 1: Planta Baixa Nível Térreo
    `<line x1="40" y1="50" x2="860" y2="50" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <line x1="40" y1="210" x2="860" y2="210" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <line x1="40" y1="370" x2="860" y2="370" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <line x1="100" y1="30" x2="100" y2="390" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <line x1="380" y1="30" x2="380" y2="390" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <line x1="680" y1="30" x2="680" y2="390" stroke="#CCCCCC" stroke-dasharray="4 4" />
     <rect x="100" y="70" width="580" height="280" stroke="#000000" stroke-width="2.5" fill="#FFFFFF" />
     <rect x="680" y="90" width="160" height="240" stroke="#000000" stroke-width="1.5" stroke-dasharray="6 3" fill="none" />
     <text x="700" y="215" fill="#666666" font-family="Montserrat, sans-serif" font-size="16" font-weight="600">BALANÇO 12M</text>
     <rect x="260" y="130" width="180" height="160" stroke="#000000" stroke-width="2" fill="#F4F3EE" />
     <text x="285" y="215" fill="#333333" font-family="Montserrat, sans-serif" font-size="16" font-weight="600">PÁTIO BIOCLIMÁTICO</text>
     <line x1="440" y1="70" x2="440" y2="350" stroke="#000000" stroke-width="1.8" />
     <text x="470" y="140" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">LIVING DOUBLE-HEIGHT</text>
     <text x="470" y="165" fill="#777777" font-family="Montserrat, sans-serif" font-size="16">PÉ-DIREITO 6.20M</text>
     <text x="130" y="140" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">SUÍTE MASTER</text>
     <text x="130" y="165" fill="#777777" font-family="Montserrat, sans-serif" font-size="16">ORIENTAÇÃO NORTE</text>
     <line x1="100" y1="385" x2="680" y2="385" stroke="#000000" stroke-width="1" />
     <line x1="100" y1="380" x2="100" y2="390" stroke="#000000" stroke-width="1" />
     <line x1="680" y1="380" x2="680" y2="390" stroke="#000000" stroke-width="1" />
     <text x="360" y="405" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="600">32.40 METROS</text>`,
    // Plan 2: Corte Transversal A-A
    `<line x1="40" y1="360" x2="860" y2="360" stroke="#000000" stroke-width="2" />
     <path d="M 40 360 Q 300 370 500 340 T 860 300" stroke="#888888" stroke-dasharray="3 3" fill="none" />
     <rect x="140" y="120" width="280" height="240" stroke="#000000" stroke-width="2.5" fill="#FFFFFF" />
     <rect x="420" y="180" width="300" height="180" stroke="#000000" stroke-width="2" fill="#F4F3EE" />
     <line x1="140" y1="240" x2="420" y2="240" stroke="#000000" stroke-width="1.8" />
     <text x="180" y="190" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">SUÍTES SUPERIORES</text>
     <text x="180" y="310" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">GALERIA TÉRREA</text>
     <text x="470" y="270" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">PÉ-DIREITO DUPLO</text>
     <text x="470" y="295" fill="#777777" font-family="Montserrat, sans-serif" font-size="16">ILUMINAÇÃO ZENITAL DIFUSA</text>
     <line x1="100" y1="120" x2="100" y2="360" stroke="#E64A19" stroke-width="1.2" />
     <text x="50" y="245" fill="#E64A19" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">+7.40M</text>`,
    // Plan 3: Implantação Topográfica
    `<path d="M 40 80 Q 250 60 500 90 T 860 70" stroke="#CCCCCC" fill="none" stroke-width="1.5" />
     <path d="M 40 160 Q 260 140 520 170 T 860 150" stroke="#CCCCCC" fill="none" stroke-width="1.5" />
     <path d="M 40 240 Q 240 230 480 250 T 860 230" stroke="#CCCCCC" fill="none" stroke-width="1.5" />
     <path d="M 40 320 Q 270 310 510 330 T 860 310" stroke="#CCCCCC" fill="none" stroke-width="1.5" />
     <polygon points="240,130 640,110 660,280 260,300" stroke="#000000" stroke-width="2.5" fill="rgba(230, 74, 25, 0.06)" />
     <text x="360" y="210" fill="#000000" font-family="Montserrat, sans-serif" font-size="16" font-weight="700">PROJEÇÃO DA EDIFICAÇÃO</text>
     <text x="360" y="235" fill="#777777" font-family="Montserrat, sans-serif" font-size="16">COTA NATURAL +782.50M</text>
     <circle cx="160" cy="200" r="14" fill="#EAE8E1" stroke="#888888" />
     <circle cx="720" cy="180" r="18" fill="#EAE8E1" stroke="#888888" />
     <text x="140" y="235" fill="#666666" font-family="Montserrat, sans-serif" font-size="16">VEGETAÇÃO NATIVA</text>`
  ];

  planButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      planButtons.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      if (planSVGs[index]) {
        svg.style.opacity = '0';
        svg.style.transition = 'opacity 0.25s ease';
        setTimeout(() => {
          svg.innerHTML = planSVGs[index];
          svg.style.opacity = '1';
        }, 150);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Contact Form Validation & Submission Feedback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('architectureForm');
  const feedback = document.getElementById('formFeedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#clientName').value.trim();
    const contact = form.querySelector('#clientContact').value.trim();
    const projectType = form.querySelector('#projectType').value;

    if (!name || !contact) {
      alert('Por favor, preencha seu nome e contato para prosseguirmos.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Registrando diálogo...</span>';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      feedback.classList.add('is-success');
      feedback.textContent = `Agradecemos, ${name}. Nossa diretoria de projetos entrará em contato em até 24 horas úteis com o estudo preliminar.`;

      // Scroll smoothly to feedback
      feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 600);
  });
}
