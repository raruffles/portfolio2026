const fs = require('fs');
const content = fs.readFileSync('clones/estetica-e-beleza/dr.ricardo-andrade/index.html', 'utf8');

const heroIdx = content.indexOf('<section class="hero"');
if (heroIdx !== -1) {
  console.log('Hero section HTML:');
  console.log(content.slice(heroIdx, heroIdx + 1500));
} else {
  const heroMatch = content.match(/<section[^>]*hero[^>]*>[\s\S]*?<\/section>/i);
  if (heroMatch) {
    console.log('Hero match:', heroMatch[0].slice(0, 1000));
  } else {
    console.log('No hero section found with <section');
  }
}
