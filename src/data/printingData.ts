import { ProductItem, SpecialPackage, Testimonial, FAQItem } from '../types';
import heroImg from '../assets/images/hero_printing_press_1790573715457.jpg';
import stickerImg from '../assets/images/product_sticker_packaging_1790573728669.jpg';
import bannerImg from '../assets/images/product_large_format_banner_1790573750114.jpg';
import educationImg from '../assets/images/product_education_books_1790573763173.jpg';
import merchandiseImg from '../assets/images/product_merchandise_dtf_1790573774133.jpg';

export const HERO_IMAGE = heroImg;
export const STICKER_IMAGE = stickerImg;
export const BANNER_IMAGE = bannerImg;
export const EDUCATION_IMAGE = educationImg;
export const MERCHANDISE_IMAGE = merchandiseImg;

export const COMPANY_INFO = {
  name: 'ArkaSena Digital Printing',
  slogan: 'Cetak Cepat, Hasil Cemerlang',
  phone: '0852-5070-2809',
  phoneClean: '6285250702809',
  email: 'halo@arkasenaprinting.id',
  address: 'Jl. Grafika No. 18, Sentra Edukasi & Bisnis, Jakarta',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=-6.2087634,106.845599&z=15&output=embed',
  hours: {
    weekdays: 'Senin - Sabtu: 08.00 - 21.00 WIB',
    sunday: 'Minggu: 09.00 - 17.00 WIB (Khusus Pesanan Express)'
  },
  socials: {
    instagram: '@arkasenaprinting',
    tiktok: '@arkasenaprint',
    whatsapp: 'https://wa.me/6285250702809'
  }
};

export const USP_LIST = [
  {
    title: 'Cetak Cepat Express',
    description: 'Pengerjaan selesai dalam 3-6 jam untuk kebutuhan mendesak presentasi, sidang, tender, dan event mendadak.',
    badge: 'Express 3 Jam'
  },
  {
    title: 'Garansi Kualitas 100%',
    description: 'Warna meleset atau potongan miring? Kami cetak ulang 100% gratis tanpa biaya tambahan.',
    badge: 'Garansi Cetak Ulang'
  },
  {
    title: 'Harga Spesial Edukasi & UMKM',
    description: 'Dukungan subsidi harga khusus bagi guru, dosen, mahasiswa, serta paket starter pack hemat bagi pelaku UMKM.',
    badge: 'Harga Mitra'
  },
  {
    title: 'Teknologi Presisi Tinggi',
    description: 'Menggunakan mesin digital press 2400 DPI & printer outdoor solvent high-density berkalibrasi warna berkala.',
    badge: '2400 DPI CMYK'
  }
];

export const PRODUCTS: ProductItem[] = [
  // Promosi & Bisnis A3+
  {
    id: 'stiker-label',
    name: 'Stiker Label Kemasan & Die-Cut',
    category: 'promosi',
    badge: 'Best Seller UMKM',
    description: 'Stiker label botol, pouch, toples kue, dan kemasan kosmetik. Tahan air, tahan minyak, dan daya rekat prima.',
    materials: ['Vinyl Glossy Anti Air', 'Vinyl Matte / Doff', 'Chromo Paper Ekonomis', 'Vinyl Transparan / Bening', 'Kraft Vintage'],
    startingPrice: 8500,
    unit: 'lembar A3+',
    turnaroundTime: 'Express 3 - 6 Jam',
    minOrder: '5 Lembar A3+',
    image: STICKER_IMAGE,
    popularFor: 'UMKM Kuliner, Minuman Kopi & Kosmetik',
    finishingOptions: ['Kiss-Cut (Tinggal Cabut)', 'Die-Cut (Potong Putus per Pcs)', 'Laminasi Doff Panas', 'Laminasi Glossy Panas']
  },
  {
    id: 'kartu-nama',
    name: 'Kartu Nama Bisnis Premium',
    category: 'promosi',
    badge: 'Wajib Profesional',
    description: 'Cetak kartu nama tajam 2 sisi dengan kertas tebal berkelas, lengkap dengan box mika transparan eksklusif.',
    materials: ['Art Carton 260gsm', 'Art Carton 310gsm Tebal', 'BW Lokal Texturized', 'Linen Jepang Mewah'],
    startingPrice: 35000,
    unit: 'box (100 pcs)',
    turnaroundTime: '2 - 4 Jam Jadi',
    minOrder: '1 Box (100 pcs)',
    image: STICKER_IMAGE,
    popularFor: 'Sales, Direktur, Pemilik Usaha, Notaris',
    finishingOptions: ['Laminasi Doff 2 Sisi', 'Laminasi Glossy 2 Sisi', 'Rounded Corner (Pojok Bulat)', 'Foil Emas/Perak']
  },
  {
    id: 'brosur-flyer',
    name: 'Brosur & Flyer Lipat Promosi',
    category: 'promosi',
    badge: 'Marketing Tool',
    description: 'Brosur full color tajam untuk pameran, menu kafe, atau promosi toko. Warna cerah tidak mudah luntur.',
    materials: ['Art Paper 120gsm Ringan', 'Art Paper 150gsm Standar', 'Art Carton 190gsm'],
    startingPrice: 450,
    unit: 'lembar A5/A4',
    turnaroundTime: '1 Hari Kerja',
    minOrder: '100 Lembar',
    image: STICKER_IMAGE,
    popularFor: 'Restoran, Klinik, Properti, Lembaga Kursus',
    finishingOptions: ['Lipat 2 (V-Fold)', 'Lipat 3 (Z-Fold/C-Fold)', 'Laminasi Doff/Glossy']
  },
  {
    id: 'poster-a3',
    name: 'Poster A3+ High-Definition',
    category: 'promosi',
    badge: 'Resolusi Tinggi',
    description: 'Poster promosi dinding, karya seni pameran, atau pengumuman event dengan gradasi warna sangat halus.',
    materials: ['Art Carton 260gsm', 'Art Carton 310gsm', 'Matte Paper 220gsm'],
    startingPrice: 7500,
    unit: 'lembar A3+',
    turnaroundTime: 'Express 1 Jam',
    minOrder: '3 Lembar',
    image: BANNER_IMAGE,
    popularFor: 'Promosi Event Musik, Menu Dinding Kafe, Fanart',
    finishingOptions: ['Laminasi Doff', 'Laminasi Glossy', 'Mounted Impraboard 3mm']
  },

  // Dokumen & Bahan Ajar
  {
    id: 'buku-modul',
    name: 'Modul Pembelajaran & Diktat Ajar',
    category: 'dokumen',
    badge: 'Favorit Kampus & Guru',
    description: 'Pencetakan materi kursus, buku saku kurikulum, modul siswa, dan panduan praktikum dengan keterbacaan tinggi.',
    materials: ['HVS 70gsm Putih Bersih', 'HVS 80gsm Ekstra', 'Bookpaper 72gsm Krem Mata Santai'],
    startingPrice: 12000,
    unit: 'eksemplar',
    turnaroundTime: '1 Hari Selesai',
    minOrder: '10 Buku',
    image: EDUCATION_IMAGE,
    popularFor: 'Dosen, Guru, Yayasan Bimbel, Trainer Perusahaan',
    finishingOptions: ['Softcover Lem Panas (Perfect Binding)', 'Spiral Kawat Putih/Hitam', 'Jilid Staples Tengah']
  },
  {
    id: 'jilid-skripsi',
    name: 'Jilid Hardcover Skripsi & Tesis',
    category: 'dokumen',
    badge: 'Standar Universitas',
    description: 'Hardcover kokoh berlapis kertas linen/cover warna institusi dengan tulisan cetak emas (hot print foil) elegan.',
    materials: ['Hardcover Tebal 3mm + Foil Emas', 'Cover Beludru Mewah', 'Cover Lux Kulit Sintetis'],
    startingPrice: 40000,
    unit: 'buku',
    turnaroundTime: 'Express 4 - 8 Jam',
    minOrder: '1 Buku',
    image: EDUCATION_IMAGE,
    popularFor: 'Mahasiswa S1, Magister S2, Doktoral S3',
    finishingOptions: ['Hot Print Foil Emas', 'Hot Print Foil Perak', 'Pita Pembatas Buku', 'Sudut Logam Penguat']
  },
  {
    id: 'sertifikat-resmi',
    name: 'Sertifikat & Piagam Penghargaan',
    category: 'dokumen',
    badge: 'Akademis & Seminar',
    description: 'Sertifikat kelulusan, webinar, piagam lomba, dan penghargaan resmi pada kertas bertekstur anti pemalsuan.',
    materials: ['Linen Putih Bertekstur 230gsm', 'Concorde Cream Mewah 220gsm', 'Art Carton 260gsm + Doff'],
    startingPrice: 4500,
    unit: 'lembar A4',
    turnaroundTime: 'Express 2 Jam',
    minOrder: '10 Lembar',
    image: EDUCATION_IMAGE,
    popularFor: 'Panitia Seminar, Lembaga Sertifikasi, Sekolah',
    finishingOptions: ['Nama Peserta Berbeda (VDP)', 'Hot Stamping Foil Emas', 'Emboss Logo Timbul']
  },

  // Large Format
  {
    id: 'spanduk-banner',
    name: 'Spanduk Banner Outdoor & Indoor',
    category: 'banner',
    badge: 'Cepat & Tahan Cuaca',
    description: 'Spanduk promosi toko, ucapan selamat, dan backdrop event menggunakan tinta tahan UV tidak mudah pudar 1 tahun.',
    materials: ['Flexi Standard 280gsm', 'Flexi Highend 340gsm', 'Flexi Korea 440gsm Tebal Halus', 'Kain TC Import'],
    startingPrice: 18000,
    unit: 'meter persegi (m²)',
    turnaroundTime: 'Express 2 - 4 Jam',
    minOrder: '1 Meter Persegi',
    image: BANNER_IMAGE,
    popularFor: 'Warung Makan, Toko Ritel, Hajatan, Kampanye',
    finishingOptions: ['Mata Ayam (Lubang Ring) Tiap Sudut', 'Lipat Lem Samping Rapi', 'Kolom Selongsong Bambu']
  },
  {
    id: 'roll-up-banner',
    name: 'Roll-Up Banner Aluminium Luxury',
    category: 'banner',
    badge: 'Display Pameran No. 1',
    description: 'Standing banner kokoh sistem gulung otomatis dengan rangka aluminium tebal dan tas jinjing kanvas praktis.',
    materials: ['Albatros Anti-Curl + Laminasi Doff', 'Luster Satin Premium Non-Reflektif'],
    startingPrice: 175000,
    unit: 'set lengkap (85 x 200 cm)',
    turnaroundTime: 'Express 3 Jam',
    minOrder: '1 Set Rangka + Cetak',
    image: BANNER_IMAGE,
    popularFor: 'Pameran Mall, Resepsionis Kantor, Booth Expo',
    finishingOptions: ['Laminasi Doff Elegant', 'Laminasi Glossy Mengkilap', 'Rangka Stainless Heavy Duty']
  },
  {
    id: 'x-banner',
    name: 'X-Banner & Y-Banner Portable',
    category: 'banner',
    badge: 'Ekonomis & Ringan',
    description: 'Media promosi berdiri hemat untuk pintu masuk kafe, kasir klinik, atau informasi diskon produk.',
    materials: ['Albatros + Laminasi 60 x 160 cm', 'Flexi 340gsm 60 x 160 cm'],
    startingPrice: 65000,
    unit: 'set lengkap (60 x 160 cm)',
    turnaroundTime: 'Express 2 Jam',
    minOrder: '1 Set',
    image: BANNER_IMAGE,
    popularFor: 'Menu Depan Resto, Promo Kasir, Event Booth',
    finishingOptions: ['Kaki Fiber Fleksibel', 'Kaki Aluminium Kokoh']
  },

  // Merchandise & Custom
  {
    id: 'sablon-kaos-dtf',
    name: 'Sablon Kaos DTF Katun 30s',
    category: 'merchandise',
    badge: 'Kualitas Distro',
    description: 'Cetak kaos full color tanpa batasan warna menggunakan Direct-to-Film presisi tinggi dan bahan cotton combed 30s adem.',
    materials: ['Cotton Combed 30s Premium', 'Cotton Combed 24s Tebal'],
    startingPrice: 65000,
    unit: 'pcs kaos + cetak A3',
    turnaroundTime: '1 - 2 Hari',
    minOrder: '6 Pcs (Bisa Beda Ukuran)',
    image: MERCHANDISE_IMAGE,
    popularFor: 'Seragam Komunitas, Kaos Panitia, Merchandise Band',
    finishingOptions: ['Cetak Sisi Depan Saja', 'Cetak Depan + Belakang', 'Label Kerah Custom']
  },
  {
    id: 'mug-custom',
    name: 'Mug Keramik Custom & Box',
    category: 'merchandise',
    badge: 'Hadiah & Souvenir',
    description: 'Mug keramik putih berstandar SNI dengan lapisan sublimasi kilap, aman untuk microwave dan mesin pencuci piring.',
    materials: ['Keramik Putih Super SNI Glossy', 'Mug Bunglon Ajaib (Berubah Suhu Panas)'],
    startingPrice: 22000,
    unit: 'pcs + box satuan',
    turnaroundTime: '1 Hari Selesai',
    minOrder: '12 Pcs',
    image: MERCHANDISE_IMAGE,
    popularFor: 'Souvenir Pernikahan, Merchandise Seminar, Kado Kantor',
    finishingOptions: ['Kemasan Box Polos Jendela', 'Kemasan Box Custom Sablon', 'Pita Hias Souvenir']
  },
  {
    id: 'tote-bag-kanvas',
    name: 'Tote Bag Kanvas & Blacu Custom',
    category: 'merchandise',
    badge: 'Eco-Friendly Promosi',
    description: 'Tas jinjing kain ramah lingkungan dengan sablon cetak tajam. Cocok untuk seminar kit dan goodie bag.',
    materials: ['Kain Kanvas Marsoto Tebal Halus', 'Kain Blacu Katun Natural'],
    startingPrice: 25000,
    unit: 'pcs',
    turnaroundTime: '2 Hari Kerja',
    minOrder: '20 Pcs',
    image: MERCHANDISE_IMAGE,
    popularFor: 'Goodie Bag Seminar, Merchandise Distro, Souvenir Toko',
    finishingOptions: ['Resleting Utama', 'Kancing Magnet', 'Saku Bagian Dalam']
  },

  // Jasa Desain
  {
    id: 'jasa-desain',
    name: 'Jasa Desain Grafis & Setting Cetak',
    category: 'desain',
    badge: 'Garansi Siap Cetak',
    description: 'Bantu desain dari nol atau perbaikan file buram/RGB menjadi CMYK 300 DPI siap cetak tanpa resiko pecah.',
    materials: ['Format Master AI, PDF, EPS & PNG High-Res'],
    startingPrice: 50000,
    unit: 'proyek / konsep',
    turnaroundTime: 'Hitungan Jam',
    minOrder: '1 Proyek',
    image: HERO_IMAGE,
    popularFor: 'Pemilik Usaha Baru, Panitia yang Butuh Banner Kilat',
    finishingOptions: ['Revisi 3x Gratis', 'File Mentah Vector Diikutsertakan']
  }
];

export const SPECIAL_PACKAGES: SpecialPackage[] = [
  {
    id: 'paket-umkm-starter',
    title: 'Paket Starter Pack UMKM Naik Kelas',
    targetAudience: 'Pelaku Usaha Baru, Kuliner, Kosmetik & Ritel Lokal',
    badge: 'Diskon 10% Terlaris',
    originalPrice: 425000,
    discountedPrice: 382500,
    description: 'Solusi lengkap branding toko baru Anda. Siap jualan dengan tampilan kemasan profesional dan standing promosi yang memikat pembeli.',
    itemsIncluded: [
      '500 pcs Stiker Label Kemasan Vinyl Anti Air (Kiss-Cut)',
      '2 Box Kartu Nama Bisnis Tebal 260gsm + Laminasi Doff (200 pcs)',
      '1 Set Roll-Up Banner Luxury Aluminium (85 x 200 cm) Siap Pajang',
      'Gratis Setting & Penyesuaian Ukuran File Siap Cetak'
    ],
    turnaround: 'Pengerjaan Cepat 24 Jam',
    bonus: 'Bonus 1x Cetak Bukti Sampel (Proof Print) Sebelum Naik Mesin'
  },
  {
    id: 'paket-edukasi-pengajar',
    title: 'Paket Bundel Edukasi & Pengajar',
    targetAudience: 'Dosen, Guru, Yayasan Sekolah, LPK, dan Mahasiswa Akhir',
    badge: 'Harga Khusus Pendidikan',
    originalPrice: 780000,
    discountedPrice: 650000,
    description: 'Dukungan nyata ArkaSena untuk kemajuan edukasi bangsa. Paket hemat cetak modul komprehensif berstandar ISO percetakan.',
    itemsIncluded: [
      '30 Eksemplar Modul Pembelajaran / Diktat Kuliah (HVS 80gsm, Jilid Spiral Kawat Rapi)',
      '50 Lembar Sertifikat Pelatihan Kertas Linen Tebal dengan Nama Berbeda (VDP)',
      '1 Buah X-Banner Informasi Jadwal & Akreditasi Acara',
      'Prioritas Antrean Cetak Cepat untuk Jadwal Ujian/Pelatihan'
    ],
    turnaround: 'Pengerjaan Cepat 1 Hari Kerja',
    bonus: 'Gratis Pengiriman Wilayah Kampus & Sekolah Sekitar (Radius 10 KM)'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    author: 'Dr. Hendra Gunawan, M.T.',
    role: 'Ketua Program Studi Teknik',
    organization: 'Fakultas Teknik UI Depok',
    category: 'Akademisi',
    content: 'Tuntutan akreditasi membuat kami harus mencetak 45 bundel modul tebal dan 120 sertifikat pelatihan dalam waktu kurang dari 24 jam. Tim ArkaSena menyelesaikannya dengan presisi luar biasa; jilid spiral sangat kokoh dan warna diagram tajam tidak ada yang luntur.',
    projectResult: '45 Modul Diktat & 120 Sertifikat Selesai 18 Jam',
    avatarText: 'HG',
    rating: 5
  },
  {
    id: 'testi-2',
    author: 'Rina Kusuma Dewi',
    role: 'Founder & Head Brewer',
    organization: 'Senja Kopi Roastery & Cafe',
    category: 'UMKM',
    content: 'Sebelumnya saya sering kecewa cetak stiker di tempat lain karena tintanya luntur terkena es batu atau minyak biji kopi. Di ArkaSena, stiker vinyl glossy-nya benar-benar tahan beku di freezer berbulan-bulan dan kiss-cut nya sangat presisi saat ditempel cepat oleh barista.',
    projectResult: 'Hemat Biaya Labeling 22% & Daya Tahan Freezer Teruji',
    avatarText: 'RK',
    rating: 5
  },
  {
    id: 'testi-3',
    author: 'Bayu Wicaksono',
    role: 'Event Director',
    organization: 'Nusantara Creative Expo 2026',
    category: 'Instansi',
    content: 'Kami membutuhkan 12 roll-up banner aluminium dan 1 backdrop panggung raksasa 4x8 meter dalam waktu 6 jam sebelum gladi resik. Layanan express ArkaSena adalah penyelamat! Warna hitam pekat, bahannya tidak melengkung, dan konstruksi rangkanya sangat solid.',
    projectResult: '12 Roll-Up + 1 Backdrop 32m² Tepat Waktu Tanpa Cacat',
    avatarText: 'BW',
    rating: 5
  }
];

export const ARTWORK_GUIDELINES = [
  {
    topic: 'Format File Siap Cetak',
    rule: 'PDF, TIFF, AI, PSD, atau EPS',
    details: 'Sangat disarankan mengekspor ke format PDF/X-1a agar font tersemat dan tata letak tidak bergeser saat dibuka di RIP machine.'
  },
  {
    topic: 'Mode Warna Wajib',
    rule: 'CMYK (Bukan RGB / Pantone)',
    details: 'Warna pada layar monitor menggunakan RGB (cahaya), sedangkan mesin cetak menggunakan tinta CMYK (Cyan, Magenta, Yellow, Key Black). Mengonversi lebih awal mencegah warna tampak kusam setelah dicetak.'
  },
  {
    topic: 'Resolusi Grafis',
    rule: 'Minimal 300 DPI untuk Cetak Jarak Dekat',
    details: 'Untuk A3+, buku, stiker, dan kartu nama wajib 300 DPI. Untuk baliho/banner ukuran raksasa di atas 3 meter, resolusi 100-150 DPI sudah mencukupi.'
  },
  {
    topic: 'Batas Aman Potong (Bleed & Margin)',
    rule: 'Bleed 3 mm & Margin Aman 5 mm',
    details: 'Lebihkan warna latar/gambar minimal 3 mm di luar garis potong asli, dan jangan menaruh teks/logo penting terlalu dekat dengan tepian (minimal 5 mm dari garis potong).'
  },
  {
    topic: 'Font & Tipografi',
    rule: 'Create Outlines / Convert to Curves',
    details: 'Kunci seluruh teks menjadi vector (Ctrl+Shift+O di Illustrator atau Ctrl+Q di CorelDraw) agar teks tidak berubah menjadi font bawaan mesin.'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Berapa lama waktu pengerjaan cetak di ArkaSena?',
    answer: 'Untuk pesanan reguler (stiker A3+, poster, kartu nama, banner) pengerjaan berkisar 3 - 6 jam kerja. Untuk pesanan dalam jumlah besar atau modul buku jilid tebal berkisar 1 - 2 hari kerja. Layanan Express Kilat 2 Jam tersedia untuk pesanan mendesak.',
    category: 'Produksi'
  },
  {
    question: 'Bagaimana prosedur garansi cetak ulang 100%?',
    answer: 'Jika hasil cetak mengalami cacat produksi dari pihak kami (seperti warna meleset drastis dari file CMYK, potongan terpotong pada batas aman, atau bahan salah), kirimkan foto/video bukti ke customer service kami dalam waktu 1x24 jam dan kami akan cetak ulang seluruhnya gratis tanpa potongan.',
    category: 'Garansi'
  },
  {
    question: 'Apakah ArkaSena bisa membantu pembuatan desain jika belum punya file?',
    answer: 'Tentu! Kami memiliki tim desainer in-house yang siap membantu pembuatan tata letak, redesain logo beresolusi tinggi, hingga layout buku modul dengan biaya terjangkau mulai dari Rp 50.000.',
    category: 'Layanan'
  },
  {
    question: 'Metode pembayaran dan pengiriman apa saja yang didukung?',
    answer: 'Kami menerima pembayaran melalui QRIS, Transfer Bank BCA/Mandiri/BRI, dan Virtual Account. Pengiriman dapat dilakukan via kurir instan (GoSend/GrabExpress), ekspedisi cargo untuk partai besar, atau diambil langsung di workshop kami.',
    category: 'Transaksi'
  }
];
