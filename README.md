# Stomatchealth

Resep ramah lambung, pengingat makan, dan catatan kambuh untuk penderita GERD. Berupa web app yang bisa dipasang di Android dan iPhone, tanpa toko aplikasi dan tanpa daftar akun.

## Menjalankan di komputer

Butuh Node.js 22.13 atau lebih baru.

```sh
npm install
npm start      # buka http://localhost:3000
npm test
```

Notifikasi bisa dicoba di `localhost` lewat Chrome. Di HP, alamatnya harus HTTPS.

## Isi repo

| Lokasi | Isi |
| --- | --- |
| `public/js/resep.js` | Resep dalam bentuk teks. Tambah resep baru di akhir berkas ini, cara menulisnya ada di atasnya. |
| `public/js/data.js` | Angka gizi bahan, kelompok bahan untuk saringan, dan 65 resep pertama. |
| `public/js/art.js` | Gambar makanan dan ikon |
| `public/js/app.js` | Semua layar |
| `public/js/store.js` | Catatan pengguna, disimpan di HP (localStorage) |
| `public/js/backup.js` | Berkas cadangan: menyimpan, memeriksa, dan menggabungkan |
| `public/js/report.js` | Perhitungan laporan untuk dokter |
| `public/js/personal.js` | Nama panggilan dan pesan manis lewat link |
| `public/js/reminder.js`, `public/sw.js` | Pengingat di sisi HP, dan mode offline |
| `server/` | Server: menyajikan `public/` dan mengirim notifikasi |
| `deploy/` | Contoh konfigurasi untuk VPS |

Angka gizi diambil dari [Data Komposisi Pangan Indonesia](https://www.panganku.org), dengan kode pangan di tiap baris `N`. Pengecualiannya ditulis di sana.

## Data dan privasi

- Catatan makan, menu, dan catatan sakit hanya ada di HP pengguna. Kalau data browser atau aplikasinya dihapus, catatannya ikut hilang, kecuali sudah disimpan lewat Catatan, Simpan cadangan. Berkas cadangannya tidak dienkripsi.
- Nama panggilan dan pesan manis hanya ada di dalam link yang dibagikan dan di HP penerimanya. Bagian link setelah `#` tidak pernah dikirim ke server.
- Kalau pengingat dinyalakan, server menyimpan alamat notifikasi HP, zona waktu, jam makan, dan jadwal mana yang sudah dimakan hari itu supaya tidak mengingatkan lagi. Data ini dihapus saat pengingat dimatikan.

## Memasang di VPS (Ubuntu/Debian)

1. Arahkan domain ke VPS dengan DNS record `A` yang berisi IP VPS.
2. Pasang [Node.js 22 atau lebih baru](https://nodejs.org/en/download) sampai `/usr/bin/node` ada, dan [Caddy](https://caddyserver.com/docs/install).
3. Ambil kodenya:
   ```sh
   sudo git clone https://github.com/Muhamad-Ridwan18/stomatchealth.git /opt/stomatchealth
   cd /opt/stomatchealth && sudo npm ci --omit=dev
   ```
4. Ganti `stomatchealth.example.com` di `deploy/Caddyfile` dan `deploy/stomatchealth.service` dengan domain kamu, lalu:
   ```sh
   sudo cp deploy/stomatchealth.service /etc/systemd/system/
   sudo systemctl daemon-reload && sudo systemctl enable --now stomatchealth
   sudo cp deploy/Caddyfile /etc/caddy/Caddyfile   # kalau Caddy sudah dipakai situs lain, tambahkan isinya saja
   sudo systemctl reload caddy
   ```
5. Buka domainnya di HP, pasang ke Layar Utama, lalu nyalakan "Ingatkan saya makan". Satu notifikasi percobaan langsung masuk.

Memperbarui: `cd /opt/stomatchealth && sudo git pull && sudo npm ci --omit=dev && sudo systemctl restart stomatchealth`. Aplikasi di HP mengambil versi baru sendiri saat dibuka.

Kalau VPS sudah memakai nginx, pakai `deploy/nginx.conf` sebagai pengganti Caddy. Portnya bisa diubah tanpa menyentuh repo lewat `sudo systemctl edit stomatchealth`.

**Cadangkan `/var/lib/stomatchealth`.** Di dalamnya ada `vapid.json`, kunci pengirim notifikasi. Kalau hilang, pengingat setiap orang baru jalan lagi setelah mereka membuka aplikasinya.

| Variabel | Bawaan | Kegunaan |
| --- | --- | --- |
| `PUBLIC_URL` | kosong | Alamat `https://` aplikasi. Wajib di VPS. |
| `PORT`, `HOST` | `3000`, `127.0.0.1` | Alamat server di balik Caddy |
| `DATA_DIR` | `./data` | Tempat database dan kunci notifikasi |

## Catatan kesehatan

Resep dan saran di aplikasi ini bersifat umum dan tidak menggantikan dokter. Sebelum dibuka untuk banyak orang, resepnya sebaiknya ditinjau ahli gizi.
