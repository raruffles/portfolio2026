const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /<section[^>]*services[^>]*>/i;
const match = content.match(regex);
console.log('Match with services in section tag:', match);

// Let's find where service-card appears
const idx = content.indexOf('service-card');
console.log('Index of service-card:', idx);
if (idx !== -1) {
  console.log('Context around service-card:');
  console.log(content.slice(Math.max(0, idx - 400), idx + 200));
}
