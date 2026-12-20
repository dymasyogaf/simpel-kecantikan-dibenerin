# Panduan Konversi Demo ke Produksi — Klinik Kecantikan 1-Page (Paket Starter)

Dokumen ini adalah panduan operasional lengkap untuk:
1. Menjalankan dan men-deploy **situs demo** (`simpel-kecantikan.dibenerin.com`).
2. Menduplikasi template ini menjadi **website produksi klien klinik kecantikan baru** di Cloudflare Workers Static Assets (maupun Cloudflare Pages).

> Untuk ringkasan struktur proyek dan perintah dasar, lihat [README.md](./README.md).

---

## 1. Perbedaan Mode Demo vs Mode Produksi

Seluruh perilaku demo/produksi dikendalikan oleh satu flag di `src/data/clinicConfig.ts`:

```ts
export const CLINIC_CONFIG = {
  isDemoMode: true, // ubah ke false saat rilis klien produksi
  // ...
};
```

| Fitur | `isDemoMode: true` (Demo) | `isDemoMode: false` (Produksi) |
| --- | --- | --- |
| Bar notice atas (`DemoTopBar`) | Ditampilkan | Disembunyikan otomatis |
| `<meta name="robots">` | `noindex, nofollow` | `index, follow` |
| `/robots.txt` | `Disallow: /` | `Allow: /` + baris `Sitemap:` |
| `<link rel="sitemap">` di `<head>` | Disembunyikan | Ditampilkan |
| Kredit footer | *"Demo Landing Page Klinik oleh ..."* | *"Dikembangkan oleh ..."* |

---

## 2. Aturan Wajib Saat Mengedit Template (Developer / AI Agent)

1. **Pertahankan ruang lingkup Paket Starter (1-Page):** Jangan menambahkan halaman tambahan, kalkulator estimasi, switcher paket `3x/5x`, slider Before/After, atau form reservasi kode antrean otomatis jika paket klien adalah *Starter*. Untuk fitur tersebut, gunakan proyek `klinik-kecantikan` (*Paket Smart Sistem*).
2. **Jangan sisakan data demo:** Pastikan tidak ada nama `Aurelia`, nomor WA demo, alamat Yogyakarta/UGM, SIP contoh, foto Unsplash sementara, atau label *"Demo"* yang tertinggal pada website produksi.
3. **Jaga performa scroll:** Jangan menambahkan `backdrop-blur-*` pada header sticky atau elemen kartu yang di-scroll.
4. **Jaga keamanan:**
   - Semua tautan `target="_blank"` wajib memakai `rel="noopener noreferrer"`.
   - Semua pesan WhatsApp wajib melewati `buildWaUrl()` (memakai `encodeURIComponent`).
   - Serialisasi config/JSON-LD di `BaseLayout.astro` tetap melewati `safeJson()` (escape `<`).
5. **Wajib verifikasi:** Jalankan `npm run check` (`0 errors, 0 warnings, 0 hints`) dan `npm run build` sebelum deploy.

---

## 3. Alur Kerja Membuat Website Klien Baru

### Langkah 1 — Salin Template & Pasang Dependensi
Duplikasi folder `klinik-kecantikan-1page` untuk klien baru, lalu jalankan:

```bash
npm ci
```
*(Gunakan `npm install` jika Anda mengubah dependensi di `package.json`.)*

### Langkah 2 — Konfigurasi Domain & Cloudflare (`wrangler.jsonc`)
1. Edit `wrangler.jsonc` — ganti `name` ke slug Worker unik klien dan sesuaikan `routes` (atau hapus blok `routes` lalu pasang Custom Domain lewat Cloudflare Dashboard):
   ```jsonc
   {
     "$schema": "node_modules/wrangler/config-schema.json",
     "name": "klinik-kecantikan-klien",
     "compatibility_date": "2026-12-19",
     "assets": {
       "directory": "./dist",
       "not_found_handling": "404-page"
     }
   }
   ```
2. `astro.config.mjs` otomatis membaca `CLINIC_CONFIG.siteUrl` dari `src/data/clinicConfig.ts`, sehingga tidak perlu diubah manual.

### Langkah 3 — Ganti Identitas, Kontak, & Jam Operasional (`src/data/clinicConfig.ts`)
Periksa dan perbarui seluruh field berikut:
- `isDemoMode`: ubah menjadi **`false`** saat siap rilis ke publik.
- `siteUrl`: domain HTTPS produksi klien **tanpa trailing slash** (contoh: `https://klinikkecantikan-klien.co.id`). Otomatis dipakai oleh `astro.config.mjs`, `canonical`, `og:url`, `og:image`, `twitter:image`, `robots.txt.ts`, `sitemap.xml.ts`, dan schema JSON-LD `MedicalClinic`.
- `brandName`, `brandShort`, `brandSub`.
- `agencyName`, `agencyUrl` *(hapus/sesuaikan kredit footer di `src/components/Footer.astro` bila paket klien tanpa kredit agensi)*.
- `clinicWaNumber` (format internasional **tanpa** `+`, spasi, atau tanda hubung, contoh `6281234567890`).
- `clinicPhoneDisplay` dan `clinicPhoneHref` (`tel:+62...`).
- `address`, `shortAddress`, `cityLabel`, `locationLandmark`, `facilityNote`.
- `timezone` (`"Asia/Jakarta"`, `"Asia/Makassar"`, atau `"Asia/Jayapura"`), `timezoneLabel` (`"WIB"`, `"WITA"`, atau `"WIT"`).
- `operatingHours` dan `hoursRule` (`openHour`, `openMinute`, `closeHour`, `closeMinute`) — **pastikan keduanya sinkron**. Nilai `hoursRule` otomatis menggerakkan badge status buka/tutup real-time di Hero, jam singkat di bawah status, serta `openingHours` JSON-LD.
  - *Catatan:* jika klinik libur di hari tertentu atau jam akhir pekan berbeda, sesuaikan logika `isOpen` di `src/layouts/BaseLayout.astro` dan format `openingHours` di `formatOpeningHoursSchema()`.
- `mapsUrl`, `mapsDirectionsUrl`, `mapsEmbedUrl`.
  - Cara mengambil `mapsEmbedUrl`: Google Maps → cari klinik → **Share / Bagikan** → tab **Embed a map** → salin URL di dalam `src="..."`.
- `googleRating`, `googleReviewCount` — sesuaikan dengan profil Google Maps asli klien.
- `logoPath`, `ogImagePath`, `ogTitle`, `ogDescription`.

### Langkah 4 — Ganti Daftar Layanan (`src/data/treatments.ts`)
- Perbarui 6 layanan unggulan (`id`, `name`, `categoryLabel`, `duration`, `downtime`, `priceFrom`, `summary`, `image`).
- Disarankan jumlah layanan tetap kelipatan 3 (`6` atau `9`) agar grid desktop `lg:grid-cols-3` selalu simetris.
- Ganti URL foto Unsplash dengan aset lokal di `public/images/treatments/` agar tidak bergantung pada CDN pihak ketiga.
- **Periksa catatan di bawah grid layanan** pada `src/components/ServicesSection.astro` (teks *Botanical Barrier Infusion & Botox Contouring*) — sesuaikan dengan layanan pendukung asli klien atau hapus bila tidak diperlukan.

### Langkah 5 — Ganti Profil Dokter (`src/data/doctors.ts`)
- Perbarui `name`, `shortName`, `roleBadge`, nomor **SIP resmi**, `bio`, `schedule`, dan `image` (disarankan file lokal di `public/images/doctors/`, rasio `1:1` atau `4:5`).
- `doctors[0]` otomatis ditampilkan sebagai **Direktur Medis Klinik** pada kartu ringkas di bawah foto Hero (`src/components/Hero.astro`).

### Langkah 6 — Ganti Ulasan Pasien (`src/data/reviews.ts`)
- Ganti seluruh teks testimoni contoh dengan ulasan asli Google Maps klien yang sudah publik/berizin.
- Ganti foto profil di `public/images/reviews/` (disarankan rasio `1:1`, ukuran minimal `192×192` px, `< 50 KB`/file).
- Carousel mendukung 5+ ulasan dengan **infinite loop** (arrow `< / >`, klik semua dot, dan swipe mobile). Jika hanya 1 ulasan, kontrol panah & dot otomatis disembunyikan.

### Langkah 7 — Ganti Aset Brand & Copywriting Editorial
| File | Ukuran / Spesifikasi | Fungsi |
| --- | --- | --- |
| `public/images/aurelia-logo.jpg` | `1:1`, min. `256×256` px | Logo di Navbar, Footer, & `apple-touch-icon` (sesuaikan `CLINIC_CONFIG.logoPath` jika nama file berubah) |
| `public/og-image.jpg` | **`1200×630` px** (`< 150 KB`) | Preview tautan WhatsApp / sosmed |
| `public/favicon.svg` | SVG persegi | Ikon tab browser |
| `public/image-fallback.svg` | SVG netral | Gambar cadangan otomatis jika foto gagal dimuat |

Periksa juga copywriting statis pada:
- `src/components/Hero.astro` (foto Hero Unsplash, label `"Signature Treatment"`, headline, deskripsi, dan klaim metrik `100% Produk BPOM & Alat FDA`).
- `src/components/LuxuryMarquee.astro` (daftar layanan/standar berjalan).
- `src/components/StandardsBand.astro` (3 pilar keunggulan klinik).
- `src/components/LocationSection.astro` (copy banner CTA akhir).

---

## 4. Verifikasi Lokal Sebelum Deploy

```bash
npm run check      # Validasi TypeScript & Astro (wajib 0 errors, 0 warnings, 0 hints)
npm run build      # Generate static build ke folder dist/
npm run preview    # Preview lokal hasil build produksi
```

### Checklist Tes Manual (`npm run preview`)
- [ ] Mobile (`360px`–`430px`) dan desktop (`1280px+`) rapi tanpa horizontal scroll.
- [ ] Menu mobile terbuka/tertutup normal, menutup saat klik link atau tekan `Escape`.
- [ ] Navigasi anchor (`Beranda`, `Layanan`, `Dokter`, `Ulasan`, `Lokasi`) halus & highlight aktif mengikuti posisi scroll.
- [ ] Badge status buka/tutup sesuai jam dan zona waktu klinik.
- [ ] Seluruh tombol WA (`Navbar`, `Hero`, `6 kartu layanan`, `3 kartu dokter`, `Lokasi`, banner CTA, `Footer`, dan tombol FAB mengambang) mengarah ke `https://wa.me/<clinicWaNumber>?text=...` dengan nama klinik & layanan/dokter yang benar.
- [ ] Carousel testimoni dapat digeser dengan panah `< / >`, swipe mobile, dan **seluruh 5 dot** bekerja mulus tanpa macet.
- [ ] Embed Google Maps dan tombol *Petunjuk Arah* mengarah ke titik klinik yang benar.
- [ ] Akses URL acak (mis. `/tidak-ada`) menampilkan `404.html`, dan klik menu Navbar/Footer dari halaman 404 mengembalikan user ke `/#section` yang benar.
- [ ] Cek `dist/robots.txt`, `dist/sitemap.xml`, dan tag `<head>` di `dist/index.html` (`canonical`, `robots`, `og:image`, `twitter:image`, JSON-LD `MedicalClinic`).

---

## 5. Deploy ke Cloudflare

### Opsi A — Cloudflare Workers Static Assets (Default `wrangler.jsonc`)
1. Push repository ke GitHub/GitLab, atau jalankan dari terminal:
   ```bash
   npm run check
   npm run build
   npx wrangler login     # cukup sekali
   npx wrangler deploy
   ```
2. Jika via Git Dashboard (**Workers & Pages → Create → Workers → Connect to Git**):
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
3. Pasang Custom Domain di tab **Settings → Domains & Routes → Add → Custom Domain**.

### Opsi B — Cloudflare Pages
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- Header keamanan & caching otomatis dibaca dari `public/_headers`.

### Verifikasi Pasca-Deploy
1. Buka domain produksi dengan HTTPS dan pastikan Console browser bebas error.
2. Cek `/robots.txt` (`Allow: /` + `Sitemap:` pada produksi, `Disallow: /` pada demo).
3. Cek `/sitemap.xml` mengarah ke domain produksi.
4. Tes preview link di WhatsApp / social debugger untuk memastikan `og:title`, `og:description`, dan `og:image` (`1200×630`) tampil rapi.
5. Cek response header HTTP (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, dan `Cache-Control`).

---

## 6. Checklist Singkat Demo → Produksi

- [ ] `CLINIC_CONFIG.isDemoMode` = `false`.
- [ ] `CLINIC_CONFIG.siteUrl`, kontak WA/telepon, alamat, zona waktu, jam buka, dan Google Maps sudah milik klien.
- [ ] `wrangler.jsonc` (`name` & `routes`) sudah diperbarui.
- [ ] `src/data/treatments.ts`, `src/data/doctors.ts`, dan `src/data/reviews.ts` sudah berisi data asli klien (termasuk foto lokal).
- [ ] `public/images/aurelia-logo.jpg`, `public/og-image.jpg`, dan `public/favicon.svg` sudah diganti aset klien.
- [ ] Pencarian kata `"Aurelia"`, `"Yogyakarta"`, `"UGM"`, `"Demo"`, dan `"unsplash.com"` (jika semua foto sudah lokal) tidak menyisakan data demo.
- [ ] `npm run check` (0 error/warning/hint) dan `npm run build` lulus.
- [ ] Tes langsung di HP (iOS Safari / Android Chrome) termasuk alur klik tombol WhatsApp.
