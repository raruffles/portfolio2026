const fs = require('fs');

let html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');

// Ensure section_words is display: block with 100% width on all screen sizes
const oldWords = `.section_words {
  background-color: #ede8e3 !important;
  padding: 4rem 0 !important;
  position: relative !important;
  width: 100% !important;
}

.words-wrapper {
  width: 100% !important;
}`;

const newWords = `.section_words {
  display: block !important;
  background-color: #ede8e3 !important;
  padding: 4rem 0 !important;
  position: relative !important;
  width: 100% !important;
}

.words-wrapper {
  width: 100% !important;
  max-width: 100% !important;
  display: block !important;
}

.words-wrapper .container {
  width: 100% !important;
  max-width: 100% !important;
}

.words-wrapper .padding-global {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}`;

html = html.replace(oldWords, newWords);

fs.writeFileSync('clones/marcearia/Sellu/index.html', html, 'utf8');
console.log('Successfully updated .section_words styles!');
