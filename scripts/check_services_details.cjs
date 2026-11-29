const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const startIdx = content.indexOf('<section data-services=""');
const endIdx = content.indexOf('</section>', startIdx);
console.log('Services Section Length:', endIdx - startIdx);
const sectionHTML = content.slice(startIdx, endIdx + 10);
// Count how many cards or items
const cards = sectionHTML.match(/<article data-service-card=""/g);
console.log('Cards count in services:', cards ? cards.length : 0);
console.log('Does it have other-procedures-wrapper?', sectionHTML.includes('other-procedures-wrapper'));
// Find titles of the cards
const titles = [...sectionHTML.matchAll(/<h3>(.*?)<\/h3>/g)].map(m => m[1]);
console.log('Card titles in services:', titles);
