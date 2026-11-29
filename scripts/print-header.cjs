const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const navStart = html.indexOf('<header data-header=""');
const navEnd = html.indexOf('</header>', navStart);
console.log('Nav header snippet:');
console.log(html.substring(navStart, navEnd + 9));
