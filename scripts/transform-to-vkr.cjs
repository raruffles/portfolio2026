const fs = require('fs');

let html = fs.readFileSync('clones/marcearia/VKR/index.html', 'utf8');

// 1. Title and meta tags
html = html.replace(
  /<title>.*?<\/title>/,
  '<title>VKR Móveis Planejados | Móveis Sob Medida de Alto Padrão em Americana & SP</title>'
);

html = html.replace(
  /<meta content="Sellu Marcenaria[^"]*"/g,
  '<meta content="VKR Móveis Planejados — Móveis sob medida e personalizados com sofisticação, requinte e tecnologia em Americana e região de SP."'
);

html = html.replace(
  /<meta property="og:title" content="[^"]*"/,
  '<meta property="og:title" content="VKR Móveis Planejados | Móveis Sob Medida de Alto Padrão"'
);

html = html.replace(
  /<meta property="og:description" content="[^"]*"/,
  '<meta property="og:description" content="Projetos exclusivos para você. Móveis planejados e personalizados com conceitos do clássico ao contemporâneo em Americana e região."'
);

// 2. Logo replacements (assets/sellu.png -> assets/vkr-logo.png)
html = html.replace(/assets\/sellu\.png/g, 'assets/vkr-logo.png');
html = html.replace(/alt="Sellu Marcenaria[^"]*"/g, 'alt="VKR Móveis Planejados"');
html = html.replace(/alt="Sellu Marcenaria"/g, 'alt="VKR Móveis Planejados"');

// Adjust logo styles so VKR logo renders crisply in navbar and drawer
html = html.replace(
  /.navbar .nav-logo img,\s*.navbar \[data-nav-logo\] img {[\s\S]*?}/,
  `.navbar .nav-logo img,
.navbar [data-nav-logo] img {
  filter: brightness(0) !important;
  height: 40px !important;
  width: auto !important;
  display: block !important;
  object-fit: contain !important;
}`
);

html = html.replace(
  /.sellu-mobile-drawer .sellu-drawer-logo img {[\s\S]*?}/,
  `.sellu-mobile-drawer .sellu-drawer-logo img {
  filter: brightness(0) invert(1) !important;
  height: 38px !important;
  width: auto !important;
  object-fit: contain !important;
}`
);

// 3. Phone & WhatsApp replacements:
// 5512974127318 -> 551936456399
// (12) 97412-7318 -> (19) 3645-6399
// 12974127318 -> 1936456399
html = html.replace(/5512974127318/g, '551936456399');
html = html.replace(/12974127318/g, '1936456399');
html = html.replace(/\(12\)\s*97412-7318/g, '(19) 3645-6399');

// 4. Email replacements:
html = html.replace(/contato@sellumarcenaria\.com\.br/g, 'contato@vkrmoveis.com.br');

// 5. Address replacements:
html = html.replace(
  /Rua Professor Escolástica Maria de Jesus,\s*2085[^\n<]*/g,
  'R. Tibiriçá, 1484 – Conserva, Americana – SP, 13466-044'
);
html = html.replace(
  /Jardim Baronesa - Taubaté - SP[^\n<]*/g,
  'Conserva, Americana – SP, 13466-044'
);
html = html.replace(/Taubaté &amp; Vale do Paraíba, SP/g, 'Americana &amp; Região, SP');
html = html.replace(/Taubaté & Vale do Paraíba, SP/g, 'Americana & Região, SP');
html = html.replace(/Taubaté &amp; Vale do Paraíba, Brazil/g, 'Americana &amp; SP, Brazil');
html = html.replace(/Taubaté & Vale do Paraíba, Brazil/g, 'Americana & SP, Brazil');

// 6. Wordmarks & Branding names:
html = html.replace(/SELLU MARCENARIA/g, 'VKR MÓVEIS PLANEJADOS');
html = html.replace(/Sellu Marcenaria Design/g, 'VKR Móveis Planejados');
html = html.replace(/Sellu Marcenaria/g, 'VKR Móveis Planejados');
html = html.replace(/Sellu/g, 'VKR');

// 7. Update Hero texts:
html = html.replace(
  '<h1 class="p-16-2">VKR Móveis Planejados — Móveis Planejados de Alto Padrão</h1>',
  '<h1 class="p-16-2">VKR Móveis Planejados — Móveis Planejados e Personalizados</h1>'
);
html = html.replace(
  '<h2 data-hero-split="" id="heroH2" class="heading-style-h3" style="color:#ffffff; font-size:clamp(32px, 5.5vw, 68px); font-weight:600; line-height:1.15; text-shadow:0 4px 25px rgba(0,0,0,0.75); margin-bottom:2.25rem;">Transformando ideias em móveis extraordinários.</h2>',
  '<h2 data-hero-split="" id="heroH2" class="heading-style-h3" style="color:#ffffff; font-size:clamp(32px, 5.5vw, 68px); font-weight:600; line-height:1.15; text-shadow:0 4px 25px rgba(0,0,0,0.75); margin-bottom:2.25rem;">Projetos Exclusivos para Você</h2>'
);

// 8. Update siteTranslations object in script
const oldTranslationsRegex = /const siteTranslations = \{[\s\S]*?\}\s*;\s*function applyLanguage/;

const newTranslations = `const siteTranslations = {
  pt: {
    langDisplay: 'PT',
    clockTagline: 'Americana & Região, SP',
    navHome: 'Home',
    navStudio: 'Sobre a VKR',
    navProjects: 'Projetos',
    navProcess: 'Diferenciais',
    navProcessMob: 'Diferenciais',
    navStudioMob: 'Sobre a VKR',
    navProjectsMob: 'Projetos',
    navTestimonials: 'Depoimentos',
    navContact: 'Contato',
    heroSplit: 'Projetos Exclusivos para Você',
    studioLabel: 'Sobre a VKR',
    studioAuthor: 'VKR Móveis Planejados',
    brownDiffHeading: 'Projetos Exclusivos para Você: funcionalidade, requinte e sofisticação sob medida.',
    brownDiffText: 'Móveis Planejados e Personalizados: com conceitos variados, do clássico ao moderno, nós temos o móvel certo para você. Ambientes Residenciais ou Corporativos: seja seu conceito Contemporâneo ou Neo Industrial, a VKR oferece soluções exclusivas.',
    deboraBioText: 'A VKR Móveis tem três sócios bem estruturados onde cada um está presente em todos os setores da empresa. No mercado desde 2011, seguido de muito investimento e qualidade, começamos modestamente e fomos ampliando aos poucos até chegar numa estrutura competente com inovação desde equipamentos e sofisticação do produto aplicando as mais novas tecnologias e tendências.<br/><br/>Aos poucos ganhamos confiança e destaque entre outras empresas, transmitindo confiança para nossos clientes com vários estilos seguidos de muita beleza, requinte e conforto em Americana e todo o estado de São Paulo.',
    btnStudioLearn: 'Saiba Mais',
    btnStudioLearnHover: 'Saiba Mais',
    featuredHeading: 'Conheça nossos Projetos',
    proj1Title: 'Cozinhas Completas & Espaço Gourmet',
    proj1Desc: 'Desenvolvemos cozinhas completas e áreas gourmet que unem funcionalidade e estilo contemporâneo, refletindo sua personalidade em cada detalhe.',
    proj2Title: 'Banheiros e Lavabos',
    proj2Desc: 'Transformamos banheiros e lavabos em cenários únicos com materiais nobres, resistência à umidade e conforto refinado.',
    proj3Title: 'Salas e Home Theater',
    proj3Desc: 'Transformamos seus momentos de entretenimento e convívio com designs exclusivos para salas e home theaters.',
    proj4Title: 'Quartos e Closets',
    proj4Desc: 'Dormitórios acolhedores e closets planejados com divisões inteligentes, iluminação e máxima valorização do seu espaço.',
    proj5Title: 'Áreas de Serviço',
    proj5Desc: 'Otimize o espaço e a organização em suas áreas de serviço com nossos móveis planejados práticos e duráveis.',
    proj6Title: 'Corporativos (Escritório) & Home Office',
    proj6Desc: 'Elevamos o ambiente de trabalho e escritórios corporativos com móveis planejados que traduzem a identidade da sua empresa.',
    approachH2: 'Produtos das mais variadas formas e cores com materiais nobres são utilizados na marcenaria VKR sem limitações.',
    approachSub: 'Nossa Metodologia em 4 Fases',
    approachDesc: 'Na VKR Móveis Planejados, cada projeto é uma jornada onde os três sócios acompanham cada detalhe de perto — Consultoria & Medição Milimétrica, Projeto 3D Realista, Usinagem de Alta Precisão e Montagem Especializada —, garantindo durabilidade incomparável, sofisticação e pontualidade.',
    btnMethodology: 'Solicitar Orçamento',
    btnMethodologyHover: 'Solicitar Orçamento',
    testimonialsHeading: 'Experiência & Satisfação dos Clientes',
    revistaVivaSummaryText: 'A <strong>VKR Móveis Planejados</strong> é nossa referência para marcenaria personalizada de alto padrão. O compromisso pessoal dos sócios em cada etapa, a pontualidade na entrega e a precisão impecável nos acabamentos tornam a experiência transparente e com resultado deslumbrante.',
    lblInstaBtn: 'Fazer Orçamento no WhatsApp',
    lblInstaBtnHover: 'Fazer Orçamento no WhatsApp',
    lblPrevSlide: 'Anterior',
    lblNextSlide: 'Próximo',
    footerH2: 'Inicie o projeto dos seus móveis planejados sob medida',
    footerBtn: 'Quero fazer um orçamento',
    footerBtnHover: 'Quero fazer um orçamento',
    footerLoc: 'R. Tibiriçá, 1484 – Conserva, Americana – SP, 13466-044',
    footerNavHome: 'Home',
    footerNavStudio: 'Sobre a VKR',
    footerNavProjects: 'Projetos',
    footerNavProcess: 'Diferenciais',
    footerNavContact: 'Contato',
    footerNavDirect: 'WhatsApp Oficial'
  },
  en: {
    langDisplay: 'EN',
    clockTagline: 'Americana & SP, Brazil',
    navHome: 'Home',
    navStudio: 'About VKR',
    navProjects: 'Projects',
    navProcess: 'Features',
    navProcessMob: 'Features',
    navStudioMob: 'About VKR',
    navProjectsMob: 'Projects',
    navTestimonials: 'Testimonials',
    navContact: 'Contact',
    heroSplit: 'Exclusive Custom Projects for You',
    studioLabel: 'About VKR',
    studioAuthor: 'VKR Bespoke Cabinetry',
    brownDiffHeading: 'Exclusive Projects for You: bespoke functionality, elegance, and sophistication.',
    brownDiffText: 'Bespoke & Tailored Furniture: spanning classic to contemporary styles, we craft the ideal furniture for your space. Residential & Commercial: whether Contemporary or Neo-Industrial, VKR delivers tailored solutions.',
    deboraBioText: 'VKR Móveis was founded in 2011 by three dedicated partners who oversee every operational detail. From modest beginnings to a high-tech manufacturing infrastructure, we employ cutting-edge technologies and modern trends to build enduring client trust and spaces of exquisite comfort and beauty.',
    btnStudioLearn: 'Learn More',
    btnStudioLearnHover: 'Learn More',
    featuredHeading: 'Explore Our Projects',
    proj1Title: 'Complete Kitchens & Gourmet Spaces',
    proj1Desc: 'We craft bespoke kitchens uniting function and style, reflecting your personality in every detail.',
    proj2Title: 'Bathrooms & Powder Rooms',
    proj2Desc: 'We transform bathrooms into sanctuaries of elegance, moisture resistance, and comfort.',
    proj3Title: 'Living Rooms & Home Theaters',
    proj3Desc: 'Elevate your entertainment moments with custom acoustic panels and luxury joinery.',
    proj4Title: 'Bedrooms & Custom Closets',
    proj4Desc: 'Intelligent spatial organization, built-in LED lighting, and premium finishes.',
    proj5Title: 'Utility & Laundry',
    proj5Desc: 'Optimize space and organization in your utility rooms with smart built-in cabinetry.',
    proj6Title: 'Corporate & Home Office',
    proj6Desc: 'High-end corporate cabinetry and ergonomic workstations that elevate your brand.',
    approachH2: 'Bespoke joinery with unlimited colors, textures, and noble materials tailored to your architecture.',
    approachSub: 'Our 4-Phase Methodology',
    approachDesc: 'At VKR Móveis Planejados, each commission is an integrated journey from concept to completion: Consultation & Precision Measurement, Executive 3D Modeling, CNC Craftsmanship, and Specialized White-Glove Installation.',
    btnMethodology: 'Request an Estimate',
    btnMethodologyHover: 'Request an Estimate',
    testimonialsHeading: 'Client Experience & Endorsements',
    revistaVivaSummaryText: 'VKR Móveis Planejados is our trusted partner for bespoke luxury joinery. The direct involvement of the founders, millimeter accuracy, and clean installation ensure our architectural designs come to life with absolute fidelity.',
    lblInstaBtn: 'Enquire on WhatsApp',
    lblInstaBtnHover: 'Enquire on WhatsApp',
    lblPrevSlide: 'Previous',
    lblNextSlide: 'Next',
    footerH2: 'Start your bespoke cabinetry project with VKR',
    footerBtn: 'Request an Estimate',
    footerBtnHover: 'Request an Estimate',
    footerLoc: 'R. Tibiriçá, 1484 – Conserva, Americana – SP, 13466-044',
    footerNavHome: 'Home',
    footerNavStudio: 'About VKR',
    footerNavProjects: 'Projects',
    footerNavProcess: 'Features',
    footerNavContact: 'Contact',
    footerNavDirect: 'Official WhatsApp'
  }
};

function applyLanguage`;

html = html.replace(oldTranslationsRegex, newTranslations);

// 9. Update the Enquiry Modal for VKR
html = html.replace(
  'id="modalTag">VKR Marcenaria de Alto Padrão</div>',
  'id="modalTag">VKR Móveis Planejados | Americana & Região</div>'
);
html = html.replace(
  'Como a equipe da VKR pode falar com você?',
  'Como a equipe da VKR Móveis pode falar com você?'
);
html = html.replace(
  'Seus dados são confidenciais e utilizados exclusivamente pela VKR Marcenaria.',
  'Seus dados são confidenciais e utilizados exclusivamente pela VKR Móveis Planejados.'
);

// 10. Update pre-title text in Hero
html = html.replace(
  '<p style="text-transform:uppercase; letter-spacing:0.22em; font-size:14px; font-weight:700; color:#f0e8df; margin-bottom:1.25rem;">Marcenaria de Alto Padrão</p>',
  '<p style="text-transform:uppercase; letter-spacing:0.22em; font-size:14px; font-weight:700; color:#f0e8df; margin-bottom:1.25rem;">Móveis Planejados &amp; Personalizados</p>'
);

// 11. WhatsApp pre-filled text in all buttons
html = html.replace(
  /text=Ol%C3%A1%2C\+Sellu\+Marcenaria%21[^\s"']*/g,
  'text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20VKR%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20meu%20projeto.'
);
html = html.replace(
  /text=Ol%C3%A1!\s*Vim\s*pelo\s*site\s*e\s*quero\s*um\s*orçamento/g,
  'text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20VKR%20e%20quero%20um%20or%C3%A7amento'
);

fs.writeFileSync('clones/marcearia/VKR/index.html', html, 'utf8');
console.log('Successfully transformed index.html to VKR Móveis Planejados!');
