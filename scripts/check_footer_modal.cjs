const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

console.log('Total file length:', content.length);

// Check footer content
const footerIdx = content.indexOf('<footer');
if (footerIdx !== -1) {
  console.log('Footer snippet:');
  console.log(content.slice(footerIdx, footerIdx + 600));
}

// Check booking modal snippet
const modalIdx = content.indexOf('data-booking-modal');
if (modalIdx !== -1) {
  console.log('Modal snippet:');
  console.log(content.slice(modalIdx, modalIdx + 600));
}
