const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');
const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

// Look for service-card__media in CSS and HTML
const regex1 = /\.service-card__media[^{]*\{[^}]*\}/g;
console.log('CSS rules for service-card__media:');
console.log(css.match(regex1));

// Look for data-dropdown in JS or CSS
const regex2 = /dropdown/gi;
let m;
while ((m = regex2.exec(html)) !== null) {
  console.log('dropdown in HTML at:', m.index);
  console.log(html.slice(Math.max(0, m.index - 50), Math.min(html.length, m.index + 100)));
  if (m.index > 50000) break;
}
