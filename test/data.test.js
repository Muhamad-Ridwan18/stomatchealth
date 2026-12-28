import assert from 'node:assert/strict';
import { test } from 'node:test';
import { art, piece } from '../public/js/art.js';
import { BAHAN, F, N, NUT, R, SLOTS, nut, uses } from '../public/js/data.js';

test('setiap resep lengkap', () => {
  assert.equal(new Set(R.map((r) => r.id)).size, R.length);
  for (const r of R) {
    assert.ok(r.n && r.why && r.m > 0 && r.w.length && r.w.every((w) => SLOTS.includes(w)), r.id);
    assert.ok(r.b.length && r.b.every(([k, g, nama, takaran]) => N[k] && g >= 0 && nama && takaran), r.id);
    assert.ok(r.s.length && r.s.every(([teks, menit]) => teks && (menit === undefined || menit > 0)), r.id);
    assert.ok(nut(r).every((v) => Number.isFinite(v) && v >= 0), r.id);
  }
});
test('setiap bahan punya semua angka gizi', () => {
  for (const [k, v] of Object.entries(N)) assert.equal(v.length, NUT.length, k);
});
test('tetap ada menu di tiap waktu makan walau semua pemicu disembunyikan', () => {
  for (const s of SLOTS) assert.ok(R.some((r) => r.w.includes(s) && !r.c?.some((c) => F[c])), s);
});
test('waktu masak tidak lebih singkat dari jumlah penghitung waktunya', () => {
  for (const r of R) assert.ok(r.s.reduce((a, x) => a + (x[1] ?? 0), 0) <= r.m, r.id);
});
test('setiap resep punya gambar', () => {
  for (const r of R) assert.match(art(r), /^<svg/, r.id);
});
test('setiap bahan di saringan punya resep dan gambar, dan setiap resep bisa ditemukan', () => {
  for (const k of Object.keys(BAHAN)) {
    assert.ok(R.some((r) => uses(r, [k])), k);
    assert.match(piece(k), /^<svg/);
    for (const x of BAHAN[k][1]) assert.ok(N[x], x);
  }
  for (const r of R) assert.ok(Object.keys(BAHAN).some((k) => uses(r, [k])), r.id);
});
test('memilih beberapa bahan berarti resepnya memakai semuanya', () => {
  const l = R.filter((r) => uses(r, ['ayam', 'wortel', 'nasi']));
  assert.ok(l.length > 1);
  for (const r of l) for (const k of ['ayam', 'wortel']) assert.ok(r.b.some((b) => b[0] === k), r.id);
});
test('resep tidak memakai pantangan, dan namanya tidak ada yang kembar', () => {
  assert.equal(new Set(R.map((r) => r.n.toLowerCase())).size, R.length);
  for (const r of R)
    for (const b of r.b) assert.doesNotMatch(b[2], /cabai|santan|goreng|tomat|jeruk|bawang|cokelat|kopi|teh|mint|minyak|mentega/i, r.id);
});
