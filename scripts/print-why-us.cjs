const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const wStart = html.indexOf('<section data-why-us=""');
const wEnd = html.indexOf('</section>', wStart);
console.log('Why us section snippet:');
console.log(html.substring(wStart, wStart + 1500));
