const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = html.indexOf('function servicesDropdown()');
if (idx !== -1) {
  console.log(html.slice(idx + 1800, idx + 3800));
}
