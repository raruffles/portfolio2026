const fs = require('fs');
const html = fs.readFileSync('scratch/madureira-raw.html', 'utf8');

console.log('--- HEAD META TAGS ---');
const metas = html.match(/<meta[^>]+>/gi) || [];
metas.forEach(m => console.log(m));

console.log('\n--- HEADINGS ---');
const headings = html.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi) || [];
headings.forEach(h => console.log(h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()));

console.log('\n--- IMAGES ---');
const imgs = html.match(/<img[^>]+>/gi) || [];
imgs.forEach(img => {
  const srcMatch = img.match(/src=["']([^"']+)["']/i);
  const altMatch = img.match(/alt=["']([^"']+)["']/i);
  console.log('IMG:', srcMatch ? srcMatch[1] : 'none', '| ALT:', altMatch ? altMatch[1] : 'none');
});

console.log('\n--- LINKS & PHONES & EMAILS ---');
const links = html.match(/href=["']([^"']+)["']/gi) || [];
const uniqueLinks = [...new Set(links)];
uniqueLinks.forEach(l => {
  if (l.includes('wa.me') || l.includes('whatsapp') || l.includes('tel:') || l.includes('mailto:') || l.includes('instagram') || l.includes('facebook') || l.includes('maps')) {
    console.log(l);
  }
});
