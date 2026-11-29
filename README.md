# Pempek Wong Kito · UAS 1A

Versi desain aplikasi toko Pempek Wong Kito dengan Next.js. Beranda menampilkan katalog produk, keranjang, dan alur contoh pemesanan. Panel admin menyediakan tampilan pengelolaan toko.

## Penyimpanan

Versi ini memakai `localStorage` untuk data demo seperti menu, akun, dan pesanan. Data tersimpan per browser dan origin. Database server serta file `.env` tidak diperlukan.

## Menjalankan proyek

Siapkan Node.js 22 atau 24 dan npm. Jalankan dari folder yang berisi `package.json`.

```bash
npm ci
npm run dev
```

- [Beranda dan katalog](http://localhost:3000)
- [Panel admin](http://localhost:3000/admin)

Untuk demo, pilih produk, tambahkan ke keranjang, lalu tunjukkan halaman beranda dan panel admin. Gunakan data contoh untuk mencoba alur akun dan pemesanan.

Teknologi yang digunakan meliputi Next.js, React, TypeScript, Bootstrap, dan CSS.
