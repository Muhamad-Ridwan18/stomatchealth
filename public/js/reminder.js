// Pengingat makan lewat notifikasi. Server hanya menerima jam makan, batas makan malam, zona waktu,
// dan jadwal mana yang sudah dimakan hari ini. Menu dan catatan sakit tidak pernah dikirim.
import { SLOTS } from './data.js';
import { S, dk, limit, today } from './store.js';

export const isIos =
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/** Kenapa pengingat belum bisa dinyalakan, atau null kalau bisa. */
export function blocker() {
  if (isIos && !isInstalled()) return 'pasang';
  if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window))
    return isIos ? 'ios-lama' : 'browser';
  if (Notification.permission === 'denied') return 'izin';
  return null;
}

async function post(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw Object.assign(new Error((await r.json().catch(() => ({}))).error || r.status), { status: r.status });
}
const toBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const sameKey = (buf, bytes) => !buf || (buf.byteLength === bytes.length && new Uint8Array(buf).every((b, i) => b === bytes[i]));

async function subscription() {
  const reg = await navigator.serviceWorker.ready;
  const r = await fetch('/api/key');
  if (!r.ok) throw new Error(r.status);
  const key = toBytes((await r.json()).publicKey);
  const old = await reg.pushManager.getSubscription();
  if (old && sameKey(old.options.applicationServerKey, key)) return old;
  await old?.unsubscribe();
  return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
}
async function push() {
  const sub = await subscription();
  await post('/api/reminder', {
    subscription: sub.toJSON(),
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    times: { ...S.t, ...(S.night ? { batas: limit() } : {}) },
    done: { date: dk(new Date()), slots: SLOTS.filter((m) => today().eat[m]) },
  });
}

// Satu per satu, supaya "matikan" tidak pernah disalip kiriman lama.
let queue = Promise.resolve();
const enqueue = (job) => (queue = queue.catch(() => {}).then(job));

/** Panggil langsung dari ketukan pengguna. Hasilnya false kalau izin tidak diberikan. */
export async function turnOn() {
  if ((await Notification.requestPermission()) !== 'granted') return false;
  await enqueue(push);
  return true;
}
export const turnOff = () =>
  enqueue(async () => {
    clearTimeout(timer);
    pending = false;
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (!sub) return;
    const { endpoint } = sub;
    await sub.unsubscribe();
    await post('/api/reminder/off', { endpoint });
  });

let timer,
  pending = false;
/** Kirim jadwal terbaru ke server. Kalau sedang offline, dicoba lagi saat tersambung. */
export function sync(delay = 800) {
  if (!S.remind) return;
  pending = true;
  clearTimeout(timer);
  timer = setTimeout(
    () =>
      enqueue(async () => {
        if (!S.remind || !pending) return;
        pending = false;
        try {
          await push();
        } catch {
          pending = true;
        }
      }),
    delay,
  );
}
const retry = () => pending && document.visibilityState === 'visible' && sync(0);
addEventListener('online', retry);
document.addEventListener('visibilitychange', retry);

export async function snooze(slot) {
  const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
  if (!sub) throw new Error('Pengingat tidak aktif');
  await post('/api/reminder/snooze', { endpoint: sub.endpoint, slot, date: dk(new Date()) });
}
