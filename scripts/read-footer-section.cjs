const fs = require('fs');
const html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');
const lines = html.split('\n');

console.log('=== TESTIMONIALS (WORDS) ===');
console.log(lines.slice(1820, 1980).join('\n'));

console.log('=== FOOTER ===');
console.log(lines.slice(1980, 2090).join('\n'));
