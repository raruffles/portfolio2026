const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const startIdx = content.indexOf('<section data-services=""');
const endIdx = content.indexOf('</section>', startIdx);
console.log('End of services section:');
console.log(content.slice(endIdx - 800, endIdx + 20));
