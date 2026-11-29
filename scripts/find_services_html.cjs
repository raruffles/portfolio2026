const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = content.indexOf('<section data-services=""');
console.log('Index of section data-services:', idx);
if (idx !== -1) {
  console.log(content.slice(idx, idx + 1200));
}
