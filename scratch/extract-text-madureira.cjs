const fs = require('fs');
const html = fs.readFileSync('scratch/madureira-raw.html', 'utf8');

// Extract all text inside elements
const cleanHtml = html
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<svg[\s\S]*?<\/svg>/gi, '');

const pTags = cleanHtml.match(/<(p|h1|h2|h3|h4|li|span|a)[^>]*>([\s\S]*?)<\/\1>/gi) || [];
const textBlocks = pTags
  .map(tag => tag.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
  .filter(t => t.length > 25);

const unique = [...new Set(textBlocks)];
console.log('Total text blocks:', unique.length);
console.log('\n--- SAMPLE OF TEXT BLOCKS ---');
unique.forEach((t, i) => console.log(`${i+1}. ${t}`));
