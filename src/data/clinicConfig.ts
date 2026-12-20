export const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda', footerLabel: 'Beranda' },
  { id: 'layanan', label: 'Layanan', footerLabel: 'Layanan Unggulan' },
  { id: 'dokter', label: 'Dokter', footerLabel: 'Tim Dokter' },
  { id: 'ulasan', label: 'Ulasan', footerLabel: 'Ulasan Pasien' },
  { id: 'lokasi', label: 'Lokasi', footerLabel: 'Lokasi & Jam Praktik' },
] as const;

export const CLINIC_CONFIG = {
  isDemoMode: true,
  siteUrl: 'https://simpel-kecantikan.dibenerin.com',
  brandName: 'Aurelia Skin & Aesthetic Clinic',
  brandShort: 'AURELIA',
  brandSub: 'SKIN & AESTHETIC',
  agencyName: 'dibenerin.com',
  agencyUrl: 'https://dibenerin.com',
  clinicWaNumber: '6289661209500',
  clinicPhoneDisplay: '0896-6120-9500',
  clinicPhoneHref: 'tel:+6289661209500',
  address: 'Jl. Kaliurang KM 5.2 No. 18, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281',
  shortAddress: 'Jl. Kaliurang KM 5.2 No. 18, Depok, Sleman, Yogyakarta',
  cityLabel: 'Yogyakarta',
  locationLandmark: '5 Menit dari Kampus UGM • Akses Mudah',
  facilityNote: 'Parkir Mobil Luas & Ruang Tunggu Privat',
  timezone: 'Asia/Jakarta',
  timezoneLabel: 'WIB',
  operatingHours: 'Senin – Minggu: 09.30 – 20.00 WIB',
  hoursRule: {
    openHour: 9,
    openMinute: 30,
    closeHour: 20,
    closeMinute: 0,
  },
  mapsUrl: 'https://maps.google.com/?q=Jalan+Kaliurang+KM+5+Yogyakarta',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Jl.+Kaliurang+KM+5.2+Yogyakarta',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Jl.+Kaliurang+KM+5.2+Yogyakarta&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleRating: '4.9',
  googleReviewCount: '480+',
  logoPath: '/images/aurelia-logo.jpg',
  ogImagePath: '/og-image.jpg',
  ogTitle: 'Aurelia Skin & Aesthetic Clinic — Klinik Estetika Medis Yogyakarta',
  ogDescription: 'Klinik estetika medis di Yogyakarta di bawah pengawasan dokter ber-SIP. Lihat layanan unggulan, jadwal dokter, lokasi Google Maps, dan chat langsung via WhatsApp.',
  demoBannerText: 'Demo Paket Starter (1 Halaman Ringkas) untuk Klinik Kecantikan —',
} as const;

export function buildWaUrl(message?: string): string {
  const text =
    message ??
    `Halo Admin ${CLINIC_CONFIG.brandName}, saya ingin berkonsultasi dan menanyakan jadwal perawatan.`;
  return `https://wa.me/${CLINIC_CONFIG.clinicWaNumber}?text=${encodeURIComponent(text)}`;
}

export function formatTimeDot(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')}`;
}

export function formatHoursRange(): string {
  const { openHour, openMinute, closeHour, closeMinute } = CLINIC_CONFIG.hoursRule;
  return `${formatTimeDot(openHour, openMinute)} – ${formatTimeDot(closeHour, closeMinute)} ${CLINIC_CONFIG.timezoneLabel}`;
}

export function formatOpeningHoursSchema(): string {
  const { openHour, openMinute, closeHour, closeMinute } = CLINIC_CONFIG.hoursRule;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `Mo-Su ${pad(openHour)}:${pad(openMinute)}-${pad(closeHour)}:${pad(closeMinute)}`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
