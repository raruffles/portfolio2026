const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const sMatch = html.match(/barba\.init[\s\S]*?\}\);/);
if (sMatch) {
  console.log(sMatch[0].slice(0, 1500));
}
