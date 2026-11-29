const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const s4Match = html.match(/<section[^>]*class="[^"]*section-beidge is-relative[^"]*"[\s\S]*?<\/section>/);
if (s4Match) {
  console.log(s4Match[0]);
}
