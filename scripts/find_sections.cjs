const fs = require('fs');
const content = fs.readFileSync('previas/dr-ricardo-andrade/index.html', 'utf8');

const matches = content.match(/<section[^>]*id="([^"]*)"/g);
console.log('Section IDs:', matches);
