const fs = require('fs');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const regex = /\.hero[^{]*\{[^}]*\}/g;
console.log(css.match(regex));
