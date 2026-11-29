const fs = require('fs');
const html = fs.readFileSync('c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/dream-house/index.html', 'utf8');
const lines = html.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('HouseDrawer')) {
    console.log(`L${idx+1}:`, l.trim());
  }
});
