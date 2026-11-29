const fs = require('fs');
const js = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/webflow.achunk.22b66e874d42861f.js', 'utf8');

const idx = js.indexOf('service-card');
if (idx !== -1) {
  console.log(js.slice(Math.max(0, idx - 200), idx + 800));
}
