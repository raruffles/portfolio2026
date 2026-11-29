const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const tStart = html.indexOf('<section data-team=""');
const tEnd = html.indexOf('</section>', tStart);
console.log('Team section snippet:');
console.log(html.substring(tStart, tStart + 1500));
