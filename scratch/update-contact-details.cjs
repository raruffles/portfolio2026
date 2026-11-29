const fs = require('fs');

// 1. Fix Marcenaria José Carlos
['previas/marcenaria-jose-carlos/index.html', 'clones/marcearia/marcenaria-jose-carlos/index.html'].forEach(p => {
  if (fs.existsSync(p)) {
    let html = fs.readFileSync(p, 'utf8');
    html = html.replace(/5512988456804/g, '5512988739868');
    html = html.replace(/\(12\)\s*98845-6804/g, '(12) 98873-9868');
    html = html.replace(/Rua Chiquinha Gomes da Silva, 298 - Cidade Salvador, Jacareí - SP, 12312-300/g, 'R. Aliança, 554 – Vila Formosa (Cond. Vilas de São Francisco, nº 545), Jacareí – SP, 12307-720');
    fs.writeFileSync(p, html, 'utf8');
    console.log('Updated José Carlos data in', p);
  }
});

// 2. Fix Marcenaria Varela
['previas/marcenaria-varela/index.html', 'clones/marcearia/marcenaria-varela/index.html'].forEach(p => {
  if (fs.existsSync(p)) {
    let html = fs.readFileSync(p, 'utf8');
    html = html.replace(/5512988428877/g, '5512997428912');
    html = html.replace(/\(12\)\s*98842-8877/g, '(12) 99742-8912');
    html = html.replace(/R\. dos Ferroviários, 210 - Centro, Jacareí - SP, 12308-410/g, 'Estr. do Pedregulho, 640 – Parque California, Jacareí – SP, 12311-220');
    fs.writeFileSync(p, html, 'utf8');
    console.log('Updated Varela data in', p);
  }
});
