import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decode, encode, greeting, message } from '../public/js/personal.js';
import { S, ago, dk, week } from '../public/js/store.js';

test('link pesan bolak-balik utuh, termasuk emoji', () => {
  const v = { name: 'Uji', from: 'Coba', msgs: ['Makan dulu ya 💜', 'Semangat "hari" <ini>'] };
  assert.deepEqual(decode('https://contoh.id/#untuk-' + encode(v)), v);
  assert.deepEqual(decode('untuk-' + encode(v)), v);
});
test('link rusak ditolak, dan isi yang berlebihan dipotong', () => {
  for (const x of ['', 'https://contoh.id/', '#untuk-', '#untuk-abc', 'untuk-' + btoa('{"a":1}').replace(/=/g, ''), 'untuk-' + encode({})]) {
    assert.equal(decode(x), null, x);
  }
  const v = decode('untuk-' + encode({ name: 'x'.repeat(99), msgs: Array(50).fill('y'.repeat(500)) }));
  assert.equal(v.name.length, 24);
  assert.equal(v.msgs.length, 12);
  assert.equal(v.msgs[0].length, 120);
});
test('pesan berganti tiap waktu makan', () => {
  S.me = { name: '', from: '', msgs: ['a', 'b', 'c', 'd', 'e'] };
  const hari = ['sarapan', 'camilan', 'siang', 'malam'].map((s) => message('2026-12-28', s));
  assert.equal(new Set(hari).size, 4);
  assert.notEqual(message('2026-12-29', 'siang'), message('2026-12-28', 'siang'));
  S.me.msgs = [];
  assert.equal(message('2026-12-28', 'siang'), '');
});
test('sapaan mengikuti jam', () => {
  assert.deepEqual([5, 12, 16, 19, 2].map(greeting), ['Selamat pagi', 'Selamat siang', 'Selamat sore', 'Selamat malam', 'Selamat malam']);
});
test('ringkasan minggu memisahkan 7 hari ini dan 7 hari sebelumnya', () => {
  const makan = { siang: { t: 750 }, malam: { t: 1110 } };
  S.log = {
    [dk(ago(0))]: { eat: makan, sick: [] },
    [dk(ago(6))]: { eat: makan, sick: [{ t: 800, f: [] }] },
    [dk(ago(7))]: { eat: {}, sick: [{ t: 800, f: [] }] },
    [dk(ago(8))]: { eat: {}, sick: [] },
  };
  assert.deepEqual(week(), { good: 1, bad: 1, meals: 4 });
  assert.deepEqual(week(7), { good: 0, bad: 1, meals: 0 });
});
