import React from 'react';
import { ArrowRight, Layers, BookOpen, Flag, Shirt, Palette } from 'lucide-react';
import { 
  STICKER_IMAGE, 
  EDUCATION_IMAGE, 
  BANNER_IMAGE, 
  MERCHANDISE_IMAGE, 
  HERO_IMAGE, 
  COMPANY_INFO 
} from '../data/printingData';

interface ServicesGridProps {
  onSelectCategory: (category: string) => void;
  onOpenCalculatorFor: (productId: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ 
  onSelectCategory,
  onOpenCalculatorFor 
}) => {
  return (
    <section id="layanan" className="py-20 bg-neutral-50/70 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
              Layanan Unggulan
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Solusi Cetak Komprehensif Satu Atap
            </h2>
            <p className="mt-2 text-neutral-600 text-sm sm:text-base">
              Dari kebutuhan materi perkuliahan akademis hingga etalase promosi dan branding produk komersial siap jual.
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('semua')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Lihat Semua Spesifikasi Katalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Marquis Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: A3+ & Promosi Bisnis */}
          <div className="group rounded-2xl bg-white border border-neutral-200/80 overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={STICKER_IMAGE}
                  alt="Stiker Label Kemasan dan Brosur A3+"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  A3+ Digital Press
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs text-neutral-500 mb-1">Target: UMKM, F&B & Startup</div>
                <h3 className="font-display text-lg font-bold text-neutral-900 group-hover:text-amber-600 transition-colors">
                  A3+ & Promosi Bisnis
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  Stiker label kemasan tahan air (kiss-cut / die-cut), kartu nama exclusive, brosur lipat promosi, dan flyer resolusi tinggi.
                </p>

                <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                  <div><strong>Bahan:</strong> Vinyl Glossy, Matte, Chromo, Art Carton</div>
                  <div><strong>Mulai dari:</strong> Rp 8.500 / lbr A3+</div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => onOpenCalculatorFor('stiker-label')}
                className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-amber-500 hover:text-white text-neutral-800 transition-colors text-center cursor-pointer"
              >
                Hitung Estimasi Stiker A3+
              </button>
            </div>
          </div>

          {/* Card 2: Dokumen & Bahan Ajar */}
          <div className="group rounded-2xl bg-white border border-neutral-200/80 overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={EDUCATION_IMAGE}
                  alt="Modul Buku Pembelajaran dan Sertifikat Foil"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  Akademik & Modul
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs text-neutral-500 mb-1">Target: Guru, Dosen, Bimbel & LPK</div>
                <h3 className="font-display text-lg font-bold text-neutral-900 group-hover:text-amber-600 transition-colors">
                  Dokumen & Bahan Ajar
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  Cetak modul belajar, diktat kuliah, jilid skripsi hardcover foil emas, sertifikat seminar anti luntur, dan buku manual pelatihan.
                </p>

                <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                  <div><strong>Finishing:</strong> Spiral Kawat, Lem Panas, Hardcover</div>
                  <div><strong>Mulai dari:</strong> Rp 12.000 / buku</div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => onOpenCalculatorFor('buku-modul')}
                className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-amber-500 hover:text-white text-neutral-800 transition-colors text-center cursor-pointer"
              >
                Hitung Estimasi Buku / Modul
              </button>
            </div>
          </div>

          {/* Card 3: Large Format Banner */}
          <div className="group rounded-2xl bg-white border border-neutral-200/80 overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={BANNER_IMAGE}
                  alt="Roll-Up Banner Pameran dan Spanduk Outdoor"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  Large Format Display
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs text-neutral-500 mb-1">Target: Event Organizer & Toko</div>
                <h3 className="font-display text-lg font-bold text-neutral-900 group-hover:text-amber-600 transition-colors">
                  Large Format & Display
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  Spanduk banner flexi tahan cuaca, roll-up banner aluminium mewah, standing X-banner, dan backdrop foto seminar raksasa.
                </p>

                <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                  <div><strong>Bahan:</strong> Flexi 280g/340g, Flexi Korea 440g, Albatros</div>
                  <div><strong>Mulai dari:</strong> Rp 18.000 / m²</div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => onOpenCalculatorFor('spanduk-banner')}
                className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-amber-500 hover:text-white text-neutral-800 transition-colors text-center cursor-pointer"
              >
                Hitung Estimasi Banner
              </button>
            </div>
          </div>

          {/* Card 4: Merchandise & Souvenir */}
          <div className="group rounded-2xl bg-white border border-neutral-200/80 overflow-hidden hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={MERCHANDISE_IMAGE}
                  alt="Kaos Sablon DTF, Mug Custom, dan Tote Bag"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  Merchandise & Souvenir
                </div>
              </div>

              <div className="p-5">
                <div className="text-xs text-neutral-500 mb-1">Target: Komunitas, Panitia, Brand</div>
                <h3 className="font-display text-lg font-bold text-neutral-900 group-hover:text-amber-600 transition-colors">
                  Merchandise & DTF
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                  Sablon kaos katun combed 30s print DTF warna tak terbatas, mug keramik SNI printing sublim, dan tote bag kanvas blacu ramah lingkungan.
                </p>

                <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-1">
                  <div><strong>Produk:</strong> Kaos DTF, Mug SNI, Tote Bag Kanvas</div>
                  <div><strong>Mulai dari:</strong> Rp 22.000 / pcs</div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => onOpenCalculatorFor('sablon-kaos-dtf')}
                className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-amber-500 hover:text-white text-neutral-800 transition-colors text-center cursor-pointer"
              >
                Hitung Estimasi Merchandise
              </button>
            </div>
          </div>

        </div>

        {/* Jasa Desain Grafis & Setting File Banner */}
        <div className="mt-10 rounded-2xl bg-neutral-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-neutral-800">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Palette className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                Layanan Pendukung Profesional
              </div>
              <h4 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                Belum Punya File Siap Cetak? Tim Desainer ArkaSena Siap Membantu
              </h4>
              <p className="text-neutral-400 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                Hindari risiko cetak buram atau tata letak terpotong. Desainer in-house kami membantu setting format CMYK 300 DPI, penataan layout buku, hingga desain branding dari awal.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent('Halo ArkaSena, saya ingin konsultasi dan menggunakan jasa desain/setting file cetak.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-white hover:bg-neutral-100 text-neutral-900 font-semibold text-xs sm:text-sm px-5 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Konsultasi Desain (Mulai Rp 50rb)</span>
            <ArrowRight className="w-4 h-4 text-amber-600" />
          </a>
        </div>

      </div>
    </section>
  );
};
