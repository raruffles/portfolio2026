const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = html.indexOf('// === Services Animations ===');
if (idx !== -1) {
  console.log(html.slice(idx, idx + 2500));
}
