import { createServer } from 'node:http';
import { LIMIT, SLOTS } from './reminders.js';
import { serveStatic } from './static.js';

const SECURITY = {
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// Server mengirim permintaan ke alamat yang diberikan HP, jadi hanya layanan notifikasi resmi yang diterima.
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /(^|\.)push\.apple\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/,
  /(^|\.)notify\.windows\.com$/,
];
const MAX_SUBS = 50_000;
const WRITES_PER_MIN = 60;
const SNOOZE_MS = 15 * 60_000;

class Bad extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
const need = (ok, what) => {
  if (!ok) throw new Bad(`${what} tidak valid`);
};
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

function readEndpoint(v) {
  need(typeof v === 'string' && v.length < 2048 && URL.canParse(v), 'endpoint');
  const u = new URL(v);
  need(u.protocol === 'https:' && !u.port && !u.username && PUSH_HOSTS.some((h) => h.test(u.hostname)), 'endpoint');
  return v;
}
function readSubscription(v) {
  const endpoint = readEndpoint(v?.endpoint);
  const { p256dh, auth } = v.keys ?? {};
  const size = (s, n) => typeof s === 'string' && s.length < 200 && Buffer.from(s, 'base64url').length === n;
  need(size(p256dh, 65) && size(auth, 16), 'keys');
  return { endpoint, keys: { p256dh, auth } };
}
function readSettings(b) {
  const sub = readSubscription(b.subscription);
  need(typeof b.tz === 'string' && b.tz.length < 64, 'tz');
  try {
    new Intl.DateTimeFormat('en', { timeZone: b.tz });
  } catch {
    need(false, 'tz');
  }
  const times = {};
  for (const s of [...SLOTS, LIMIT]) {
    const t = b.times?.[s];
    if (s === LIMIT && t === undefined) continue;
    need(Number.isInteger(t) && t >= 0 && t < 1440, 'times');
    times[s] = t;
  }
  need(isDate(b.done?.date) && Array.isArray(b.done.slots), 'done');
  return { ...sub, tz: b.tz, times, done: { date: b.done.date, slots: SLOTS.filter((s) => b.done.slots.includes(s)) } };
}

async function readJson(req) {
  if (!/^application\/json\b/.test(req.headers['content-type'] ?? '')) throw new Bad('Harus JSON', 415);
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 8192) throw new Bad('Terlalu besar', 413);
    chunks.push(c);
  }
  let v;
  try {
    v = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    /* ditangani di bawah */
  }
  need(v && typeof v === 'object' && !Array.isArray(v), 'JSON');
  return v;
}

function rateLimiter() {
  let hits = new Map(),
    since = Date.now();
  return (ip) => {
    if (Date.now() - since > 60_000) {
      hits = new Map();
      since = Date.now();
    }
    const n = (hits.get(ip) ?? 0) + 1;
    hits.set(ip, n);
    if (n > WRITES_PER_MIN) throw new Bad('Terlalu sering, coba lagi sebentar', 429);
  };
}
// Di belakang Caddy/nginx pada mesin yang sama, alamat asli ada di entri terakhir X-Forwarded-For.
const clientIp = (req) => {
  const ip = req.socket.remoteAddress ?? '';
  const local = /^(::1|(::ffff:)?127\.)/.test(ip);
  return (local && req.headers['x-forwarded-for']?.split(',').at(-1).trim()) || ip;
};

export function createApp({ db, send, publicKey, files }) {
  const limit = rateLimiter();

  const routes = {
    'GET /api/health': () => ({ ok: true }),
    'GET /api/key': () => ({ publicKey }),

    // Simpan atau perbarui jadwal. Yang baru langsung menerima satu notifikasi percobaan.
    'POST /api/reminder': async (b) => {
      const s = readSettings(b);
      const isNew = !db.has(s.endpoint);
      if (isNew && db.count() >= MAX_SUBS) throw new Bad('Pengingat sedang penuh', 503);
      db.upsert(s);
      if (isNew) {
        try {
          await send(s, { type: 'welcome' });
        } catch (e) {
          db.remove(s.endpoint);
          console.error(`Notifikasi percobaan gagal: ${e.statusCode ?? e.code ?? e.message}`);
          throw new Bad('Notifikasi tidak bisa dikirim ke HP ini', 502);
        }
      }
      return { ok: true };
    },
    'POST /api/reminder/off': (b) => {
      db.remove(readEndpoint(b.endpoint));
      return { ok: true };
    },
    'POST /api/reminder/snooze': (b) => {
      const endpoint = readEndpoint(b.endpoint);
      need(SLOTS.includes(b.slot) && isDate(b.date), 'jadwal');
      if (!db.snooze(endpoint, { slot: b.slot, date: b.date }, Date.now() + SNOOZE_MS))
        throw new Bad('Pengingat tidak ditemukan', 404);
      return { ok: true };
    },
    // Browser kadang mengganti alamat notifikasinya sendiri.
    'POST /api/reminder/move': (b) => {
      const old = readEndpoint(b.oldEndpoint);
      if (!db.move(old, readSubscription(b.subscription))) throw new Bad('Pengingat tidak ditemukan', 404);
      return { ok: true };
    },
  };

  return createServer(async (req, res) => {
    for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v);
    const path = req.url.split('?')[0];
    const json = (status, body) => {
      res
        .writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
        .end(JSON.stringify(body));
    };
    try {
      const route = routes[`${req.method} ${path}`];
      if (route) {
        if (req.method === 'POST') limit(clientIp(req));
        return json(200, await route(req.method === 'POST' ? await readJson(req) : {}));
      }
      if ((req.method === 'GET' || req.method === 'HEAD') && serveStatic(files, req, res, path)) return;
      json(404, { error: 'Tidak ditemukan' });
    } catch (e) {
      if (!e.status) console.error(e);
      if (e.status === 413) res.setHeader('Connection', 'close');
      json(e.status ?? 500, { error: e.status ? e.message : 'Ada masalah di server' });
    }
  });
}
