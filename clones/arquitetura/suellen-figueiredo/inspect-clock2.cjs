const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const s15Match = html.match(/\/\/ ========= SITE \/ GSAP[\s\S]*?<\/script>/);
if (s15Match) {
  const lines = s15Match[0].split('\n');
  const clockLines = lines.filter(l => l.includes('time') || l.includes('Time') || l.includes('clock'));
  console.log('Clock lines:\n', clockLines.join('\n'));
}
