const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const clonePath = path.join(rootDir, 'clones', 'estetica-e-beleza', 'dr.ricardo-andrade', 'index.html');
const previaPath = path.join(rootDir, 'previas', 'dr-ricardo-andrade', 'index.html');

let html = fs.readFileSync(clonePath, 'utf8');

// =========================================================================
// 1. TOP NAVBAR: TRANSLATE AND CLEAN LINKS & CTA
// =========================================================================
const navbarRegex = /<nav role="navigation" class="nav-menu-wrap w-nav-menu">[\s\S]*?<\/nav>/i;
const newNavbarHTML = `<nav role="navigation" class="nav-menu-wrap w-nav-menu">
  <div class="nav__menu-top"></div>
  <div class="nav-menu">
    <ul role="list" class="nav-list">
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
    </a>
  </div>
</nav>`;

html = html.replace(navbarRegex, newNavbarHTML);
console.log('1. Navbar updated and translated.');


// =========================================================================
// 2. THE 9 CARDS GRID (#services): CLEAN 3x3, LARGE IMAGES, FLUID TEXT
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

function render9Cards() {
  return `<div role="list" class="services__col-list w-dyn-items">
    ${surgicalCardsData.map(c => `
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

// Locate services section and replace its list
const servicesSectionRegex = /<section data-services=""[\s\S]*?<\/section>/i;
const servicesSectionMatch = html.match(servicesSectionRegex);
if (servicesSectionMatch) {
  let sectionContent = servicesSectionMatch[0];
  // Replace the inner list
  const innerListRegex = /<div role="list" class="services__col-list w-dyn-items">[\s\S]*?<\/div>\s*<\/div>\s*<div id="services"/i;
  if (innerListRegex.test(sectionContent)) {
    sectionContent = sectionContent.replace(innerListRegex, `${render9Cards()}</div><div id="services"`);
    html = html.replace(servicesSectionRegex, sectionContent);
    console.log('2. Services grid replaced with 9 cards.');
  }
}


// =========================================================================
// 3. CONHEÇA OUTROS PROCEDIMENTOS (IMAGE 3): HIGH CONTRAST, LUXURY DARK CARD, CLEAN PILLS
// =========================================================================
const newOtherProceduresBlock = `
<div class="other-procedures-wrapper">
  <div class="other-procedures-badge">
    <div class="badge-dot"></div>
    <span>Amplo Espectro Cirúrgico</span>
  </div>
  <h3 class="other-procedures-title">Conheça Outros Procedimentos Realizados:</h3>
  <p class="other-procedures-subtitle">
    Além da Rinoplastia Estruturada e da Mamoplastia de Aumento R24R, o Dr. Ricardo Andrade realiza procedimentos cirúrgicos faciais e corporais com rigor hospitalar:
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

const otherProcSectionRegex = /<div class="other-procedures-wrapper">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div id="services"/i;
if (otherProcSectionRegex.test(html)) {
  html = html.replace(otherProcSectionRegex, `${newOtherProceduresBlock}</div></div></div></div><div id="services"`);
  console.log('3. High-contrast Other Procedures block applied.');
}


// =========================================================================
// 4. WHY US SECTION: FULL TRANSLATION TO PLASTIC SURGERY & UNICAMP
// =========================================================================
const whyUsOldRegex = /<section data-why-us="" class="why-us">[\s\S]*?<\/section>/i;
const whyUsNewHTML = `<section data-why-us="" class="why-us">
  <div class="page-padding">
    <div class="container">
      <div class="wrap why-us__wrap">
        <div data-why-us="heading" class="heading global-heading">
          <div data-why-us="caption" id="w-node-_27551c89-36ad-9613-65d8-43c54cece688-0659a311" class="caption">
            <div class="caption__dot"></div>
            <div class="text-b2--medium">Diferenciais</div>
          </div>
          <div id="w-node-_27551c89-36ad-9613-65d8-43c54cece68c-0659a311" class="g-title why-us__title">
            <h2 data-why-us="title" class="h1-grotesk">
              <span class="h1-serif">Tradição &amp; Rigor Cirúrgico</span> <br/>com o que há de mais atual
            </h2>
            <div class="g-title__subtitle">
              <p data-why-us="subtitle" class="text-b1--book">
                A escolha do seu cirurgião plástico exige segurança, ética e comprovação técnica. Conheça nossos pilares de excelência em Campinas:
              </p>
            </div>
          </div>
        </div>
        <div class="why-us__sticky">
          <div class="why-us__cards">
            <article class="why-us__card-wrap is-first">
              <div class="why-us-card">
                <div class="why-us-card__bg-text-wrap"><div class="why-us-card__bg-text">Formação Unicamp</div></div>
                <div class="why-us-card__heading">
                  <div class="why-us-card__title"><h3 class="text-p1">Mais de 30 Anos de Trajetória</h3></div>
                  <p class="text-b2--book">Graduação em Medicina e residências em Cirurgia Geral e Cirurgia Plástica pelo Hospital de Clínicas da Unicamp, com mais de três décadas dedicadas ao aprimoramento cirúrgico contínuo.</p>
                </div>
                <div class="why-us-card__bottom">
                  <div class="why-us-card__number-wrap"><div class="why-us-card__number">(01)</div></div>
                  <div class="why-us-card__img-box"><img src="assets/clinica-foto-01.jpg" loading="lazy" alt="Clínica Dr. Ricardo Andrade em Campinas" class="why-us-card__img"/></div>
                </div>
              </div>
            </article>

            <article class="why-us__card-wrap">
              <div class="why-us-card">
                <div class="why-us-card__bg-text-wrap"><div class="why-us-card__bg-text">Segurança Hospitalar</div></div>
                <div class="why-us-card__heading">
                  <div class="why-us-card__title"><h3 class="text-p1">Rigor e Ambiente Hospitalar</h3></div>
                  <p class="text-b2--book">Todas as cirurgias de médio e grande porte são realizadas exclusivamente em hospitais credenciados com UTI completa, anestesiologistas dedicados e máxima segurança biológica.</p>
                </div>
                <div class="why-us-card__bottom">
                  <div class="why-us-card__number-wrap"><div class="why-us-card__number">(02)</div></div>
                  <div class="why-us-card__img-box"><img src="assets/centro-cirurgico.jpg" loading="lazy" alt="Centro Cirúrgico Hospitalar" class="why-us-card__img"/></div>
                </div>
              </div>
            </article>

            <article class="why-us__card-wrap">
              <div class="why-us-card">
                <div class="why-us-card__bg-text-wrap"><div class="why-us-card__bg-text">Inovação &amp; R24R</div></div>
                <div class="why-us-card__heading">
                  <div class="why-us-card__title"><h3 class="text-p1">Tecnologias Atualizadas &amp; R24R</h3></div>
                  <p class="text-b2--book">Protocolos cirúrgicos modernos de recuperação rápida (R24R) para prótese de mama, lipo a laser para retração dérmica e conceitos avançados de rinoplastia de preservação.</p>
                </div>
                <div class="why-us-card__bottom">
                  <div class="why-us-card__number-wrap"><div class="why-us-card__number">(03)</div></div>
                  <div class="why-us-card__img-box"><img src="assets/procedimento-mamoplastia.jpg" loading="lazy" alt="Tecnologia Cirúrgica R24R" class="why-us-card__img"/></div>
                </div>
              </div>
            </article>

            <article class="why-us__card-wrap is-last">
              <div class="why-us-card">
                <div class="why-us-card__bg-text-wrap"><div class="why-us-card__bg-text">Cuidado Integral</div></div>
                <div class="why-us-card__heading">
                  <div class="why-us-card__title"><h3 class="text-p1">Atendimento Humanizado &amp; Ético</h3></div>
                  <p class="text-b2--book">Consultas completas com escuta atenta dos seus objetivos, simulações realistas e acompanhamento pós-operatório presencial contínuo até a consolidação do resultado final.</p>
                </div>
                <div class="why-us-card__bottom">
                  <div class="why-us-card__number-wrap"><div class="why-us-card__number">(04)</div></div>
                  <div class="why-us-card__img-box"><img src="assets/consulta-medica.jpg" loading="lazy" alt="Consulta médica individualizada" class="why-us-card__img"/></div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

html = html.replace(whyUsOldRegex, whyUsNewHTML);
console.log('4. Why Us section translated and themed.');


// =========================================================================
// 5. TESTIMONIALS SECTION: FULL TRANSLATION TO PLASTIC SURGERY
// =========================================================================
const testimonialsOldRegex = /<section data-testimonials=""[\s\S]*?<\/section>/i;
const testimonialsNewHTML = `<section data-testimonials="" data-slider-wrap="" class="testimonials">
  <div class="page-padding">
    <div class="container">
      <div class="wrap testimonials__wrap">
        <div data-testimonials="heading" class="heading global-heading">
          <div data-testimonials="caption" class="caption">
            <div class="caption__dot"></div>
            <div class="text-b2--medium">Resultados &amp; Depoimentos</div>
          </div>
          <div class="g-title testimonials__title">
            <h2 data-testimonials="title" class="h1-grotesk testimonials-title">
              Histórias Reais, <span class="h1-serif">Autoestima Renovada</span>
            </h2>
            <div class="g-title__subtitle in-testimonials">
              <p data-testimonials="subtitle" class="text-b1--book">
                Segurança, ética e transformação natural. Veja o relato de quem confiou sua cirurgia ao Dr. Ricardo Andrade em Campinas:
              </p>
            </div>
          </div>
        </div>
        <div class="splide testimonials__splide">
          <div class="splide__track testimonials__track">
            <div class="splide__list testimonials__list">
              
              <div class="splide__slide testimonials__slide is-img-1">
                <div class="testimonials-card">
                  <img src="assets/10_KE_Front_View_Aft.png" loading="lazy" width="676" alt="Resultado de Rinoplastia e Harmonia Facial" class="testimonials-card__big-img"/>
                </div>
              </div>

              <div class="splide__slide testimonials__slide">
                <div class="testimonials-card">
                  <div class="testimonials-card__inner">
                    <div class="testimonials-card__heading">
                      <img src="assets/6a4c2ac096de74d658d33b02_stars-5.svg" loading="lazy" width="120" height="24" alt="5 stars" class="testimonials-card__stars"/>
                      <p class="text-b1--book">“Fiz minha rinoplastia com o Dr. Ricardo e o resultado superou tudo o que sonhei. Meu perfil ficou super natural, ninguém percebe que operei e minha respiração melhorou 100%. O pós-operatório foi tranquilo e com suporte impecável.”</p>
                    </div>
                    <div class="testimonials-card__bottom">
                      <img src="assets/paciente-avatar-1.jpg" loading="lazy" width="40" height="40" alt="Juliana S." class="testimonials-card__min-img"/>
                      <div class="testimonials-card__author-name"><div class="text-b2--medium">Juliana S.</div></div>
                      <div class="text-caption">Rinoplastia Estruturada</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="splide__slide testimonials__slide">
                <div class="testimonials-card">
                  <div class="testimonials-card__inner">
                    <div class="testimonials-card__heading">
                      <img src="assets/6a4c2ac096de74d658d33b02_stars-5.svg" loading="lazy" width="120" height="24" alt="5 stars" class="testimonials-card__stars"/>
                      <p class="text-b1--book">“A recuperação rápida R24R é fantástica. No dia seguinte já estava sem dores intensas, movimentando os braços com cuidado. As mamas ficaram com o colo perfeito e formato anatômico lindo.”</p>
                    </div>
                    <div class="testimonials-card__bottom">
                      <img src="assets/paciente-avatar-2.jpg" loading="lazy" width="40" height="40" alt="Mariana C." class="testimonials-card__min-img"/>
                      <div class="testimonials-card__author-name"><div class="text-b2--medium">Mariana C.</div></div>
                      <div class="text-caption">Prótese de Mama R24R</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="splide__slide testimonials__slide">
                <div class="testimonials-card">
                  <div class="testimonials-card__inner">
                    <div class="testimonials-card__heading">
                      <img src="assets/6a4c2ac096de74d658d33b02_stars-5.svg" loading="lazy" width="120" height="24" alt="5 stars" class="testimonials-card__stars"/>
                      <p class="text-b1--book">“Tinha o olhar muito pesado pelas pálpebras caídas. O Dr. Ricardo devolveu a jovialidade e a expressão descansada ao meu rosto com extrema naturalidade e delicadeza.”</p>
                    </div>
                    <div class="testimonials-card__bottom">
                      <img src="assets/paciente-avatar-3.jpg" loading="lazy" width="40" height="40" alt="Camila R." class="testimonials-card__min-img"/>
                      <div class="testimonials-card__author-name"><div class="text-b2--medium">Camila R.</div></div>
                      <div class="text-caption">Blefaroplastia &amp; Frontoplastia</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="splide__slide testimonials__slide">
                <div class="testimonials-card">
                  <div class="testimonials-card__inner">
                    <div class="testimonials-card__heading">
                      <img src="assets/6a4c2ac096de74d658d33b02_stars-5.svg" loading="lazy" width="120" height="24" alt="5 stars" class="testimonials-card__stars"/>
                      <p class="text-b1--book">“Depois da gestação, minha autoestima estava abalada. A mastopexia restaurou a firmeza e o contorno dos meus seios com cicatrizes finas e discretas. Sou imensamente grata a toda a equipe.”</p>
                    </div>
                    <div class="testimonials-card__bottom">
                      <img src="assets/paciente-avatar-4.jpg" loading="lazy" width="40" height="40" alt="Patrícia M." class="testimonials-card__min-img"/>
                      <div class="testimonials-card__author-name"><div class="text-b2--medium">Patrícia M.</div></div>
                      <div class="text-caption">Mastopexia</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="splide__slide testimonials__slide">
                <div class="testimonials-card">
                  <div class="testimonials-card__inner">
                    <div class="testimonials-card__heading">
                      <img src="assets/6a4c2ac096de74d658d33b02_stars-5.svg" loading="lazy" width="120" height="24" alt="5 stars" class="testimonials-card__stars"/>
                      <p class="text-b1--book">“Procurei o Dr. Ricardo para corrigir o septo e o dorso nasal. O resultado estético foi discreto, masculino e preservou totalmente meus traços, além de respirar com alívio.”</p>
                    </div>
                    <div class="testimonials-card__bottom">
                      <img src="assets/paciente-avatar-5.jpg" loading="lazy" width="40" height="40" alt="Rodrigo A." class="testimonials-card__min-img"/>
                      <div class="testimonials-card__author-name"><div class="text-b2--medium">Rodrigo A.</div></div>
                      <div class="text-caption">Rinoplastia Funcional</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div id="results" class="anchor is-testimonials"></div>
</section>`;

html = html.replace(testimonialsOldRegex, testimonialsNewHTML);
console.log('5. Testimonials section translated to plastic surgery patients.');


// =========================================================================
// 6. TEAM SECTION: FULL TRANSLATION TO DR. RICARDO & SUPPORT STAFF
// =========================================================================
const teamOldRegex = /<section data-team=""[\s\S]*?<\/section>/i;
const teamNewHTML = `<section data-team="" data-slider-wrap="" class="team">
  <div class="page-padding">
    <div class="container">
      <div class="wrap team__wrap">
        <div data-team="heading" class="heading team__heading">
          <div data-team="caption" class="caption team__caption">
            <div class="caption__dot"></div>
            <div class="text-b2--medium">Corpo Clínico</div>
          </div>
          <div class="team__title">
            <h2 data-team="title" class="h2-grotesk">
              <span class="team__title-span">Equipe cirúrgica dedicada</span> e comprometida com a sua <span class="h2-serif">segurança, acolhimento e bem-estar.</span>
            </h2>
          </div>
        </div>
        <div class="splide team__splide">
          <div class="splide__track team__track">
            <div class="splide__list team__list">

              <div class="splide__slide team__slide">
                <article class="team-card">
                  <div class="team-card__author">
                    <div class="team-card__author-name"><h3 data-team="author-name" class="text-p1"><span class="text-p1-serif">Dr.</span> <br/>Ricardo Andrade</h3></div>
                    <div data-team="author-job" class="text-b1--medium">Cirurgião Plástico Titular • CRM-SP 66.351 • RQE 14.201</div>
                  </div>
                  <div class="team-card__author-spec">
                    <div class="text-caption mob--14">(Especialidades Cirúrgicas)</div>
                    <div class="team-card__author-spec__row">
                      <div class="text-b2--medium">Rinoplastia Estruturada</div>
                      <div class="text-b2--medium">Prótese de Mama R24R</div>
                      <div class="text-b2--medium">Cirurgia Facial</div>
                    </div>
                  </div>
                  <div class="team-card__img-wrap">
                    <img src="assets/dr-ricardo-principal.jpg" loading="lazy" width="426" height="479" alt="Dr. Ricardo Andrade — Cirurgião Plástico" class="team-card__img"/>
                  </div>
                </article>
              </div>

              <div class="splide__slide team__slide">
                <article class="team-card">
                  <div class="team-card__author">
                    <div class="team-card__author-name"><h3 data-team="author-name" class="text-p1">Equipe Cirúrgica Hospitalar</h3></div>
                    <div data-team="author-job" class="text-b1--medium">Cirurgiões Assistentes Especializados</div>
                  </div>
                  <div class="team-card__author-spec">
                    <div class="text-caption mob--14">(Atuação)</div>
                    <div class="team-card__author-spec__row">
                      <div class="text-b2--medium">Assistência Intraoperatória</div>
                      <div class="text-b2--medium">Rigor de Assepsia</div>
                      <div class="text-b2--medium">Segurança Biológica</div>
                    </div>
                  </div>
                  <div class="team-card__img-wrap">
                    <img src="assets/centro-cirurgico.jpg" loading="lazy" width="426" height="479" alt="Equipe Cirúrgica Hospitalar" class="team-card__img"/>
                  </div>
                </article>
              </div>

              <div class="splide__slide team__slide">
                <article class="team-card">
                  <div class="team-card__author">
                    <div class="team-card__author-name"><h3 data-team="author-name" class="text-p1">Enfermagem &amp; Pós-Operatório R24R</h3></div>
                    <div data-team="author-job" class="text-b1--medium">Acompanhamento e Cuidados Contínuos</div>
                  </div>
                  <div class="team-card__author-spec">
                    <div class="text-caption mob--14">(Atuação)</div>
                    <div class="team-card__author-spec__row">
                      <div class="text-b2--medium">Protocolo R24R</div>
                      <div class="text-b2--medium">Curativos &amp; Malhas</div>
                      <div class="text-b2--medium">Suporte Telefônico 24h</div>
                    </div>
                  </div>
                  <div class="team-card__img-wrap">
                    <img src="assets/consulta-medica.jpg" loading="lazy" width="426" height="479" alt="Enfermagem Pós-Operatória" class="team-card__img"/>
                  </div>
                </article>
              </div>

              <div class="splide__slide team__slide">
                <article class="team-card">
                  <div class="team-card__author">
                    <div class="team-card__author-name"><h3 data-team="author-name" class="text-p1">Fisioterapia Dermatofuncional</h3></div>
                    <div data-team="author-job" class="text-b1--medium">Reabilitação Pós-Cirúrgica</div>
                  </div>
                  <div class="team-card__author-spec">
                    <div class="text-caption mob--14">(Atuação)</div>
                    <div class="team-card__author-spec__row">
                      <div class="text-b2--medium">Drenagem Linfática</div>
                      <div class="text-b2--medium">Taping Cirúrgico</div>
                      <div class="text-b2--medium">Prevenção de Fibroses</div>
                    </div>
                  </div>
                  <div class="team-card__img-wrap">
                    <img src="assets/clinica-foto-03.jpg" loading="lazy" width="426" height="479" alt="Fisioterapia Dermatofuncional" class="team-card__img"/>
                  </div>
                </article>
              </div>

              <div class="splide__slide team__slide">
                <article class="team-card">
                  <div class="team-card__author">
                    <div class="team-card__author-name"><h3 data-team="author-name" class="text-p1">Concierge &amp; Atendimento VIP</h3></div>
                    <div data-team="author-job" class="text-b1--medium">Gestão de Consultas &amp; Hospital</div>
                  </div>
                  <div class="team-card__author-spec">
                    <div class="text-caption mob--14">(Atuação)</div>
                    <div class="team-card__author-spec__row">
                      <div class="text-b2--medium">Agendamento Exclusivo</div>
                      <div class="text-b2--medium">Recepção no Jd. Chapadão</div>
                      <div class="text-b2--medium">Acolhimento Familiar</div>
                    </div>
                  </div>
                  <div class="team-card__img-wrap">
                    <img src="assets/clinica-foto-01.jpg" loading="lazy" width="426" height="479" alt="Concierge Dr. Ricardo Andrade" class="team-card__img"/>
                  </div>
                </article>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div id="team" class="anchor is-team"></div>
</section>`;

html = html.replace(teamOldRegex, teamNewHTML);
console.log('6. Team section translated to surgical staff.');


// =========================================================================
// 7. REMOVE OLD DUPLICATE DENTAL CTA SECTION
// =========================================================================
const oldDentalCTARegex = /<section data-cta="" class="cta">[\s\S]*?<\/section>/i;
if (oldDentalCTARegex.test(html)) {
  html = html.replace(oldDentalCTARegex, '');
  console.log('7. Removed old duplicate dental CTA section.');
}


// =========================================================================
// 8. BOOKING MODAL: 100% PORTUGUESE & PLASTIC SURGERY TREATMENTS
// =========================================================================
const bookingTreatmentsListRegex = /<div class="booking-treatments__list">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div data-tab-content="2"/i;
const surgicalModalTreatmentsHTML = `<div class="booking-treatments__list">
  <input id="treatment-rinoplastia" type="radio" name="treatment" required="" class="booking-treatments__input" value="rinoplastia" checked/>
  <label for="treatment-rinoplastia" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Rinoplastia Estruturada" src="assets/11_KE_After_Side_Pro.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Rinoplastia Estruturada</div>
  </label>

  <input id="treatment-protese-mama" type="radio" name="treatment" required="" class="booking-treatments__input" value="protese-mama"/>
  <label for="treatment-protese-mama" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Prótese de Mama R24R" src="assets/procedimento-mamoplastia.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Prótese de Mama R24R</div>
  </label>

  <input id="treatment-blefaroplastia" type="radio" name="treatment" required="" class="booking-treatments__input" value="blefaroplastia"/>
  <label for="treatment-blefaroplastia" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Blefaroplastia" src="assets/blefaroplastia-interna.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Blefaroplastia (Pálpebras)</div>
  </label>

  <input id="treatment-mastopexia" type="radio" name="treatment" required="" class="booking-treatments__input" value="mastopexia"/>
  <label for="treatment-mastopexia" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Mastopexia" src="assets/procedimento-mamas.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Mastopexia</div>
  </label>

  <input id="treatment-frontoplastia" type="radio" name="treatment" required="" class="booking-treatments__input" value="frontoplastia"/>
  <label for="treatment-frontoplastia" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Frontoplastia" src="assets/7_CR_Side_Profile_Af.png" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Frontoplastia &amp; Lifting</div>
  </label>

  <input id="treatment-abdominoplastia" type="radio" name="treatment" required="" class="booking-treatments__input" value="abdominoplastia"/>
  <label for="treatment-abdominoplastia" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Abdominoplastia" src="assets/contorno-corporal.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Abdominoplastia</div>
  </label>

  <input id="treatment-mini-lipo" type="radio" name="treatment" required="" class="booking-treatments__input" value="mini-lipo"/>
  <label for="treatment-mini-lipo" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Mini Lipo a Laser" src="assets/cirurgia-interna.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Mini Lipo a Laser</div>
  </label>

  <input id="treatment-harmonizacao" type="radio" name="treatment" required="" class="booking-treatments__input" value="harmonizacao"/>
  <label for="treatment-harmonizacao" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Harmonização Facial" src="assets/doutor-interna.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Harmonização Facial</div>
  </label>

  <input id="treatment-consulta" type="radio" name="treatment" required="" class="booking-treatments__input" value="consulta"/>
  <label for="treatment-consulta" data-modal-anim="card" class="booking-treatment-card">
    <div class="booking-treatment-card__icon-wrap">
      <img width="52" height="52" alt="Consulta Médica de Avaliação" src="assets/consulta-medica.jpg" style="object-fit:cover;border-radius:10px;" loading="lazy" class="booking-treatment-card__icon"/>
    </div>
    <div class="booking-treatment-card__label">Consulta de Avaliação</div>
  </label>
</div></div></div><div data-tab-content="2"`;

if (bookingTreatmentsListRegex.test(html)) {
  html = html.replace(bookingTreatmentsListRegex, surgicalModalTreatmentsHTML);
  console.log('8. Booking modal treatments replaced with surgical options.');
}


// =========================================================================
// 9. REMOVE TEXT-SHADOW GHOST DUPLICATES IN CSS & HEAD
// =========================================================================
html = html.replace(/\.text-btn\s*\{\s*text-shadow:\s*currentcolor\s*0px\s*1\.7rem\s*0px;?\s*\}/g, '.text-btn { text-shadow: none !important; }');
html = html.replace(/\.service-card__top-text\s*\{\s*text-shadow:\s*currentcolor\s*0px\s*1\.7rem\s*0px;?\s*\}/g, '.service-card__top-text { text-shadow: none !important; }');
html = html.replace(/\.nav-list__link\s*\{\s*text-shadow:\s*currentcolor\s*0px\s*1\.75rem\s*0px;?\s*\}/g, '.nav-list__link { text-shadow: none !important; }');
html = html.replace(/\.btn__text\s*\{\s*text-shadow:\s*currentcolor\s*0px\s*1\.7rem\s*0px;?\s*\}/g, '.btn__text { text-shadow: none !important; }');
html = html.replace(/\.footer__link\s*\{\s*text-shadow:\s*currentcolor\s*0px\s*1\.65rem\s*0px;?\s*\}/g, '.footer__link { text-shadow: none !important; }');

// =========================================================================
// 10. WRITE CHANGES TO BOTH CLONE AND PREVIA
// =========================================================================
fs.writeFileSync(clonePath, html, 'utf8');
fs.writeFileSync(previaPath, html, 'utf8');

console.log('All user feedback applied cleanly to both clone and previa!');
