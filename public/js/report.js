// Ringkasan untuk ditunjukkan ke dokter. Hanya menghitung yang dicatat, tanpa menyimpulkan penyebab.
import { SLOTS } from './data.js';
import { ago, counts, dk, limit, suspects } from './store.js';

const BEFORE = 4 * 60; // menit
const PARTS = [
  ['Dini hari', 0, 300],
  ['Pagi', 300, 660],
  ['Siang', 660, 900],
  ['Sore', 900, 1080],
  ['Malam', 1080, 1440],
];
const abs = (day, t) => Date.parse(day + 'T00:00Z') / 60000 + t;

/** Laporan `days` hari terakhir, termasuk hari ini. */
export function report(all, days, bed) {
  const keys = Array.from({ length: days }, (_, i) => dk(ago(days - 1 - i)));
  const log = Object.fromEntries(keys.filter((k) => all[k]).map((k) => [k, all[k]]));
  const dayList = Object.values(log),
    meals = (d) => Object.keys(d.eat).length;
  const sick = Object.entries(log).flatMap(([day, d]) => d.sick.map((s) => ({ day, ...s })));
  // Makanan dari sehari sebelumnya ikut dilihat, karena kambuh bisa lewat tengah malam.
  const eaten = [dk(ago(days)), ...keys].flatMap((day) =>
    SLOTS.filter((m) => all[day]?.eat[m]).map((slot) => ({ slot, ...all[day].eat[slot], at: abs(day, all[day].eat[slot].t) })),
  );
  const dinners = dayList.filter((d) => d.eat.malam);
  return {
    from: keys[0],
    to: keys.at(-1),
    days,
    bad: dayList.filter((d) => d.sick.length).length,
    good: dayList.filter((d) => !d.sick.length && meals(d)).length,
    empty: days - dayList.filter((d) => d.sick.length || meals(d)).length,
    events: sick.length,
    parts: PARTS.map(([name, a, b]) => [name, sick.filter((s) => s.t >= a && s.t < b).length]).filter((x) => x[1]),
    triggers: counts(log),
    foods: suspects(log),
    dinners: dinners.length,
    late: dinners.filter((d) => d.eat.malam.t > limit(bed)).length,
    rows: sick
      .map((s) => {
        const at = abs(s.day, s.t);
        return { ...s, before: eaten.filter((e) => e.at <= at && at - e.at <= BEFORE).map((e) => ({ ...e, gap: at - e.at })) };
      })
      .sort((a, b) => abs(b.day, b.t) - abs(a.day, a.t)),
  };
}
