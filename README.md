# Aurelia Skin & Aesthetic Clinic — Landing Page 1-Page (Paket Starter)

Template **landing page 1 halaman ringkas** berbasis **Astro 7** dan **Tailwind CSS v4** untuk klinik kecantikan/estetika medis. Proyek ini memakai identitas visual, palet warna (`ivory` / `champagne` / `espresso` / `gold`), dan tech stack yang sama dengan [klinik-kecantikan](../klinik-kecantikan) (*Paket Smart Sistem 5 halaman*), dirancang khusus sebagai demo & template **Paket Starter**.

> Untuk SOP lengkap konversi demo ke produksi klien dan deployment Cloudflare, lihat [PANDUAN-PRODUKSI.md](./PANDUAN-PRODUKSI.md).

## 1. Perbandingan dengan Versi Smart Sistem (5 Halaman)

| Aspek | `klinik-kecantikan-1page` (Starter) | `klinik-kecantikan` (Smart Sistem) |
| --- | --- | --- |
| **Jumlah Halaman** | 1 halaman utama (anchor scroll) + `404` | 5 halaman (`/`, `/layanan`, `/estimasi`, `/dokter`, `/reservasi`) |
| **Katalog Layanan** | 6 layanan unggulan + tarif mulai dari | 8 layanan + search/filter + *Bantu Pilih* + modal detail |
| **Estimasi & Paket** | Tidak ada | Simulator biaya + switcher `1x / 3x / 5x` + `localStorage` |
| **Before / After** | Tidak ada | Carousel slider Before/After interaktif |
| **Alur WhatsApp** | Tombol chat langsung ke WhatsApp admin | Form reservasi + slot dokter + kode antrean otomatis |

## 2. Fitur Utama

- **Navigasi Anchor & Active Highlight:** Scroll halus antar section (`Beranda`, `Layanan`, `Dokter`, `Ulasan`, `Lokasi`) dengan penanda menu aktif otomatis serta menu mobile (tutup via klik link / `Escape`).
- **Status Buka/Tutup Real-Time:** Mengikuti `timezone` dan `hoursRule` dari `src/data/clinicConfig.ts`.
- **Katalog Layanan & Dokter Terintegrasi WA:** Setiap kartu layanan dan profil dokter memiliki tombol chat WhatsApp dengan pesan otomatis yang sudah ter-encode aman.
- **Carousel 5 Testimoni Infinite Loop:** Mendukung tombol panah `< / >`, seluruh 5 dot indikator, dan gestur swipe di layar sentuh.
- **Lokasi & Google Maps:** Informasi alamat, jam operasional, nomor telepon, tombol petunjuk arah, dan embed Google Maps.
- **SEO & Keamanan Statis:** Meta Open Graph & Twitter Card, JSON-LD `MedicalClinic`, `robots.txt` dan `sitemap.xml` dinamis berbasis `isDemoMode`, halaman `404.html` (dengan navigasi kembali ke `/#section`), dan header keamanan Cloudflare di `public/_headers`.

## 3. Struktur Proyek

```text
klinik-kecantikan-1page/
├── astro.config.mjs                # Konfigurasi Astro 7 + Tailwind v4
├── wrangler.jsonc                  # Konfigurasi Cloudflare Workers Static Assets
├── package.json
├── tsconfig.json
├── PANDUAN-PRODUKSI.md             # SOP konversi demo ke produksi & deploy
├── public/
│   ├── _headers                    # Security & cache headers Cloudflare
│   ├── favicon.svg
│   ├── image-fallback.svg          # Gambar fallback otomatis (delegated error handler)
│   ├── og-image.jpg                # Preview link WhatsApp / sosmed (1200×630)
│   └── images/
│       ├── aurelia-logo.jpg        # Logo brand
│       └── reviews/                # 5 foto avatar testimoni lokal
└── src/
    ├── data/                       # Single source of truth
    │   ├── clinicConfig.ts         # Identitas, NAV_LINKS, WA helper, jam buka, SEO, isDemoMode
    │   ├── treatments.ts           # 6 layanan unggulan & tarif mulai dari
    │   ├── doctors.ts              # 3 profil dokter ber-SIP & jadwal praktik
    │   └── reviews.ts              # 5 ulasan pasien Google Maps
    ├── styles/
    │   └── global.css              # Design tokens Tailwind v4 & animasi editorial
    ├── layouts/
    │   └── BaseLayout.astro        # <head>, SEO/JSON-LD, status WIB, reveal, nav & carousel JS
    ├── components/
    │   ├── DemoTopBar.astro        # Notice bar demo (otomatis hilang saat isDemoMode = false)
    │   ├── Navbar.astro            # Header sticky anchor + tombol WA + menu mobile
    │   ├── Hero.astro              # Hero editorial + status buka/tutup real-time
    │   ├── LuxuryMarquee.astro     # Strip marquee standar klinik
    │   ├── ServicesSection.astro   # Grid 6 layanan unggulan + tombol Tanya WA
    │   ├── StandardsBand.astro     # 3 pilar standar klinik (tema espresso)
    │   ├── DoctorsSection.astro    # Grid 3 dokter ber-SIP + tombol Tanya Jadwal
    │   ├── ReviewsSection.astro    # Carousel 5 testimoni Google Maps
    │   ├── LocationSection.astro   # Alamat, jam praktik, Google Maps, & CTA akhir
    │   ├── Footer.astro            # Footer editorial 1-page
    │   ├── WhatsAppFab.astro       # Tombol chat WA mengambang
    │   └── WhatsAppIcon.astro      # Ikon SVG WhatsApp reusable
    └── pages/
        ├── index.astro             # Halaman utama 1-page
        ├── 404.astro               # Halaman error 404
        ├── robots.txt.ts           # Otomatis Disallow saat isDemoMode = true
        └── sitemap.xml.ts          # Sitemap XML dinamis
```

## 4. Perintah Pengembangan

```bash
npm ci           # Instal dependensi sesuai lockfile
npm run dev      # Jalankan dev server lokal
npm run check    # Cek TypeScript & diagnostik Astro
npm run build    # Build statis produksi ke folder dist/
npm run preview  # Preview hasil build produksi secara lokal
```

## 5. Ringkasan Deploy Produksi

Domain demo saat ini dikonfigurasi ke `https://simpel-kecantikan.dibenerin.com` (`src/data/clinicConfig.ts` & `wrangler.jsonc`). Sebelum merilis untuk klien baru, ikuti checklist lengkap di [PANDUAN-PRODUKSI.md](./PANDUAN-PRODUKSI.md).
