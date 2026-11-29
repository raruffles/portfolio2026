const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const s2Match = html.match(/<section[^>]*class="[^"]*section is-sticky[^"]*"[\s\S]*?<\/section>/);
if (s2Match) {
  console.log(s2Match[0]);
}
