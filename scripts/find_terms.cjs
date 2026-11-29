const fs = require('fs');
const content = fs.readFileSync('previas/dr-ricardo-andrade/index.html', 'utf8');
const lines = content.split('\n');
lines.forEach((l, i) => {
  if (l.includes('Aesthetic dentistry') || l.includes('Wisdom tooth') || l.includes('Veneers')) {
    console.log(`Line ${i + 1}: ${l.trim().slice(0, 100)}`);
  }
});
