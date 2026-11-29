const fs = require('fs');
const list = JSON.parse(fs.readFileSync('clones/dr-ricardo/ricardo-image-list.json', 'utf8'));
console.log('Total images:', list.length);
list.forEach((img, idx) => console.log(`[${idx}] ${img}`));
