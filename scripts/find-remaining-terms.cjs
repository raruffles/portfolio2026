const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

['Aesthetic dentistry', 'Wisdom tooth'].forEach(term => {
  let idx = 0;
  while ((idx = html.indexOf(term, idx)) !== -1) {
    console.log(`--- FOUND "${term}" at ${idx} ---`);
    console.log(html.substring(Math.max(0, idx - 100), Math.min(html.length, idx + 150)));
    idx += term.length + 10;
  }
});
