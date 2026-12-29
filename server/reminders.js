export const SLOTS = ['sarapan', 'camilan', 'siang', 'malam'];
/** Bukan waktu makan, tapi batas makan terakhir sebelum tidur. Boleh tidak ada. */
export const LIMIT = 'batas';

/** Pengingat yang lebih telat dari ini tidak dikirim lagi, misalnya setelah server mati. */
export const LATE_MIN = 30;
const LATE_MS = LATE_MIN * 60_000;

const formatters = new Map();
/** Tanggal dan menit sejak tengah malam menurut zona waktu pengguna. */
export function localNow(tz, now) {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    formatters.set(tz, f);
  }
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}

/** Pengingat yang harus dikirim sekarang untuk satu langganan, atau null. */
export function dueReminder(sub, now) {
  const { date, min } = localNow(sub.tz, now);
  const done = (slot, d) => sub.done.date === d && sub.done.slots.includes(slot);

  if (sub.snooze && sub.snooze.at <= now && now - sub.snooze.at < LATE_MS && !done(sub.snooze.slot, sub.snooze.date)) {
    return { kind: 'snooze', slot: sub.snooze.slot, date: sub.snooze.date };
  }
  const sent = sub.sent.date === date ? sub.sent.slots : {};
  // Dari yang terbaru, supaya dua jadwal yang berdekatan tidak mengirim yang sudah basi.
  for (const slot of [LIMIT, ...[...SLOTS].reverse()]) {
    const t = sub.times[slot];
    if (t === undefined) continue;
    if (t <= min && min - t < LATE_MIN && sent[slot] !== t && !done(slot, date)) return { kind: 'slot', slot, date, time: t };
  }
  return null;
}

/**
 * Periksa semua langganan dan kirim yang sudah waktunya.
 * Dicatat "terkirim" sebelum mengirim supaya tidak pernah dobel. Kalau gagal sementara,
 * catatannya dibatalkan sehingga dicoba lagi pada putaran berikutnya.
 */
export async function tick(db, send, now = Date.now(), log = console) {
  const jobs = [];
  for (const sub of db.all()) {
    if (sub.snooze && (now - sub.snooze.at >= LATE_MS || (sub.snooze.at <= now && !(dueReminder(sub, now)?.kind === 'snooze')))) {
      db.clearSnooze(sub.endpoint, sub.snooze.at);
    }
    const due = dueReminder(sub, now);
    if (due) jobs.push({ sub, due });
  }
  const run = async ({ sub, due }) => {
    if (due.kind === 'snooze') db.clearSnooze(sub.endpoint, sub.snooze.at);
    else {
      const slots = sub.sent.date === due.date ? sub.sent.slots : {};
      db.setSent(sub.endpoint, { date: due.date, slots: { ...slots, [due.slot]: due.time } });
    }
    try {
      const night = due.slot === LIMIT;
      await send(sub, {
        type: night ? 'limit' : 'meal',
        slot: due.slot,
        date: due.date,
        ...(night ? { time: due.time, eaten: sub.done.date === due.date && sub.done.slots.includes('malam') } : {}),
      });
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) return void db.remove(sub.endpoint);
      log.error(`Pengingat gagal dikirim ke ${new URL(sub.endpoint).host}: ${e.statusCode ?? e.code ?? e.message}`);
      // 4xx lain berarti permintaannya salah, jadi mengulang tidak menolong.
      const permanent = e.statusCode >= 400 && e.statusCode < 500 && e.statusCode !== 429;
      if (permanent) return;
      if (due.kind === 'snooze') db.snooze(sub.endpoint, due, sub.snooze.at);
      else db.setSent(sub.endpoint, sub.sent);
    }
  };
  let next = 0;
  await Promise.all(
    Array.from({ length: 20 }, async () => {
      while (next < jobs.length) await run(jobs[next++]);
    }),
  );
  return jobs.length;
}

export function startReminders(db, send, everyMs = 15_000) {
  let busy = false;
  const timer = setInterval(async () => {
    if (busy) return;
    busy = true;
    try {
      await tick(db, send);
    } catch (e) {
      console.error('Putaran pengingat gagal:', e);
    } finally {
      busy = false;
    }
  }, everyMs);
  return () => clearInterval(timer);
}
