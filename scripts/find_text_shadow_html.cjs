const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const matches = [...html.matchAll(/text-shadow:[^;]+;/g)];
console.log('Matches for text-shadow in html:', matches.map(m => m[0]));
