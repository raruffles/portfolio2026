const fs = require('fs');
const cssPath = 'clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css';
let css = '';
if (fs.existsSync(cssPath)) {
  css = fs.readFileSync(cssPath, 'utf8');
}
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

console.log('CSS length:', css.length);

// Check services__col-list in CSS
const idx1 = css.indexOf('.services__col-list');
if (idx1 !== -1) {
  console.log('Found .services__col-list in CSS:');
  console.log(css.slice(idx1, idx1 + 300));
}

// Check service-card in CSS
const idx2 = css.indexOf('.service-card{');
if (idx2 !== -1) {
  console.log('Found .service-card in CSS:');
  console.log(css.slice(idx2, idx2 + 300));
}

// Check text-shadow occurrences in CSS
const tsMatches = css.match(/text-shadow:[^;]+;/g);
console.log('text-shadow count in external CSS:', tsMatches ? tsMatches.length : 0);
if (tsMatches) {
  console.log('Samples of text-shadow in external CSS:', tsMatches.slice(0, 5));
}
