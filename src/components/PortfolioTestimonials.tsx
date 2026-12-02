import React, { useState } from 'react';
import { Star, Quote, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { 
  TESTIMONIALS, 
  STICKER_IMAGE, 
  BANNER_IMAGE, 
  EDUCATION_IMAGE, 
  MERCHANDISE_IMAGE, 
  HERO_IMAGE 
} from '../data/printingData';

export const PortfolioTestimonials: React.FC = () => {
  const [activeTestiIndex, setActiveTestiIndex] = useState(0);

  const portfolioItems = [
    {
      title: 'Label Kemasan Botol Cold Brew & Pouch Kopi',
      client: 'Senja Kopi Roastery',
      category: 'Stiker Vinyl Glossy Kiss-Cut',
      metric: '1.200 Label Tahan Beku Freezer',
      image: STICKER_IMAGE
    },
    {
      title: 'Modul Diktat Praktikum & Sertifikat Emas',
      client: 'Fakultas Teknik Universitas Indonesia',
      category: 'Buku Jilid Spiral Kawat & Foil',
      metric: '45 Eksemplar Selesai 18 Jam',
      image: EDUCATION_IMAGE
    },
    {
      title: 'Display Roll-Up Banner & Backdrop Expo',
      client: 'Nusantara Creative Expo 2026',
      category: 'Albatros Luster + Rangka Aluminium',
      metric: '12 Set Pameran Standar Internasional',
      image: BANNER_IMAGE
    },
    {
      title: 'Seragam Komunitas Kaos DTF & Mug Custom',
      client: 'Komunitas Startup Grafika',
      category: 'Cotton Combed 30s + DTF High Density',
      metric: '150 Pcs Warna Tajam Tanpa Luntur',
      image: MERCHANDISE_IMAGE
    }
  ];

  const currentTesti = TESTIMONIALS[activeTestiIndex];

  return (
    <section id="testimoni" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Bukti Kualitas & Kepercayaan Klien
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Portofolio Cetak Nyata & Ulasan Kemitraan
          </h2>
          <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Lebih dari 850+ UMKM dan puluhan institusi pendidikan mempercayakan kecepatan serta ketajaman visual brand mereka pada ArkaSena.
          </p>
        </div>

        {/* Portfolio Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {portfolioItems.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-neutral-50 border border-neutral-200 overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2.5 right-2.5 bg-neutral-900/80 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                  {item.category}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <div className="text-[11px] font-semibold text-amber-700">
                  {item.client}
                </div>
                <h3 className="font-display text-sm font-bold text-neutral-900 leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <div className="pt-2 border-t border-neutral-200/60 text-[11px] font-medium text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel / Showcase */}
        <div className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-12 border border-neutral-800 relative overflow-hidden">
          <div className="absolute top-6 right-8 text-neutral-800 pointer-events-none">
            <Quote className="w-24 h-24 stroke-1 opacity-20" />
          </div>

          <div className="relative z-10 max-w-4xl">
            {/* Category tag */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-4">
              <span>{currentTesti.category} Terverifikasi</span>
              <span aria-hidden="true">·</span>
              <span>{currentTesti.organization}</span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(currentTesti.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote content */}
            <blockquote className="font-display text-lg sm:text-xl md:text-2xl text-neutral-100 font-medium leading-relaxed mb-8">
              &ldquo;{currentTesti.content}&rdquo;
            </blockquote>

            {/* Author info + Navigation controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-neutral-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white font-bold font-display flex items-center justify-center text-sm shadow-md">
                  {currentTesti.avatarText}
                </div>
                <div>
                  <div className="font-bold text-white text-base">
                    {currentTesti.author}
                  </div>
                  <div className="text-xs text-neutral-400">
                    {currentTesti.role} — <span className="text-neutral-300">{currentTesti.organization}</span>
                  </div>
                  <div className="text-xs text-amber-300 font-medium mt-0.5">
                    Hasil: {currentTesti.projectResult}
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTestiIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
                  className="w-10 h-10 rounded-full border border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="text-xs text-neutral-400 px-2 font-mono">
                  {activeTestiIndex + 1} / {TESTIMONIALS.length}
                </div>
                <button
                  onClick={() => setActiveTestiIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
                  className="w-10 h-10 rounded-full border border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
