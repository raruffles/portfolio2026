const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

const navMatch = html.match(/<div data-menu="menu-wrap"[\s\S]*?<\/nav>/);
if (navMatch) {
  console.log(navMatch[0].slice(0, 2000));
}
