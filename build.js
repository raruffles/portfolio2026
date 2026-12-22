import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

// Limpar e recriar diretório dist
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

// Arquivos raiz exclusivos do portfólio oficial
const filesToCopy = [
  'index.html',
  'style.css',
  'script.js',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'CNAME',
  'mask.svg',
  'mais-solidario.html',
  'mais-solidario-case.css',
  'mais-solidario-case.js',
  'guuh-sc.html',
  'blog-admin.html'
];

for (const file of filesToCopy) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(dist, file));
  }
}

// Copiar imagens PNG raiz pertencentes ao portfólio
for (const item of fs.readdirSync('.')) {
  if (item.endsWith('.png') && fs.statSync(item).isFile()) {
    fs.copyFileSync(item, path.join(dist, item));
  }
}

// Copiar pastas de assets exclusivos do portfólio
const dirsToCopy = ['src', 'guuhsc', 'area-alunos'];
for (const dir of dirsToCopy) {
  if (fs.existsSync(dir)) {
    fs.cpSync(dir, path.join(dist, dir), { recursive: true });
  }
}

// Copiar projetos de clientes publicados em produção
const nestedDirsToCopy = ['clientes/espaco-origem', 'clientes/barbearia-811', 'previa/bombinas', 'previa/estilo-e-beleza', 'previa/esportes/wg-escola-de-surf'];
for (const dir of nestedDirsToCopy) {
  if (fs.existsSync(dir)) {
    fs.cpSync(dir, path.join(dist, dir), { recursive: true });
  }
}

// Base estática no build dist para evitar 404 do preload scanner sob cleanUrls sem barra final
const b811Bases = [
  ['clientes/barbearia-811/index.html', '/clientes/barbearia-811/'],
  ['clientes/barbearia-811/privacidade/index.html', '/clientes/barbearia-811/privacidade/'],
  ['clientes/barbearia-811/termos/index.html', '/clientes/barbearia-811/termos/'],
  ['clientes/barbearia-811/cookies/index.html', '/clientes/barbearia-811/cookies/'],
  ['clientes/barbearia-811/sobre-o-site/index.html', '/clientes/barbearia-811/sobre-o-site/'],
  ['clientes/barbearia-811/jacarei-sjc/index.html', '/clientes/barbearia-811/jacarei-sjc/'],
  ['previa/bombinas/index.html', '/previa/bombinas/'],
  ['previa/estilo-e-beleza/index.html', '/previa/estilo-e-beleza/'],
  ['previa/esportes/wg-escola-de-surf/index.html', '/previa/esportes/wg-escola-de-surf/']
];
for (const [rel, baseHref] of b811Bases) {
  const target = path.join(dist, rel);
  if (fs.existsSync(target)) {
    const html = fs.readFileSync(target, 'utf8').replace(
      /<meta\s+charset="utf-8"\s*\/?>/i,
      `<meta charset="utf-8" />\n  <base href="${baseHref}" />`
    );
    fs.writeFileSync(target, html, 'utf8');
  }
}

console.log('✓ Build concluído com sucesso em /dist (apenas cases oficiais do portfólio)');
