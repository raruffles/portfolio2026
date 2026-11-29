const fs = require('fs');
const html = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

// 1. Find where the mega menu / dropdown grid is
const menuMatches = [];
const regexMenu = /class="[^"]*nav[^"]*"|class="[^"]*dropdown[^"]*"|class="[^"]*menu[^"]*"/gi;
console.log('Matches with menu/nav/dropdown:', (html.match(regexMenu) || []).length);

// Let's find "Aesthetic dentistry" occurrences with context
let idx = 0;
while ((idx = html.indexOf('Aesthetic dentistry', idx)) !== -1) {
  console.log('--- AESTHETIC DENTISTRY AT', idx, '---');
  console.log(html.substring(Math.max(0, idx - 200), Math.min(html.length, idx + 300)));
  idx += 20;
}

// Let's find "Book an Appointment" occurrences with context
idx = 0;
while ((idx = html.indexOf('Book an Appointment', idx)) !== -1) {
  console.log('--- BOOK AN APPOINTMENT AT', idx, '---');
  console.log(html.substring(Math.max(0, idx - 150), Math.min(html.length, idx + 250)));
  idx += 20;
}
