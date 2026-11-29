const fs = require('fs');

function getImageSize(filePath) {
  const buf = fs.readFileSync(filePath);
  // Simple JPEG/PNG dimensions reader
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset < buf.length) {
      if (buf[offset] !== 0xff) break;
      const marker = buf[offset + 1];
      if (marker === 0xc0 || marker === 0xc2) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return { width, height, type: 'jpg' };
      }
      offset += 2 + buf.readUInt16BE(offset + 2);
    }
  } else if (buf[0] === 0x89 && buf[1] === 0x50) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return { width, height, type: 'png' };
  }
  return { size: buf.length };
}

const list = [
  'clones/estetica-e-beleza/dr.ricardo-andrade/assets/Cover-Clinique7.jpg',
  'clones/estetica-e-beleza/dr.ricardo-andrade/assets/Clinique_Zahi_vue_1_.jpg',
  'clones/estetica-e-beleza/dr.ricardo-andrade/assets/dr-ricardo-principal.jpg',
  'clones/estetica-e-beleza/dr.ricardo-andrade/ricardo-andrade-imagem-doutor-principal.jpg',
  'clones/estetica-e-beleza/dr.ricardo-andrade/assets/centro-cirurgico.jpg',
  'clones/estetica-e-beleza/dr.ricardo-andrade/assets/clinica-foto-01.jpg'
];

list.forEach(f => {
  if (fs.existsSync(f)) {
    console.log(f, getImageSize(f));
  }
});
