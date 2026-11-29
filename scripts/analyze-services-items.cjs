const fs = require('fs');
const snippet = fs.readFileSync('scripts/services-section-snippet.html', 'utf8');

const items = snippet.match(/<div[^>]*class="[^"]*services__col-item[^"]*"[^>]*>[\s\S]*?<\/article>\s*<\/div>/gi) || [];
console.log('Total services items:', items.length);

items.forEach((item, i) => {
  const num = (item.match(/class="service-card__number[^"]*">([^<]*)<\//) || [])[1];
  const title = (item.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1];
  const isEmpty = item.includes('data-service-card="empty"') || item.includes('w-dyn-bind-empty');
  console.log(`Card ${i+1}: num="${num}" title="${title ? title.replace(/\s+/g, ' ') : 'EMPTY'}" isEmpty=${isEmpty}`);
});
