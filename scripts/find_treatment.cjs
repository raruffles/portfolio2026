const fs = require('fs');
const content = fs.readFileSync('previas/dr-ricardo-andrade/index.html', 'utf8');
const cleanContent = content.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '');

const lines = cleanContent.split('\n');
lines.forEach((l, i) => {
  if (l.toLowerCase().includes('treatment') || l.toLowerCase().includes('dental')) {
    console.log(`Line ${i + 1}: ${l.trim().slice(0, 120)}`);
  }
});
