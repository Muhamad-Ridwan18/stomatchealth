import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createApp } from './app.js';
import { openDb } from './db.js';
import { createSender, loadVapid } from './push.js';
import { startReminders } from './reminders.js';
import { loadStatic } from './static.js';

const root = join(import.meta.dirname, '..');
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const dataDir = process.env.DATA_DIR ?? join(root, 'data');
const publicUrl = process.env.PUBLIC_URL;

if (!publicUrl?.startsWith('https://')) {
  console.warn('PUBLIC_URL belum diisi alamat https://. Notifikasi ke iPhone akan ditolak Apple.');
}

mkdirSync(dataDir, { recursive: true, mode: 0o700 });
const db = openDb(join(dataDir, 'stomatchealth.db'));
const vapid = loadVapid(dataDir);
const send = createSender(vapid, publicUrl?.startsWith('https://') ? publicUrl : 'https://example.com');
const server = createApp({ db, send, publicKey: vapid.publicKey, files: loadStatic(join(root, 'public')) });
const stopReminders = startReminders(db, send);

server.listen(port, host, () => console.log(`Stomatchealth berjalan di http://${host}:${port}`));

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    stopReminders();
    server.close(() => {
      db.close();
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 5000).unref();
  });
}
