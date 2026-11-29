const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = content.indexOf('10_KE_Front_View_Aft.png');
if (idx !== -1) {
  console.log('Context around 10_KE:');
  console.log(content.slice(Math.max(0, idx - 400), Math.min(content.length, idx + 400)));
}
