# Pempek Wong Kito · UAS 1C

Versi Next.js untuk Vercel dengan PostgreSQL dan Prisma. Pelanggan dapat melihat katalog, mengisi keranjang, dan memantau pesanan. Panel admin mengelola menu, konten beranda, ongkir, pembayaran, dan status pesanan.

## Menjalankan proyek secara lokal

Siapkan Node.js 22 atau 24, npm, dan database PostgreSQL. Dari folder yang berisi `package.json`, jalankan perintah berikut di PowerShell.

```powershell
npm ci
if (-not (Test-Path -LiteralPath '.env')) { Copy-Item .env.example .env }
```

Isi `DATABASE_URL` dalam `.env` dengan URL koneksi PostgreSQL. Isi `ADMIN_EMAIL` dan `ADMIN_PASSWORD` sebelum inisialisasi pertama jika ingin menentukan akun admin awal.

```powershell
npm run db:generate
npm run db:push
npm run dev
```

- [Beranda dan katalog](http://localhost:3000)
- [Panel admin](http://localhost:3000/admin)

Prisma menggunakan model `AppState` untuk menyimpan data dalam pasangan kunci dan nilai JSON. Konfigurasi skema ada di [prisma/schema.prisma](prisma/schema.prisma).

## Deploy ke Vercel

1. Hubungkan repo GitHub kelompok ke proyek Vercel dengan preset **Next.js**. Biarkan **Root Directory** mengarah ke root repository karena `package.json` ada di root branch `uas/1c-vercel-postgresql`.
2. Untuk deployment **Preview** dari branch itu, isi `DATABASE_URL`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` pada **Settings → Environment Variables**. Jalankan `npm run db:push` dari komputer dengan `.env` yang mengarah ke database PostgreSQL yang akan digunakan oleh deployment tersebut.
3. Push branch `uas/1c-vercel-postgresql` atau redeploy jika variabel baru ditambahkan setelah push. Buka URL deployment dari tab **Deployments**, lalu coba katalog, checkout, dan status pesanan di panel admin dengan data contoh.

[Panduan Git deployment Vercel](https://vercel.com/docs/git) · [Pengaturan environment variables](https://vercel.com/docs/environment-variables)
