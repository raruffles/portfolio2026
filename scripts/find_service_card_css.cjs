const fs = require('fs');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const regex = /\.service-card[^\{]*\{[^\}]*\}/g;
const matches = css.match(regex);
console.log('Matches for .service-card in CSS:');
console.log(matches);
