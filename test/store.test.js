import assert from 'node:assert/strict';
import { test } from 'node:test';
import { S, ago, dk, foodName, pastFoods, pick, shown, suspects } from '../public/js/store.js';

const day = (eat, sick = []) => ({ eat, sick: sick.map((t) => ({ t, f: [] })) });

test('makanan yang pernah ditulis muncul dari yang terbaru, tanpa dobel', () => {
  S.log = {
    '2026-12-26': day({ siang: { t: 750, food: 'Nasi uduk' } }),
    '2026-12-27': day({ sarapan: { t: 420, food: 'Lontong' }, siang: { t: 750, menu: 'sup-ayam' }, malam: { t: 1110, food: 'Bakso' } }),
    '2026-12-28': day({ siang: { t: 750, food: 'Nasi uduk' } }),
  };
  assert.deepEqual(pastFoods(), ['Nasi uduk', 'Bakso', 'Lontong']);
  assert.equal(foodName('  nasi   UDUK '), 'Nasi uduk');
  assert.equal(foodName('Soto  ayam'), 'Soto ayam');
  assert.equal(foodName('   '), '');
});

test('makanan dicurigai kalau berulang kali disusul kambuh dalam 4 jam', () => {
  const log = {
    '2026-12-20': day({ siang: { t: 750, food: 'Bakso' }, sarapan: { t: 420, menu: 'oatmeal-pisang' } }, [900]),
    '2026-12-21': day({ siang: { t: 750, food: 'bakso' } }, [800]),
    '2026-12-22': day({ siang: { t: 750, food: 'Bakso' } }, [1100]), // terlalu lama
    '2026-12-23': day({ malam: { t: 1380, food: 'Mi instan' } }),
    '2026-12-24': day({ malam: { t: 1380, food: 'Mi instan' } }, [30]), // lewat tengah malam, setelah mi tanggal 23
    '2026-12-25': day({ siang: { t: 750 } }, [30, 800]),
  };
  assert.deepEqual(
    suspects(log).map((x) => [x.food, x.sick, x.n]),
    [['Mi instan', 2, 2], ['Bakso', 2, 3]],
  );
});

test('kambuh sebelum makan tidak dihitung', () => {
  const d = () => day({ siang: { t: 750, food: 'Soto' } }, [700]);
  assert.deepEqual(suspects({ '2026-12-20': d(), '2026-12-21': d() }), []);
});

test('saran menu tidak mengulang yang baru dimakan, dan menghormati pemicu', () => {
  S.log = {};
  S.hide = ['susu'];
  for (let i = 0; i < 4; i++) {
    const r = pick('siang');
    assert.ok(!Object.values(S.log).some((d) => d.eat.siang.menu === r.id));
    S.log[dk(ago(i))] = day({ siang: { t: 750, menu: r.id } });
  }
  for (const m of ['sarapan', 'camilan']) assert.ok(!pick(m).c?.includes('susu'));
  S.hide = [];
});

test('resep favorit muncul paling atas', () => {
  S.fav = ['semangka'];
  assert.equal(shown()[0].id, 'semangka');
  S.fav = [];
});
