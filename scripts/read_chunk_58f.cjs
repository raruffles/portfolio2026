const fs = require('fs');
const js = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/webflow.achunk.58f76f2901951073.js', 'utf8');

const idx = js.indexOf('service-card');
console.log('Index in 58f76f...:', idx);
if (idx !== -1) {
  console.log(js.slice(Math.max(0, idx - 200), idx + 800));
}
