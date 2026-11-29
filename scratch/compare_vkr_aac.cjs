const fs = require('fs');
const vkr = fs.readFileSync('c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/vkr/index.html', 'utf8').split('\n');
const aac = fs.readFileSync('c:/portfólio/Portfólio-site/portfólio-raphael-codado-na-mão/previas/aac-planejados/index.html', 'utf8').split('\n');

for (let i = 0; i < Math.min(vkr.length, aac.length); i++) {
  if (vkr[i] !== aac[i]) {
    console.log(`L${i+1}:`);
    console.log('  VKR:', vkr[i].trim());
    console.log('  AAC:', aac[i].trim());
  }
}
