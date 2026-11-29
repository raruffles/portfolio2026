const fs = require('fs');
const snippet = fs.readFileSync('scripts/services-section-snippet.html', 'utf8');

const containerMatch = snippet.match(/<div[^>]*class="[^"]*services[^"]*"[^>]*>/gi);
console.log('Services container matches:', containerMatch);
