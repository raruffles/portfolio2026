const https = require('https');
https.get('https://dreamhousewg.com.br/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const imgs = [...d.matchAll(/<img[^>]+src="([^"]+)"/gi)].map(m => m[1]);
    imgs.forEach(img => console.log(img));
  });
});
