const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = html.indexOf('booking-treatment-card', 100000);
console.log('Fourth index of booking-treatment-card:', idx);
console.log(html.substring(idx - 100, idx + 800));
