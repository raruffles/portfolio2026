const fs = require('fs');

const css = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/assets/nova-dental-dev.webflow.shared.min.css', 'utf8');

// Look for anything related to duplicate text or button hover
const matches = [];
['button', 'text-btn', 'btn', 'stagger', 'plus'].forEach(k => {
  let idx = 0;
  while ((idx = css.indexOf(k, idx)) !== -1) {
    matches.push(css.substring(Math.max(0, idx - 40), Math.min(css.length, idx + 100)));
    idx += k.length + 150;
  }
});

console.log('Total matches found:', matches.length);
matches.slice(0, 20).forEach(m => console.log('---', m.replace(/\s+/g, ' ')));
