const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

// Inspect Navbar
const navMatch = html.match(/<nav[\s\S]*?<\/nav>/);
if (navMatch) {
  console.log('=== NAVBAR ===');
  console.log(navMatch[0].replace(/<svg[\s\S]*?<\/svg>/g, '[SVG]').slice(0, 1000));
}

// Inspect Section 4 (Featured Works)
const sec4Match = html.match(/<section[^>]*class="[^"]*section-beidge[^"]*"[\s\S]*?<\/section>/);
if (sec4Match) {
  console.log('=== SECTION 4 (Featured Works) ===');
  console.log(sec4Match[0].slice(0, 3000));
}
