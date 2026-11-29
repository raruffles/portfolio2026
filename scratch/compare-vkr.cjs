const fs = require('fs');

const vkr = fs.readFileSync('clones/marcearia/VKR/index.html', 'utf8');
const jr = fs.readFileSync('previas/jr-marcenaria/index.html', 'utf8');

const vkrIdx = vkr.indexOf('id="projects"');
const vkrEnd = vkr.indexOf('id="process"');
const jrIdx = jr.indexOf('id="projects"');
const jrEnd = jr.indexOf('id="process"');

const vkrProjects = vkr.substring(vkrIdx, vkrEnd);
const jrProjects = jr.substring(jrIdx, jrEnd);

console.log('Projects VKR length:', vkrProjects.length, 'JR length:', jrProjects.length);
console.log('Projects exactly identical?', vkrProjects === jrProjects);
