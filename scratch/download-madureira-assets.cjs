const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = 'clones/energia-eletrica/madureira-nr10/assets';
fs.mkdirSync(targetDir, { recursive: true });

const urls = [
  { name: 'logo-hor.avif', url: 'https://madureiranr10.com.br/wp-content/uploads/2026/08/Logo-Madureira-NR-10-Hor-1024x273.avif' },
  { name: 'logo-icon.avif', url: 'https://madureiranr10.com.br/wp-content/uploads/2026/08/Logo-Madureira-nr-10.avif' },
  { name: 'eletricista-hero.avif', url: 'https://madureiranr10.com.br/wp-content/uploads/2026/11/Eletricista-MadureiraNR-10-926x1024.avif' },
  { name: 'cliente-avaliacao.avif', url: 'https://madureiranr10.com.br/wp-content/uploads/2026/08/Cliente-Madureira-nr-10-1024x691.avif' }
];

urls.forEach(item => {
  const dest = path.join(targetDir, item.name);
  https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
    if (res.statusCode === 200) {
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => console.log('Downloaded:', item.name, 'size:', fs.statSync(dest).size));
    } else {
      console.error('Failed to download:', item.name, res.statusCode);
    }
  }).on('error', err => console.error(err));
});
