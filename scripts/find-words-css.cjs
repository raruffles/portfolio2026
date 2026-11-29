const fs = require('fs');
const s2 = fs.readFileSync('clones/marcearia/Sellu/assets/style_2.css', 'utf8');

const matches = [...s2.matchAll(/(\.[a-zA-Z0-9_\-\s,.:>+~]+)\{([^}]+)\}/g)];
const wordsMatches = matches.filter(m => m[1].includes('words'));
wordsMatches.forEach(m => console.log(m[1].trim() + ' { ' + m[2].trim() + ' }'));
