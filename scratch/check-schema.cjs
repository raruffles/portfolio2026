const fs = require('fs');
const html = fs.readFileSync('scratch/madureira-raw.html', 'utf8');
const schemas = html.match(/<script type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
console.log('Total JSON-LD schemas found:', schemas.length);
schemas.forEach(s => console.log(s));
