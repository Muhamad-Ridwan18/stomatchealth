import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};
const hash = (b) => createHash('sha256').update(b).digest('base64url').slice(0, 16);

/**
 * Muat seluruh folder public ke memori. sw.js diisi daftar berkas dan versinya,
 * sehingga aplikasi di HP memperbarui diri setiap kali isi public berubah.
 */
export function loadStatic(dir) {
  const files = new Map();
  for (const e of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    const path = join(e.parentPath, e.name);
    files.set('/' + relative(dir, path).split(sep).join('/'), readFileSync(path));
  }
  const cached = [...files.keys()].filter((p) => p !== '/sw.js' && !p.endsWith('.txt')).sort();
  const version = hash(cached.map((p) => p + hash(files.get(p))).join() + files.get('/sw.js'));
  const list = cached.map((p) => (p === '/index.html' ? '/' : p));
  files.set(
    '/sw.js',
    Buffer.from(`const VERSION = '${version}';\nconst FILES = ${JSON.stringify(list)};\n${files.get('/sw.js')}`),
  );

  const out = new Map();
  for (const [path, body] of files) {
    const type = TYPES[extname(path)] ?? 'application/octet-stream';
    const text = /text|json|svg/.test(type);
    out.set(path === '/index.html' ? '/' : path, {
      type,
      etag: `"${hash(body)}"`,
      body,
      br: text && brotliCompressSync(body),
      gzip: text && gzipSync(body),
    });
  }
  return out;
}

export function serveStatic(files, req, res, path) {
  const f = files.get(path);
  if (!f) return false;
  const accept = req.headers['accept-encoding'] ?? '';
  const enc = f.br && /\bbr\b/.test(accept) ? 'br' : f.gzip && /\bgzip\b/.test(accept) ? 'gzip' : null;
  const headers = { ETag: f.etag, 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match']?.includes(f.etag)) {
    res.writeHead(304, headers).end();
    return true;
  }
  const body = enc ? f[enc] : f.body;
  res.writeHead(200, {
    ...headers,
    'Content-Type': f.type,
    'Content-Length': body.length,
    ...(enc && { 'Content-Encoding': enc }),
  });
  res.end(req.method === 'HEAD' ? undefined : body);
  return true;
}
