const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

console.log('Occurrences of Aesthetic dentistry:', (html.match(/Aesthetic dentistry/gi) || []).length);
console.log('Occurrences of Book an Appointment:', (html.match(/Book an Appointment/gi) || []).length);
console.log('Occurrences of Wisdom tooth:', (html.match(/Wisdom tooth/gi) || []).length);
console.log('Occurrences of Fale Conosco no WhatsApp:', (html.match(/Fale Conosco no WhatsApp/gi) || []).length);
console.log('Total services cards:', (html.match(/class="service-card"/g) || []).length);
