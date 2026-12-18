# Caffe Abidzar

Starter website Next.js untuk katalog menu, keranjang, reservasi, checkout, dan dashboard admin.

## Menjalankan lokal

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Isi nilai Supabase di `.env.local`, lalu jalankan `supabase/schema.sql` dan setelahnya `supabase/migrations/20261217_add_food_products.sql` melalui SQL Editor Supabase. SQL migrasi menambahkan kategori makanan serta delapan menu baru. Untuk login dashboard, buat user melalui Supabase Auth lalu ubah `app_metadata.role` menjadi `admin` dari server terpercaya (jangan dari browser).

Tanpa kredensial Supabase, halaman publik menampilkan katalog demo; formulir dan dashboard membutuhkan koneksi database.

## Login pelanggan

Halaman `/login` mendukung kode OTP email dan SMS, serta Google dan Facebook. Gmail memakai provider Google yang sama. OTP atau OAuth dapat membuat akun pelanggan saat login pertama; akses admin tetap melalui `/admin/login`.

Aktifkan Email dan Phone di Supabase Auth. Atur template email agar mengirim `{{ .Token }}` dan panjang OTP enam digit; nomor telepon pada formulir menggunakan kode negara Indonesia `+62`. Konfigurasikan penyedia SMS untuk login telepon. Aktifkan provider Google dan Facebook beserta kredensial OAuth masing-masing di Supabase, lalu tambahkan URL aplikasi `/auth/callback` (untuk lokal, `http://localhost:3000/auth/callback`) ke daftar redirect yang diizinkan. Daftarkan callback URI Supabase yang ditampilkan di pengaturan provider pada konsol Google dan Facebook.

## Foto Hero Mosaic

Hero di halaman beranda (`/`) memakai file lokal berikut. Ganti file dengan nama yang sama di `public/images/` agar path di komponen tidak perlu diubah:

| Slot | File | Resolusi sumber saat ini | Rekomendasi |
| --- | --- | --- | --- |
| Foto utama kiri | `kopi.avif` | 500 × 694 px | 1200 × 1800 px |
| Foto kecil kanan atas | `cofi.avif` | 500 × 333 px | 1200 × 1200 px |
| Foto kecil kanan bawah | `cofeee.avif` | 500 × 333 px | 1200 × 1200 px |

## Pemeriksaan

```bash
npm run lint
npm run build
```

Foto Hero Mosaic berasal dari ZIP proyek; beberapa foto demo di bagian lain masih memakai Unsplash dan perlu diganti dengan foto asli Caffe Abidzar sebelum publikasi. Harga serta item menu pada seed adalah data contoh.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
