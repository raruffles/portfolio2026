const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const bookingJsIdx = content.indexOf('data-booking-modal');
if (bookingJsIdx !== -1) {
  console.log(content.slice(bookingJsIdx, bookingJsIdx + 1500));
}
