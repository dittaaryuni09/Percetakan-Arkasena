import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  ArrowUpRight, 
  Instagram, 
  ExternalLink 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/printingData';
import { ArkaSenaLogo } from './ArkaSenaLogo';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="kontak" className="bg-neutral-950 text-neutral-300 pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-neutral-800">
          
          {/* Col 1: Brand & Philosophy (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center p-0.5 bg-white/10 rounded-lg">
                <ArkaSenaLogo className="w-9 h-9" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                ArkaSena Digital Printing
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              <strong>&ldquo;Cetak Cepat, Hasil Cemerlang&rdquo;</strong> — Filosofi <em>Arka</em> (Terang untuk ketajaman warna spektakuler) dan <em>Sena</em> (Tangguh untuk keandalan produksi dan ketahanan bahan). Mitra strategis UMKM & dunia pendidikan.
            </p>

            <div className="pt-2 text-xs text-neutral-400 space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.hours.weekdays}</span>
              </div>
              <div className="flex items-center gap-2 pl-5.5 text-neutral-500 text-[11px]">
                <span>{COMPANY_INFO.hours.sunday}</span>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 hover:text-white hover:bg-emerald-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 hover:text-white hover:bg-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phoneClean}`}
                className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-blue-400 hover:text-white hover:bg-blue-600 transition-colors"
                aria-label="Telephone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigasi Layanan (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Kategori Layanan
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Stiker Label Kemasan & Die-Cut
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Kartu Nama & Brosur Lipat A3+
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Modul Pembelajaran & Jilid Spiral
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Jilid Skripsi Hardcover Foil Emas
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Spanduk Flexi & Roll-Up Banner
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('katalog')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Sablon Kaos DTF & Merchandise
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigasi Halaman & Solusi (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Pintasan Cepat
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => scrollTo('layanan')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Keunggulan USP
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('kalkulator')} className="hover:text-amber-400 transition-colors cursor-pointer font-medium text-amber-300">
                  Kalkulator Harga
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('paket-promo')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Paket UMKM Diskon 10%
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('panduan-file')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Panduan File Cetak
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('testimoni')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Portofolio & Review
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Integrasi Alamat & Google Maps (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Lokasi Workshop & Workshop
            </h4>
            
            <div className="text-xs text-neutral-400 space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>

            {/* Google Maps Interactive Card Embed */}
            <div className="rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 mt-2">
              <div className="relative aspect-[16/9] w-full bg-neutral-800">
                <iframe
                  title="Peta Lokasi ArkaSena Digital Printing"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 opacity-80"
                  loading="lazy"
                />
              </div>
              <div className="p-2.5 bg-neutral-900 flex items-center justify-between text-[11px]">
                <span className="text-neutral-400">Sentra Grafika Jakarta</span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.name + ' ' + COMPANY_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex items-center gap-4 text-neutral-400">
            <span>Standar Mutu ISO Percetakan</span>
            <span>·</span>
            <span>Kalibrasi Warna CMYK 2400 DPI</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
