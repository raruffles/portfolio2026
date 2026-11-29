const fs = require('fs');
const html = fs.readFileSync('c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/dream-house/index.html', 'utf8');

const scriptBlocks = [...html.matchAll(/<script[\s\S]*?<\/script>/gi)];
console.log('Script blocks count:', scriptBlocks.length);

scriptBlocks.forEach((block, idx) => {
  const content = block[0];
  const lines = content.split('\n');
  lines.forEach((l, lIdx) => {
    if (l.includes('Dream House')) {
      console.log(`Block ${idx+1} L${lIdx+1}:`, l.trim().substring(0, 120));
    }
  });
});
