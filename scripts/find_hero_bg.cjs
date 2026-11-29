const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const heroBgIdx = css.indexOf('.hero__bg{');
if (heroBgIdx !== -1) {
  console.log('Found .hero__bg in CSS:');
  console.log(css.slice(heroBgIdx, heroBgIdx + 300));
}

// Check inline styles or head for .hero__bg
const idxInHtml = content.indexOf('.hero__bg');
if (idxInHtml !== -1) {
  console.log('Found .hero__bg in HTML:');
  console.log(content.slice(idxInHtml - 100, idxInHtml + 300));
}
