# Website Kuadran Teknologi

Website company profile dan pemasaran untuk PT. Mitra Kuadran Teknologi, software house dan konsultan IT di Batam. Tujuannya mendatangkan permintaan konsultasi dan pesanan paket website.

## Tugas

Bangun website produksi yang tampilannya sama dengan desain di folder `desain/`. Jangan mendesain ulang, menambah bagian, atau mengubah teks tanpa persetujuan pemilik proyek.

## Stack

- **Next.js** versi stabil terbaru, App Router, React Server Components
- **TypeScript** dengan `strict: true`, tanpa `any`
- **Tailwind CSS v4**, token didefinisikan lewat `@theme` di `src/app/globals.css`
- **three** 0.160 dan `@types/three` yang sesuai
- **zod** untuk memeriksa isian formulir
- **ESLint** dan **Prettier** dengan `prettier-plugin-tailwindcss`

Sebelum memakai fitur Next.js atau Tailwind, periksa dokumentasi resmi versi yang terpasang. Jangan menambah pustaka lain tanpa bertanya. Pemilik proyek boleh mengubah stack. Kalau bagian ini sudah diubah, ikuti isinya.

## Struktur folder

`app` hanya untuk rute. Tampilan, isi, dan logika ada di luar `app`.

```
src/
├── app/                          # Rute saja. page.tsx hanya menyusun section
│   ├── globals.css               # Import Tailwind, @theme, gaya dasar
│   ├── sitemap.ts
│   ├── robots.ts
│   └── [lang]/                   # id atau en. Alamat Indonesia tampil tanpa awalan
│       ├── layout.tsx            # html, huruf, PriceBar, Navbar, Footer, Assistant
│       ├── page.tsx              # Beranda
│       ├── not-found.tsx
│       ├── [...rest]/page.tsx    # Alamat tak dikenal menjadi 404 dalam bahasanya
│       ├── layanan/[slug]/page.tsx   # Desktop, Web, Mobile, AI (satu templat)
│       ├── layanan/konsultasi-it/page.tsx
│       ├── paket-website/page.tsx
│       ├── portofolio/page.tsx
│       ├── portofolio/[slug]/page.tsx
│       ├── tentang-kami/page.tsx
│       ├── kebijakan-privasi/page.tsx
│       └── terima-kasih/page.tsx
│
├── components/
│   ├── ui/                       # Bagian terkecil, tidak tahu soal Kuadran
│   │                             # button, container, section, heading, text-link,
│   │                             # accordion, input, select, textarea
│   ├── layout/                   # price-bar, navbar, services-menu, mobile-menu,
│   │                             # footer, assistant (tanya jawab otomatis)
│   └── shared/                   # Dipakai di dua halaman atau lebih
│                                 # page-hero, case-study, stats, faq-section,
│                                 # service-icon, sample-note, feature-grid, feature-split,
│                                 # hero-actions, case-result, rich-text, numbered-steps,
│                                 # service-hero, hero-image,
│                                 # director-section, director-backdrop,
│                                 # detail-list
│
├── features/                     # Section milik satu halaman atau satu fitur
│   ├── home/                     # client-logos, problems, services-overview, process, ...
│   ├── services/
│   ├── consultation/
│   ├── website-packages/         # package-card, package-grid, renewal-costs
│   ├── portfolio/                # project-browser, project-card, lead-project, story-*
│   ├── about/                    # about-hero, vision-mission, team-structure, ...
│   └── contact/                  # contact-section, contact-form, contact-schema,
│                                 # send-inquiry (Server Action)
│
├── content/                      # Semua teks dan data yang bisa diganti pemilik
│   ├── get-content.ts            # getContent() dan getLocale() untuk Server Component
│   ├── types.ts
│   ├── clients.ts                # Sama di semua bahasa
│   ├── id/                       # Bahasa Indonesia, sumber data dan susunannya
│   │                             # site, navigation, services, service-pages, packages,
│   │                             # projects, portfolio, company, inquiry, assistant,
│   │                             # illustrations, home, about, consultation, not-found
│   └── en/                       # Terjemahan, dengan nama berkas yang sama
│
├── three/
│   ├── hero-canvas.tsx           # Komponen client untuk 3D di hero
│   ├── robot-canvas.tsx          # Robot asisten di tombol tanya jawab
│   ├── robot/                    # Bentuk, sikap, dan panggung robot
│   ├── engine/                   # renderer, cahaya, bahan, loop, resize
│   ├── objects/                  # Satu berkas per benda: logo, desktop, web, mobile,
│   │                             # ai, consultation, price-tag, portfolio, map
│   └── types.ts
│
├── lib/                          # cn, metadata, format harga, tautan WhatsApp
└── assets/fonts/                 # Dimuat lewat next/font/local

public/images/{brand,clients,projects,team}/
```

### Letak berkas

| Yang ingin diubah | Buka |
|---|---|
| Teks | `src/content/id/` dan `src/content/en/` |
| Harga, kontak, gambar proyek | `src/content/id/` saja, versi Inggris mengikutinya |
| Klien | `src/content/clients.ts` |
| Warna, huruf, batas ukuran layar | `src/app/globals.css` |
| Tombol, judul, kolom isian | `src/components/ui/` |
| Navbar, pita harga, footer | `src/components/layout/` |
| Satu bagian di halaman tertentu | `src/features/<halaman>/` |
| Benda 3D | `src/three/objects/` |

### Arah import

`app` → `features` → `components` → `lib`. Tidak boleh sebaliknya.

- Antar-`features` tidak saling mengimpor. Kalau dipakai bersama, pindahkan ke `components/shared`. Pengecualian: `contact` boleh dipakai halaman mana pun lewat `app`.
- `components/ui` tidak mengimpor `content`. Data masuk lewat props.
- `content` hanya berisi data dan tidak mengimpor komponen. Boleh dibaca oleh `app`, `features`, `components/layout`, dan `components/shared`.
- `three` tidak mengimpor `features` atau `components`. Yang dipakai dari luar hanya `hero-canvas`, oleh `features` dan `components/shared`, dan `robot-canvas`, oleh `components/layout`.
- Formulir tidak ada di `footer`. Tiap `page.tsx` memasang `ContactSection` sebagai bagian terakhir, karena judul dan pilihan awalnya berbeda per halaman.
- Elemen hero diberi atribut `data-hero`. Tombol asisten memakainya untuk tahu kapan harus muncul, dan `hero-canvas` sebagai area gerakan kursor.
- Pakai alias `@/`. Jangan `../../`. Jangan membuat berkas `index.ts` yang hanya mengekspor ulang.

### Folder `desain/`

Folder ini hanya rujukan. Kecualikan dari TypeScript, ESLint, Prettier, dan pemindaian kelas Tailwind (`@source not`), dan jangan disajikan sebagai bagian website. Salin aset yang dipakai ke `public/images` dan `src/assets/fonts`.

## Aturan kode

**Penamaan**
- Berkas dan folder `kebab-case`, komponen `PascalCase`, fungsi dan variabel `camelCase`.
- Nama kode dalam bahasa Inggris. Teks yang dibaca pengunjung ada di `content`, dalam bahasa Indonesia dan Inggris.
- Satu berkas berisi satu komponen, dan nama berkas sama dengan nama komponennya.

**Komponen**
- Server Component secara bawaan. `"use client"` hanya di bagian terkecil yang interaktif: menu, dropdown, saringan, tombol logo, formulir, asisten, `hero-canvas`, dan `robot-canvas`.
- `page.tsx` hanya mengambil data, mengatur metadata, dan menyusun section. Tidak ada markup panjang di sana.
- Buat komponen bersama setelah polanya muncul dua kali. Jangan membuat abstraksi untuk kebutuhan yang belum ada.
- Beda tampilan diatur lewat `variant`, bukan menyalin komponen.
- Kalau berkas melewati sekitar 200 baris, pecah menurut tanggung jawabnya. Berkas benda 3D boleh lebih panjang.

**Tailwind**
- Semua warna, huruf, dan batas layar berasal dari token. Jangan menulis kode warna di komponen.
- Pakai nilai khusus seperti `text-[19px]` hanya kalau desain memang memintanya dan nilainya tidak berulang. Kalau berulang, jadikan token.
- Kelas yang berulang dijadikan komponen, bukan `@apply`.
- Tulis dari layar kecil ke besar. Desain memakai batas berikut:

```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-tablet: 43.8125rem;  /* 701px */
  --breakpoint-nav: 56.3125rem;     /* 901px, navbar lengkap */
  --breakpoint-desktop: 68.8125rem; /* 1101px */

  --color-brand: #c80404;
  --color-brand-dark: #9e0000;
  --color-brand-text: #c00000;
  --color-ink: #1c1c1e;
  --color-graphite: #2b2b2d;
  --color-mist: #e5e5e5;
  --color-mist-light: #ededf0;
}
```

  Daftar lengkap token, termasuk warna teks pendukung dan garis, ada di `globals.css`.

**Data**
- Isi di `content` diberi tipe dari `content/types.ts` dan `as const satisfies`.
- Proyek di portofolio adalah karya asli dan memakai nama klien. Angka hasil dan halaman ceritanya baru diisi setelah datanya dipastikan bersama klien.
- Data yang belum asli diberi `isSample: true`, dan komponennya menampilkan tanda contoh dari nilai itu. Kalimat tandanya berbeda per bagian, jadi disimpan sebagai `sampleNote`.

**Dua bahasa**
- Indonesia adalah bahasa utama tanpa awalan alamat. Inggris ada di bawah `/en` dengan alamat yang sama. Pengaturannya di `next.config.ts` dan `lib/locale.ts`.
- Setiap teks baru ditulis di `content/id` dan `content/en`. Pemeriksaan tipe gagal kalau salah satunya kurang. Teks yang ikut tersalin lewat `...source` tidak terdeteksi, jadi periksa sendiri.
- Server Component memakai `getContent()`. Komponen client menerima teks lewat props, supaya browser tidak mengunduh kedua bahasa.
- Komponen client memakai `usePagePath()`, bukan `usePathname()`, karena alamat di server berawalan `/id`.
- Tulisan di layar benda 3D ditulis di berkas bendanya sebagai `{ id, en }`.

**3D**
- Tiap benda mengekspor satu fungsi dengan bentuk yang sama: membuat objek, memperbarui per frame, dan membersihkan memori.
- `hero-canvas` memuat benda lewat import dinamis, jadi tiap halaman hanya mengunduh bendanya sendiri.
- Geometri, bahan, tekstur, dan renderer dibuang saat komponen dilepas.

**Mutu**
- Gambar lewat `next/image`, huruf lewat `next/font/local`.
- Sebelum menyatakan selesai, jalankan pemeriksaan tipe, lint, dan build. Ketiganya harus lolos.
- Komentar menjelaskan alasan, bukan mengulang isi kode.

## Sumber kebenaran, menurut urutan

1. `desain/situs-referensi/*.html`: situs yang berjalan. Ambil teks, ukuran, warna, jarak, media query, dan kode 3D dari sini. Baca berkasnya, jangan menebak dari gambar.
2. `desain/tangkapan-layar/`: hasil akhir per bagian untuk desktop (1440), tablet (820), dan smartphone (390). Pakai untuk membandingkan.
3. `desain/SPESIFIKASI.md`: aturan desain, perilaku, dan struktur halaman.
4. `desain/DATA-CONTOH.md`: isi yang belum asli.

## Aturan membaca situs referensi

- Tiap halaman berisi `<style>`, `<template id="halaman">`, dan `class Component`.
- `{{ nama }}` adalah nilai dari `renderVals()`. `<sc-for>` adalah perulangan, `<sc-if>` adalah kondisi.
- `js/mini.js` hanya penggerak referensi. Jangan dibawa ke website jadi.
- Gaya di referensi ditulis inline dan ditimpa `!important` di media query. Hasil jadinya harus sama, tetapi susun ulang menjadi kelas Tailwind dan komponen yang rapi, tanpa `!important`.
- Kode 3D ada di metode `build(T)`. Pindahkan bentuk, bahan, cahaya, dan gerakannya apa adanya, lalu pecah menjadi `three/engine` dan `three/objects`. Jangan merancang ulang adegannya.
- Kode 3D halaman layanan memuat keempat benda sekaligus. Di website jadi, muat hanya benda milik halaman itu.

## Cara kerja

- Kerjakan bertahap: fondasi dan komponen bersama, Beranda, lalu halaman lain satu per satu. Berhenti dan laporkan setelah tiap halaman.
- Sebelum membuat komponen baru, periksa dulu apakah sudah ada di `components`.
- `PriceBar` tidak tampil di halaman Paket Website.
- Setelah tiap halaman, sebutkan berkas yang dibuat dan alasannya dalam beberapa baris.
- Setelah satu halaman selesai, ambil tangkapan layar di lebar 1440, 820, dan 390, lalu bandingkan dengan `desain/tangkapan-layar/`. Perbaiki perbedaannya sebelum lanjut.

## Wajib dijaga

- Situs tersedia dalam bahasa Indonesia (utama, `lang="id"`) dan Inggris (`lang="en"`).
- Custom App dari desain sudah dihapus atas persetujuan pemilik. Semua aplikasi memang dibuat sesuai kebutuhan, jadi Aplikasi AI mengisi tempatnya sebagai blok merah di logo.
- Nama layanan: Aplikasi Desktop, Aplikasi Web, Aplikasi Mobile, Aplikasi AI. Dalam bahasa Inggris: Desktop Apps, Web Apps, Mobile Apps, AI Apps. "Website" hanya untuk Paket Website.
- Jangan menyebut bahasa pemrograman atau framework di halaman.
- Jangan membuat testimoni, angka, atau klien baru. Data di `DATA-CONTOH.md` tetap diberi tanda contoh sampai diganti.
- Konsultasi selalu ditulis "Konsultasi gratis" ("Free consultation" dalam bahasa Inggris), tanpa batas waktu.
- Semua fungsi bisa dipakai dengan keyboard, fokus terlihat, dan `prefers-reduced-motion` dihormati.