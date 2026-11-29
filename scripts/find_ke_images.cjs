const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const matches = [...content.matchAll(/src="[^"]*KE[^"]*"/gi)];
console.log('Matches with KE:', matches.map(m => m[0]));

const allResults = [...content.matchAll(/src="assets\/[^"]*"/gi)].map(m => m[0]);
console.log('Unique assets used:', [...new Set(allResults)]);
