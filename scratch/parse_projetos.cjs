const fs = require('fs');

const content = fs.readFileSync('C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.system_generated/steps/5231/output.txt', 'utf8');

console.log('Total length:', content.length);

const cardBlocks = content.split(/<div [^>]*class="[^"]*e-loop-item/);
console.log('Blocks count:', cardBlocks.length);

const cards = [];
for (let i = 1; i < cardBlocks.length; i++) {
  const b = cardBlocks[i];
  const title = b.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i)?.[1]?.trim() || '';
  const link = b.match(/href="([^"]+)"/i)?.[1] || '';
  const img = b.match(/src="([^"]+)"/i)?.[1] || '';
  const year = b.match(/(\b202[0-9]\b)/)?.[1] || '';
  
  const cleanText = b.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  cards.push({ title, link, img, year, cleanText: cleanText.substring(0, 200) });
}

console.log('Found cards:', JSON.stringify(cards, null, 2));
