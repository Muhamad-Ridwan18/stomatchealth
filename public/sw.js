// VERSION dan FILES ditambahkan oleh server (lihat server/static.js).
const CACHE = `stomatchealth-${VERSION}`;
const MEAL = { sarapan: 'sarapan', camilan: 'camilan', siang: 'makan siang', malam: 'makan malam' };

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith('stomatchealth-') && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const key = e.request.mode === 'navigate' ? '/' : e.request;
  e.respondWith(caches.match(key, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});

/** Nama dan pesan manis yang disimpan di HP ini (lihat js/personal.js). */
async function personal({ slot, date }) {
  try {
    const r = await caches.match('/pribadi.json', { cacheName: 'pribadi' });
    const { name, from, msgs } = await r.json();
    const i = Date.parse(date) / 864e5 + Object.keys(MEAL).indexOf(slot);
    return { name, from, msg: msgs[i % msgs.length] };
  } catch {
    return {};
  }
}
/** Batas makan 3 jam sebelum tidur. */
function limit({ time, eaten }, base) {
  const hm = (t) => [Math.floor(t / 60) % 24, t % 60].map((n) => String(n).padStart(2, '0')).join('.');
  return self.registration.showNotification(`Jam ${hm(time)}, batas makan malam ini`, {
    ...base,
    body: eaten
      ? `Setelah ini cukup air putih, ya. Berbaring mulai jam ${hm(time + 180)}.`
      : 'Belum makan malam? Pilih yang ringan dan porsi kecil, lalu tunggu 3 jam sebelum berbaring.',
    tag: 'makan',
    renotify: true,
  });
}
self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data.json();
  } catch {
    // iPhone mewajibkan setiap kiriman menampilkan notifikasi, jadi tetap lanjut.
  }
  const base = { icon: '/icons/icon-192.png', badge: '/icons/badge-96.png', lang: 'id' };
  const meal = MEAL[d.slot];
  if (d.type === 'limit') return e.waitUntil(limit(d, base));
  e.waitUntil(
    meal
      ? personal(d).then(({ name, msg, from }) =>
          self.registration.showNotification(`Waktunya ${meal}${name ? `, ${name}` : ''}`, {
            ...base,
            body: msg ? (from ? `${msg}\n${from}` : msg) : 'Ketuk untuk melihat menunya. Makan pelan-pelan, ya.',
            tag: 'makan',
            renotify: true,
            data: { slot: d.slot, date: d.date },
            actions: [
              { action: 'sudah', title: 'Sudah makan' },
              { action: 'nanti', title: '15 menit lagi' },
            ],
          }),
        )
      : self.registration.showNotification('Pengingat makan aktif', {
          ...base,
          body: 'Notifikasi seperti ini akan muncul setiap jam makan.',
          tag: 'info',
        }),
  );
});

async function open(hash) {
  const [c] = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (!c) return self.clients.openWindow('/#' + hash);
  c.postMessage({ hash });
  return c.focus();
}
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { slot, date } = e.notification.data ?? {};
  if (!slot) return e.waitUntil(open('hari-ini'));
  if (e.action !== 'nanti') return e.waitUntil(open(`${e.action === 'sudah' ? 'sudah' : 'ingat'}-${slot}-${date}`));
  e.waitUntil(
    (async () => {
      const sub = await self.registration.pushManager.getSubscription();
      const r = await post('/api/reminder/snooze', { endpoint: sub?.endpoint, slot, date }).catch(() => null);
      if (!r?.ok) await open(`ingat-${slot}-${date}`);
    })(),
  );
});
self.addEventListener('pushsubscriptionchange', (e) => {
  e.waitUntil(
    (async () => {
      const old = e.oldSubscription;
      if (!old) return; // Aplikasi memperbaikinya sendiri saat dibuka lagi.
      const sub = e.newSubscription ?? (await self.registration.pushManager.subscribe(old.options));
      await post('/api/reminder/move', { oldEndpoint: old.endpoint, subscription: sub.toJSON() });
    })(),
  );
});
const post = (path, body) =>
  fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
