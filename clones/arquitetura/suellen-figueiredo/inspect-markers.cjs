const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

function showAround(target, len = 400) {
  const idx = html.indexOf(target);
  if (idx === -1) {
    console.log('NOT FOUND:', target);
    return;
  }
  console.log(`=== FOUND: ${target.slice(0, 30)} ===`);
  console.log(html.slice(Math.max(0, idx - 50), idx + len));
}

showAround('<title>');
showAround('<div class="nav-logo-el">');
showAround('<div class="home-hero-heading">');
showAround('<div class="betf-left-topper">');
showAround('<div class="description-content">');
showAround('<div class="featured-heading">');
showAround('<div class="words-wrapper">');
showAround('<footer');
