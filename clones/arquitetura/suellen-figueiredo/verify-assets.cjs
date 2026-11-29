const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// Match only standard img/script src in HTML tags
const imgRegex = /<img[^>]+src="([^"]+)"/g;
let match;
const checked = new Set();
let missing = 0;

while ((match = imgRegex.exec(html)) !== null) {
  const src = match[1];
  if (src.startsWith('http') || src.includes('+') || src.includes('$')) continue;
  if (checked.has(src)) continue;
  checked.add(src);

  const fullPath = path.join(__dirname, src);
  if (!fs.existsSync(fullPath)) {
    console.error('MISSING ASSET:', src, '->', fullPath);
    missing++;
  } else {
    console.log('OK:', src);
  }
}

console.log(`\nAsset check finished: ${checked.size} unique local image assets verified, ${missing} missing.`);
if (missing > 0) process.exit(1);
