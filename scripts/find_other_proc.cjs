const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const idx = content.indexOf('other-procedures-wrapper');
console.log('Index of other-procedures-wrapper:', idx);
if (idx !== -1) {
  console.log(content.slice(idx - 200, idx + 400));
} else {
  console.log('Searching for "Conheça outros procedimentos"...');
  const idx2 = content.indexOf('Conheça outros procedimentos');
  if (idx2 !== -1) {
    console.log(content.slice(idx2 - 200, idx2 + 400));
  } else {
    console.log('Neither found');
  }
}
