const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const clonePath = path.join(rootDir, 'clones', 'estetica-e-beleza', 'dr.ricardo-andrade', 'index.html');
const previaPath = path.join(rootDir, 'previas', 'dr-ricardo-andrade', 'index.html');

let html = fs.readFileSync(clonePath, 'utf8');

// =========================================================================
// 1. TOP NAVBAR: TRANSLATE AND FIX MENU ITEMS
// =========================================================================
const oldNavList = `<ul role="list" class="nav-list"><li data-header="nav-item" class="nav-list__item"><a href="#about" data-stagger-link="" class="nav-list__link w-inline-block"><div data-stagger-link-text="">About</div></a></li><li data-header="nav-item" class="nav-list__item"><a href="#services" data-stagger-link="" class="nav-list__link w-inline-block"><div data-stagger-link-text="">Services</div></a></li><li data-header="nav-item" class="nav-list__item"><a href="#why-us" data-stagger-link="" class="nav-list__link w-inline-block"><div data-stagger-link-text="">Why Us?</div></a></li><li data-header="nav-item" class="nav-list__item"><a href="#testimonials" data-stagger-link="" class="nav-list__link w-inline-block"><div data-stagger-link-text="">Testimonials</div></a></li><li data-header="nav-item" class="nav-list__item"><a href="#team" data-stagger-link="" class="nav-list__link w-inline-block"><div data-stagger-link-text="">Team</div></a></li></ul><a data-header="cta" data-book-trigger="" data-stagger-link="" href="#" class="text-btn nav-btn w-inline-block"><div>(</div><div data-stagger-link-text="">Book an Appointment</div><div>)</div></a>`;

const newNavList = `<ul role="list" class="nav-list">
  <li data-header="nav-item" class="nav-list__item"><a href="#about" class="nav-list__link w-inline-block"><div>Dr. Ricardo</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#services" class="nav-list__link w-inline-block"><div>Cirurgias</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#why-us" class="nav-list__link w-inline-block"><div>Diferenciais</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#results" class="nav-list__link w-inline-block"><div>Resultados</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#youtube" class="nav-list__link w-inline-block"><div>Vídeos</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#team" class="nav-list__link w-inline-block"><div>Equipe</div></a></li>
  <li data-header="nav-item" class="nav-list__item"><a href="#contato" class="nav-list__link w-inline-block"><div>Contato</div></a></li>
</ul>
<a data-header="cta" data-book-trigger="" href="#" class="nav-cta-btn w-inline-block">
  <span>( Agendar Consulta )</span>
</a>`;

if (html.includes(oldNavList)) {
  html = html.replace(oldNavList, newNavList);
  console.log('Updated top navbar to Portuguese!');
} else {
  // Regex fallback for navbar
  html = html.replace(
    /<ul role="list" class="nav-list">[\s\S]*?<\/ul>\s*<a data-header="cta"[\s\S]*?<\/a>/i,
    newNavList
  );
  console.log('Updated navbar using regex fallback!');
}


// =========================================================================
// 2. THE 9 CARDS GRID (#services): CLEAN 3x3 GRID, NO EMPTY SLOTS, LARGER IMAGES
// =========================================================================
const surgicalCardsData = [
  {
    num: '(01)',
    id: 'rinoplastia',
    title: 'Rinoplastia <strong>Estruturada</strong>',
    tag: 'Harmonia Facial & Perfilometria',
    descr: 'Abordagem estruturada e preservadora que equilibra a estética do perfil nasal mantendo a função respiratória perfeita.',
    img: 'assets/11_KE_After_Side_Pro.jpg',
    alt: 'Rinoplastia Estruturada — Dr. Ricardo Andrade'
  },
  {
    num: '(02)',
    id: 'protese-r24r',
    title: 'Prótese de Mama <strong>R24R</strong>',
    tag: 'Recuperação Rápida em 24h',
    descr: 'Protocolo cirúrgico de alta precisão que permite retomar atividades habituais leves e movimentar os braços em até 24 horas.',
    img: 'assets/procedimento-mamoplastia.jpg',
    alt: 'Prótese de Recuperação Rápida R24R — Dr. Ricardo Andrade'
  },
  {
    num: '(03)',
    id: 'blefaroplastia',
    title: 'Blefaroplastia <strong>do Olhar</strong>',
    tag: 'Rejuvenescimento Palpebral',
    descr: 'Remoção precisa de excessos cutâneos e bolsas de gordura, restaurando a vivacidade, leveza e juventude dos olhos.',
    img: 'assets/blefaroplastia-interna.jpg',
    alt: 'Blefaroplastia — Dr. Ricardo Andrade'
  },
  {
    num: '(04)',
    id: 'mastopexia',
    title: 'Mastopexia <strong>com ou sem Prótese</strong>',
    tag: 'Lifting e Firmeza Mamária',
    descr: 'Suspensão e remodelação dos tecidos mamários com preenchimento harmônico do colo e reposicionamento das aréolas.',
    img: 'assets/procedimento-mamas.jpg',
    alt: 'Mastopexia e Cirurgia das Mamas — Dr. Ricardo Andrade'
  },
  {
    num: '(05)',
    id: 'frontoplastia',
    title: 'Frontoplastia & <strong>Lifting</strong>',
    tag: 'Rejuvenescimento Facial e Terço Superior',
    descr: 'Elevação anatômica da fronte e sobrancelhas associada ao lifting cervicofacial para linhas naturais e duradouras.',
    img: 'assets/7_CR_Side_Profile_Af.png',
    alt: 'Frontoplastia e Lifting Facial — Dr. Ricardo Andrade'
  },
  {
    num: '(06)',
    id: 'abdominoplastia',
    title: 'Abdominoplastia <strong>Completa</strong>',
    tag: 'Contorno Abdominal & Diástase',
    descr: 'Correção cirúrgica da flacidez abdominal com plicatura da musculatura reto abdominal e restauração da cintura.',
    img: 'assets/contorno-corporal.jpg',
    alt: 'Abdominoplastia — Dr. Ricardo Andrade'
  },
  {
    num: '(07)',
    id: 'mini-lipo',
    title: 'Mini Lipo <strong>a Laser</strong>',
    tag: 'Definição e Retração de Pele',
    descr: 'Aspiração precisa de adiposidades localizadas com estímulo térmico de colágeno para retração dérmica superior.',
    img: 'assets/cirurgia-interna.jpg',
    alt: 'Mini Lipo a Laser — Dr. Ricardo Andrade'
  },
  {
    num: '(08)',
    id: 'harmonizacao',
    title: 'Harmonização <strong>Facial</strong>',
    tag: 'Preenchimento & Toxina Botulínica',
    descr: 'Mapeamento facial minucioso com preenchedores reabsorvíveis e neuromoduladores aplicados com precisão médica.',
    img: 'assets/doutor-interna.jpg',
    alt: 'Harmonização Facial Médica — Dr. Ricardo Andrade'
  },
  {
    num: '(09)',
    id: 'consulta-avaliacao',
    title: 'Consulta de <strong>Avaliação</strong>',
    tag: 'Planejamento Cirúrgico Digital',
    descr: 'Atendimento médico individualizado e ético no Jardim Chapadão em Campinas com avaliação física completa.',
    img: 'assets/consulta-medica.jpg',
    alt: 'Consulta Médica com o Dr. Ricardo Andrade'
  }
];

function build9CardsHTML(cards) {
  return `<div role="list" class="services__col-list w-dyn-items">
    ${cards.map(c => `
      <div data-dropdown="" role="listitem" class="services__col-item w-dyn-item">
        <article data-service-card="" class="service-card">
          <div class="service-card__top">
            <button type="button" data-book-trigger="" data-book-doctor="${c.id}" class="service-card__top-caption">
              <span class="service-card__top-text">Agendar Consulta</span>
            </button>
            <div class="service-card__top-plus">
              <span>+</span>
            </div>
          </div>
          <div class="service-card__media">
            <img src="${c.img}" loading="lazy" alt="${c.alt}" class="service-card__media-img"/>
          </div>
          <div class="service-card__info">
            <p class="service-card__number">${c.num}</p>
            <div class="service-card__title">
              <h3>${c.title}</h3>
            </div>
            <div class="service-card__tag">
              <span>${c.tag}</span>
            </div>
            <div class="service-card__descr">
              <p class="text-b2--book">${c.descr}</p>
            </div>
          </div>
        </article>
      </div>
    `).join('')}
  </div>`;
}

// Replace the services list with the clean 9 cards
const servicesColListRegex = /<div role="list" class="services__col-list w-dyn-items">[\s\S]*?<\/div>\s*<\/div>\s*<div id="services"/i;
if (servicesColListRegex.test(html)) {
  html = html.replace(servicesColListRegex, `${build9CardsHTML(surgicalCardsData)}</div><div id="services"`);
  console.log('Replaced services collection with 9 clean cards side-by-side!');
}


// =========================================================================
// 3. CONHEÇA OUTROS PROCEDIMENTOS (IMAGE 3): HIGH CONTRAST, CLEAN PILLS, NO DUPLICATE BUTTON
// =========================================================================
const otherProceduresBlock = `
<div class="other-procedures-wrapper">
  <div class="other-procedures-badge">
    <div class="badge-dot"></div>
    <span>Amplo Espectro Cirúrgico</span>
  </div>
  <h3 class="other-procedures-title">Conheça Outros Procedimentos Realizados:</h3>
  <p class="other-procedures-subtitle">
    Além da Rinoplastia Estruturada e da Mamoplastia R24R, o Dr. Ricardo Andrade realiza procedimentos cirúrgicos faciais e corporais com rigor hospitalar:
  </p>
  <div class="other-procedures-pills-grid">
    <div class="procedure-pill"><span>Frontoplastia</span></div>
    <div class="procedure-pill"><span>Abdominoplastia</span></div>
    <div class="procedure-pill"><span>Ginecomastia</span></div>
    <div class="procedure-pill"><span>Ninfoplastia</span></div>
    <div class="procedure-pill"><span>Otoplastia</span></div>
    <div class="procedure-pill"><span>Lifting Facial (Ritidoplastia)</span></div>
    <div class="procedure-pill"><span>Prótese de Glúteo</span></div>
    <div class="procedure-pill"><span>Toxina Botulínica e Preenchimento</span></div>
    <div class="procedure-pill"><span>Mini Lipo a Laser</span></div>
  </div>
  <div class="other-procedures-cta-wrap">
    <a href="https://wa.me/5519989280809?text=Ol%C3%A1%20Dr.%20Ricardo,%20visitei%20o%20site%20e%20gostaria%20de%20tirar%20d%C3%BAvidas%20sobre%20os%20procedimentos." target="_blank" rel="noopener" class="custom-whatsapp-gold-btn">
      <span>Fale Conosco no WhatsApp</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
`;

// Replace existing other-procedures-wrapper
const oldOtherProcRegex = /<div class="other-procedures-wrapper">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div id="services"/i;
if (oldOtherProcRegex.test(html)) {
  html = html.replace(oldOtherProcRegex, `${otherProceduresBlock}</div></div></div></div><div id="services"`);
  console.log('Replaced Other Procedures block with high-contrast luxury version!');
}


// =========================================================================
// 4. TRANSLATE FOOTER AND ALL REMAINING ENGLISH STRINGS
// =========================================================================
const footerNavOld = `<div class="footer__nav-list"><div class="footer__nav-col"><div class="text-b1--medium mob-18">Menu</div><ul role="list" class="footer__nav-list w-list-unstyled"><li class="footer__nav-item"><a data-stagger-link="" href="#about" class="footer__link w-inline-block"><div data-stagger-link-text="">About</div></a></li><li class="footer__nav-item"><a data-stagger-link="" href="#services" class="footer__link w-inline-block"><div data-stagger-link-text="">Services</div></a></li><li class="footer__nav-item"><a data-stagger-link="" href="#why-us" class="footer__link w-inline-block"><div data-stagger-link-text="">Why Us?</div></a></li><li class="footer__nav-item"><a data-stagger-link="" href="#testimonials" class="footer__link w-inline-block"><div data-stagger-link-text="">Testimonials</div></a></li><li class="footer__nav-item"><a data-stagger-link="" href="#team" class="footer__link w-inline-block"><div data-stagger-link-text="">Team</div></a></li></ul></div><div class="footer__nav-col"><div class="text-b1--medium mob-18">Contact Us</div><ul role="list" class="footer__nav-list w-list-unstyled"><li class="footer__nav-item"><a data-stagger-link="" href="mailto:hello@novadental.com" class="footer__link w-inline-block"><div data-stagger-link-text="">hello@novadental.com</div></a></li><li class="footer__nav-item"><a data-stagger-link="" href="tel:+15551234567" class="footer__link w-inline-block"><div data-stagger-link-text="">+1 (555) 123-4567</div></a></li><li class="footer__nav-item"><div class="footer__link">123 Smile Avenue, NY 10001</div></li></ul></div></div>`;

const footerNavNew = `<div class="footer__nav-list">
  <div class="footer__nav-col">
    <div class="text-b1--medium mob-18">Menu</div>
    <ul role="list" class="footer__nav-list w-list-unstyled">
      <li class="footer__nav-item"><a href="#about" class="footer__link w-inline-block"><div>Dr. Ricardo</div></a></li>
      <li class="footer__nav-item"><a href="#services" class="footer__link w-inline-block"><div>Cirurgias</div></a></li>
      <li class="footer__nav-item"><a href="#why-us" class="footer__link w-inline-block"><div>Diferenciais</div></a></li>
      <li class="footer__nav-item"><a href="#results" class="footer__link w-inline-block"><div>Resultados</div></a></li>
      <li class="footer__nav-item"><a href="#team" class="footer__link w-inline-block"><div>Equipe</div></a></li>
    </ul>
  </div>
  <div class="footer__nav-col">
    <div class="text-b1--medium mob-18">Atendimento</div>
    <ul role="list" class="footer__nav-list w-list-unstyled">
      <li class="footer__nav-item"><a href="tel:+551932422777" class="footer__link w-inline-block"><div>(19) 3242-2777</div></a></li>
      <li class="footer__nav-item"><a href="https://wa.me/5519989280809" target="_blank" rel="noopener" class="footer__link w-inline-block"><div>WhatsApp: (19) 98928-0809</div></a></li>
      <li class="footer__nav-item"><div class="footer__link">Rua Dr. Barbosa de Andrade, 485 – Jd. Chapadão, Campinas/SP</div></li>
      <li class="footer__nav-item"><div class="footer__link" style="color:#d4af37; font-size:13px;">CRM-SP 66.351 • RQE 14.201</div></li>
    </ul>
  </div>
</div>`;

html = html.replace(footerNavOld, footerNavNew);

// Translate rights & credit
html = html.replace(/Nova Dental\. All rights reserved\./g, 'Dr. Ricardo Andrade • Cirurgia Plástica. Todos os direitos reservados.');
html = html.replace(/Made with love by/g, 'Desenvolvido por');
html = html.replace(/>Terms</g, '>Termos<');
html = html.replace(/>Privacy</g, '>Privacidade<');

// Replace any remaining English "Book an Appointment"
html = html.replace(/Book an Appointment/g, 'Agendar Consulta');
html = html.replace(/Book an <span class="h1-serif">Appointment<\/span>/g, 'Agende sua <span class="h1-serif">Consulta<\/span>');
html = html.replace(/Booking <span class="h1-serif">Confirmed!<\/span>/g, 'Agendamento <span class="h1-serif">Enviado!<\/span>');
html = html.replace(/Thank you for booking with us\.<br\/>We will contact you shortly\./g, 'Agradecemos a sua solicitação.<br/>Nossa equipe de Campinas entrará em contato em breve para confirmar.');
html = html.replace(/support@novadental\.com/g, '(19) 98928-0809 • contato@drricardoandrade.com.br');
html = html.replace(/>Back Home</g, '>Voltar ao Início<');
html = html.replace(/>Next</g, '>Avançar<');
html = html.replace(/>Back</g, '>Voltar<');
html = html.replace(/<div>Name\*<\/div>/g, '<div>Nome Completo*<\/div>');
html = html.replace(/placeholder="Type your name"/g, 'placeholder="Digite seu nome completo"');
html = html.replace(/<div>Mobile number\*<\/div>/g, '<div>WhatsApp \/ Telefone*<\/div>');
html = html.replace(/placeholder="Your mobile phone"/g, 'placeholder="(19) 99999-9999"');
html = html.replace(/<div>E-mail\*<\/div>/g, '<div>Seu E-mail*<\/div>');
html = html.replace(/placeholder="Your e-mail"/g, 'placeholder="seuemail@exemplo.com.br"');
html = html.replace(/<div>Your comment<\/div>/g, '<div>Procedimento de interesse ou dúvida<\/div>');
html = html.replace(/placeholder="Your comment"/g, 'placeholder="Conte-nos sobre a cirurgia que deseja avaliar"');


// =========================================================================
// 5. MASTER CSS FOR CLEAN 3x3 GRID, HIGH CONTRAST, AND ZERO GHOST TEXT
// =========================================================================
const userDirectivesCSS = `
<style id="ricardo-perfect-corrections">
/* ==========================================================================
   CORREÇÃO DEFINITIVA: GRID 3x3 LADO A LADO + CONTRASTE + ZERO DUPLICATAS
   ========================================================================== */

/* 1. ELIMINAR DUPLICIDADE GHOST DE TEXTO (TEXT-SHADOW) EM TODOS OS BOTÕES */
.text-btn, .btn, .nav-btn, .nav-cta-btn, .custom-whatsapp-gold-btn,
.service-card__top-caption, .service-card__top-text, .btn__text,
.nav-list__link, .footer__link, [data-stagger-link], [data-stagger-link-text] {
  text-shadow: none !important;
}

@media (min-width: 480px) and (hover: hover) {
  .nav-list__link, .text-btn, .footer__link, .btn__text, .service-card__top-text {
    text-shadow: none !important;
  }
}

/* 2. MENU SUPERIOR RESPONSIVO & LIMPO */
.nav-cta-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 10px 22px !important;
  border-radius: 999px !important;
  background: rgba(212,175,55,0.15) !important;
  border: 1px solid rgba(212,175,55,0.4) !important;
  color: #d4af37 !important;
  font-weight: 600 !important;
  font-size: 14px !important;
  text-decoration: none !important;
  transition: all 0.3s ease !important;
  text-shadow: none !important;
  white-space: nowrap !important;
}

.nav-cta-btn:hover {
  background: #d4af37 !important;
  color: #171614 !important;
  box-shadow: 0 4px 15px rgba(212,175,55,0.3) !important;
}

.nav-list__link {
  font-size: 14px !important;
  font-weight: 500 !important;
  color: #e2e8f0 !important;
  transition: color 0.25s ease !important;
  text-shadow: none !important;
}

.nav-list__link:hover {
  color: #d4af37 !important;
}

/* 3. GRID DE CIRURGIAS: 9 CARDS UM AO LADO DO OUTRO (3x3), IMAGENS MAIORES */
.services__col-list {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  gap: 28px !important;
  width: 100% !important;
}

@media screen and (max-width: 991px) {
  .services__col-list {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 20px !important;
  }
}

@media screen and (max-width: 640px) {
  .services__col-list {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }
}

/* Card de Cirurgia redesenhado com imagem de destaque ampliada */
.service-card {
  display: flex !important;
  flex-direction: column !important;
  background: #ffffff !important;
  border-radius: 20px !important;
  overflow: hidden !important;
  padding: 22px !important;
  height: 100% !important;
  min-height: 440px !important;
  box-shadow: 0 10px 30px rgba(0,0,0,0.06) !important;
  border: 1px solid rgba(0,0,0,0.07) !important;
  transition: transform 0.3s ease, box-shadow 0.3s ease !important;
  position: relative !important;
}

.service-card:hover {
  transform: translateY(-5px) !important;
  box-shadow: 0 20px 45px rgba(0,0,0,0.12) !important;
}

/* Topo do Card */
.service-card__top {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  width: 100% !important;
  position: static !important;
  padding: 0 !important;
  margin-bottom: 14px !important;
  inset: auto !important;
}

.service-card__top-caption {
  border: none !important;
  background: transparent !important;
  cursor: pointer !important;
  font-family: inherit !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.08em !important;
  color: #8c733e !important;
  padding: 0 !important;
  text-shadow: none !important;
}

.service-card__top-text {
  text-shadow: none !important;
  transform: none !important;
  display: inline-block !important;
}

.service-card__top-plus {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 32px !important;
  height: 32px !important;
  border-radius: 50% !important;
  background: rgba(212,175,55,0.14) !important;
  color: #8c733e !important;
  font-weight: 700 !important;
  font-size: 16px !important;
  border: 1px solid rgba(212,175,55,0.25) !important;
}

/* IMAGENS MAIORES E PROEMINENTES */
.service-card__media {
  width: 100% !important;
  height: 200px !important;
  border-radius: 14px !important;
  overflow: hidden !important;
  margin-bottom: 18px !important;
  position: relative !important;
  top: auto !important;
  left: auto !important;
  background: #f1f5f9 !important;
}

.service-card__media-img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  object-position: center !important;
  transition: transform 0.4s ease !important;
}

.service-card:hover .service-card__media-img {
  transform: scale(1.04) !important;
}

/* Informações do Card (sem quebras de texto desajeitadas) */
.service-card__info {
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}

.service-card__number {
  font-size: 12px !important;
  font-weight: 700 !important;
  color: #8c733e !important;
  letter-spacing: 0.12em !important;
  margin-bottom: 4px !important;
}

.service-card__title h3 {
  font-size: 1.32rem !important;
  line-height: 1.28 !important;
  color: #171614 !important;
  margin: 0 0 6px 0 !important;
  white-space: normal !important;
  word-break: normal !important;
}

.service-card__tag {
  font-size: 12.5px !important;
  font-weight: 600 !important;
  color: #8c733e !important;
  margin-bottom: 10px !important;
  text-transform: uppercase !important;
  letter-spacing: 0.05em !important;
}

.service-card__descr p {
  font-size: 0.92rem !important;
  line-height: 1.55 !important;
  color: #4b5563 !important;
  margin: 0 !important;
}

/* 4. BLOCO OUTROS PROCEDIMENTOS (IMAGEM 3): ALTO CONTRASTE & SEM QUEBRAS */
.other-procedures-wrapper {
  margin-top: 56px !important;
  padding: 44px 40px !important;
  background: #181714 !important;
  border: 1px solid rgba(212, 175, 55, 0.32) !important;
  border-radius: 24px !important;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45) !important;
  color: #ffffff !important;
}

.other-procedures-badge {
  display: flex !important;
  align-items: center !important;
  gap: 10px !important;
  margin-bottom: 14px !important;
}

.badge-dot {
  width: 8px !important;
  height: 8px !important;
  border-radius: 50% !important;
  background: #d4af37 !important;
}

.other-procedures-badge span {
  text-transform: uppercase !important;
  letter-spacing: 0.16em !important;
  font-size: 11px !important;
  font-weight: 700 !important;
  color: #d4af37 !important;
}

.other-procedures-title {
  color: #ffffff !important;
  font-size: clamp(1.6rem, 3.2vw, 2.2rem) !important;
  line-height: 1.25 !important;
  margin-bottom: 12px !important;
  letter-spacing: -0.01em !important;
}

.other-procedures-subtitle {
  color: rgba(245, 243, 239, 0.85) !important;
  font-size: 1.05rem !important;
  line-height: 1.6 !important;
  margin-bottom: 30px !important;
  max-width: 850px !important;
}

/* Pills sem quebra feia de texto */
.other-procedures-pills-grid {
  display: grid !important;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)) !important;
  gap: 12px !important;
  margin-bottom: 34px !important;
}

.procedure-pill {
  background: rgba(255, 255, 255, 0.06) !important;
  border: 1px solid rgba(212, 175, 55, 0.28) !important;
  border-left: 3px solid #d4af37 !important;
  border-radius: 12px !important;
  padding: 13px 18px !important;
  color: #ffffff !important;
  font-size: 14.5px !important;
  font-weight: 600 !important;
  white-space: nowrap !important;
  display: flex !important;
  align-items: center !important;
  transition: all 0.25s ease !important;
}

.procedure-pill:hover {
  background: rgba(212, 175, 55, 0.12) !important;
  border-color: #d4af37 !important;
  transform: translateX(3px) !important;
}

@media screen and (max-width: 640px) {
  .other-procedures-wrapper {
    padding: 28px 20px !important;
    border-radius: 18px !important;
  }
  .other-procedures-pills-grid {
    grid-template-columns: 1fr !important;
    gap: 8px !important;
  }
  .procedure-pill {
    white-space: normal !important;
    padding: 12px 16px !important;
  }
}

/* Botão Fale Conosco no WhatsApp (Zero duplicidade de texto) */
.custom-whatsapp-gold-btn {
  background: #d4af37 !important;
  color: #171614 !important;
  padding: 16px 36px !important;
  border-radius: 999px !important;
  text-decoration: none !important;
  font-weight: 700 !important;
  font-size: 15px !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 10px !important;
  text-shadow: none !important;
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.25) !important;
  transition: all 0.3s ease !important;
}

.custom-whatsapp-gold-btn:hover {
  transform: translateY(-2px) !important;
  background: #e5bd3c !important;
  box-shadow: 0 15px 35px rgba(212, 175, 55, 0.4) !important;
}

.custom-whatsapp-gold-btn * {
  text-shadow: none !important;
}
</style>
`;

if (html.includes('ricardo-perfect-corrections')) {
  html = html.replace(/<style id="ricardo-perfect-corrections">[\s\S]*?<\/style>/, userDirectivesCSS);
} else {
  html = html.replace('</head>', `${userDirectivesCSS}\n</head>`);
}

// Write to clone and preview
fs.writeFileSync(clonePath, html, 'utf8');
fs.writeFileSync(previaPath, html, 'utf8');

console.log('User corrections applied successfully to Dr. Ricardo Andrade!');
