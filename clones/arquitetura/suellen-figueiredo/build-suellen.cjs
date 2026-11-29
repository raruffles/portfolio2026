/**
 * build-suellen.cjs
 * Generates the production-ready clone for Suellen Figueiredo | Arquitetura
 * Based on clones/bcg-building-design/index.original.html
 */
const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '..', 'bcg-building-design', 'index.original.html');
const destPath = path.join(__dirname, 'index.html');

console.log('Reading source template from:', srcPath);
let html = fs.readFileSync(srcPath, 'utf8');

// 1. Meta / SEO / Head
html = html.replace(
  /<title>.*?<\/title>/,
  '<title>Suellen Figueiredo | Arquitetura de Alto Padrão em São Paulo</title>'
);

html = html.replace(
  /<meta content="Boutique building design studio in Gold Coast.*?name="description"\/>/,
  '<meta content="Escritório de arquitetura de alto padrão e design de interiores em São Paulo, liderado por Suellen Figueiredo. Mais de 20 anos transformando residências e espaços comerciais em experiências autorais únicas." name="description"/>'
);

// Schema.org JSON-LD
const schemaLd = `{
  "@context": "https://schema.org",
  "@type": "ArchitecturalService",
  "@id": "/#business",
  "name": "Suellen Figueiredo Arquitetura",
  "url": "https://suellenfigueiredo.com.br",
  "logo": "assets/images/logo-com-coroa.webp",
  "image": "assets/images/sala-de-jantar.webp",
  "description": "Escritório de arquitetura de alto padrão e interiores em São Paulo, especializado em residências luxuosas, espaços comerciais e clínicas, liderado pela arquiteta Suellen Figueiredo.",
  "email": "contato@suellenfigueiredo.com.br",
  "telephone": "+5511984512495",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "São Paulo",
    "addressRegion": "SP",
    "addressCountry": "BR"
  },
  "areaServed": [
    "São Paulo",
    "Alphaville",
    "Jardins",
    "Perdizes",
    "Morumbi",
    "Panamby",
    "Brasil"
  ],
  "founder": {
    "@type": "Person",
    "name": "Suellen Figueiredo",
    "jobTitle": "Arquiteta Titular & Diretora Criativa"
  },
  "sameAs": [
    "https://www.instagram.com/suellen_figueiredo/"
  ]
}`;

html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${schemaLd}\n</script>`);

// 2. Favicon & Apple Touch Icons
html = html.replace(/href="https:\/\/cdn\.prod\.website-files\.com\/[^"]+BCG%20Favicon\.png"/g, 'href="assets/images/logo-com-coroa.webp"');

// 3. Navbar Brand Logo & Location Time
// Replace SVG inside .nav-logo-el with Suellen Figueiredo crown and typography
const newNavLogo = `<div class="nav-logo-el" style="display:flex;align-items:center;gap:12px;">
  <div data-nav-logo="" class="suellen-brand-wrap" style="display:flex;align-items:center;gap:10px;">
    <img src="assets/images/logo-com-coroa.webp" alt="Suellen Figueiredo" style="height:32px;width:auto;object-fit:contain;filter:brightness(0) invert(1);" class="suellen-crown-mark" />
    <span class="suellen-brand-text" style="font-family: inherit; font-size: 0.95rem; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: currentColor; white-space: nowrap;">
      SUELLEN FIGUEIREDO <span style="opacity: 0.45; font-size: 0.78em; margin-left: 6px; letter-spacing: 0.22em; font-weight: 400;">ARQUITETURA</span>
    </span>
  </div>
</div>`;

html = html.replace(/<div class="nav-logo-el">[\s\S]*?<\/div><\/div><\/a>/, `${newNavLogo}</a>`);

// Timezone and city in navbar
html = html.replace(
  /<div class="text-size-tiny">Gold Coast, AU<\/div>/,
  '<div class="text-size-tiny">São Paulo, BR</div>'
);

// Navbar links (Desktop)
const newNavLinks = `<div class="navbar_menu">
  <div class="navbar-link-wrap is-none-desk"><a href="#inicio" data-link="" data-barba-prevent="true" aria-current="page" class="nav-link-el w-inline-block w--current"><div>Início</div></a></div>
  <div class="navbar-link-wrap"><a href="#sobre" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>O Escritório</div></a></div>
  <div class="navbar-link-wrap"><a href="#projetos" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>Projetos</div></a></div>
  <div class="navbar-link-wrap"><a href="#equipe" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>Equipe</div></a></div>
  <div class="navbar-link-wrap"><a href="#metodologia" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>Metodologia</div></a></div>
  <div class="navbar-link-wrap"><a href="#midia" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>Mídia</div></a></div>
</div>
<div class="contact-link-wrap"><div class="navbar-link-wrap"><a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto%20de%20arquitetura" target="_blank" data-link="" data-barba-prevent="true" class="nav-link-el w-inline-block"><div>Iniciar Projeto</div></a></div></div>`;

html = html.replace(/<div class="navbar_menu">[\s\S]*?<\/div><\/div><\/div><div data-menu="menu-button"/, `${newNavLinks}</div><div data-menu="menu-button"`);

// Mobile menu links
const newMobileLinks = `<div class="mobile-menu-links">
  <div class="navbar-link-wrap is-none-desk"><a href="#inicio" data-link="" data-barba-prevent="true" aria-current="page" class="nav-link-el mobile-link w-inline-block w--current"><div>Início</div></a></div>
  <div class="navbar-link-wrap"><a href="#sobre" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>O Escritório</div></a></div>
  <div class="navbar-link-wrap"><a href="#projetos" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>Projetos</div></a></div>
  <div class="navbar-link-wrap"><a href="#equipe" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>Equipe</div></a></div>
  <div class="navbar-link-wrap"><a href="#metodologia" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>Metodologia</div></a></div>
  <div class="navbar-link-wrap"><a href="#midia" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>Mídia &amp; Imprensa</div></a></div>
  <div class="contact-link-wrap"><div class="navbar-link-wrap"><a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto%20de%20arquitetura" target="_blank" data-link="" data-barba-prevent="true" class="nav-link-el mobile-link w-inline-block"><div>Falar no WhatsApp</div></a></div></div>
</div>`;

html = html.replace(/<div class="mobile-menu-links">[\s\S]*?<\/div><\/div><\/div><\/div><\/div><\/nav>/, `${newMobileLinks}</div></div></div></div></nav>`);

// 4. Hero Section
html = html.replace(
  /<h1 class="p-16-2">Building Designer Gold Coast<\/h1>/,
  '<h1 class="p-16-2" style="letter-spacing: 0.14em; text-transform: uppercase;">São Paulo • Alphaville • Jardins • Perdizes</h1>'
);

html = html.replace(
  /<h2 data-hero-split="" class="heading-style-h3">Designing beautiful homes that work as well as they look.<\/h2>/,
  '<h2 data-hero-split="" class="heading-style-h3">Arquitetura autoral, sofisticada e executável. Mais de 20 anos transformando espaços em experiências.</h2>'
);

html = html.replace(
  /<div class="hero-home-bg"><img src="assets\/image_1\.webp" loading="lazy" width="2000" alt="[^"]*" class="image-cover top-align"\/>/,
  '<div class="hero-home-bg"><img src="assets/images/sala-de-jantar.webp" loading="lazy" width="2000" alt="Sala de Jantar Contemporânea de Alto Padrão assinada por Suellen Figueiredo" class="image-cover top-align"/>'
);

// Assign id="inicio" to hero section
html = html.replace(/<section class="section is-relative">/, '<section id="inicio" class="section is-relative">');

// 5. Horizontal Sticky Section (Section 2)
html = html.replace(
  /<div class="betf-left-topper"><h2 class="text-size-tiny">Our Studio<\/h2><div class="text-size-tiny">BCG<\/div><\/div>/,
  '<div class="betf-left-topper"><h2 class="text-size-tiny">O Ateliê de Arquitetura</h2><div class="text-size-tiny">SUELLEN FIGUEIREDO</div></div>'
);

html = html.replace(
  /<h2 role="text" class="heading-style-h3">Every considered home begins with a considered approach to design.<\/h2>/,
  '<h2 role="text" class="heading-style-h3">Cada projeto nasce da harmonia precisa entre estética refinada, funcionalidade e rigor executivo.</h2>'
);

html = html.replace(
  /<div class="horiz_row-card is-center"><img src="assets\/image_2\.avif" loading="lazy" alt="[^"]*" class="image-cover"\/>/,
  '<div class="horiz_row-card is-center"><img src="assets/images/Alphaville-Mari-1.webp" loading="lazy" alt="Residencial Alphaville por Suellen Figueiredo" class="image-cover"/>'
);

html = html.replace(
  /<div role="text" data-horiz-split="" class="text-size-regular is-alighn-center-tab">The difference between an exceptional design and an exceptional home is everything that happens between concept and completion\. BCG exists to close that gap, guiding every stage personally so the home that is envisioned is the home that gets built\.<\/div>/,
  '<div role="text" data-horiz-split="" class="text-size-regular is-alighn-center-tab">A diferença entre um projeto no papel e uma obra impecável reside no rigor do detalhamento e no acompanhamento minucioso de cada fase. Suellen Figueiredo alia mais de duas décadas de vivência técnica em canteiro de obras à sensibilidade do design contemporâneo brasileiro, assegurando que o que foi sonhado seja executado com perfeição.</div>'
);

// 6. About Section (Section 3 - Brown)
html = html.replace(/<section class="section-brown">/, '<section id="sobre" class="section-brown">');

html = html.replace(
  /<div class="description-img"><img src="assets\/image_3\.webp" loading="lazy" alt="[^"]*" class="image-cover"\/>/,
  '<div class="description-img"><img src="assets/images/suellen-morena.webp" loading="lazy" alt="Arquiteta Suellen Figueiredo" class="image-cover"/>'
);

const newAboutBio = `<p role="text" data-split="" class="text-size-regular">Com mais de 20 anos de atuação contínua no mercado paulistano, Suellen Figueiredo lidera um ateliê de arquitetura e design de interiores que une sofisticação atemporal, inovação espacial e viabilidade construtiva irretocável.<br/><br/>De residências exclusivas em Alphaville, Tamboré e Jardins a projetos comerciais consagrados internacionalmente — como a premiada pizzaria La Braciera Morumbi — cada obra é concebida a partir da rotina viva de quem habita e materializada com rigor técnico absoluto do primeiro traço à entrega das chaves.</p><div data-el=""><a href="#equipe" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="base" class="button-link w-inline-block"><div class="button-text-wrap"><div class="button-text">Conheça Nossa Equipe</div><div class="button-text y-100">Conheça Nossa Equipe</div></div><div class="animate-hover-line-container"><div class="animate-hover-line _1"></div><div class="animate-hover-line _2"></div></div><div class="arrow-container"><div class="arrow w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div><div class="arrow y-100 w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div></div></a></div>`;

html = html.replace(/<div class="description-content"><p role="text" data-split="" class="text-size-regular">BCG is a boutique[\s\S]*?<\/div><\/div><\/div><div id="w-node-_33a825c3-81c8-3b10-0d5d-609fba4ec7d0-3ac774a5"/, `<div class="description-content">${newAboutBio}</div></div><div id="w-node-_33a825c3-81c8-3b10-0d5d-609fba4ec7d0-3ac774a5"`);

// Replace the large BCG monogram with custom luxury SF watermark logo
const sfWatermarkSvg = `<div class="icon-embeds w-embed" style="opacity: 0.18; display: flex; align-items: center; justify-content: center; width: 100%; height: 100%;">
  <svg viewBox="0 0 600 200" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="50%" y="45%" text-anchor="middle" dominant-baseline="middle" font-family="'Neue Haas Grotesk', sans-serif" font-weight="300" font-size="72" letter-spacing="0.25em" fill="#f5f3ef">SUELLEN FIGUEIREDO</text>
    <text x="50%" y="75%" text-anchor="middle" dominant-baseline="middle" font-family="'Neue Haas Grotesk', sans-serif" font-weight="400" font-size="28" letter-spacing="0.45em" fill="#f5f3ef">ARQUITETURA &amp; INTERIORES</text>
  </svg>
</div>`;

html = html.replace(/<div class="icon-embeds w-embed"><svg width="100%" viewBox="0 0 882 294"[\s\S]*?<\/defs><\/svg><\/div>/, sfWatermarkSvg);

// 7. Inject Equipe Section (The Team from https://suellenfigueiredo.com.br/equipe/)
// Placed right after Section 3 (About / Brown)
const equipeSectionHtml = `
<!-- SEÇÃO EQUIPE - SUELLEN FIGUEIREDO -->
<section id="equipe" class="section-brown is-team" style="border-top: 1px solid rgba(245, 243, 239, 0.12); padding-top: clamp(60px, 8vw, 120px); padding-bottom: clamp(60px, 8vw, 120px);">
  <div class="padding-global">
    <div class="container-general">
      <div style="display: flex; flex-direction: column; gap: clamp(32px, 5vw, 64px);">
        
        <!-- Header da Seção Equipe -->
        <div style="display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; align-items: baseline;">
          <div style="grid-column: span 12;">
            <p class="text-size-tiny" style="letter-spacing: 0.25em; text-transform: uppercase; opacity: 0.6; margin-bottom: 12px;">Equipe Multidisciplinar • Ateliê São Paulo</p>
            <h2 class="heading-style-h3" style="max-width: 900px; color: #f5f3ef; font-weight: 400; line-height: 1.25;">
              Talento, sensibilidade estética e rigor executivo reunidos em cada detalhe de projeto.
            </h2>
          </div>
        </div>

        <!-- Grid de 4 Membros da Equipe -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: clamp(24px, 3vw, 40px);">
          
          <!-- Suellen Figueiredo -->
          <div class="team-card" style="display: flex; flex-direction: column; gap: 18px;">
            <div style="position: relative; aspect-ratio: 4/5; overflow: hidden; background: #26211e;">
              <img src="assets/images/Suellen-Figueiredo.webp" loading="lazy" alt="Suellen Figueiredo - Arquiteta Titular" class="image-cover" style="transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); width: 100%; height: 100%; object-fit: cover;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Fundadora &amp; Diretora Geral</p>
              <h3 class="text-size-regular" style="font-size: 1.25rem; font-weight: 500; color: #f5f3ef; margin-bottom: 8px;">Suellen Figueiredo</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Arquiteta e Urbanista (CAU/SP) com mais de 20 anos de vivência ininterrupta em projetos de alto padrão e acompanhamento técnico diário em canteiro de obras.</p>
            </div>
          </div>

          <!-- Victoria -->
          <div class="team-card" style="display: flex; flex-direction: column; gap: 18px;">
            <div style="position: relative; aspect-ratio: 4/5; overflow: hidden; background: #26211e;">
              <img src="assets/images/victoria.webp" loading="lazy" alt="Victoria - Coordenadora de Projetos" class="image-cover" style="transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); width: 100%; height: 100%; object-fit: cover;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Coordenação Executiva</p>
              <h3 class="text-size-regular" style="font-size: 1.25rem; font-weight: 500; color: #f5f3ef; margin-bottom: 8px;">Victoria</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Responsável pela coordenação multidisciplinar de projetos, compatibilização com engenharias estrutural e predial, e interlocução técnica direta com clientes.</p>
            </div>
          </div>

          <!-- Hellen -->
          <div class="team-card" style="display: flex; flex-direction: column; gap: 18px;">
            <div style="position: relative; aspect-ratio: 4/5; overflow: hidden; background: #26211e;">
              <img src="assets/images/hellen.webp" loading="lazy" alt="Hellen - Arquiteta de Criação & 3D" class="image-cover" style="transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); width: 100%; height: 100%; object-fit: cover;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Criação &amp; Modelagem 3D</p>
              <h3 class="text-size-regular" style="font-size: 1.25rem; font-weight: 500; color: #f5f3ef; margin-bottom: 8px;">Hellen</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Especialista em visualização espacial imersiva e modelagem fotorrealista, antecipando a iluminação natural, texturas e volumetria exatas de cada ambiente.</p>
            </div>
          </div>

          <!-- Sarah -->
          <div class="team-card" style="display: flex; flex-direction: column; gap: 18px;">
            <div style="position: relative; aspect-ratio: 4/5; overflow: hidden; background: #26211e;">
              <img src="assets/images/sarah.webp" loading="lazy" alt="Sarah - Detalhamento Executivo" class="image-cover" style="transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); width: 100%; height: 100%; object-fit: cover;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Detalhamento Técnico</p>
              <h3 class="text-size-regular" style="font-size: 1.25rem; font-weight: 500; color: #f5f3ef; margin-bottom: 8px;">Sarah</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Lidera o desenvolvimento minucioso das pranchas executivas de marcenaria, paginação de revestimentos nobres, marmoraria e especificações técnicas.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</section>
`;

// Insert the equipe section right after </section> of section-brown
html = html.replace(/(<section id="sobre" class="section-brown">[\s\S]*?<\/section>)/, `$1\n${equipeSectionHtml}`);

// 8. Featured Works Section (Section 4 - Beige)
html = html.replace(/<section data-navbar-dark="true" class="section-beidge is-relative">/, '<section id="projetos" data-navbar-dark="true" class="section-beidge is-relative">');

html = html.replace(
  /<div class="featured-label"><h2 class="text-size-regular">Featured Works<\/h2><\/div>/,
  '<div class="featured-label"><h2 class="text-size-regular">Projetos Selecionados</h2></div>'
);

// Define 6 authentic projects from Suellen Figueiredo's portfolio
const suellenProjects = [
  {
    num: '01',
    title: 'Residencial Alphaville (Casa Mari)',
    category: 'Residencial de Alto Padrão',
    img: 'assets/images/Alphaville-Mari-1.webp',
    alt: 'Casa Mari em Alphaville com living integrado e piscina'
  },
  {
    num: '02',
    title: 'La Braciera Morumbi',
    category: 'Comercial & Gastronomia',
    img: 'assets/images/comercial-1-1.webp',
    alt: 'La Braciera Morumbi por Suellen Figueiredo'
  },
  {
    num: '03',
    title: 'Apartamento SK Itaim Bibi',
    category: 'Interiores & Luxo',
    img: 'assets/images/Itaim-2.webp',
    alt: 'Apartamento de Alto Padrão no Itaim Bibi'
  },
  {
    num: '04',
    title: 'Cobertura Duo Morumbi',
    category: 'Cobertura Residencial',
    img: 'assets/images/Duo-Morumbi-1.webp',
    alt: 'Cobertura Duplex Duo Morumbi'
  },
  {
    num: '05',
    title: 'Residencial Grand Panamby',
    category: 'Design de Interiores',
    img: 'assets/images/Grand-Panamby-1.webp',
    alt: 'Projeto Grand Panamby em São Paulo'
  },
  {
    num: '06',
    title: 'Spa & Wellness Cambuí',
    category: 'Clínica & Bem-Estar',
    img: 'assets/images/spa-1.webp',
    alt: 'Spa Cambuí e Azahar por Suellen Figueiredo'
  }
];

// Build the 6 project items matching exact Webflow collection DOM structure
let projectItemsHtml = suellenProjects.map(p => `
<div role="listitem" class="featured-items w-dyn-item">
  <div class="featured-image-wrap">
    <div class="featured-image">
      <img src="${p.img}" loading="lazy" alt="${p.alt}" class="image-cover"/>
    </div>
  </div>
  <div class="featured-grid">
    <div class="site-grid">
      <div class="featured-text">
        <div featured-numbered="" class="text-size-regular">${p.num}</div>
      </div>
      <div id="w-node-_1edc6db0-03d4-9ab7-a2d5-7a6b25c4bbf0-3ac774a5" class="featured-text">
        <div class="text-size-regular">${p.title}</div>
      </div>
      <div id="w-node-a6d03eed-a6cc-8a16-7fe4-6abfefa27164-3ac774a5" class="featured-text">
        <div class="text-size-regular opac-40 w-dyn-bind-empty"></div>
        <div class="text-size-regular">${p.category}</div>
      </div>
    </div>
    <div class="featured-divider"></div>
    <div class="featured-divider-active"></div>
    <a aria-label="Falar sobre este projeto" href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostei%20muito%20do%20projeto%20${encodeURIComponent(p.title)}%20e%20gostaria%20de%20conversar" target="_blank" data-barba-prevent="true" class="featured-link w-inline-block"></a>
  </div>
</div>
`).join('\n');

html = html.replace(
  /<div role="list" class="featured-list w-dyn-items">[\s\S]*?<\/div><\/div><\/div><\/div><\/div><div class="featured-spacer-tab">/,
  `<div role="list" class="featured-list w-dyn-items">${projectItemsHtml}</div></div></div></div></div><div class="featured-spacer-tab">`
);

// 9. Approach Section (Section 5 - Metodologia)
html = html.replace(/<section data-navbar-dark="true" class="section_approach">/, '<section id="metodologia" data-navbar-dark="true" class="section_approach">');

html = html.replace(
  /<h2 role="text" data-split="" class="heading-style-h3">Thoughtful home design requires everyone working from the same page\.<\/h2>/,
  '<h2 role="text" data-split="" class="heading-style-h3">Do diagnóstico inicial ao canteiro de obras: rigor técnico e sensibilidade em cada detalhe.</h2>'
);

html = html.replace(
  /<div id="w-node-c5e11e0a-424c-d9f2-2664-08cc94308dbb-3ac774a5" class="approach-img"><img src="assets\/image_10\.webp" loading="lazy" width="1063" alt="[^"]*" class="image-cover"\/>/,
  '<div id="w-node-c5e11e0a-424c-d9f2-2664-08cc94308dbb-3ac774a5" class="approach-img"><img src="assets/images/cozinha-suellen.webp" loading="lazy" width="1063" alt="Cozinha de Alto Padrão projetada por Suellen Figueiredo" class="image-cover"/>'
);

html = html.replace(
  /<h3 data-split="" class="text-size-regular">Our Approach<\/h3>/,
  '<h3 data-split="" class="text-size-regular">Metodologia Exclusiva em 4 Etapas</h3>'
);

const newApproachText = `<p role="text" data-split="" class="text-size-regular">
  Criar uma arquitetura duradoura exige muito mais que desenhos conceituais — exige alinhamento absoluto entre arquitetura, engenharia estrutural, marcenaria e fornecedores de acabamento.<br/><br/>
  Nosso método de trabalho organiza cada fase de forma transparente: 
  <strong>1. Diagnóstico &amp; Imersão</strong> na rotina do cliente; 
  <strong>2. Estudo Preliminar &amp; 3D Fotorrealista</strong> de alta fidelidade; 
  <strong>3. Projeto Executivo Detalhado</strong> com mais de 60 pranchas técnicas; e 
  <strong>4. Gestão e Supervisão de Canteiro</strong> para assegurar zero desperdício e entrega no prazo acordado.
</p>
<div data-el="">
  <a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20entender%20mais%20sobre%20a%20metodologia%20de%20projeto" target="_blank" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="brown" class="button-link w-variant-008db1c5-1136-09cf-ea78-882642becaee w-inline-block">
    <div class="button-text-wrap">
      <div class="button-text">Agendar Diagnóstico Técnico</div>
      <div class="button-text y-100">Agendar Diagnóstico Técnico</div>
    </div>
    <div class="animate-hover-line-container">
      <div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _1"></div>
      <div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _2"></div>
    </div>
    <div class="arrow-container">
      <div class="arrow w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div>
      <div class="arrow y-100 w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div>
    </div>
  </a>
</div>`;

html = html.replace(
  /<p role="text" data-split="" class="text-size-regular">Designing an enduring home is only half the job[\s\S]*?<\/div><\/div><\/div><\/div><\/div><\/div><\/div><div data-wf--spacer--variant="bse"/,
  `${newApproachText}</div></div></div></div></div></div></div><div data-wf--spacer--variant="bse"`
);

// 10. Inject Seção Mídia & Responsabilidade Social
const midiaSectionHtml = `
<!-- SEÇÃO MÍDIA E RESPONSABILIDADE SOCIAL -->
<section id="midia" data-navbar-dark="true" class="section-beidge" style="padding-top: clamp(60px, 8vw, 110px); padding-bottom: clamp(60px, 8vw, 110px); border-top: 1px solid rgba(44, 38, 34, 0.08); background: #f5f3ef;">
  <div class="padding-global">
    <div class="container-general">
      <div style="display: flex; flex-direction: column; gap: clamp(32px, 5vw, 60px);">
        
        <!-- Header Mídia -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 20px;">
          <div>
            <p class="text-size-tiny" style="letter-spacing: 0.25em; text-transform: uppercase; opacity: 0.5; margin-bottom: 8px;">Reconhecimento &amp; Imprensa</p>
            <h2 class="heading-style-h3" style="font-weight: 400; color: #231f1d;">Publicações &amp; Parcerias que Inspiram</h2>
          </div>
          <div style="font-family: inherit; font-size: 0.9rem; opacity: 0.65; max-width: 380px;">
            Destaques editoriais nas principais revistas do país e compromisso social ativo em oficinas comunitárias.
          </div>
        </div>

        <!-- Press Badges -->
        <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; padding: 24px 0; border-top: 1px solid rgba(44, 38, 34, 0.12); border-bottom: 1px solid rgba(44, 38, 34, 0.12);">
          <div style="font-family: 'Neue Haas Grotesk', sans-serif; font-size: 1.4rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #3d3531;">CASA VOGUE</div>
          <div style="font-family: 'Neue Haas Grotesk', sans-serif; font-size: 1.3rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #5a504a;">REVISTA KAZA</div>
          <div style="font-family: 'Neue Haas Grotesk', sans-serif; font-size: 1.3rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #5a504a;">CASA E JARDIM</div>
          <div style="font-family: 'Neue Haas Grotesk', sans-serif; font-size: 1.2rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #5a504a;">GALERIA DA ARQUITETURA</div>
          <div style="font-family: 'Neue Haas Grotesk', sans-serif; font-size: 1.2rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #5a504a;">MY HOUSE IDEA</div>
        </div>

        <!-- 3 Cards: 1 Casa Vogue Press + 2 Social Actions -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: clamp(24px, 3vw, 40px);">
          
          <!-- Card 1: Casa Vogue -->
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="position: relative; aspect-ratio: 16/10; overflow: hidden; background: #e8e4de;">
              <img src="assets/images/VOGUE-1-576x1024.webp" loading="lazy" alt="Projeto Suellen Figueiredo na Casa Vogue" class="image-cover" style="width: 100%; height: 100%; object-fit: cover; object-position: top center;"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Casa Vogue Brasil • Destaque Editorial</p>
              <h3 class="text-size-regular" style="font-weight: 500; margin-bottom: 6px;">Espaços que Contam Histórias</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Projetos com soluções autorais de integração entre living, gastronomia e paisagismo evidenciados pela maior autoridade de design do Brasil.</p>
            </div>
          </div>

          <!-- Card 2: Clube de Aventureiros -->
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="position: relative; aspect-ratio: 16/10; overflow: hidden; background: #e8e4de;">
              <img src="assets/images/clube-de-aventureiros-1024x807.webp" loading="lazy" alt="Oficinas de cerâmica Clube de Aventureiros" class="image-cover" style="width: 100%; height: 100%; object-fit: cover;"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Iniciativa Social • Oficinas Criativas</p>
              <h3 class="text-size-regular" style="font-weight: 500; margin-bottom: 6px;">Clube de Aventureiros</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Oficinas práticas de modelagem em cerâmica italiana e expressão tridimensional para crianças e jovens, despertando a paixão pela arquitetura.</p>
            </div>
          </div>

          <!-- Card 3: ONG Abrinsa -->
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="position: relative; aspect-ratio: 16/10; overflow: hidden; background: #e8e4de;">
              <img src="assets/images/Ong-Abrinsa-1024x807.webp" loading="lazy" alt="ONG Abrinsa - Parceria Social" class="image-cover" style="width: 100%; height: 100%; object-fit: cover;"/>
            </div>
            <div>
              <p class="text-size-tiny" style="letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.5; margin-bottom: 4px;">Apoio Comunitário • Responsabilidade</p>
              <h3 class="text-size-regular" style="font-weight: 500; margin-bottom: 6px;">ONG Abrinsa</h3>
              <p class="text-size-tiny" style="opacity: 0.75; line-height: 1.6;">Parceria e apoio institucional a reformas essenciais e melhorias de habitabilidade e acolhimento em entidades assistenciais paulistas.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</section>
`;

// Insert Mídia section right after </section> of section_approach
html = html.replace(/(<section id="metodologia" data-navbar-dark="true" class="section_approach">[\s\S]*?<\/section>)/, `$1\n${midiaSectionHtml}`);

// 11. Testimonials Section (Section 6 - Words)
html = html.replace(/<section data-navbar-dark="true" class="section_words">/, '<section id="depoimentos" data-navbar-dark="true" class="section_words">');

html = html.replace(/<h2 class="text-size-regular">Client Words<\/h2>/g, '<h2 class="text-size-regular">Depoimentos &amp; Reconhecimento</h2>');

// Replace Slide 1 (Residencial Alphaville)
const slide1Html = `<div role="listitem" class="words-items w-dyn-item"><div class="site-grid is-flex-mob"><div id="w-node-_75db99c6-0716-cf52-8fca-4dc17fb8006a-3ac774a5" class="words-project"><div class="words-block-limit is-full-height"><div class="words-thumbnail"><img src="assets/images/Alphaville-Mari-2.webp" loading="lazy" alt="Residencial Alphaville" class="image-cover"/></div></div></div><div id="w-node-d76e4c58-d695-ac03-9731-251294f9df23-3ac774a5" class="words-testi-block"><h2 class="text-size-regular">Depoimentos de Clientes</h2><div class="words-testi-content"><div class="text-size-regular w-richtext"><p>A Suellen e toda a sua equipe transformaram a nossa experiência de construir do zero. A integração entre o living com pé-direito duplo, a área gourmet e o paisagismo da piscina ficou absolutamente impecável. Além disso, o acompanhamento rigoroso e frequente no canteiro de obras nos deu uma segurança e tranquilidade que jamais imaginamos ter em uma construção desse porte. Recomendo de olhos fechados.</p></div><div class="words-source"><p class="text-size-regular">Mariana &amp; Carlos S.</p><p class="text-size-regular opac-40">Residencial Alphaville, SP</p></div></div></div><div id="w-node-_6da7057f-6c6d-9b5e-7a9b-630f3030e91a-3ac774a5" class="words-block-limit is-small"><a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto%20residencial" target="_blank" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="brown" class="button-link w-variant-008db1c5-1136-09cf-ea78-882642becaee w-inline-block"><div class="button-text-wrap"><div class="button-text">Falar com a Arquiteta</div><div class="button-text y-100">Falar com a Arquiteta</div></div><div class="animate-hover-line-container"><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _1"></div><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _2"></div></div><div class="arrow-container"><div class="arrow w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div><div class="arrow y-100 w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div></div></a></div><div id="w-node-_45682f81-68f1-3bd2-1941-d5357b25f6d0-3ac774a5" class="words-big-img"><img src="assets/images/Alphaville-Mari-3.webp" loading="lazy" alt="Área Gourmet e Piscina Alphaville" class="image-cover"/></div></div></div>`;

// Replace Slide 2 (La Braciera Morumbi)
const slide2Html = `<div role="listitem" class="words-items w-dyn-item"><div class="site-grid is-flex-mob"><div id="w-node-_75db99c6-0716-cf52-8fca-4dc17fb8006a-3ac774a5" class="words-project"><div class="words-block-limit is-full-height"><div class="words-thumbnail"><img src="assets/images/comercial-2-1.webp" loading="lazy" alt="La Braciera Morumbi" class="image-cover"/></div></div></div><div id="w-node-d76e4c58-d695-ac03-9731-251294f9df23-3ac774a5" class="words-testi-block"><h2 class="text-size-regular">Depoimentos de Clientes</h2><div class="words-testi-content"><div class="text-size-regular w-richtext"><p>O desafio arquitetônico para a unidade La Braciera no Morumbi era criar uma atmosfera marcante, sofisticada e aconchegante, aliada a fluxos rigorosos de alta gastronomia e adega cênica. A Suellen equilibrou estética e operação com genialidade. O espaço tornou-se um dos mais comentados e fotografados de São Paulo.</p></div><div class="words-source"><p class="text-size-regular">Diretoria Executiva</p><p class="text-size-regular opac-40">La Braciera Pizza Napoletana, Morumbi</p></div></div></div><div id="w-node-_6da7057f-6c6d-9b5e-7a9b-630f3030e91a-3ac774a5" class="words-block-limit is-small"><a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto%20comercial" target="_blank" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="brown" class="button-link w-variant-008db1c5-1136-09cf-ea78-882642becaee w-inline-block"><div class="button-text-wrap"><div class="button-text">Falar com a Arquiteta</div><div class="button-text y-100">Falar com a Arquiteta</div></div><div class="animate-hover-line-container"><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _1"></div><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _2"></div></div><div class="arrow-container"><div class="arrow w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div><div class="arrow y-100 w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div></div></a></div><div id="w-node-_45682f81-68f1-3bd2-1941-d5357b25f6d0-3ac774a5" class="words-big-img"><img src="assets/images/comercial-3-1.webp" loading="lazy" alt="Salão Nobre La Braciera Morumbi" class="image-cover"/></div></div></div>`;

// Replace Slide 3 (Cobertura Duo Morumbi)
const slide3Html = `<div role="listitem" class="words-items w-dyn-item"><div class="site-grid is-flex-mob"><div id="w-node-_75db99c6-0716-cf52-8fca-4dc17fb8006a-3ac774a5" class="words-project"><div class="words-block-limit is-full-height"><div class="words-thumbnail"><img src="assets/images/Duo-Morumbi-2.webp" loading="lazy" alt="Cobertura Duo Morumbi" class="image-cover"/></div></div></div><div id="w-node-d76e4c58-d695-ac03-9731-251294f9df23-3ac774a5" class="words-testi-block"><h2 class="text-size-regular">Depoimentos de Clientes</h2><div class="words-testi-content"><div class="text-size-regular w-richtext"><p>A precisão milimétrica com que o escritório detalhou a marcenaria e a paginação de pedras da nossa cobertura foi fora de série. Nenhuma tomada ou ponto de luz foi improvisado; o projeto executivo orientou a marcenaria e os empreiteiros com clareza germânica. É um trabalho de mestre.</p></div><div class="words-source"><p class="text-size-regular">Família Teitelbaum</p><p class="text-size-regular opac-40">Cobertura Duo Morumbi, SP</p></div></div></div><div id="w-node-_6da7057f-6c6d-9b5e-7a9b-630f3030e91a-3ac774a5" class="words-block-limit is-small"><a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20projeto%20de%20interiores" target="_blank" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="brown" class="button-link w-variant-008db1c5-1136-09cf-ea78-882642becaee w-inline-block"><div class="button-text-wrap"><div class="button-text">Falar com a Arquiteta</div><div class="button-text y-100">Falar com a Arquiteta</div></div><div class="animate-hover-line-container"><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _1"></div><div class="animate-hover-line w-variant-008db1c5-1136-09cf-ea78-882642becaee _2"></div></div><div class="arrow-container"><div class="arrow w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div><div class="arrow y-100 w-embed"><svg width="100%" height="100%" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5447 0L10.7619 0.766191L14.9117 4.95H0V6.05H14.9117L10.7733 10.2223L11.5447 11C13.5419 8.98645 15.0885 7.4272 17 5.5L11.5447 0Z" fill="currentColor"/></svg></div></div></a></div><div id="w-node-_45682f81-68f1-3bd2-1941-d5357b25f6d0-3ac774a5" class="words-big-img"><img src="assets/images/Duo-Morumbi-3.webp" loading="lazy" alt="Living Duo Morumbi" class="image-cover"/></div></div></div>`;

html = html.replace(
  /<div role="list" class="words-list w-dyn-items">[\s\S]*?<\/div><\/div><div class="words-navigation">/,
  `<div role="list" class="words-list w-dyn-items">${slide1Html}${slide2Html}${slide3Html}</div></div><div class="words-navigation">`
);

// 12. Footer Section
html = html.replace(/<footer id="w-node-cd50c325-c607-fb29-48f4-1b9a966a37a0-966a37a0" class="section_footer">/, '<footer id="contato" class="section_footer">');

// Social links in footer
const newFooterSocials = `<div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf7750f9-966a37a0" class="footer-blocks right-align-mob">
  <a data-link="" aria-label="Instagram Suellen Figueiredo" href="https://www.instagram.com/suellen_figueiredo/" target="_blank" data-barba-prevent="true" class="footer-links w-inline-block"><p class="text-size-regular-rem">Instagram</p></a>
  <a data-link="" aria-label="WhatsApp" href="https://wa.me/5511984512495" target="_blank" data-barba-prevent="true" class="footer-links w-inline-block"><p class="text-size-regular-rem">WhatsApp</p></a>
  <a data-link="" aria-label="Site Oficial" href="https://suellenfigueiredo.com.br" target="_blank" data-barba-prevent="true" class="footer-links w-inline-block"><p class="text-size-regular-rem">Site Oficial</p></a>
</div>`;

html = html.replace(/<div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf7750f9-966a37a0" class="footer-blocks right-align-mob">[\s\S]*?<\/div><div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0"/, `${newFooterSocials}<div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0"`);

// Contact numbers in footer
const newFooterContact = `<div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0" class="footer-blocks">
  <a data-link="" aria-label="telefone" href="tel:+5511984512495" data-barba-prevent="true" class="footer-links w-inline-block"><p class="text-size-regular-rem">(11) 98451-2495</p></a>
  <a data-link="" aria-label="emails contato@suellenfigueiredo.com.br" href="mailto:contato@suellenfigueiredo.com.br" data-barba-prevent="true" class="footer-links w-inline-block"><p class="text-size-regular-rem">contato@suellenfigueiredo.com.br</p></a>
</div>`;

html = html.replace(/<div data-link-wrap="" id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf775106-966a37a0" class="footer-blocks">[\s\S]*?<\/div><div id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf77510d-966a37a0"/, `${newFooterContact}<div id="w-node-a1d2eda9-629d-e00b-cd7c-da86bf77510d-966a37a0"`);

// Footer CTA heading and button
html = html.replace(
  /<h2 class="heading-style-h3-rem is-small">Tell us about your project<\/h2>/,
  '<h2 class="heading-style-h3-rem is-small">Vamos planejar o seu próximo projeto?</h2>'
);

html = html.replace(
  /<div sym-bind="[^"]*" class="button-text">Enquire about your project here<\/div><div class="button-text y-100">Enquire about your project here<\/div>/,
  '<div class="button-text">Conversar no WhatsApp</div><div class="button-text y-100">Conversar no WhatsApp</div>'
);

html = html.replace(
  /<a href="\/project-enquiry" data-project-transition="" data="hover" data-wf--button--variant="brown"/,
  '<a href="https://wa.me/5511984512495?text=Ol%C3%A1%20Suellen%2C%20gostaria%20de%20conversar%20sobre%20um%20novo%20projeto%20de%20arquitetura" target="_blank" data-barba-prevent="true" data-project-transition="" data="hover" data-wf--button--variant="brown"'
);

// Footer bottom navigation links
const newFooterNav = `<div data-link-wrap="" class="footer-blocks">
  <a data-link="" data-barba-prevent="true" href="#inicio" aria-current="page" class="footer-links w-inline-block"><p class="text-size-regular">Início</p></a>
  <a data-link="" data-barba-prevent="true" href="#sobre" class="footer-links w-inline-block"><p class="text-size-regular">O Escritório</p></a>
  <a data-link="" data-barba-prevent="true" href="#projetos" class="footer-links w-inline-block"><p class="text-size-regular">Projetos</p></a>
  <a data-link="" data-barba-prevent="true" href="#equipe" class="footer-links w-inline-block"><p class="text-size-regular">Equipe</p></a>
  <a data-link="" data-barba-prevent="true" href="#metodologia" class="footer-links w-inline-block"><p class="text-size-regular">Metodologia</p></a>
  <a data-link="" data-barba-prevent="true" href="#midia" class="footer-links w-inline-block"><p class="text-size-regular">Mídia</p></a>
  <a data-link="" data-barba-prevent="true" href="#contato" class="footer-links w-inline-block"><p class="text-size-regular">Contato</p></a>
</div>
<p class="text-size-regular">São Paulo, SP • Perdizes • Jardins • Alphaville</p>`;

html = html.replace(
  /<div data-link-wrap="" class="footer-blocks"><a data-link="" href="\/" aria-current="page" class="footer-links w-inline-block w--current"><p class="text-size-regular">Home<\/p>[\s\S]*?<p class="text-size-regular">Gold Coast, QLD<\/p>/,
  newFooterNav
);

// 2026 Copyright and Raphael de Oliveira Lima credits (Mandatory User Rule)
const newCopyrightHtml = `<div class="footer-bottom-end">
  <p class="text-size-tiny">© 2026 Suellen Figueiredo Arquitetura. Todos os direitos reservados.</p>
  <a href="../../index.html" class="footer-link w-inline-block" style="text-decoration: none; opacity: 0.85;">
    <p class="text-size-tiny" style="letter-spacing: 0.05em;">Desenvolvido com maestria por <span style="text-decoration: underline; font-weight: 500; color: inherit;">Raphael de Oliveira Lima</span></p>
  </a>
</div>`;

html = html.replace(
  /<div class="footer-bottom-end"><p class="text-size-tiny">All Rights Reserved @ BCG Building Design<\/p><a href="https:\/\/www\.ubloomdigital\.com\.au\/" target="_blank" class="footer-link w-inline-block"><p class="text-size-tiny">Website by uBloom<\/p><\/a><\/div>/,
  newCopyrightHtml
);

// 13. Update Clock Timezone in Script to America/Sao_Paulo
html = html.replace(
  /timeZone:\s*'Australia\/Brisbane'/g,
  "timeZone: 'America/Sao_Paulo'"
);

// 14. Adjust Barba init to avoid intercepting anchor links & single-page navigation
html = html.replace(
  /prevent:\s*function\s*\(data\)\s*\{[\s\S]*?\},/m,
  `prevent: function (data) {
  // Always prevent Barba on internal anchors and external links
  if (!data || !data.href) return true;
  if (data.href.includes('#') || data.el && data.el.hasAttribute('data-barba-prevent')) return true;
  return true;
},`
);

// 15. Smooth Lenis scroll handler for all internal anchors
const smoothScrollScript = `
<script>
// ========= SUELLEN FIGUEIREDO / Smooth Anchor Navigation with Lenis
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.setAttribute('data-barba-prevent', 'true');
    anchor.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        var targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (window.lenis) {
            window.lenis.scrollTo(targetEl, { offset: -30, duration: 1.2 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });
});
</script>
`;

html = html.replace('</body>', `${smoothScrollScript}</body>`);

// Write destination index.html
fs.writeFileSync(destPath, html, 'utf8');
console.log('Successfully generated Suellen Figueiredo website at:', destPath);
console.log('File size:', fs.statSync(destPath).size, 'bytes');
