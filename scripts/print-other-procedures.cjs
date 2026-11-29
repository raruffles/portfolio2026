const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = html.indexOf('other-procedures-wrapper');
if (idx !== -1) {
  console.log(html.substring(idx - 100, idx + 2000));
}
