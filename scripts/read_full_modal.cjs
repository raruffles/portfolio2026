const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const modalHtmlIdx = content.indexOf('<div data-booking-modal=""');
const afterModalIdx = content.indexOf('<script src="assets/jquery-3.5.1.min.js"', modalHtmlIdx);
console.log('Modal length:', afterModalIdx - modalHtmlIdx);
console.log(content.slice(modalHtmlIdx, afterModalIdx));
