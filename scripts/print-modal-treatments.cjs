const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const modalStart = html.indexOf('class="booking-treatments__list"');
console.log(html.substring(modalStart, modalStart + 1500));
