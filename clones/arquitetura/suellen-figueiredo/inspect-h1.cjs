const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const idx = html.indexOf('<h1');
console.log(html.slice(idx - 100, idx + 400));
