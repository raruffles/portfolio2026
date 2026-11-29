const fs = require('fs');

const config = [
  { key: 'jr-marcenaria', name: 'JR Marcenaria', idPrefix: 'jr' },
  { key: 'tef-design', name: 'TEF Design', idPrefix: 'tef' },
  { key: 'marcenaria-jose-carlos', name: 'Marcenaria José Carlos', idPrefix: 'jc' },
  { key: 'marcenaria-varela', name: 'Marcenaria Varela', idPrefix: 'varela' }
];

config.forEach(item => {
  ['previas/' + item.key + '/index.html', 'clones/marcearia/' + item.key + '/index.html'].forEach(filePath => {
    if (fs.existsSync(filePath)) {
      let html = fs.readFileSync(filePath, 'utf8');
      html = html.replace(/id="vkr-user-fixes-perfection"/g, `id="${item.idPrefix}-user-fixes-perfection"`);
      html = html.replace(/VKR offers/g, `${item.name} offers`);
      html = html.replace(/VKR delivers/g, `${item.name} delivers`);
      fs.writeFileSync(filePath, html, 'utf8');
      console.log('Cleaned 100%:', filePath);
    }
  });
});
