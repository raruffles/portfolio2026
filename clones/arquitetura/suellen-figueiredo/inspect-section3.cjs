const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const sec3Match = html.match(/<section[^>]*class="[^"]*section-brown[^"]*"[\s\S]*?<\/section>/);
if (sec3Match) {
  console.log(sec3Match[0]);
}
