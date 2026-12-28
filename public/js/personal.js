// Nama panggilan dan pesan manis. Isinya hanya ada di dalam link (bagian setelah #, yang tidak pernah
// dikirim browser ke server) dan di HP penerimanya. Jangan pernah mengirimnya ke server.
import { SLOTS } from './data.js';
import { S, save } from './store.js';

const MAX = { name: 24, msgs: 12, msg: 120 };
const text = (v, max) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '');

export const DEFAULTS = [
  'Makan dulu ya, jangan ditunda.',
  'Pelan-pelan makannya, aku tunggu ceritanya nanti.',
  'Lambung kamu penting. Semangat hari ini!',
  'Jangan lupa minum air hangat, ya.',
  'Aku sayang kamu. Makan yang cukup, ya.',
];

/** Rapikan data dari mana pun, termasuk link buatan orang lain. */
export const tidy = (v) => ({
  name: text(v?.name, MAX.name),
  from: text(v?.from, MAX.name),
  msgs: (Array.isArray(v?.msgs) ? v.msgs : [])
    .map((m) => text(m, MAX.msg))
    .filter(Boolean)
    .slice(0, MAX.msgs),
});

export function encode(v) {
  const { name, from, msgs } = tidy(v);
  const bytes = new TextEncoder().encode(JSON.stringify([name, from, ...msgs]));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}
/** Baca link atau kodenya saja. Null kalau bukan link pesan. */
export function decode(link) {
  const code = link.trim().match(/(?:#|^)untuk-([\w-]+)$/)?.[1];
  if (!code || code.length > 8000) return null;
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
    const list = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(list)) return null;
    const [name, from, ...msgs] = list;
    const v = tidy({ name, from, msgs });
    return v.name || v.msgs.length ? v : null;
  } catch {
    return null;
  }
}

/** Pesan untuk satu jadwal, berganti tiap waktu makan dan tiap hari. Rumusnya sama dengan di sw.js. */
export function message(date, slot) {
  const { msgs } = S.me;
  return msgs.length ? msgs[(Date.parse(date) / 864e5 + SLOTS.indexOf(slot)) % msgs.length] : '';
}

export function greeting(hour = new Date().getHours()) {
  const part = hour < 4 || hour >= 18 ? 'malam' : hour < 11 ? 'pagi' : hour < 15 ? 'siang' : 'sore';
  return `Selamat ${part}`;
}

/** Salin ke tempat yang bisa dibaca service worker, supaya pesannya muncul di notifikasi. */
export async function mirror() {
  try {
    const c = await caches.open('pribadi');
    if (S.me.name || S.me.msgs.length) await c.put('/pribadi.json', Response.json(S.me));
    else await c.delete('/pribadi.json');
  } catch {
    // Tanpa ini pun pengingat tetap jalan, hanya tanpa pesan pribadi.
  }
}
export function setMe(v) {
  S.me = tidy(v);
  save();
  return mirror();
}
