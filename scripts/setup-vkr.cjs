const fs = require('fs');
const path = require('path');

function copyDirSync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Copy Sellu to VKR
console.log('Copying Sellu to VKR...');
copyDirSync('clones/marcearia/Sellu', 'clones/marcearia/VKR');

// 2. Copy logo
const logoSrc = 'C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.user_uploaded/media_1793894883965_1429b40d.png';
fs.copyFileSync(logoSrc, 'clones/marcearia/VKR/assets/vkr-logo.png');
console.log('Logo copied to clones/marcearia/VKR/assets/vkr-logo.png');
