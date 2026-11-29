const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

// Find all elements with data-stagger-link
const staggerElements = html.match(/<[^>]+data-stagger-link[^>]*>[\s\S]*?<\/[^>]+>/gi) || [];
console.log('Stagger elements count:', staggerElements.length);
staggerElements.forEach((el, i) => {
  console.log(`Element ${i+1}:`);
  console.log(el.replace(/\s+/g, ' ').substring(0, 200));
});
