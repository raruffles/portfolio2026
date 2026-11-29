const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PORT = parseInt(process.argv[2] || process.env.PORT || '3004', 10) || 3004;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

const rootPrefix = ROOT.endsWith(path.sep) ? ROOT : ROOT + path.sep;

function sendText(res, code, msg) {
  res.writeHead(code, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(msg);
}

function serveFile(res, filePath, isHead) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  if (isHead) {
    res.end();
    return;
  }
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      sendText(res, 500, 'Erro ao ler arquivo.');
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
}

const server = http.createServer((req, res) => {
  const isHead = req.method === 'HEAD';
  if (req.method !== 'GET' && !isHead) {
    sendText(res, 405, 'Method Not Allowed');
    return;
  }

  let rawPath = (req.url || '/').split('?')[0];
  try {
    rawPath = decodeURIComponent(rawPath);
  } catch {
    sendText(res, 400, 'Bad Request');
    return;
  }

  const rel = path.normalize(rawPath).replace(/^([/\\])+/, '');
  const target = rel ? path.resolve(ROOT, rel) : ROOT;

  if (target !== ROOT && !target.startsWith(rootPrefix)) {
    sendText(res, 403, 'Forbidden');
    return;
  }

  fs.stat(target, (err, stat) => {
    if (err) {
      sendText(res, 404, 'Not Found');
      return;
    }
    if (stat.isDirectory()) {
      const idx = path.join(target, 'index.html');
      fs.stat(idx, (idxErr, idxStat) => {
        if (idxErr || !idxStat.isFile()) {
          sendText(res, 404, 'Not Found');
          return;
        }
        serveFile(res, idx, isHead);
      });
      return;
    }
    if (stat.isFile()) {
      serveFile(res, target, isHead);
      return;
    }
    sendText(res, 404, 'Not Found');
  });
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error('[AVISO] A porta ' + PORT + ' ja esta ocupada por outro processo.');
  } else {
    console.error('[ERRO] Falha no servidor HTTP:', err ? err.message : err);
  }
  process.exit(1);
});

server.listen(PORT, () => {
  console.log('Servidor local ativo em http://localhost:' + PORT + '/');
  console.log('Pasta raiz servida: ' + ROOT);
  console.log('Pressione Ctrl+C para encerrar.');
});
