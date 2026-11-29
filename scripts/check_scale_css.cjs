const fs = require('fs');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const matches = css.match(/[^{}]*scale\(0\)[^{}]*/g);
console.log('scale(0) in css:', matches);
