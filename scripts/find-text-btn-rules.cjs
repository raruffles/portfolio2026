const fs = require('fs');

const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

const regex = /[^{}]*text-btn[^{}]*\{[^}]*\}/gi;
let m;
while ((m = regex.exec(css)) !== null) {
  console.log('RULE:', m[0]);
}
