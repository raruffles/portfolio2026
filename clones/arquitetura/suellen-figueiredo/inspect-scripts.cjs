const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

// Find all script tags that have custom logic
const scriptTags = html.match(/<script[\s\S]*?<\/script>/gi) || [];
console.log('Total script tags:', scriptTags.length);
scriptTags.forEach((s, idx) => {
  const isExternal = /src="([^"]+)"/.exec(s);
  if (isExternal) {
    console.log(`Script ${idx+1}: external -> ${isExternal[1]}`);
  } else {
    const preview = s.replace(/<script[^>]*>/, '').replace(/<\/script>/, '').trim();
    console.log(`Script ${idx+1}: inline (${preview.length} chars) -> ${preview.slice(0, 80).replace(/\n/g, ' ')}...`);
  }
});
