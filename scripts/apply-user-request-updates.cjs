const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const clonePath = path.join(rootDir, 'clones', 'estetica-e-beleza', 'dr.ricardo-andrade', 'index.html');
const previaPath = path.join(rootDir, 'previas', 'dr-ricardo-andrade', 'index.html');

let html = fs.readFileSync(clonePath, 'utf8');

// =========================================================================
// 1. A LOGO APLICAR UM FILTRO BRANCO
// =========================================================================
const logoWhiteFilterStyle = `
  /* 1. Logo com filtro branco para destaque sobre fundos escuros */
  .nav-logo img,
  .footer__logo img,
  .nav-logo-link img,
  .footer__logo-link img,
  img[src*="01-home-ricardo-andrade-logo-menu.png"] {
    filter: brightness(0) invert(1) !important;
    opacity: 0.95 !important;
    transition: opacity 0.3s ease !important;
  }
  .nav-logo img:hover,
  .footer__logo img:hover {
    opacity: 1 !important;
  }
`;

// =========================================================================
// 2. TROCAR A IMAGEM DA HERO
// =========================================================================
const heroBgStyle = `
  /* 2. Hero Background: Alta autoridade estética, transformação natural e harmonia */
  .hero {
    position: relative !important;
    overflow: hidden !important;
  }
  .hero::before {
    content: '' !important;
    position: absolute !important;
    inset: 0 !important;
    background: linear-gradient(90deg, rgba(235, 237, 240, 0.92) 0%, rgba(235, 237, 240, 0.6) 45%, rgba(235, 237, 240, 0.05) 75%) !important;
    pointer-events: none !important;
    z-index: 1 !important;
  }
  .hero .container {
    position: relative !important;
    z-index: 2 !important;
  }
  .hero__bg {
    background-image: url('assets/hero-banner-02.png') !important;
    background-position: center right !important;
    background-size: cover !important;
    background-repeat: no-repeat !important;
    opacity: 0.95 !important;
  }
  @media screen and (max-width: 767px) {
    .hero::before {
      background: linear-gradient(180deg, rgba(235, 237, 240, 0.95) 0%, rgba(235, 237, 240, 0.8) 55%, rgba(235, 237, 240, 0.3) 100%) !important;
    }
    .hero__bg {
      background-position: 75% center !important;
      opacity: 0.8 !important;
    }
  }
`;

// =========================================================================
// 3. IMAGENS DE AGENDAR CONSULTA: NUNCA SUMIR/DIMINUIR + HOVER SUAVE
// =========================================================================
const serviceCardHoverStyle = `
  /* 3. Imagens de agendar consulta: manter sempre visíveis, hover suave no card e imagem */
  .service-card .service-card__media,
  .service-card:hover .service-card__media,
  .services__col-item.active .service-card__media,
  .services__col-item:hover .service-card__media {
    transform: none !important;
    opacity: 1 !important;
    visibility: visible !important;
    display: block !important;
  }

  .service-card__active-bg {
    display: none !important;
  }

  .services__col-item.active .service-card__title,
  .service-card:hover .service-card__title {
    color: #111110 !important;
  }

  .services__col-item.active .service-card__number,
  .service-card:hover .service-card__number {
    color: #999990 !important;
  }

  .services__col-item.active .service-card__descr,
  .service-card:hover .service-card__descr {
    opacity: 1 !important;
  }

  .service-card {
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease !important;
    border: 1px solid rgba(0, 0, 0, 0.06) !important;
    cursor: default !important;
  }

  .service-card:hover {
    transform: translateY(-8px) !important;
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.1) !important;
    border-color: rgba(212, 175, 55, 0.45) !important;
  }

  .service-card__media {
    overflow: hidden !important;
    border-radius: 1rem !important;
    background: #f8f8f6 !important;
  }

  .service-card__media-img {
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  .service-card:hover .service-card__media-img {
    transform: scale(1.06) !important;
  }
`;

// Replace scale(0) in existing CSS if present
html = html.replace(/\.services__col-item\.active\s+\.service-card__media\s*\{\s*transform:\s*scale\(0\);?\s*\}/g, '.services__col-item.active .service-card__media { transform: none !important; }');

// =========================================================================
// 4. TROCAR IMAGEM DO HOMEM COM OLHOS COBERTOS (SEGURANÇA, ÉTICA, NATURAL)
// =========================================================================
// A) Card (01) Rinoplastia Estruturada: usar rinoplastia-interna.png
html = html.replace(
  'src="assets/11_KE_After_Side_Pro.jpg" loading="lazy" alt="Rinoplastia Estruturada — Dr. Ricardo Andrade"',
  'src="assets/rinoplastia-interna.png" loading="lazy" alt="Rinoplastia Estruturada — Dr. Ricardo Andrade"'
);

// B) Modal de agendamento: usar rinoplastia-interna.png
html = html.replace(
  '<img width="52" height="52" alt="Rinoplastia" src="assets/11_KE_After_Side_Pro.jpg"',
  '<img width="52" height="52" alt="Rinoplastia" src="assets/rinoplastia-interna.png"'
);

// C) Testimonials Slide 1 (antigo homem de olhos vendados 10_KE): usar procedimento-faciais.jpg
html = html.replace(
  '<img src="assets/10_KE_Front_View_Aft.png" loading="lazy" width="676" alt="Resultado de Rinoplastia e Harmonia Facial"',
  '<img src="assets/procedimento-faciais.jpg" loading="lazy" width="676" alt="Transformação Natural, Segurança e Ética — Dr. Ricardo Andrade"'
);

// Any remaining 11_KE or 10_KE replacements
html = html.replace(/assets\/11_KE_After_Side_Pro\.jpg/g, 'assets/rinoplastia-interna.png');
html = html.replace(/assets\/10_KE_Front_View_Aft\.png/g, 'assets/procedimento-faciais.jpg');

// =========================================================================
// 5. ATUALIZAR BLOCO DE ESTILOS PERSONALIZADOS
// =========================================================================
const combinedStyles = `
${logoWhiteFilterStyle}
${heroBgStyle}
${serviceCardHoverStyle}
`;

if (html.includes('id="dr-ricardo-master-custom-styles"')) {
  html = html.replace('</style>', `${combinedStyles}\n</style>`);
  console.log('5. Appended new styles to master custom styles.');
} else {
  html = html.replace('</head>', `<style id="dr-ricardo-master-custom-styles">${combinedStyles}</style>\n</head>`);
  console.log('5. Injected master custom styles.');
}

// =========================================================================
// 6. ESCREVER NOS DOIS ARQUIVOS (CLONE E PRÉVIA)
// =========================================================================
fs.writeFileSync(clonePath, html, 'utf8');
fs.writeFileSync(previaPath, html, 'utf8');

console.log('Todas as 4 alterações aplicadas com sucesso em:');
console.log('1.', clonePath);
console.log('2.', previaPath);
