const fs = require('fs');

let html = fs.readFileSync('clones/marcearia/VKR/index.html', 'utf8');

// 1. Brown Diff Heading & Text in Static HTML
html = html.replace(
  /<h2 role="text" id="brownDiffHeading" class="heading-style-h3">.*?<\/h2>/,
  '<h2 role="text" id="brownDiffHeading" class="heading-style-h3">Projetos Exclusivos para Você: funcionalidade, requinte e sofisticação sob medida.</h2>'
);

html = html.replace(
  /<span id="brownDiffText">.*?<\/span>/,
  '<span id="brownDiffText">Móveis Planejados e Personalizados: com conceitos variados, do clássico ao moderno, nós temos o móvel certo para você. Ambientes Residenciais ou Corporativos: seja seu conceito Contemporâneo ou Neo Industrial, a VKR oferece soluções exclusivas.</span>'
);

// 2. Debora Bio Text in Static HTML (Sobre a VKR)
html = html.replace(
  /<p id="deboraBioText" role="text" data-split="" class="text-size-regular" style="line-height:1.75; color:#443b35; margin-bottom:2rem;">.*?<\/p>/s,
  `<p id="deboraBioText" role="text" data-split="" class="text-size-regular" style="line-height:1.75; color:#443b35; margin-bottom:2rem;">A VKR Móveis tem três sócios bem estruturados onde cada um está presente em todos os setores da empresa. No mercado desde 2011, seguido de muito investimento e qualidade, começamos modestamente e fomos ampliando aos poucos até chegar numa estrutura competente com inovação desde equipamentos e sofisticação do produto aplicando as mais novas tecnologias e tendências.<br/><br/>Aos poucos ganhamos confiança e destaque entre outras empresas, transmitindo confiança para nossos clientes com vários estilos seguidos de muita beleza, requinte e conforto em Americana e todo o estado de São Paulo.</p>`
);

// 3. Featured Heading and subtitle in Static HTML
html = html.replace(
  /<span id="featuredHeading">Ambientes Selecionados<\/span>/,
  '<span id="featuredHeading">Conheça nossos Projetos</span>'
);

html = html.replace(
  /Explorando uma variedade de estilos, nosso portfólio reflete a dedicação em transformar ideias em móveis que unem funcionalidade e beleza\./g,
  'Produtos das mais variadas formas e cores com materiais nobres são utilizados na marcenaria VKR sem limitações, unindo tendências contemporâneas à sofisticação singular de cada espaço.'
);

// 4. Projects titles & descriptions
html = html.replace(/<span id="proj1Title">.*?<\/span>/, '<span id="proj1Title">Cozinhas Completas &amp; Espaço Gourmet</span>');
html = html.replace(/<span id="proj1Desc">.*?<\/span>/, '<span id="proj1Desc">Desenvolvemos cozinhas completas e áreas gourmet que unem funcionalidade e estilo contemporâneo, refletindo sua personalidade em cada detalhe.</span>');

html = html.replace(/<span id="proj2Title">.*?<\/span>/, '<span id="proj2Title">Banheiros e Lavabos</span>');
html = html.replace(/<span id="proj2Desc">.*?<\/span>/, '<span id="proj2Desc">Transformamos banheiros e lavabos em cenários únicos com materiais nobres, resistência à umidade e conforto refinado.</span>');

html = html.replace(/<span id="proj3Title">.*?<\/span>/, '<span id="proj3Title">Salas e Home Theater</span>');
html = html.replace(/<span id="proj3Desc">.*?<\/span>/, '<span id="proj3Desc">Transformamos seus momentos de entretenimento e convívio com designs exclusivos para salas e home theaters.</span>');

html = html.replace(/<span id="proj4Title">.*?<\/span>/, '<span id="proj4Title">Quartos e Closets</span>');
html = html.replace(/<span id="proj4Desc">.*?<\/span>/, '<span id="proj4Desc">Dormitórios acolhedores e closets planejados com divisões inteligentes, iluminação e máxima valorização do seu espaço.</span>');

html = html.replace(/<span id="proj5Title">.*?<\/span>/, '<span id="proj5Title">Áreas de Serviço</span>');
html = html.replace(/<span id="proj5Desc">.*?<\/span>/, '<span id="proj5Desc">Otimize o espaço e a organização em suas áreas de serviço com nossos móveis planejados práticos e duráveis.</span>');

html = html.replace(/<span id="proj6Title">.*?<\/span>/, '<span id="proj6Title">Corporativos (Escritório) &amp; Home Office</span>');
html = html.replace(/<span id="proj6Desc">.*?<\/span>/, '<span id="proj6Desc">Elevamos o ambiente de trabalho e escritórios corporativos com móveis planejados que traduzem a identidade da sua empresa.</span>');

// 5. Approach (Metodologia)
html = html.replace(
  /<h2 id="approachH2" role="text" data-split="" class="heading-style-h3">.*?<\/h2>/,
  '<h2 id="approachH2" role="text" data-split="" class="heading-style-h3">Produtos das mais variadas formas e cores com materiais nobres são utilizados na marcenaria VKR sem limitações.</h2>'
);

html = html.replace(
  /<p id="approachDesc" role="text" data-split="" class="text-size-regular" style="line-height:1.7; color:#443b35; margin-bottom:1.5rem;">.*?<\/p>/,
  '<p id="approachDesc" role="text" data-split="" class="text-size-regular" style="line-height:1.7; color:#443b35; margin-bottom:1.5rem;">Na VKR Móveis Planejados, cada projeto é uma jornada onde os três sócios acompanham cada detalhe de perto — Consultoria &amp; Medição Milimétrica, Projeto 3D Realista, Usinagem de Alta Precisão e Montagem Especializada —, garantindo durabilidade incomparável, sofisticação e pontualidade.</p>'
);

// 6. Testimonial 1 quote
html = html.replace(
  /<p id="revistaVivaSummaryText">.*?<\/p>/,
  '<p id="revistaVivaSummaryText">A <strong>VKR Móveis Planejados</strong> é nossa referência para marcenaria personalizada de alto padrão. O compromisso pessoal dos sócios em cada etapa, a pontualidade na entrega e a precisão impecável nos acabamentos tornam a experiência transparente e com resultado deslumbrante.</p>'
);

// 7. Footer CTA heading
html = html.replace(
  /<span id="footerH2">.*?<\/span>/,
  '<span id="footerH2">Inicie o projeto dos seus móveis planejados sob medida</span>'
);

html = html.replace(
  /<p id="footerLoc" class="text-size-regular">.*?<\/p>/,
  '<p id="footerLoc" class="text-size-regular">R. Tibiriçá, 1484 – Conserva, Americana – SP, 13466-044</p>'
);

fs.writeFileSync('clones/marcearia/VKR/index.html', html, 'utf8');
console.log('Static elements updated with VKR text!');
