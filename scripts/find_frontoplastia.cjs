const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /Frontoplastia/gi;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log('Match at index:', match.index);
  console.log(content.slice(Math.max(0, match.index - 100), Math.min(content.length, match.index + 200)));
  console.log('---');
}
