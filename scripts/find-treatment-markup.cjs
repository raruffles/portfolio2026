const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = html.indexOf('booking-treatment-card', 15000);
console.log('Second index of booking-treatment-card:', idx);
console.log(html.substring(idx - 300, idx + 800));
