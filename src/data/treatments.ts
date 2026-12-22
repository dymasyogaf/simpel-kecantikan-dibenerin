export type TreatmentCategoryKey = 'glow' | 'acne' | 'lift' | 'inject';

export interface TreatmentItem {
  id: string;
  name: string;
  shortTitle: string;
  categoryKey: TreatmentCategoryKey;
  categoryLabel: string;
  duration: string;
  downtime: string;
  priceFrom: number;
  summary: string;
  benefits: string[];
  accentBg: string;
  image: string;
  spotlight?: boolean;
}

export const TREATMENT_CATEGORIES: { key: 'all' | TreatmentCategoryKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'glow', label: 'Glow' },
  { key: 'acne', label: 'Acne' },
  { key: 'lift', label: 'Lift' },
  { key: 'inject', label: 'Inject' },
];

export const treatments: TreatmentItem[] = [
  {
    id: 'salmon-dna',
    name: 'Salmon DNA Skin Booster',
    shortTitle: 'Skin Booster',
    categoryKey: 'inject',
    categoryLabel: 'Inject & Repair',
    duration: '50 Menit',
    downtime: '1–2 Hari',
    priceFrom: 1250000,
    summary: 'Injeksi mikro polinukleotida murni yang memperbaiki elastisitas kulit, menyamarkan garis halus, dan mengunci hidrasi sehat dari dalam.',
    benefits: ['Ampul BPOM dibuka di depan pasien', 'Krim anestesi nyaman 30 menit', 'Ditangani langsung dokter ber-SIP'],
    accentBg: '#FCE4E8',
    image: '/images/editorial/prod-coral-serum.webp',
    spotlight: true,
  },
  {
    id: 'pico-laser',
    name: 'Pico Laser Toning & Melasma',
    shortTitle: 'Pico Laser',
    categoryKey: 'glow',
    categoryLabel: 'Glow & Laser',
    duration: '40 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 950000,
    summary: 'Teknologi laser picosecond berizin Kemenkes untuk membantu menyamarkan flek hitam, melasma, dan bekas jerawat kecokelatan tanpa downtime.',
    benefits: ['Fokus pigmentasi & kulit kusam', 'Aman langsung beraktivitas setelah sesi', 'Dilengkapi masker soothing dingin'],
    accentBg: '#EFE5F7',
    image: '/images/editorial/prod-lilac-ampoule.webp',
    spotlight: true,
  },
  {
    id: 'acne-peeling',
    name: 'Medical Acne Peeling & LED',
    shortTitle: 'Acne Peel',
    categoryKey: 'acne',
    categoryLabel: 'Acne & Calm',
    duration: '45 Menit',
    downtime: 'Minimal (1 Hari)',
    priceFrom: 450000,
    summary: 'Perawatan medis lembut untuk meredakan jerawat aktif meradang, komedo tertutup, dan mengontrol minyak berlebih tanpa membuat kulit kering.',
    benefits: ['Peeling medis sesuai sensitivitas', 'Ekstraksi komedo steril sekali pakai', 'Terapi sinar LED biru 15 menit'],
    accentBg: '#F4DEE3',
    image: '/images/editorial/prod-burgundy-jar.webp',
    spotlight: true,
  },
  {
    id: 'oxygeneo-facial',
    name: 'OxyGeneo Glow Facial',
    shortTitle: 'Glow Facial',
    categoryKey: 'glow',
    categoryLabel: 'Glow & Hydration',
    duration: '60 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 550000,
    summary: 'Oksigenasi lembut dan infusi serum antioksidan untuk kulit kusam, lelah, atau persiapan tampil segar di acara penting.',
    benefits: ['Hasil cerah & lembap instan', 'Aman langsung pakai makeup', 'Termasuk pijat limfatik relaksasi'],
    accentBg: '#FBEEF0',
    image: '/images/editorial/prod-blush-tube.webp',
    spotlight: true,
  },
  {
    id: 'hifu-lifting',
    name: 'HIFU V-Shape Lifting',
    shortTitle: 'HIFU Lift',
    categoryKey: 'lift',
    categoryLabel: 'Lift & Contour',
    duration: '60 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 1450000,
    summary: 'Ultrasound terfokus non-bedah yang membantu mengencangkan kontur rahang, pipi kendur, dan garis senyum secara natural.',
    benefits: ['Pemetaan vektor wajah oleh dokter', 'Tanpa jarum & tanpa bengkak', 'Merangsang kolagen baru 4–8 minggu'],
    accentBg: '#F8E3E8',
    image: '/images/editorial/prod-rose-sculpt.webp',
    spotlight: true,
  },
  {
    id: 'microneedling-rf',
    name: 'Microneedling RF Scar',
    shortTitle: 'RF Scar',
    categoryKey: 'acne',
    categoryLabel: 'Acne & Texture',
    duration: '60 Menit',
    downtime: '2–3 Hari',
    priceFrom: 1100000,
    summary: 'Kombinasi jarum emas steril single-use dan energi radiofrekuensi untuk membantu meratakan tekstur bopeng serta pori-pori besar.',
    benefits: ['Tip jarum steril sekali pakai', 'Anestesi topikal nyaman 35 menit', 'Termasuk krim pemulih skin barrier'],
    accentBg: '#F3E5F2',
    image: '/images/editorial/prod-burgundy-jar.webp',
    spotlight: false,
  },
];
