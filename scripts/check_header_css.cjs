const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const headerIdx = html.indexOf('<header');
console.log('Header snippet:');
console.log(html.slice(headerIdx, headerIdx + 800));
