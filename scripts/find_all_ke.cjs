const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /KE[a-zA-Z0-9_-]*/gi;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('Match at index:', m.index, '->', m[0]);
  console.log(html.slice(Math.max(0, m.index - 50), Math.min(html.length, m.index + 80)));
}
