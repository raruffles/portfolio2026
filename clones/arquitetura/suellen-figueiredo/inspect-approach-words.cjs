const fs = require('fs');
const html = fs.readFileSync('clones/bcg-building-design/index.original.html', 'utf8');

// Section 4 all items
const sec4Match = html.match(/<section[^>]*class="[^"]*section-beidge[^"]*"[\s\S]*?<\/section>/);
if (sec4Match) {
  const items = sec4Match[0].match(/<div role="listitem"[\s\S]*?<\/div><\/div><\/div>/g) || [];
  console.log('Section 4 items count:', items.length);
  const titles = sec4Match[0].match(/<div class="text-size-regular">([^<]+)<\/div>/g) || [];
  console.log('Section 4 titles:', titles.map(t => t.replace(/<[^>]+>/g, '')).slice(0, 15));
}

// Section 5: Approach
const sec5Match = html.match(/<section[^>]*class="[^"]*section_approach[^"]*"[\s\S]*?<\/section>/);
if (sec5Match) {
  console.log('\n=== SECTION 5 (Approach) ===');
  console.log(sec5Match[0].slice(0, 2500));
}

// Section 6: Words
const sec6Match = html.match(/<section[^>]*class="[^"]*section_words[^"]*"[\s\S]*?<\/section>/);
if (sec6Match) {
  console.log('\n=== SECTION 6 (Words) ===');
  console.log(sec6Match[0].slice(0, 2500));
}
