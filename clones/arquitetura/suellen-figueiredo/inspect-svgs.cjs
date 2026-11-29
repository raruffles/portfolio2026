const fs = require('fs');
const h = fs.readFileSync(require('path').join(__dirname, 'index.html'), 'utf8');
const re = /<svg[^>]*viewBox="([^"]+)"/g;
let m;
while ((m = re.exec(h))) {
  if (m[1] === '0 0 17 11') continue;
  console.log('\n@' + m.index, m[1]);
  console.log(JSON.stringify(h.slice(Math.max(0, m.index - 300), m.index)));
}
// also find preloader markup
const i = h.indexOf('preloader');
console.log('\nPRELOADER first idx', i);
const re2 = /class="[^"]*preloader[^"]*"/g;
while ((m = re2.exec(h))) console.log(m.index, m[0]);
