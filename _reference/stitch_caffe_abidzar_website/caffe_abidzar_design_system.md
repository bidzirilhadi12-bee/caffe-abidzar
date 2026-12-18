---
name: "Caffe Abidzar"
description: "Sistem desain minimalis modern, elegan, dan premium dengan palet putih, cream, beige, dan cokelat kopi untuk pengalaman digital Caffe Abidzar."
---

## Overview

Caffe Abidzar menghadirkan pengalaman digital kedai kopi yang **Modern Minimalist, Elegant, dan Premium**. Desain mengutamakan ruang bernapas yang luas, foto produk berkualitas tinggi yang menjadi pusat perhatian, serta hierarki tipografi yang tenang dan mudah dipindai oleh pelanggan, mahasiswa, pekerja kantoran, hingga pengelola kafe.

Gaya visual memadukan **Minimalism** yang bersih dengan sentuhan **Editorial** yang hangat—menghindari keramaian visual, garis tepi yang keras, atau elemen dekoratif berlebihan. Setiap halaman terasa mengundang layaknya suasana kafe yang nyaman, dengan navigasi yang jelas untuk melihat menu, memesan via WhatsApp, dan mengelola produk.

## Colors

Palet warna berakar pada lima warna utama Caffe Abidzar: **Putih** (`#FFFFFF`), **Cream** (`#F5F0E8`), **Beige** (`#E8DCCB`), **Cokelat Kopi** (`#795548`), dan **Cokelat Gelap** (`#3E3028`), dipadukan dengan peran semantik yang memenuhi standar kontras WCAG AA.

- **Brand Tokens:** `putih`, `cream`, `beige`, `cokelat-kopi`, dan `cokelat-gelap` mempertahankan warna identitas asli Caffe Abidzar.
- **Primary & Containers:** `primary` (`#5F3E32`) digunakan untuk tombol aksi utama dan elemen interaktif agar teks putih di atasnya memiliki kontras tinggi, sementara `cokelat-kopi` (`#795548`) dan `cokelat-gelap` (`#3E3028`) memperkuat aksen hangat dan teks utama.
- **Surfaces:** Latar belakang menggunakan `cream` (`#F5F0E8`) dan `surface` (`#FEF9F1`), dengan kartu produk di atas `putih` (`#FFFFFF`) serta elemen sekunder di atas `beige` (`#E8DCCB`).

```yaml
colors:
  putih: "#FFFFFF"
  cream: "#F5F0E8"
  beige: "#E8DCCB"
  cokelat-kopi: "#795548"
  cokelat-gelap: "#3E3028"
  light:
    primary: "#5F3E32"
    on-primary: "#FFFFFF"
    primary-container: "#795548"
    on-primary-container: "#FDCDBC"
    secondary: "#6D5A54"
    on-secondary: "#FFFFFF"
    secondary-container: "#F4DAD2"
    on-secondary-container: "#725E58"
    tertiary: "#2C4B4A"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#446362"
    on-tertiary-container: "#BCDEDC"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5F0E8"
    on-background: "#3E3028"
    surface: "#FEF9F1"
    surface-dim: "#DED9D2"
    surface-bright: "#FEF9F1"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F3EB"
    surface-container: "#F2EDE5"
    surface-container-high: "#E8DCCB"
    surface-container-highest: "#E7E2DA"
    on-surface: "#3E3028"
    surface-variant: "#F1DFD9"
    on-surface-variant: "#504440"
    outline: "#82746F"
    outline-variant: "#D4C3BD"
    inverse-surface: "#32302B"
    inverse-on-surface: "#F5F0E8"
    inverse-primary: "#EBBCAC"
  dark:
    primary: "#EBBCAC"
    on-primary: "#46291E"
    primary-container: "#795548"
    on-primary-container: "#FDCDBC"
    secondary: "#DAC1B9"
    on-secondary: "#3C2D27"
    secondary-container: "#57453F"
    on-secondary-container: "#CBB3AB"
    tertiary: "#ACCDCB"
    on-tertiary: "#163535"
    tertiary-container: "#446362"
    on-tertiary-container: "#BCDEDC"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#14130F"
    on-background: "#E7E2DA"
    surface: "#14130F"
    surface-dim: "#14130F"
    surface-bright: "#3B3934"
    surface-container-lowest: "#0F0E0A"
    surface-container-low: "#1D1C17"
    surface-container: "#21201B"
    surface-container-high: "#2B2A25"
    surface-container-highest: "#36352F"
    on-surface: "#E7E2DA"
    surface-variant: "#504440"
    on-surface-variant: "#D4C3BD"
    outline: "#9D8D88"
    outline-variant: "#504440"
    inverse-surface: "#E7E2DA"
    inverse-on-surface: "#32302B"
    inverse-primary: "#7A5649"
```

## Typography

Tipografi memadukan **Cormorant** untuk judul editorial yang anggun dan berkarakter, **Lato** untuk teks antarmuka dan deskripsi menu yang bersih serta mudah dibaca di berbagai ukuran layar, dan **Spline Sans Mono** untuk harga, kode pesanan, dan angka tabular.

Icons: Lucide Icons

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Cormorant"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Tata letak menggunakan **Fixed-Max-Width Grid** (maksimal `1200px` di desktop) dengan 12 kolom yang menyusut menjadi 4 kolom pada tablet dan 1–2 kolom pada smartphone. Skala jarak berbasis kelipatan `4px` dan `8px` menjaga ritme antarbagian tetap rapi, lapang, dan konsisten.

- **Desktop (>= 1024px):** Margin halaman lebar, grid 3–4 kolom untuk kartu menu, navigasi horizontal di bagian atas.
- **Tablet & Mobile (< 1024px):** Grid merapat menjadi 1–2 kolom dengan jarak antarbagian yang tetap proporsional dan tombol aksi mudah dijangkau ibu jari.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarki visual dibangun terutama melalui **Tonal Layers** dan **Ambient Shadows** yang sangat lembut. Kartu produk putih (`#FFFFFF`) diletakkan di atas latar `cream` (`#F5F0E8`) atau `surface` (`#FEF9F1`) dengan bayangan hangat beropasitas rendah (`rgba(62, 48, 40, 0.06)`) serta garis tepi tipis `outline-variant` hanya bila diperlukan untuk pemisahan input atau tabel admin. Hindari bayangan gelap pekat atau efek blur kaca (*glassmorphism*) yang berat.

## Shapes

Sudut komponen dibuat **sedikit membulat** untuk menonjolkan kesan ramah, modern, dan elegan tanpa terasa kaku maupun terlalu bermain-main. Kartu menu dan foto produk menggunakan radius `12px`–`16px`, tombol dan input menggunakan `8px`–`12px`, sedangkan lencana kategori (*chip*) menggunakan `full` (`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Animasi bersifat halus dan tertahan—mendukung kesan premium tanpa mengganggu kecepatan pemuatan. Perubahan status tombol dan kartu berlangsung singkat (`150ms`–`250ms`), hanya menganimasikan `transform`, `opacity`, dan warna, serta menghormati `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Bahasa & Nada:** Seluruh antarmuka menggunakan **Bahasa Indonesia** yang hangat, sopan, ringkas, dan berkelas (*"Nikmati racikan kopi pilihan setiap hari"*), menghindari jargon teknis berlebihan atau kalimat promosi yang terlalu berisik.
- **Kapitalisasi:** Gunakan *Title Case* untuk nama menu, judul halaman, dan tombol aksi utama (`Lihat Menu`, `Pesan Sekarang`, `Tambah ke Keranjang`), serta *Sentence case* untuk deskripsi produk dan catatan formulir.
- **Format Harga & Angka:** Gunakan format Rupiah Indonesia yang konsisten dengan pemisah ribuan titik (`Rp 28.000`, `Rp 35.000`) menggunakan angka tabular (`tabular-nums`).
- **Label Aksi:** Gunakan kata kerja yang jelas tujuannya (`Lihat Menu`, `Pesan via WhatsApp`, `Simpan Produk`) dan hindari label generik seperti `OK` atau `Kirim`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
