const fs = require('fs');

const vkr = fs.readFileSync('clones/marcearia/VKR/index.html', 'utf8');
const jr = fs.readFileSync('previas/jr-marcenaria/index.html', 'utf8');

const vkrIdx = vkr.indexOf('id="projects"');
const vkrEnd = vkr.indexOf('id="process"');
const jrIdx = jr.indexOf('id="projects"');
const jrEnd = jr.indexOf('id="process"');

const vkrLines = vkr.substring(vkrIdx, vkrEnd).split('\n');
const jrLines = jr.substring(jrIdx, jrEnd).split('\n');

for (let i = 0; i < Math.max(vkrLines.length, jrLines.length); i++) {
  if (vkrLines[i] !== jrLines[i]) {
    console.log(`Diff at line ${i}:`);
    console.log(`VKR: ${vkrLines[i]}`);
    console.log(`JR : ${jrLines[i]}`);
  }
}
