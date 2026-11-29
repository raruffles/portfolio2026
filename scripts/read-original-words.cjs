const fs = require('fs');
let html;
try {
  html = fs.readFileSync('clones/marcearia/Sellu/index.html.bak', 'utf8');
} catch(e) {
  html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');
}

const wIdx = html.indexOf('class="words-items');
console.log(html.substring(wIdx, wIdx + 2000));
