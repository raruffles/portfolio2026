const https = require('https');

const urls = ['https://planejados.dreamhousewg.com.br/', 'https://dreamhousewg.com.br/'];
urls.forEach(u => {
  https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 8000 }, (res) => {
    console.log(u, res.statusCode);
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      const title = d.match(/<title>(.*?)<\/title>/i)?.[1];
      console.log('Title:', title);
      const imgs = [...d.matchAll(/<img[^>]+src="([^"]+)"/gi)].map(m => m[1]);
      console.log('Images count:', imgs.length, 'sample:', imgs.slice(0, 5));
    });
  }).on('error', e => console.log(u, 'ERR:', e.message));
});
