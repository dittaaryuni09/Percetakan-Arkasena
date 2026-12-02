import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/printingData';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog, onOpenCalculator }) => {
  const handleWhatsAppConsultation = () => {
    const message = encodeURIComponent(
      `Halo ArkaSena Digital Printing! Saya ingin berkonsultasi mengenai kebutuhan cetak saya. Apakah bisa dibantu?`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${message}`, '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Graphic & Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src={HERO_IMAGE}
          alt="Workshop Mesin Digital Press ArkaSena Printing"
          className="w-full h-full object-cover object-center filter saturate-120"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-900/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quiet Unboxed Kicker */}
            <div className="flex items-center gap-2 text-xs tracking-wider uppercase font-semibold text-amber-400">
              <span>Percetakan Digital Modern & Cepat</span>
              <span aria-hidden="true">·</span>
              <span>Kemitraan UMKM & Akademisi</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight text-balance">
              Cetak Cepat, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                Hasil Cemerlang
              </span>
            </h1>

            {/* Philosophy & Value Proposition */}
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Dilahirkan dari filosofi <strong className="text-white font-medium">Arka</strong> (Terang & Cemerlang untuk ketajaman warna spektakuler) dan <strong className="text-white font-medium">Sena</strong> (Tangguh & Terpercaya untuk keandalan pengerjaan). Kami hadir sebagai mitra cetak terdepan yang mendukung pertumbuhan UMKM lokal serta ekosistem pendidikan di Indonesia.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppConsultation}
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3.5 rounded-lg shadow-lg hover:shadow-emerald-900/40 transition-all active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-emerald-100" />
                <span>Konsultasi Gratis via WhatsApp</span>
              </button>

              <button
                onClick={onOpenCalculator}
                className="inline-flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 font-semibold text-sm px-6 py-3.5 rounded-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Hitung Estimasi Harga</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>

            {/* Unboxed Metadata Proof Points */}
            <div className="pt-4 border-t border-neutral-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-neutral-400">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Express 3 Jam</span>
                </div>
                <p className="text-neutral-400">Penyelesaian kilat untuk kebutuhan mendesak.</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Garansi Cetak Ulang</span>
                </div>
                <p className="text-neutral-400">100% cetak ulang gratis jika hasil cacat.</p>
              </div>

              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Paket Edukasi & UMKM</span>
                </div>
                <p className="text-neutral-400">Harga bersahabat dengan mutu komersial.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950/80 p-2 shadow-2xl">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Mesin Produksi Percetakan Digital ArkaSena"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Visual Label */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs text-amber-300 font-medium">Standar Produksi Industri</div>
                  <div className="font-display text-lg font-bold">Teknologi Konica Minolta & Roland Pro</div>
                  <div className="text-xs text-neutral-300 mt-1 flex items-center gap-2">
                    <span>2400 DPI CMYK</span>
                    <span>·</span>
                    <span>Kalibrasi Pantone Akurat</span>
                  </div>
                </div>
              </div>

              {/* Quick Trust Highlights Banner */}
              <div className="p-4 grid grid-cols-2 gap-3 text-left">
                <div className="bg-neutral-900/90 rounded-lg p-3 border border-neutral-800">
                  <div className="text-2xl font-bold font-display text-amber-400 tabular-nums">12.500+</div>
                  <div className="text-xs text-neutral-300 font-medium">Pesanan Sukses Selesai</div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">Akademisi & 850+ UMKM</div>
                </div>

                <div className="bg-neutral-900/90 rounded-lg p-3 border border-neutral-800">
                  <div className="text-2xl font-bold font-display text-emerald-400 tabular-nums">99.8%</div>
                  <div className="text-xs text-neutral-300 font-medium">Ketepatan Waktu</div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">Sesuai komitmen deadline</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
