// Development-only static server. Listens on 127.0.0.1 by default.
// SKETCH_HOST=0.0.0.0 (start-phone.cmd) opens it to the home network so a phone on the same Wi-Fi can test it.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'};
const allowed = new Set(['index.html','style.css','tools.css','data.js','logic.js','app.js','tools-data.js','tools-logic.js','tools.js','site-data.js','site.js','site.css','demo-content.js']);
const server = http.createServer((req,res) => {
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Referrer-Policy','no-referrer');
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); return res.end(); }
  let name;
  try { name = decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'') || 'index.html'; }
  catch { res.writeHead(400); return res.end(); }
  if (!allowed.has(name) && !/^assets\/[a-zA-Z0-9_.-]+$/.test(name)) { res.writeHead(404); return res.end('Not found'); }
  const file = path.resolve(root,name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file,(err,bytes) => {
    if(err) {res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
    res.end(req.method==='HEAD'?undefined:bytes);
  });
});
const host = process.env.SKETCH_HOST === '0.0.0.0' ? '0.0.0.0' : '127.0.0.1';
server.listen(4173,host,()=>{
  console.log('Local sketch: http://127.0.0.1:4173');
  if (host === '0.0.0.0') for (const list of Object.values(require('node:os').networkInterfaces())) for (const a of list) if (a.family === 'IPv4' && !a.internal) console.log(`Phone on the same Wi-Fi: http://${a.address}:4173`);
});
server.on('error',e=>{console.error(e.code === 'EADDRINUSE' ? 'Port 4173 already in use. Open http://127.0.0.1:4173 if this sketch is already running.' : e.message);process.exitCode=1;});
