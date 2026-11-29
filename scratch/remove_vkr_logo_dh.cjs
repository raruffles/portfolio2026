const fs = require('fs');
const path = require('path');

const targets = [
  'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/dream-house/index.html',
  'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/clones/marcearia/dream-house/index.html'
];

targets.forEach(filePath => {
  let html = fs.readFileSync(filePath, 'utf8');

  // 1. Remove assets/vkr-logo.png and replace with assets/logo-icon.png in navbar
  html = html.replace(
    /<img src="assets\/vkr-logo\.png" alt="Dream House Móveis Planejados" style="height:34px; width:auto; object-fit:contain; display:block; filter:brightness\(0\);" \/>/,
    '<img src="assets/logo-icon.png" alt="Dream House" style="height:36px; width:auto; object-fit:contain; display:block;" />'
  );

  // 2. Also ensure drawer logo uses logo-icon.png
  html = html.replace(
    /<div class="sellu-drawer-logo">(\s*)<img src="assets\/logo\.png" alt="Dream House Móveis Planejados" style="height:36px; width:auto; object-fit:contain; display:block;" \/>/,
    '<div class="sellu-drawer-logo">$1<img src="assets/logo-icon.png" alt="Dream House" style="height:36px; width:auto; object-fit:contain; display:block;" />'
  );

  // 3. Fix email: contato@vkrmoveis.com.br -> contato@dreamhousewg.com.br
  html = html.replace(/contato@vkrmoveis\.com\.br/g, 'contato@dreamhousewg.com.br');

  // 4. Update style tag ID
  html = html.replace(/id="vkr-user-fixes-perfection"/g, 'id="dream-house-user-fixes-perfection"');

  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Updated:', filePath);
});

// Remove vkr-logo.png from assets
const vkrLogoPaths = [
  'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/dream-house/assets/vkr-logo.png',
  'c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/clones/marcearia/dream-house/assets/vkr-logo.png'
];

vkrLogoPaths.forEach(p => {
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
    console.log('Removed:', p);
  }
});
