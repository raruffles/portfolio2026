const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// 1. VKR MÓVEIS PLANEJADOS
const vkrSrc = path.join(rootDir, 'clones', 'marcearia', 'VKR');
const vkrDest = path.join(rootDir, 'previas', 'vkr');

fs.mkdirSync(vkrDest, { recursive: true });
fs.cpSync(vkrSrc, vkrDest, { recursive: true, force: true });
console.log('✓ Copied clones/marcearia/VKR to previas/vkr');

// Also copy to previas/vkr-moveis
const vkrAltDest = path.join(rootDir, 'previas', 'vkr-moveis');
fs.mkdirSync(vkrAltDest, { recursive: true });
fs.cpSync(vkrSrc, vkrAltDest, { recursive: true, force: true });
console.log('✓ Copied clones/marcearia/VKR to previas/vkr-moveis');

// Create root shortcuts
const vkrShortcutHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <meta http-equiv="refresh" content="0; url=previas/vkr/">
  <title>Prévia Exclusiva — VKR Móveis Planejados | Alto Padrão em Americana & SP</title>
</head>
<body style="background:#faf9f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; display:flex; justify-content:center; align-items:center; height:100vh; margin:0; color:#1a1918;">
  <div style="text-align:center; padding: 24px;">
    <h1 style="font-weight: 300; letter-spacing: 0.15em; font-size: 1.4rem; text-transform: uppercase; margin-bottom: 8px;">VKR Móveis Planejados — Americana & SP</h1>
    <p style="opacity: 0.7; font-size: 0.95rem;">Redirecionando para a prévia interativa... <a href="previas/vkr/" style="color:#b28351; font-weight:500;">Clique aqui se não carregar automaticamente</a>.</p>
  </div>
  <script>
    window.location.replace("previas/vkr/");
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(rootDir, 'previa-vkr.html'), vkrShortcutHtml, 'utf8');
fs.writeFileSync(path.join(rootDir, 'previa-vkr-moveis.html'), vkrShortcutHtml, 'utf8');
console.log('✓ Created previa-vkr.html and previa-vkr-moveis.html');
