const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const sec5Match = html.match(/<section[^>]*class="[^"]*section_approach[^"]*"[\s\S]*?<\/section>/);
if (sec5Match) {
  console.log(sec5Match[0]);
}
