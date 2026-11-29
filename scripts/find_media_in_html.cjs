const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /service-card__media/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('Match at index:', m.index);
  console.log(html.slice(Math.max(0, m.index - 100), Math.min(html.length, m.index + 150)));
  console.log('---');
}
