const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /([^{}]*\{[^{}]*text-shadow:\s*currentcolor[^{}]*\})/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('Rule with text-shadow:');
  console.log(m[0].trim());
  console.log('---');
}
