const fs = require('fs');
const path = require('path');

function search(dir) {
  const list = fs.readdirSync(dir);
  for (const f of list) {
    if (f === 'node_modules' || f === '.git' || f === '.gemini' || f === 'clones') continue;
    const p = path.join(dir, f);
    try {
      if (fs.statSync(p).isDirectory()) {
        search(p);
      } else if (f.endsWith('.md') || f.endsWith('.txt') || f.endsWith('.json') || f.endsWith('.html') || f.endsWith('.js')) {
        const content = fs.readFileSync(p, 'utf8');
        if (content.toLowerCase().includes('sellu')) {
          console.log('Found sellu in:', p);
        }
      }
    } catch(e) {}
  }
}
search('.');
console.log('Search finished');
