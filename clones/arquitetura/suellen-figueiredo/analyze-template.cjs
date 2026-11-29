const fs = require('fs');

const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

// Match sections
const sectionRegex = /<section[\s\S]*?<\/section>/g;
let match;
let count = 0;

while ((match = sectionRegex.exec(html)) !== null) {
  count++;
  const s = match[0];
  const classMatch = s.match(/class="([^"]+)"/);
  const headings = [];
  const hRegex = /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi;
  let hm;
  while ((hm = hRegex.exec(s)) !== null) {
    headings.push(hm[1].replace(/<[^>]+>/g, '').trim());
  }
  const images = [];
  const imgRegex = /<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"/gi;
  let im;
  while ((im = imgRegex.exec(s)) !== null) {
    images.push({ src: im[1], alt: im[2] });
  }

  console.log(`\n=== Section ${count} [${classMatch ? classMatch[1] : 'no-class'}] ===`);
  console.log(`Headings: ${headings.join(' | ') || 'None'}`);
  console.log(`Images (${images.length}):`, images.slice(0, 3));
}

// Footer
const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/);
if (footerMatch) {
  console.log('\n=== Footer ===');
  const s = footerMatch[0];
  const headings = (s.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi) || []).map(h => h.replace(/<[^>]+>/g, '').trim());
  console.log('Footer headings:', headings.join(' | '));
}
