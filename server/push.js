import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as webpush from 'web-push';

/** Kunci VAPID dibuat sekali lalu disimpan. Kalau hilang, semua orang harus menyalakan pengingat lagi. */
export function loadVapid(dataDir) {
  const file = join(dataDir, 'vapid.json');
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  const keys = webpush.generateVAPIDKeys();
  writeFileSync(file, JSON.stringify(keys), { mode: 0o600 });
  return keys;
}

export function createSender(vapid, publicUrl) {
  const vapidDetails = { subject: publicUrl, publicKey: vapid.publicKey, privateKey: vapid.privateKey };
  return (sub, payload) =>
    webpush.sendNotification({ endpoint: sub.endpoint, keys: sub.keys }, JSON.stringify(payload), {
      vapidDetails,
      TTL: 30 * 60,
      urgency: 'high',
      topic: payload.slot ?? 'info',
      timeout: 10_000,
    });
}
