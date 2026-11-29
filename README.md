# Pempek Wong Kito · UAS 1B

Versi aplikasi toko Pempek Wong Kito dengan Next.js dan SQLite. Menu, akun pelanggan, pesanan, konten situs, dan notifikasi admin disimpan melalui API Next.js ke database lokal.

## Menjalankan proyek

Siapkan Node.js 22 atau 24 dan npm. Jalankan dari folder yang berisi `package.json`.

```bash
npm ci
npm run dev
```

- [Beranda dan katalog](http://localhost:3000)
- [Panel admin](http://localhost:3000/admin)

SQLite menggunakan `better-sqlite3`. Jika muncul pesan bahwa binding `better-sqlite3` tidak ditemukan, hentikan server, jalankan `npm rebuild better-sqlite3`, lalu mulai ulang server.

## Database

Aplikasi otomatis membuat `data/pempek-wong-kito.db` dan tabel `app_state` saat API pertama kali mengakses database. Variabel `SQLITE_DB_PATH` dapat dipakai untuk memilih lokasi file lain.

Untuk demo, buat contoh pesanan, mulai ulang server, lalu buka panel admin untuk memperlihatkan bahwa pesanan masih tersimpan.
