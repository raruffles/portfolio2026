const fs = require('fs');
const dir = 'clones/estetica-e-beleza/dr.ricardo-andrade/assets';
const files = fs.readdirSync(dir);
const images = files.filter(f => f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.avif') || f.endsWith('.webp'));
console.log('Images in assets:', images);
