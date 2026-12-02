import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, MessageCircle, Truck, Clock, Shield } from 'lucide-react';
import { SPECIAL_PACKAGES, COMPANY_INFO } from '../data/printingData';
import { SpecialPackage } from '../types';

export const SpecialPackages: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleOrderPackage = (pkg: SpecialPackage) => {
    const text = encodeURIComponent(
      `Halo CS ArkaSena Digital Printing! Saya ingin memesan promo *${pkg.title}* seharga ${formatRupiah(pkg.discountedPrice)} (Klaim Voucher Diskon + Gratis Ongkir Lokal). Mohon panduan pengiriman file cetak. Terima kasih!`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${text}`, '_blank');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('ARKASENA-UMKM10');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="paket-promo" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgency Trigger Promo Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-white p-6 sm:p-8 shadow-xl mb-16 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold bg-black/20 text-white px-3 py-1 rounded-md backdrop-blur-xs">
                <Clock className="w-3.5 h-3.5 text-amber-200" />
                <span>PENAWARAN TERBATAS BULAN INI</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Diskon 10% Paket Starter UMKM + Gratis Ongkir Lokal Area (Radius 10KM)
              </h3>
              <p className="text-amber-100 text-xs sm:text-sm max-w-2xl">
                Bantu bisnis Anda tampil profesional sejak hari pertama. Gunakan kode promo saat chat ke WhatsApp admin kami untuk klaim subsidi biaya pengiriman dan potongan langsung.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="bg-black/30 border border-white/20 rounded-lg px-4 py-2.5 flex items-center justify-between gap-3 text-white">
                <div className="text-left">
                  <div className="text-[10px] text-amber-200 uppercase font-semibold">Kode Kupon</div>
                  <div className="font-mono font-bold text-sm tracking-widest">ARKASENA-UMKM10</div>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="text-xs bg-white text-neutral-900 px-3 py-1 rounded font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  {copiedCode ? 'Tersalin!' : 'Salin'}
                </button>
              </div>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent('Halo CS ArkaSena, saya ingin klaim voucher promo diskon 10% paket starter UMKM & gratis ongkir lokal.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-950 hover:bg-neutral-900 text-white px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Klaim Sekarang via WA</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Paket Khusus & Solusi Bundel
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Paket Bundel Hemat untuk Kebutuhan Tertarget
          </h2>
          <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Didesain khusus untuk efisiensi anggaran UMKM baru dan lembaga akademisi tanpa mengorbankan mutu bahan cetak.
          </p>
        </div>

        {/* 2 Featured Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SPECIAL_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-neutral-200 bg-neutral-50/40 p-6 sm:p-8 flex flex-col justify-between hover:border-amber-400 hover:shadow-lg transition-all"
            >
              <div className="space-y-6">
                {/* Header Tag & Title */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                      {pkg.targetAudience}
                    </span>
                    <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded-md">
                      {pkg.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-neutral-900">
                    {pkg.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                {/* Price block */}
                <div className="p-4 rounded-xl bg-white border border-neutral-200/80 flex items-baseline justify-between">
                  <div>
                    <div className="text-xs text-neutral-400 line-through">
                      Harga Normal: {formatRupiah(pkg.originalPrice)}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 tabular-nums">
                      {formatRupiah(pkg.discountedPrice)}
                    </div>
                  </div>
                  <div className="text-right text-xs text-emerald-700 font-semibold">
                    Hemat {formatRupiah(pkg.originalPrice - pkg.discountedPrice)}
                  </div>
                </div>

                {/* Included Items List */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                    Isi Paket yang Anda Dapatkan:
                  </div>
                  <ul className="space-y-2.5">
                    {pkg.itemsIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bonus details */}
                <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg text-xs text-amber-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span><strong>Bonus Tambahan:</strong> {pkg.bonus}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-neutral-200">
                <button
                  onClick={() => handleOrderPackage(pkg)}
                  className="w-full py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Pesan Paket Ini via WhatsApp</span>
                </button>
                <div className="text-center text-[11px] text-neutral-500 mt-2">
                  Waktu Pengerjaan: <strong>{pkg.turnaround}</strong>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
