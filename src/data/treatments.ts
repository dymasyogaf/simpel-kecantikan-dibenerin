export interface TreatmentItem {
  id: string;
  name: string;
  categoryLabel: string;
  duration: string;
  downtime: string;
  priceFrom: number;
  summary: string;
  image: string;
}

export const treatments: TreatmentItem[] = [
  {
    id: 'pico-laser',
    name: 'Pico Laser Toning & Melasma',
    categoryLabel: 'Brightening & Laser',
    duration: '40 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 950000,
    summary: 'Membantu menyamarkan flek hitam membandel, melasma, bekas jerawat kecokelatan, dan meratakan warna kulit.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'acne-peeling',
    name: 'Medical Acne Peeling & LED',
    categoryLabel: 'Acne & Scar',
    duration: '45 Menit',
    downtime: 'Minimal (1 Hari)',
    priceFrom: 450000,
    summary: 'Meredakan jerawat aktif meradang, komedo tertutup, dan membantu mengontrol minyak berlebih secara medis.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'salmon-dna',
    name: 'Salmon DNA Skin Booster',
    categoryLabel: 'Anti-Aging & Injectable',
    duration: '50 Menit',
    downtime: '1–2 Hari',
    priceFrom: 1250000,
    summary: 'Memperbaiki elastisitas kulit, menyamarkan garis halus, dan mengembalikan kelembapan alami dari dalam.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'oxygeneo-facial',
    name: 'OxyGeneo Glow Facial',
    categoryLabel: 'Facial & Hydration',
    duration: '60 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 550000,
    summary: 'Oksigenasi lembut dan infusi serum antioksidan untuk kulit kusam, lelah, atau persiapan acara penting.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hifu-lifting',
    name: 'HIFU V-Shape Lifting',
    categoryLabel: 'Anti-Aging & Lifting',
    duration: '60 Menit',
    downtime: 'Zero Downtime',
    priceFrom: 1450000,
    summary: 'Membantu mengencangkan kontur rahang, pipi kendur, dan garis senyum tanpa prosedur bedah.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'microneedling-rf',
    name: 'Microneedling RF Scar',
    categoryLabel: 'Acne & Scar',
    duration: '60 Menit',
    downtime: '2–3 Hari',
    priceFrom: 1100000,
    summary: 'Memperbaiki tekstur bopeng bekas jerawat serta membantu menyamarkan tampilan pori-pori besar.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
  },
];
