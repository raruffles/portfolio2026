const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const scriptMatches = html.match(/<script[^>]*>[\s\S]*?<\/script>/gi) || [];
console.log(scriptMatches[2]);
