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
  log: {}, // per tanggal: { eat: {slot: {t, menu}}, sick: [{t, f}], plan: {slot: idResep} }
  hide: [], // pemicu yang resepnya disembunyikan
  no: {}, // saran pemicu yang ditolak, dan pada hitungan ke berapa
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
export const reload = () => (S = read());
export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    return true;
  } catch {
    return false;
  }
}

export const today = () => (S.log[dk(new Date())] ??= { eat: {}, sick: [] });
export const plan = () => (today().plan ??= {});
export const byId = (id) => R.find((r) => r.id === id);
export const shown = () => R.filter((r) => !r.c?.some((c) => S.hide.includes(c)));
export const hasLog = () => Object.values(S.log).some((d) => d.sick.length || Object.keys(d.eat).length);

/** Jadwal pertama yang belum tercatat dan belum lewat 2 jam. */
export const nextMeal = () => SLOTS.find((m) => !today().eat[m] && S.t[m] + 120 >= now());
/** Jadwal yang dicatat tombol "Sudah makan". */
export const markable = () => nextMeal() || [...SLOTS].reverse().find((m) => !today().eat[m]);
export function pick(m) {
  const l = shown().filter((r) => r.w.includes(m));
  return l[new Date().getDate() % l.length];
}
export function counts() {
  const c = {};
  Object.values(S.log).forEach((d) => d.sick.forEach((s) => s.f.forEach((f) => (c[f] = (c[f] || 0) + 1))));
  return Object.entries(c).sort((a, b) => b[1] - a[1]);
}
