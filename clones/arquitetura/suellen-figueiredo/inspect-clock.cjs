const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const s15Match = html.match(/\/\/ ========= SITE \/ GSAP[\s\S]*?<\/script>/);
if (s15Match) {
  const code = s15Match[0];
  const clockPart = code.match(/d-time[\s\S]*?\}/);
  console.log('Clock part:', clockPart ? clockPart[0] : 'not found');
}
