import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { join } from 'node:path';
import { after, before, beforeEach, test } from 'node:test';
import { createApp } from '../server/app.js';
import { openDb } from '../server/db.js';
import { loadStatic } from '../server/static.js';

const db = openDb(':memory:');
let server, base, sent = [], failSend = false;
const send = async (s, p) => {
  if (failSend) throw new Error('gagal');
  sent.push(p.type);
};
const sub = (id, host = 'fcm.googleapis.com') => ({
  endpoint: `https://${host}/fcm/send/${id}`,
  keys: { p256dh: randomBytes(65).toString('base64url'), auth: randomBytes(16).toString('base64url') },
});
const body = (x = {}) => ({
  subscription: sub('a'), tz: 'Asia/Jakarta', times: { sarapan: 420, camilan: 600, siang: 750, malam: 1110 },
  done: { date: '2026-12-28', slots: [] }, ...x,
});
let ip = 0;
const post = (path, b, headers = {}) =>
  fetch(base + path, {
    method: 'POST', body: JSON.stringify(b),
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.0.0.${ip}`, ...headers },
  });

before(async () => {
  server = createApp({ db, send, publicKey: 'KUNCI', files: loadStatic(join(import.meta.dirname, '../public')) });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());
beforeEach(() => {
  for (const s of db.all()) db.remove(s.endpoint);
  sent = [];
  failSend = false;
  ip++;
});

test('menyalakan, memperbarui, menunda, memindah, dan mematikan pengingat', async () => {
  const b = body();
  assert.equal((await post('/api/reminder', b)).status, 200);
  assert.equal((await post('/api/reminder', { ...b, done: { date: '2026-12-28', slots: ['siang', 'ngawur'] } })).status, 200);
  assert.deepEqual(sent, ['welcome'], 'percobaan hanya sekali');
  assert.deepEqual(db.all()[0].done.slots, ['siang']);

  const { endpoint } = b.subscription;
  assert.equal((await post('/api/reminder/snooze', { endpoint, slot: 'malam', date: '2026-12-28' })).status, 200);
  assert.equal(db.all()[0].snooze.slot, 'malam');

  const baru = sub('b');
  assert.equal((await post('/api/reminder/move', { oldEndpoint: endpoint, subscription: baru })).status, 200);
  assert.deepEqual(db.all().map((s) => s.endpoint), [baru.endpoint]);

  assert.equal((await post('/api/reminder/off', { endpoint: baru.endpoint })).status, 200);
  assert.equal(db.count(), 0);
});

test('menolak alamat di luar layanan notifikasi resmi', async () => {
  for (const host of ['127.0.0.1', 'contoh.com', 'fcm.googleapis.com.contoh.com', 'fcm.googleapis.com:8443', 'xpush.apple.com']) {
    assert.equal((await post('/api/reminder', body({ subscription: sub('a', host) }))).status, 400, host);
  }
  assert.equal((await post('/api/reminder', body({ subscription: sub('a', 'web.push.apple.com') }))).status, 200);
});

test('menolak isian yang salah', async () => {
  for (const x of [{ tz: 'Bulan/Kawah' }, { times: { sarapan: 1 } }, { done: null }, { subscription: null }]) {
    assert.equal((await post('/api/reminder', body(x))).status, 400);
  }
  assert.equal((await post('/api/reminder', body(), { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await post('/api/reminder', { x: 'a'.repeat(9000) })).status, 413);
});

test('kalau notifikasi percobaan gagal, pengingat tidak dianggap aktif', async (t) => {
  t.mock.method(console, 'error', () => {});
  failSend = true;
  assert.equal((await post('/api/reminder', body())).status, 502);
  assert.equal(db.count(), 0);
});

test('membatasi permintaan yang terlalu sering per alamat', async () => {
  const hit = () => post('/api/reminder/off', { endpoint: sub('z').endpoint });
  for (let i = 0; i < 60; i++) assert.equal((await hit()).status, 200);
  assert.equal((await hit()).status, 429);
  ip++;
  assert.equal((await hit()).status, 200);
});

test('halaman, sw.js, dan cache', async () => {
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
  assert.equal((await fetch(base + '/', { headers: { 'If-None-Match': r.headers.get('etag') } })).status, 304);

  const sw = await (await fetch(base + '/sw.js')).text();
  const files = JSON.parse(sw.match(/FILES = (\[.*?\]);/)[1]);
  assert.ok(files.includes('/') && files.includes('/js/app.js'));
  for (const f of files) assert.equal((await fetch(base + f)).status, 200, f);
  assert.equal((await fetch(base + '/server/app.js')).status, 404);
  assert.equal((await fetch(base + '/..%2fpackage.json')).status, 404);
});

test('batas makan boleh ada atau tidak, tapi harus berupa jam', async () => {
  const b = body();
  assert.equal((await post('/api/reminder', { ...b, times: { ...b.times, batas: 1140 } })).status, 200);
  assert.equal(db.all()[0].times.batas, 1140);
  assert.equal((await post('/api/reminder', b)).status, 200);
  assert.equal(db.all()[0].times.batas, undefined);
  assert.equal((await post('/api/reminder', { ...b, times: { ...b.times, batas: 'malam' } })).status, 400);
});
