// Servidor local para ver o site no computador. Uso: node servidor.js  →  http://localhost:4330
// Não vai para a hospedagem: lá o site funciona só com os arquivos.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const raiz = __dirname;
const porta = 4330;
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

http
  .createServer((pedido, resposta) => {
    const caminho = decodeURIComponent(pedido.url.split('?')[0]);
    let arquivo = path.join(raiz, caminho);
    const dentro = arquivo.startsWith(raiz) && !caminho.includes('/.');

    if (dentro && fs.existsSync(arquivo) && fs.statSync(arquivo).isDirectory()) {
      if (!caminho.endsWith('/')) {
        resposta.writeHead(301, { Location: caminho + '/' });
        return resposta.end();
      }
      arquivo = path.join(arquivo, 'index.html');
    }
    if (!dentro || !fs.existsSync(arquivo)) {
      resposta.writeHead(404, { 'Content-Type': tipos['.html'] });
      return resposta.end(fs.readFileSync(path.join(raiz, '404.html')));
    }
    resposta.writeHead(200, {
      'Content-Type': tipos[path.extname(arquivo).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(arquivo).pipe(resposta);
  })
  .listen(porta, '127.0.0.1', () => console.log(`Site em http://localhost:${porta}`));
