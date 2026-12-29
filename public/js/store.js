// Catatan pengguna. Semuanya tersimpan di HP ini saja (localStorage).
import { R, SLOTS } from './data.js';

const KEY = 'stomatchealth-v1';

export const p2 = (n) => String(n).padStart(2, '0');
export const dk = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const ago = (n) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
};
export const now = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};
export const hm = (t) => `${p2(Math.floor(t / 60))}.${p2(t % 60)}`;

const empty = () => ({
  t: { sarapan: 420, camilan: 600, siang: 750, malam: 1110 }, // jam makan, menit sejak 00.00
  bed: 1320, // jam tidur, menit sejak 00.00
  night: true, // ikut diingatkan saat batas makan sebelum tidur
  saved: '', // tanggal cadangan terakhir
  log: {}, // per tanggal: { eat: {slot: {t, menu}} atau {t, food} untuk tulisan sendiri, sick: [{t, f}], plan: {slot: idResep} }
  hide: [], // pemicu yang resepnya disembunyikan
  no: {}, // saran pemicu yang ditolak, dan pada hitungan ke berapa
  fav: [], // id resep favorit
  me: { name: '', from: '', msgs: [] }, // sapaan dan pesan manis, lihat personal.js
  remind: false,
});

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s?.log) return { ...empty(), ...s };
  } catch {
    // Catatan rusak atau penyimpanan diblokir: mulai dari kosong.
  }
  return empty();
}

export let S = read();
/** Ganti seluruh isi catatan, misalnya setelah memulihkan cadangan. */
export const replace = (s) => (S = s);
export const reload = () => (S = read());
export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    return true;
  } catch {
    return false;
  }
}

/** Batas makan: 3 jam sebelum tidur. Jam tidur antara 20.00 dan 02.00, jadi hasilnya selalu di hari yang sama. */
export const limit = (bed = S.bed) => (bed + 1440 - 180) % 1440;

export const today = () => (S.log[dk(new Date())] ??= { eat: {}, sick: [] });
export const plan = () => (today().plan ??= {});
export const byId = (id) => R.find((r) => r.id === id);
/** Resep yang tidak disembunyikan, favorit lebih dulu. */
export function shown() {
  const l = R.filter((r) => !r.c?.some((c) => S.hide.includes(c)));
  return [...l.filter((r) => S.fav.includes(r.id)), ...l.filter((r) => !S.fav.includes(r.id))];
}
export const hasLog = () => Object.values(S.log).some((d) => d.sick.length || Object.keys(d.eat).length);

/** Jadwal pertama yang belum tercatat dan belum lewat 2 jam. */
export const nextMeal = () => SLOTS.find((m) => !today().eat[m] && S.t[m] + 120 >= now());
/** Jadwal yang dicatat tombol "Sudah makan". */
export const markable = () => nextMeal() || [...SLOTS].reverse().find((m) => !today().eat[m]);
/** Menu untuk satu waktu makan. Urutannya berganti tiap hari, dan yang dimakan 3 hari terakhir ada di belakang. */
function rotated(m) {
  const day = Math.floor(ago(0).getTime() / 864e5) * 7 + SLOTS.indexOf(m) * 5,
    recent = new Set([0, 1, 2, 3].flatMap((n) => Object.values(S.log[dk(ago(n))]?.eat ?? {}).map((e) => e.menu))),
    ok = new Set(shown()),
    l = R.filter((r) => r.w.includes(m) && ok.has(r)),
    fresh = l.filter((r) => !recent.has(r.id));
  return [...fresh.map((_, i) => fresh[(i + day) % fresh.length]), ...l.filter((r) => recent.has(r.id))];
}
/** Daftar pilihan menu, favorit paling atas. */
export function suggest(m) {
  const l = rotated(m),
    fav = (r) => S.fav.includes(r.id);
  return [...l.filter(fav), ...l.filter((r) => !fav(r))];
}
/** Satu saran untuk Hari Ini. */
export const pick = (m) => rotated(m)[0];
export function counts(log = S.log) {
  const c = {};
  Object.values(log).forEach((d) => d.sick.forEach((s) => s.f.forEach((f) => (c[f] = (c[f] || 0) + 1))));
  return Object.entries(c).sort((a, b) => b[1] - a[1]);
}

export const clean = (s) => s.trim().replace(/\s+/g, ' ').slice(0, 60);
/** Nama makanan yang ditulis sendiri. Memakai ejaan yang pernah dipakai supaya tidak tercatat dobel. */
export function foodName(text) {
  const n = clean(text);
  return pastFoods(Infinity).find((f) => f.toLowerCase() === n.toLowerCase()) ?? n;
}
/** Makanan yang pernah ditulis sendiri, dari yang terakhir dimakan. */
export function pastFoods(max = 8) {
  const seen = new Map();
  for (const day of Object.keys(S.log).sort().reverse()) {
    for (const e of Object.values(S.log[day].eat).sort((a, b) => b.t - a.t)) {
      if (e.food && !seen.has(e.food.toLowerCase())) seen.set(e.food.toLowerCase(), e.food);
    }
  }
  return [...seen.values()].slice(0, max);
}

const WINDOW = 4 * 60; // menit
/**
 * Makanan yang berulang kali disusul kambuh dalam 4 jam: minimal 2 kali, dan minimal separuh dari semua kali dimakan.
 * Hasilnya [{food, menu, n, sick}], dari yang paling sering.
 */
export function suspects(log = S.log) {
  const minutes = (day, t) => Date.parse(day + 'T00:00Z') / 60000 + t;
  const sick = Object.entries(log).flatMap(([day, d]) => d.sick.map((s) => minutes(day, s.t)));
  const all = new Map();
  for (const [day, d] of Object.entries(log)) {
    for (const { t, menu, food } of Object.values(d.eat)) {
      if (!menu && !food) continue;
      const key = food ? 'f:' + food.toLowerCase() : 'm:' + menu;
      const x = all.get(key) ?? { food, menu, n: 0, sick: 0 };
      const at = minutes(day, t);
      x.n++;
      if (sick.some((s) => s >= at && s - at <= WINDOW)) x.sick++;
      all.set(key, x);
    }
  }
  return [...all.values()].filter((x) => x.sick >= 2 && x.sick * 2 >= x.n).sort((a, b) => b.sick - a.sick || a.n - b.n);
}

/** Ringkasan 7 hari, dimulai dari `skip` hari yang lalu ke belakang. */
export function week(skip = 0) {
  const w = { good: 0, bad: 0, meals: 0 };
  for (let i = skip; i < skip + 7; i++) {
    const d = S.log[dk(ago(i))];
    if (!d) continue;
    const eaten = Object.keys(d.eat).length;
    w.meals += eaten;
    if (d.sick.length) w.bad++;
    else if (eaten) w.good++;
  }
  return w;
}
