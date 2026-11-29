const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const modalHtmlIdx = content.indexOf('<div data-booking-modal=""');
console.log('Modal HTML Index:', modalHtmlIdx);
if (modalHtmlIdx !== -1) {
  console.log(content.slice(modalHtmlIdx, modalHtmlIdx + 1200));
}
