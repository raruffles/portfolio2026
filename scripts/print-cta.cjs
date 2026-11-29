const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const cStart = html.indexOf('<section data-cta=""');
const cEnd = html.indexOf('</section>', cStart);
console.log('CTA section snippet:');
console.log(html.substring(cStart, cEnd + 1500));
