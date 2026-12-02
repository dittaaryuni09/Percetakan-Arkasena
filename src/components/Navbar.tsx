import React, { useState } from 'react';
import { Phone, Clock, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/printingData';
import { ArkaSenaLogo } from './ArkaSenaLogo';

interface NavbarProps {
  onOpenCalculator: () => void;
  onOpenUploadGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCalculator, onOpenUploadGuide }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsAppGeneral = () => {
    const text = encodeURIComponent(
      `Halo CS ArkaSena Digital Printing! Saya ingin konsultasi cetak dan menanyakan estimasi harga.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Top Notification / Urgency Bar */}
      <div className="bg-neutral-900 text-neutral-200 text-xs py-2 px-4 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Buka Hari Ini: 08.00 - 21.00 WIB
            </span>
            <span className="hidden sm:inline text-neutral-500">|</span>
            <span className="hidden sm:inline text-neutral-300">
              Layanan Express 3 Jam & Garansi Cetak Ulang 100%
            </span>
          </div>

          <div className="flex items-center gap-4 text-neutral-300">
            <span className="hidden md:inline text-amber-300">
              🔥 Promo UMKM: Diskon 10% + Gratis Ongkir Lokal 10KM
            </span>
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - Strictly follows Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-11 h-11 shrink-0 flex items-center justify-center">
              <ArkaSenaLogo className="w-11 h-11 group-hover:scale-105 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-neutral-900 group-hover:text-amber-600 transition-colors">
                ArkaSena
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase font-bold text-neutral-500 -mt-1">
                Digital Printing
              </span>
            </div>
          </a>

          {/* Zone 2: Clean 4-6 text navigation links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-neutral-700">
            <button
              onClick={() => handleNavClick('layanan')}
              className="hover:text-amber-600 transition-colors cursor-pointer"
            >
              Layanan Unggulan
            </button>
            <button
              onClick={() => handleNavClick('katalog')}
              className="hover:text-amber-600 transition-colors cursor-pointer"
            >
              Katalog Produk
            </button>
            <button
              onClick={() => handleNavClick('kalkulator')}
              className="hover:text-amber-600 transition-colors cursor-pointer font-semibold text-amber-700 flex items-center gap-1"
            >
              <span>Kalkulator Harga</span>
              <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold">LIVE</span>
            </button>
            <button
              onClick={() => handleNavClick('paket-promo')}
              className="hover:text-amber-600 transition-colors cursor-pointer"
            >
              Paket UMKM & Edukasi
            </button>
            <button
              onClick={() => handleNavClick('panduan-file')}
              className="hover:text-amber-600 transition-colors cursor-pointer"
            >
              Panduan File
            </button>
            <button
              onClick={() => handleNavClick('testimoni')}
              className="hover:text-amber-600 transition-colors cursor-pointer"
            >
              Portofolio & Review
            </button>
          </nav>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={openWhatsAppGeneral}
              className="hidden sm:inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi CS</span>
            </button>

            <button
              onClick={() => handleNavClick('kalkulator')}
              className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shadow-sm"
            >
              <span>Order Sekarang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-2 text-sm font-medium text-neutral-800">
              <button
                onClick={() => handleNavClick('layanan')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Layanan Unggulan
              </button>
              <button
                onClick={() => handleNavClick('katalog')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Katalog Produk & Spesifikasi
              </button>
              <button
                onClick={() => handleNavClick('kalkulator')}
                className="text-left py-2 px-3 rounded-lg bg-amber-50 text-amber-900 font-semibold flex items-center justify-between"
              >
                <span>Kalkulator Estimasi Harga</span>
                <span className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded font-bold">Interaktif</span>
              </button>
              <button
                onClick={() => handleNavClick('paket-promo')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Paket Khusus Edukasi & UMKM
              </button>
              <button
                onClick={() => handleNavClick('panduan-file')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Panduan File & Pre-Flight Check
              </button>
              <button
                onClick={() => handleNavClick('testimoni')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Portofolio & Testimoni Klien
              </button>
              <button
                onClick={() => handleNavClick('kontak')}
                className="text-left py-2 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Lokasi & Kontak Percetakan
              </button>
            </div>

            <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsAppGeneral();
                }}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat WhatsApp Direct</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
