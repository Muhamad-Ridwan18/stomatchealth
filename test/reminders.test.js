import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { openDb } from '../server/db.js';
import { dueReminder, localNow, tick } from '../server/reminders.js';

const TIMES = { sarapan: 420, camilan: 600, siang: 750, malam: 1110 };
const at = (hhmm, date = '2026-12-28') => Date.parse(`${date}T${hhmm}:00+07:00`);
const quiet = { error() {} };
const E = 'https://fcm.googleapis.com/fcm/send/a';
let db, sent;
const send = async (s, p) => void sent.push([s.endpoint, p.slot, p.date]);
const add = (x = {}) =>
  db.upsert({ endpoint: E, keys: { p256dh: 'x', auth: 'y' }, tz: 'Asia/Jakarta', times: TIMES, done: { date: '2026-12-28', slots: [] }, ...x });

beforeEach(() => {
  db = openDb(':memory:');
  sent = [];
});

test('waktu lokal mengikuti zona pengguna', () => {
  assert.deepEqual(localNow('Asia/Jakarta', at('00:05')), { date: '2026-12-28', min: 5 });
  assert.deepEqual(localNow('Asia/Jayapura', at('23:30')), { date: '2026-12-29', min: 90 });
});

test('mengingatkan tepat sekali per jadwal, lalu lagi besoknya', async () => {
  add();
  await tick(db, send, at('12:29'));
  assert.equal(sent.length, 0);
  await tick(db, send, at('12:30'));
  await tick(db, send, at('12:31'));
  assert.deepEqual(sent, [[E, 'siang', '2026-12-28']]);
  await tick(db, send, at('12:30', '2026-12-29'));
  assert.equal(sent.length, 2);
});

test('tidak mengingatkan yang sudah dimakan, yang sudah lama lewat, atau yang belum waktunya', async () => {
  add({ done: { date: '2026-12-28', slots: ['siang'] } });
  await tick(db, send, at('12:30'));
  await tick(db, send, at('08:00'));
  assert.equal(sent.length, 0);
});

test('catatan makan kemarin tidak menahan pengingat hari ini', async () => {
  add({ done: { date: '2026-12-27', slots: ['siang'] } });
  await tick(db, send, at('12:30'));
  assert.equal(sent.length, 1);
});

test('jam yang diundur diingatkan lagi di jam barunya', async () => {
  add();
  await tick(db, send, at('12:30'));
  add({ times: { ...TIMES, siang: 780 } });
  await tick(db, send, at('12:35'));
  assert.equal(sent.length, 1);
  await tick(db, send, at('13:00'));
  assert.equal(sent.length, 2);
});

test('dua jadwal berdekatan: hanya yang terbaru', () => {
  const sub = { tz: 'Asia/Jakarta', times: { ...TIMES, camilan: 735 }, done: {}, sent: {}, snooze: null };
  assert.equal(dueReminder(sub, at('12:30')).slot, 'siang');
});

test('tunda 15 menit datang sekali, dan batal kalau sudah makan', async () => {
  add();
  await tick(db, send, at('12:30'));
  db.snooze(E, { slot: 'siang', date: '2026-12-28' }, at('12:46'));
  await tick(db, send, at('12:45'));
  assert.equal(sent.length, 1);
  await tick(db, send, at('12:46'));
  await tick(db, send, at('12:47'));
  assert.equal(sent.length, 2);

  db.snooze(E, { slot: 'siang', date: '2026-12-28' }, at('13:05'));
  add({ done: { date: '2026-12-28', slots: ['siang'] } });
  await tick(db, send, at('13:05'));
  assert.equal(sent.length, 2);
  assert.equal(db.all()[0].snooze, null);
});

test('gagal sementara dicoba lagi, permintaan salah tidak, dan langganan mati dihapus', async () => {
  const fail = (statusCode) => async () => { throw Object.assign(new Error('x'), { statusCode }); };
  add();
  await tick(db, fail(503), at('12:30'), quiet);
  await tick(db, send, at('12:31'), quiet);
  assert.equal(sent.length, 1);

  await tick(db, fail(400), at('18:30'), quiet);
  await tick(db, send, at('18:31'), quiet);
  assert.equal(sent.length, 1);

  await tick(db, fail(410), at('07:00', '2026-12-29'), quiet);
  assert.equal(db.count(), 0);
});

test('batas makan diingatkan sekali, juga setelah makan malam, dan hanya kalau dinyalakan', async () => {
  const got = [];
  const keep = async (s, p) => void got.push(p);
  add({ times: { ...TIMES, batas: 1140 }, done: { date: '2026-12-28', slots: ['malam'] } });
  await tick(db, keep, at('19:00'));
  await tick(db, keep, at('19:01'));
  assert.deepEqual(got, [{ type: 'limit', slot: 'batas', date: '2026-12-28', time: 1140, eaten: true }]);
  add({ done: { date: '2026-12-29', slots: ['malam'] } });
  await tick(db, keep, at('19:00', '2026-12-29'));
  assert.equal(got.length, 1);
});
