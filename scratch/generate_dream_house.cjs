const fs = require('fs');
const path = require('path');

const PREVIAS_DIR = 'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/dream-house';
const CLONES_DIR = 'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/clones/marcearia/dream-house';
const VKR_ASSETS = 'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/vkr/assets';
const DH_LOGO = 'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/scratch/dh_logo.png';
const VKR_HTML = 'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/vkr/index.html';

// 1. Create directories
[PREVIAS_DIR, CLONES_DIR].forEach(dir => {
  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
});

// 2. Copy all assets from VKR
const files = fs.readdirSync(VKR_ASSETS);
for (const file of files) {
  const src = path.join(VKR_ASSETS, file);
  fs.copyFileSync(src, path.join(PREVIAS_DIR, 'assets', file));
  fs.copyFileSync(src, path.join(CLONES_DIR, 'assets', file));
}

// 3. Copy official Dream House logo as assets/logo.png
fs.copyFileSync(DH_LOGO, path.join(PREVIAS_DIR, 'assets', 'logo.png'));
fs.copyFileSync(DH_LOGO, path.join(CLONES_DIR, 'assets', 'logo.png'));

console.log('Assets copied successfully.');

// 4. Transform index.html from VKR to Dream House
let html = fs.readFileSync(VKR_HTML, 'utf8');

// Title & Meta
html = html.replace(
  /<title>VKR Móveis Planejados \| Móveis Sob Medida de Alto Padrão em Americana & SP<\/title>/,
  '<title>Dream House Marcenaria | Móveis Planejados em Jacareí, SJC & Vale do Paraíba — Desde 2015</title>'
);

html = html.replace(
  /<meta content="VKR Móveis Planejados — Móveis sob medida e personalizados com sofisticação, requinte e tecnologia em Americana e região de SP." name="description"\/>/,
  '<meta content="Dream House Marcenaria — Móveis planejados sob medida e vidraçaria de alto padrão em Jacareí, São José dos Campos e Vale do Paraíba. Designers dedicados, corte a laser e projetos 3D." name="description"/>'
);

// Mobile Design System comment
html = html.replace(
  /VKR MÓVEIS PLANEJADOS — MOBILE DESIGN SYSTEM & RESPONSIVE PERFECTION/g,
  'DREAM HOUSE MARCENARIA — MOBILE DESIGN SYSTEM & RESPONSIVE PERFECTION'
);

// Navbar Desktop Logo & Brand
html = html.replace(
  /<img src="assets\/vkr-logo\.png" alt="VKR Móveis Planejados" \/>/g,
  '<img src="assets/logo.png" alt="Dream House Móveis Planejados" style="height:36px; width:auto; object-fit:contain; display:block;" />'
);

// Navbar Brand Text
html = html.replace(
  /<span style="font-family:'Cormorant Garamond', Georgia, serif; font-size:18px; font-weight:700; letter-spacing:0\.12em; color:#1f1a17; text-transform:uppercase;">VKR<\/span>/g,
  '<span style="font-family:\'Cormorant Garamond\', Georgia, serif; font-size:17px; font-weight:700; letter-spacing:0.08em; color:#1f1a17; text-transform:uppercase;">DREAM HOUSE</span>'
);

// Mobile Drawer Logo
html = html.replace(
  /<div class="sellu-drawer-brand">(\s*)<img src="assets\/vkr-logo\.png" alt="VKR Móveis Planejados" \/>(\s*)<span class="sellu-drawer-brand-title">VKR Móveis<\/span>(\s*)<\/div>/,
  '<div class="sellu-drawer-brand">$1<img src="assets/logo.png" alt="Dream House Móveis Planejados" style="height:32px; width:auto; object-fit:contain;" />$2<span class="sellu-drawer-brand-title">Dream House</span>$3</div>'
);

// Drawer links
html = html.replace(/<span class="sellu-drawer-link-text">Sobre a VKR<\/span>/g, '<span class="sellu-drawer-link-text">Sobre a Dream House</span>');

// WhatsApp in Drawer
html = html.replace(
  /href="https:\/\/api\.whatsapp\.com\/send\?phone=551936456399&text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20VKR%20e%20gostaria%20de%20falar%20com%20um%20projetista\."/g,
  'href="https://api.whatsapp.com/send?phone=5512988943953&text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Dream%20House%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20m%C3%B3veis%20planejados."'
);

html = html.replace(/<span>Falar no WhatsApp \(19\) 3645-6399<\/span>/g, '<span>Falar no WhatsApp (12) 98894-3953</span>');
html = html.replace(/<span>Americana &amp; Região, SP<\/span>/g, '<span>Jacareí, SJC &amp; Vale do Paraíba, SP</span>');

// Section Titles and Comments
html = html.replace(/<!-- 2\. Imagem Autoral VKR Móveis Planejados \(Lado esquerdo no desktop\) -->/g, '<!-- 2. Imagem Autoral Dream House Marcenaria (Lado esquerdo no desktop) -->');
html = html.replace(/<!-- 3\. Depoimento Revista Viva VKR -->/g, '<!-- 3. Depoimento e Reconhecimento Dream House -->');
html = html.replace(/<!-- 4\. Abordagem VKR Móveis Planejados \(Lado direito no desktop\) -->/g, '<!-- 4. Abordagem Dream House Marcenaria (Lado direito no desktop) -->');

// JSON-LD or Object Text Replacements
html = html.replace(/VKR Móveis Planejados/g, 'Dream House Móveis Planejados');
html = html.replace(/VKR Móveis/g, 'Dream House Marcenaria');
html = html.replace(/VKR/g, 'Dream House');

// Fix specific occurrences
html = html.replace(
  /A <strong>Dream House<\/strong> é nossa referência para marcenaria personalizada de alto padrão\. O compromisso pessoal dos sócios em cada etapa, a pontualidade na entrega e a precisão impecável nos acabamentos tornam a experiência transparente e com resultado deslumbrante\./g,
  'A <strong>Dream House Marcenaria</strong> é nossa referência em móveis sob medida e vidraçaria no Vale do Paraíba. O atendimento atencioso desde a criação do projeto 3D até a montagem final com corte a laser milimétrico garante ambientes elegantes, funcionais e com acabamento impecável.'
);

// History and about description
html = html.replace(
  /A Dream House tem três sócios bem estruturados onde cada um está presente em todos os setores da empresa, no mercado desde 2011, seguido de muito investimento e qualidade, começamos modestamente e fomos ampliando aos poucos até chegar numa estrutura competente com inovação desde equipamentos e sofisticação do produto aplicando as mais novas tecnologias e tendências, aos poucos ganhamos confiança e destaque entre outras empresas e transmitindo confiança para nossos clientes com vários estilos seguidos de muita beleza e conforto\./g,
  'Fundada em 2015, a Dream House é referência em móveis planejados sob medida e vidraçaria em Jacareí, São José dos Campos e todo o Vale do Paraíba. Com mais de 11 anos de história e centenas de projetos entregues, combinamos tecnologia de ponta com corte a laser, designers especializados em projetos 3D e equipe própria de instalação para transformar cada sonho em um ambiente sofisticado, durável e com acabamento de alto padrão.'
);

// Approach
html = html.replace(
  /Na Dream House, cada projeto é uma jornada onde os três sócios acompanham cada detalhe de perto — Consultoria & Medição Milimétrica, Projeto 3D Realista, Usinagem de Alta Precisão e Montagem Especializada —, garantindo durabilidade incomparável, sofisticação e pontualidade\./g,
  'Na Dream House, cada projeto é planejado com excelência do início ao pós-venda: Consultoria Técnica & Medição Precisa, Projeto 3D Realista com Designers Dedicados, Corte a Laser & Usinagem de Precisão e Instalação Própria com Equipe Especializada e Garantia de Fábrica.'
);

// Location in footer & scripts
html = html.replace(/R\. Tibiriçá, 1484 – Conserva, Americana – SP, 13466-044/g, 'Av. Tarsila do Amaral, 303 - Vila Branca, Jacareí – SP, 12301-440');
html = html.replace(/Americana & SP, Brazil/g, 'Jacareí & Vale do Paraíba, SP');
html = html.replace(/Americana/g, 'Jacareí');

// WhatsApp numbers
html = html.replace(/551936456399/g, '5512988943953');
html = html.replace(/\(19\) 3645-6399/g, '(12) 98894-3953');

// Save to both destinations
fs.writeFileSync(path.join(PREVIAS_DIR, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(CLONES_DIR, 'index.html'), html, 'utf8');

console.log('HTML files created successfully!');
