import { DatabaseSync } from 'node:sqlite';

/** Penyimpanan langganan pengingat. Tidak ada data kesehatan di sini, hanya jadwal. */
export function openDb(path) {
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS subs (
      endpoint   TEXT PRIMARY KEY,
      keys       TEXT NOT NULL,            -- JSON {p256dh, auth}
      tz         TEXT NOT NULL,
      times      TEXT NOT NULL,            -- JSON {sarapan: menit sejak 00.00, ...}
      done       TEXT NOT NULL,            -- JSON {date, slots}: jadwal yang sudah dimakan
      sent       TEXT NOT NULL DEFAULT '{}', -- JSON {date, slots: {sarapan: menit}}: sudah diingatkan
      snooze     TEXT,                     -- JSON {slot, date}
      snooze_at  INTEGER,                  -- epoch ms
      updated_at INTEGER NOT NULL
    );
  `);
  const upsert = db.prepare(`
    INSERT INTO subs (endpoint, keys, tz, times, done, updated_at) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(endpoint) DO UPDATE SET keys = excluded.keys, tz = excluded.tz,
      times = excluded.times, done = excluded.done, updated_at = excluded.updated_at`);
  const has = db.prepare('SELECT 1 FROM subs WHERE endpoint = ?');
  const all = db.prepare('SELECT * FROM subs');
  const count = db.prepare('SELECT count(*) AS n FROM subs');
  const remove = db.prepare('DELETE FROM subs WHERE endpoint = ?');
  const setSent = db.prepare('UPDATE subs SET sent = ? WHERE endpoint = ?');
  const setSnooze = db.prepare('UPDATE subs SET snooze = ?, snooze_at = ? WHERE endpoint = ?');
  const clearSnooze = db.prepare('UPDATE subs SET snooze = NULL, snooze_at = NULL WHERE endpoint = ? AND snooze_at = ?');
  const move = db.prepare('UPDATE OR REPLACE subs SET endpoint = ?, keys = ? WHERE endpoint = ?');

  return {
    has: (endpoint) => !!has.get(endpoint),
    count: () => count.get().n,
    all: () =>
      all.all().map((r) => ({
        endpoint: r.endpoint,
        keys: JSON.parse(r.keys),
        tz: r.tz,
        times: JSON.parse(r.times),
        done: JSON.parse(r.done),
        sent: JSON.parse(r.sent),
        snooze: r.snooze ? { ...JSON.parse(r.snooze), at: r.snooze_at } : null,
      })),
    upsert: (s) =>
      upsert.run(s.endpoint, JSON.stringify(s.keys), s.tz, JSON.stringify(s.times), JSON.stringify(s.done), Date.now()),
    remove: (endpoint) => remove.run(endpoint).changes > 0,
    setSent: (endpoint, sent) => setSent.run(JSON.stringify(sent), endpoint),
    snooze: (endpoint, { slot, date }, at) => setSnooze.run(JSON.stringify({ slot, date }), at, endpoint).changes > 0,
    clearSnooze: (endpoint, at) => clearSnooze.run(endpoint, at),
    move: (oldEndpoint, sub) => move.run(sub.endpoint, JSON.stringify(sub.keys), oldEndpoint).changes > 0,
    close: () => db.close(),
  };
}
