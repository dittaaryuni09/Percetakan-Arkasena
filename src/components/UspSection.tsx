import React from 'react';
import { Zap, ShieldCheck, HeartHandshake, Printer, ArrowRight } from 'lucide-react';
import { USP_LIST } from '../data/printingData';

interface UspSectionProps {
  onLearnMore: () => void;
}

export const UspSection: React.FC<UspSectionProps> = ({ onLearnMore }) => {
  return (
    <section className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Mengapa Memilih ArkaSena?
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight text-balance">
            3 Keunggulan Utama yang Menjadi Standar Layanan Kami
          </h2>
          <p className="mt-3 text-neutral-600 text-base leading-relaxed">
            Kami mengeliminasi kecemasan umum saat mencetak: warna tidak sesuai layar, hasil terpotong, atau keterlambatan menjelang pameran dan sidang skripsi.
          </p>
        </div>

        {/* USP Grid - Human editorial layout with subtle hairline borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* USP 1: Cetak Cepat Express */}
          <div className="group relative rounded-xl border border-neutral-200 p-6 bg-neutral-50/50 hover:bg-white hover:border-amber-500/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 text-amber-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <Zap className="w-6 h-6 text-amber-600" />
              </div>
              
              <div className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-1">
                Pilar Kecepatan
              </div>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-2">
                Cetak Cepat Express (Hitungan Jam)
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Kebutuhan mendadak untuk presentasi tender, seminar kampus, atau materi promosi bazar esok pagi? Kami siap memproses file siap cetak Anda dalam <strong>2 hingga 4 jam</strong>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-center justify-between text-xs text-neutral-500">
              <span>Kecepatan Standar: 3 Jam</span>
              <span className="font-medium text-amber-700">Tersedia Antrean Kilat</span>
            </div>
          </div>

          {/* USP 2: Garansi Kualitas Cetak */}
          <div className="group relative rounded-xl border border-neutral-200 p-6 bg-neutral-50/50 hover:bg-white hover:border-emerald-500/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
              </div>

              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">
                Pilar Kepastian
              </div>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-2">
                Garansi 100% Cetak Ulang Gratis
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Jika terdapat kesalahan produksi dari pihak kami—seperti warna melenceng jauh dari master CMYK atau pemotongan miring—kami akan <strong>mencetak ulang tanpa biaya sepeser pun</strong>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-center justify-between text-xs text-neutral-500">
              <span>Jaminan Mutu: Bebas Resiko</span>
              <span className="font-medium text-emerald-700">Klaim Mudah via WA</span>
            </div>
          </div>

          {/* USP 3: Harga Khusus Edukasi & UMKM */}
          <div className="group relative rounded-xl border border-neutral-200 p-6 bg-neutral-50/50 hover:bg-white hover:border-blue-500/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <HeartHandshake className="w-6 h-6 text-blue-600" />
              </div>

              <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">
                Pilar Kemitraan
              </div>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-2">
                Harga Spesial Edukasi & Starter UMKM
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Kami berkomitmen mendukung kemajuan pendidikan dan bisnis lokal. Dapatkan potongan kuantitas bertingkat, template gratis, dan paket hemat bundel untuk modul ajar serta label produk.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-center justify-between text-xs text-neutral-500">
              <span>Subsidi Akademisi & UMKM</span>
              <span className="font-medium text-blue-700">Diskon hingga 18%</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
