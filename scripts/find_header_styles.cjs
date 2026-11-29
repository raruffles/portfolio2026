const fs = require('fs');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const regex = /\.header[^{]*\{[^}]*\}/g;
console.log(css.match(regex));

const regex2 = /\.nav[^{]*\{[^}]*\}/g;
console.log(css.match(regex2).slice(0, 10));
