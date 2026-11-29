const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const startIdx = html.indexOf('<section data-services=""');
const endIdx = html.indexOf('</section>', startIdx);
console.log('Services section start:', startIdx, 'end:', endIdx);
console.log('Services section length:', endIdx - startIdx);

// Write services section snippet to a temporary log
fs.writeFileSync('scripts/services-section-snippet.html', html.substring(startIdx, endIdx + 10));
console.log('Saved services snippet to scripts/services-section-snippet.html');
