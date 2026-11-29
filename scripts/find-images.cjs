const fs = require('fs');
const html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');

const matches = [...html.matchAll(/(?:src|href|url)\s*[:=]\s*["']?([^"'()\s]+)/gi)];
const urls = [...new Set(matches.map(m => m[1]))];
console.log('Images and media:');
console.log(urls.filter(u => /\.(png|svg|jpg|jpeg|webp|gif)/i.test(u)));
