export interface ReviewItem {
  avatar: string;
  name: string;
  treatment: string;
  quote: string;
}

export const reviews: ReviewItem[] = [
  {
    avatar: '/images/reviews/anindita.jpg',
    name: 'Anindita Kusuma',
    treatment: 'Pico Laser Toning',
    quote: '"Dari awal chat admin sudah dijelasin kisaran biaya Pico Laser dengan transparan, jadi pas datang tenang banget. dr. Nadya juga sangat detail jelasin penyebab melasma."',
  },
  {
    avatar: '/images/reviews/maharani.jpg',
    name: 'Maharani Putri',
    treatment: 'Medical Acne Peeling',
    quote: '"Tanya jadwal lewat WhatsApp dibalas cepat dan ramah, jadi nggak perlu nunggu lama di ruang tunggu. Jerawat meradang jauh kalem setelah 2x Medical Acne Peeling."',
  },
  {
    avatar: '/images/reviews/clarissa.jpg',
    name: 'Clarissa Setiawan',
    treatment: 'Salmon DNA Skin Booster',
    quote: '"Konsultasi dulu sama dr. Clara soal kondisi kulit kering sebelum ambil Salmon DNA Skin Booster. Hasilnya kulit kerasa lembap sehat natural, suasananya nyaman banget."',
  },
  {
    avatar: '/images/reviews/rendra.jpg',
    name: 'Rendra Wijaya',
    treatment: 'Microneedling RF Scar',
    quote: '"Awalnya ragu karena bopeng bekas jerawat sudah bertahun-tahun. dr. Kevin cek kulit dulu dengan teliti dan nggak pernah maksa nambah tindakan di luar kebutuhan."',
  },
  {
    avatar: '/images/reviews/nadia.jpg',
    name: 'Nadia Kartika',
    treatment: 'HIFU V-Shape & OxyGeneo Facial',
    quote: '"Pas banget buat persiapan lamaran. Setelah HIFU sama dr. Clara garis rahang kelihatan lebih tegas tanpa bengkak, lalu OxyGeneo Facial bikin kulit langsung glowing."',
  },
];
