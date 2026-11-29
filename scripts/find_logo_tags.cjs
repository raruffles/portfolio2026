const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const regex = /<img[^>]*01-home-ricardo-andrade-logo-menu\.png[^>]*>/gi;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log('Match at index:', match.index);
  console.log(match[0]);
}
