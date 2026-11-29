const fs = require('fs');
const css = fs.readFileSync('clones/marcearia/VKR/assets/style_2.css', 'utf8');

const regex = /\.(?:words-project|words-big-img|words-thumbnail|words-testi-block|words-items)[^{]*\{[^}]*\}/g;
let match;
while ((match = regex.exec(css)) !== null) {
  console.log(match[0]);
}
