# Lyluv Studio Digital — Katalog Produk Digital UMKM

Aplikasi katalog produk digital satu halaman untuk **Lyluv Studio Digital** menggunakan Next.js (App Router), TypeScript, Tailwind CSS, dan Neon Postgres (`@neondatabase/serverless`).

## Fitur Utama

- **Inisialisasi & Seeding Otomatis**: Saat halaman `/` dimuat, tabel `products` otomatis dibuat di Postgres (jika belum ada) dan diisi dengan 4 produk awal.
- **Tambah Produk via Server Actions**: Formulir di sisi kiri menyimpan produk baru ke Postgres dan langsung memperbarui daftar produk terbaru di sebelah kanan.
- **Health Check (`/health`)**: Route handler `app/health/route.ts` yang menjalankan query nyata `SELECT NOW() AS server_time, current_database() AS db_name` ke Postgres.

## Menjalankan Secara Lokal

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat file `.env.local` (sudah diabaikan oleh `.gitignore` melalui pola `.env*`) dan isi `DATABASE_URL` dari Neon Console:

   ```env
   DATABASE_URL="postgres://<user>:<password>@<host>.neon.tech/<dbname>?sslmode=require"
   ```

3. Ubah placeholder `[NAMA LENGKAP ANDA]` dan `[NIM ANDA]` pada bagian footer di `app/page.tsx`.

4. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000) dan cek [http://localhost:3000/health](http://localhost:3000/health).

## Deploy ke Vercel

1. Push repository ini ke GitHub (pastikan `.env.local` atau file `.env*` tidak ikut ter-commit).
2. Import repository di Vercel Dashboard.
3. Tambahkan Environment Variable `DATABASE_URL` di Vercel Project Settings (atau hubungkan integrasi Neon Postgres).
4. Deploy proyek.
