const https = require('https');
const fs = require('fs');
const path = require('path');

const pages = [
  'https://ricardoandrade.com.br/',
  'https://ricardoandrade.com.br/dr-ricardo/',
  'https://ricardoandrade.com.br/a-clinica/',
  'https://ricardoandrade.com.br/cirurgias/',
  'https://ricardoandrade.com.br/resultados/',
  'https://ricardoandrade.com.br/protocolo-r24r/',
  'https://ricardoandrade.com.br/rinoplastia/',
  'https://ricardoandrade.com.br/blefaroplastia/',
  'https://ricardoandrade.com.br/contato/'
];

function fetchPage(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ url, status: res.statusCode, data }));
    }).on('error', e => resolve({ url, status: 500, data: '' }));
  });
}

async function run() {
  const allImgs = new Set();
  for (const p of pages) {
    const res = await fetchPage(p);
    console.log(`Page: ${p} (status: ${res.status})`);
    const matches = res.data.match(/https?:\/\/ricardoandrade\.com\.br\/wp-content\/uploads\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)/gi) || [];
    matches.forEach(m => allImgs.add(m));
  }
  
  console.log(`\nFound ${allImgs.size} total unique images from Dr. Ricardo site.`);
  const list = [...allImgs];
  fs.writeFileSync(path.join(__dirname, 'ricardo-image-list.json'), JSON.stringify(list, null, 2));
  list.slice(0, 30).forEach(i => console.log('Image:', i));
}

run();
