import assert from 'node:assert/strict';
import { test } from 'node:test';
import { merge, pack, unpack } from '../public/js/backup.js';
import { report } from '../public/js/report.js';
import { S, ago, dk, limit } from '../public/js/store.js';

const base = () => structuredClone({ ...S, log: {} });

test('batas makan 3 jam sebelum tidur, juga kalau tidur lewat tengah malam', () => {
  assert.equal(limit(1320), 1140);
  assert.equal(limit(0), 1260);
  assert.equal(limit(120), 1380);
  assert.equal(limit(1200), 1020);
});

test('cadangan yang disimpan bisa dipulihkan utuh', () => {
  const s = {
    ...base(),
    bed: 1380,
    fav: ['pepaya'],
    hide: ['susu'],
    me: { name: 'A', from: 'B', msgs: ['Halo'] },
    log: { '2026-12-20': { eat: { siang: { t: 750, food: 'Bakso' }, malam: { t: 1110, menu: 'sup-ayam' } }, sick: [{ t: 800, f: ['pedas'] }], plan: {} } },
  };
  const out = merge(base(), unpack(pack(s)));
  for (const k of ['t', 'bed', 'fav', 'hide', 'me', 'log']) assert.deepEqual(out[k], s[k], k);
});

test('memulihkan tidak menimpa atau menggandakan yang sudah ada', () => {
  const day = (food, t) => ({ eat: { siang: { t: 750, food } }, sick: [{ t, f: [] }] });
  const lama = { ...base(), bed: 1380, log: { '2026-12-20': { ...day('Soto', 800), eat: { siang: { t: 750, food: 'Soto' }, malam: { t: 1110 } } } } };
  const s = { ...base(), log: { '2026-12-20': day('Bubur', 800) } };
  const satu = merge(s, unpack(pack(lama)));
  assert.equal(satu.log['2026-12-20'].eat.siang.food, 'Bubur');
  assert.ok(satu.log['2026-12-20'].eat.malam);
  assert.equal(satu.log['2026-12-20'].sick.length, 1);
  assert.equal(satu.bed, s.bed);
  assert.deepEqual(merge(satu, unpack(pack(lama))), satu);
});

test('berkas rusak ditolak dan isi yang tidak dikenal dibuang', () => {
  for (const x of ['', 'halo', '{}', '[]', 'null', '{"app":"stomatchealth"}', '{"app":"lain","data":{"log":{}}}']) assert.equal(unpack(x), null, x);
  const b = unpack(
    JSON.stringify({
      app: 'stomatchealth',
      at: 'kapan-kapan',
      data: {
        t: { sarapan: 'x' },
        bed: 600,
        fav: ['<img>', 'pepaya', 'pepaya'],
        hide: ['<b>'],
        me: { name: 5, msgs: 'x' },
        log: {
          '<img>': { eat: {} },
          '2026-02-31': { sick: [{ t: 1 }] },
          '2026-12-20': { eat: { siang: { t: '<b>' }, malam: { t: 1110, menu: '<img>' }, lain: { t: 1 } }, sick: [{ t: 5000 }, { t: 60, f: ['<b>', 'kopi'] }, null] },
          '2026-12-21': null,
        },
      },
    }),
  );
  assert.deepEqual(b.log, { '2026-12-20': { eat: { malam: { t: 1110 } }, sick: [{ t: 60, f: ['kopi'] }], plan: {} } });
  assert.deepEqual([b.at, b.t, b.bed, b.fav, b.hide, b.me.name, b.me.msgs], [null, null, null, ['pepaya'], [], '', []]);
});

test('laporan menghitung keluhan, makan larut, dan makanan sebelum tengah malam', () => {
  const k = (n) => dk(ago(n));
  const log = {
    [k(40)]: { eat: {}, sick: [{ t: 600, f: [] }] },
    [k(3)]: { eat: { malam: { t: 1320, food: 'Mi' } }, sick: [] },
    [k(2)]: { eat: { siang: { t: 750, food: 'Soto' }, malam: { t: 1100 } }, sick: [{ t: 60, f: ['pedas'] }, { t: 900, f: ['pedas'] }] },
  };
  const x = report(log, 28, 1320);
  assert.deepEqual([x.bad, x.good, x.events, x.empty, x.late, x.dinners], [1, 1, 2, 26, 1, 2]);
  assert.deepEqual(x.parts, [['Dini hari', 1], ['Sore', 1]]);
  assert.deepEqual(x.triggers, [['pedas', 2]]);
  assert.deepEqual(x.rows.map((r) => [r.t, r.before.map((e) => [e.food, e.gap])]), [[900, [['Soto', 150]]], [60, [['Mi', 180]]]]);
  assert.equal(report(log, 91, 1320).events, 3);
});
