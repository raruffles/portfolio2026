const fs = require('fs');
const html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');
const lines = html.split('\n');

lines.forEach((line, idx) => {
  if (line.includes('words-list') || line.includes('words-items') || line.includes('words-prev')) {
    if (idx > 2000) {
      console.log((idx+1) + ': ' + line.trim().slice(0, 100));
    }
  }
});
