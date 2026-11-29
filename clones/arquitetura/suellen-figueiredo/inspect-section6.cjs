const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const s6Match = html.match(/<section[^>]*class="[^"]*section_words[^"]*"[\s\S]*?<\/section>/);
if (s6Match) {
  console.log(s6Match[0]);
}
