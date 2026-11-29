const fs = require('fs');
const content = fs.readFileSync('previas/dr-ricardo-andrade/index.html', 'utf8');

const servicesMatch = content.match(/<section[^>]*id="services"[^>]*>([\s\S]*?)<\/section>/);
if (servicesMatch) {
  console.log('Services length:', servicesMatch[0].length);
  const cards = servicesMatch[0].match(/<div[^>]*class="[^"]*service-card[^"]*"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g);
  console.log('Cards found:', cards ? cards.length : 0);
  console.log('Sample of services:\n', servicesMatch[0].slice(0, 1000));
} else {
  console.log('No #services found');
}
