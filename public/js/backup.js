// Cadangan catatan dalam satu berkas, untuk pindah HP. Berkasnya dibuat dan dibaca di HP, tidak lewat server.
import { F, SLOTS } from './data.js';
import { tidy } from './personal.js';
import { byId, clean } from './store.js';

const APP = 'stomatchealth';
export const MAX_BYTES = 5_000_000;

export const pack = (s, at = new Date()) => {
  const { t, bed, night, log, hide, no, fav, me } = s;
  return JSON.stringify({ app: APP, v: 1, at: at.toISOString(), data: { t, bed, night, log, hide, no, fav, me } });
};

const minute = (v) => Number.isInteger(v) && v >= 0 && v < 1440;
const list = (v) => (Array.isArray(v) ? v : []);
const known = (v) => typeof v === 'string' && !!byId(v);
const isDay = (k) => /^\d{4}-\d\d-\d\d$/.test(k) && !Number.isNaN(Date.parse(k)) && new Date(k).toISOString().startsWith(k);

function readDay(d) {
  const eat = {},
    plan = {};
  for (const m of SLOTS) {
    const e = d?.eat?.[m];
    if (minute(e?.t)) {
      const food = typeof e.food === 'string' ? clean(e.food) : '';
      eat[m] = food ? { t: e.t, food } : known(e.menu) ? { t: e.t, menu: e.menu } : { t: e.t };
    }
    if (known(d?.plan?.[m])) plan[m] = d.plan[m];
  }
  const sick = list(d?.sick)
    .filter((s) => minute(s?.t))
    .slice(0, 50)
    .map((s) => ({ t: s.t, f: Object.keys(F).filter((k) => list(s.f).includes(k)) }));
  return { eat, sick, plan };
}

/** Baca berkas cadangan. Isinya bisa saja rusak atau diubah orang, jadi hanya yang dikenal yang diambil. */
export function unpack(text) {
  let v;
  try {
    v = JSON.parse(text);
  } catch {
    return null;
  }
  const d = v?.data;
  if (v?.app !== APP || !d || typeof d.log !== 'object' || !d.log) return null;
  const log = {};
  for (const k of Object.keys(d.log).filter(isDay)) {
    const x = readDay(d.log[k]);
    if (x.sick.length || Object.keys(x.eat).length) log[k] = x;
  }
  const times = SLOTS.map((m) => d.t?.[m]);
  return {
    at: Number.isNaN(Date.parse(v.at)) ? null : new Date(v.at),
    log,
    t: times.every((x, i) => minute(x) && (!i || x > times[i - 1]))
      ? Object.fromEntries(SLOTS.map((m, i) => [m, times[i]]))
      : null,
    bed: minute(d.bed) && (d.bed >= 1200 || d.bed <= 120) ? d.bed : null,
    night: d.night !== false,
    hide: Object.keys(F).filter((k) => list(d.hide).includes(k)),
    no: Object.fromEntries(
      Object.keys(F)
        .filter((k) => Number.isInteger(d.no?.[k]))
        .map((k) => [k, d.no[k]]),
    ),
    fav: [...new Set(list(d.fav).filter(known))],
    me: tidy(d.me),
  };
}

const union = (a, b) => [...new Set([...a, ...b])];
/**
 * Gabungkan cadangan ke catatan di HP ini. Yang sudah tercatat di HP ini tidak pernah ditimpa.
 * Jam makan dan jam tidur ikut cadangan hanya kalau HP ini belum punya catatan.
 */
export function merge(s, b) {
  const fresh = !Object.values(s.log).some((d) => d.sick.length || Object.keys(d.eat).length);
  const log = { ...s.log };
  for (const [k, d] of Object.entries(b.log)) {
    const old = log[k] ?? { eat: {}, sick: [] };
    const times = new Set(old.sick.map((x) => x.t));
    log[k] = {
      eat: { ...d.eat, ...old.eat },
      sick: [...old.sick, ...d.sick.filter((x) => !times.has(x.t))].sort((x, y) => x.t - y.t),
      plan: { ...d.plan, ...old.plan },
    };
  }
  return {
    ...s,
    log,
    ...(fresh ? { t: b.t ?? s.t, bed: b.bed ?? s.bed, night: b.night } : {}),
    hide: union(s.hide, b.hide),
    no: { ...b.no, ...s.no },
    fav: union(s.fav, b.fav),
    me: s.me.name || s.me.msgs.length ? s.me : b.me,
  };
}
