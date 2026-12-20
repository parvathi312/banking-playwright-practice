const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const base = path.join(__dirname, 'app');
http.createServer((req, res) => {
  const file = req.url === '/' ? 'index.html' : req.url.slice(1);
  if (!['index.html', 'app.js', 'style.css'].includes(file)) { res.writeHead(404); return res.end('Not found'); }
  const type = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
  res.writeHead(200, {'Content-Type': type});
  fs.createReadStream(path.join(base, file)).pipe(res);
}).listen(4173, '127.0.0.1', () => console.log('Demo bank at http://127.0.0.1:4173'));
