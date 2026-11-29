const fs = require('fs');
const path = require('path');
const https = require('https');

const assetsDir = path.join(__dirname, 'assets');

const filesToDownload = [
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/06/ricardo-andrade-imagem-doutor-principal.jpg', name: 'dr-ricardo-principal.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/06/ricardo-andrade-imagem-doutor-secundaria.jpg', name: 'dr-ricardo-secundaria.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-ricardo-andrade-logo-menu.png', name: 'logo-dr-ricardo-menu.png' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/03/01-home-ricardo-andrade-logo-rodape.png', name: 'logo-dr-ricardo-rodape.png' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/ricardo-andrade-a-clinica-01.jpg', name: 'clinica-foto-01.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/ricardo-andrade-a-clinica-02.jpg', name: 'clinica-foto-02.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/ricardo-andrade-a-clinica-03.jpg', name: 'clinica-foto-03.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-dr-ricardo-andrade-imagem-mamas.jpg', name: 'procedimento-mamas.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-dr-ricardo-andrade-imagem-corporais.jpg', name: 'procedimento-corporais.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-dr-ricardo-andrade-imagem-faciais.jpg', name: 'procedimento-faciais.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-dr-ricardo-andrade-imagem-procedimentos.jpg', name: 'procedimento-laser.jpg' },
  { url: 'https://ricardoandrade.com.br/wp-content/uploads/2021/02/01-home-dr-ricardo-andrade-imagem-youtube.png', name: 'dr-ricardo-youtube.png' }
];

function download(item) {
  return new Promise((resolve, reject) => {
    const dest = path.join(assetsDir, item.name);
    https.get(item.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, res => {
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${item.url}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✓ Downloaded ${item.name} (${fs.statSync(dest).size} bytes)`);
        resolve(item.name);
      });
      file.on('error', reject);
    }).on('error', reject);
  });
}

async function run() {
  for (const item of filesToDownload) {
    try {
      await download(item);
    } catch (e) {
      console.warn(`Could not download ${item.name}:`, e.message);
    }
  }
}

run();
