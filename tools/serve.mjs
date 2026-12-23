// Tiny static server for local testing. No dependencies.
//   node tools/serve.mjs          -> this computer only (http://localhost:8080)
//   node tools/serve.mjs --phone  -> also reachable from phones on the same Wi-Fi
// Another port: PowerShell  $env:PORT=9000; npm run serve   |   Git Bash  PORT=9000 npm run serve
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const phone = process.argv.includes('--phone');
const host = phone ? '0.0.0.0' : '127.0.0.1';
const port = Number(process.env.PORT) || 8080;

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.pdf': 'application/pdf'
};

// Only the public site is served: no dotfiles, tools, docs or node_modules.
const hidden = /(^|\/)(\.|node_modules|tools|docs|checks|CLAUDE)/;

const server = http.createServer(async (req, res) => {
  try {
    let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '');
    if (hidden.test(rel)) return send(res, 404, 'Not found');
    let file = path.resolve(root, rel);
    if (file !== root && !file.startsWith(root + path.sep)) return send(res, 403, 'Forbidden');
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) { file = path.join(file, 'index.html'); info = await stat(file).catch(() => null); }
    if (!info) return send(res, 404, 'Not found');
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(await readFile(file));
  } catch {
    send(res, 400, 'Bad request');
  }
});

function send(res, code, text) {
  res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}

server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is busy. Close the other server (Ctrl+C in its terminal), or use another port: $env:PORT=9000; npm run serve` : e.message);
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`Site: http://localhost:${port}`);
  if (phone) {
    const lan = Object.values(os.networkInterfaces()).flat()
      .filter(a => a && a.family === 'IPv4' && !a.internal).map(a => a.address);
    for (const ip of lan) console.log(`Phone (same Wi-Fi): http://${ip}:${port}`);
    console.log('If the phone can\'t open it, allow Node.js through Windows Firewall (private networks).');
    console.log('Some university / dorm Wi-Fi blocks devices from seeing each other: use the phone\'s hotspot.');
  }
  console.log('Stop with Ctrl+C.');
});
