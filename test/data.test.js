import assert from 'node:assert/strict';
import { test } from 'node:test';
import { art } from '../public/js/art.js';
import { F, N, NUT, R, SLOTS, nut } from '../public/js/data.js';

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
