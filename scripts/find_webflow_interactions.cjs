const fs = require('fs');
const dir = 'clones/estetica-e-beleza/dr.ricardo-andrade/assets';
const files = fs.readdirSync(dir).filter(f => f.startsWith('webflow.achunk') && f.endsWith('.js'));

files.forEach(f => {
  const content = fs.readFileSync(`${dir}/${f}`, 'utf8');
  if (content.includes('service-card') || content.includes('scale')) {
    console.log(`Found in ${f}: size ${content.length}`);
    const matches = content.match(/service-card[a-zA-Z0-9_-]*/g);
    if (matches) console.log('Matches:', [...new Set(matches)]);
  }
});

// Also check index.html for data-w-id or interactions
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');
const wIdMatches = [...html.matchAll(/data-w-id="([^"]*)"/g)].map(m => m[1]);
console.log('Total data-w-id in html:', wIdMatches.length);
