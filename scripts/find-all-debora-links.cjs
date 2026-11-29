const fs = require('fs');
const html = fs.readFileSync('clones/marcearia/Sellu/index.html', 'utf8');

const matches = [...html.matchAll(/wa\.me\/[^\s"']+/g)];
matches.forEach((m, idx) => {
  const decoded = decodeURIComponent(m[0]);
  if (/d[ée]bora/i.test(decoded)) {
    console.log(`[${idx}] ${m[0]} -> ${decoded}`);
  }
});
