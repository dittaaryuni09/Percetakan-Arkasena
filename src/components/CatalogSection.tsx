import React, { useState } from 'react';
import { 
  Calculator, 
  MessageCircle, 
  Clock, 
  Sparkles, 
  Check, 
  Filter, 
  ArrowUpRight 
} from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/printingData';
import { ProductCategory, ProductItem } from '../types';

interface CatalogSectionProps {
  onSelectProductForCalculator: (productId: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ 
  onSelectProductForCalculator 
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('semua');

  const categories = [
    { id: 'semua', label: 'Semua Produk' },
    { id: 'promosi', label: 'Promosi A3+' },
    { id: 'dokumen', label: 'Dokumen & Edukasi' },
    { id: 'banner', label: 'Large Format Banner' },
    { id: 'merchandise', label: 'Merchandise & DTF' },
    { id: 'desain', label: 'Jasa Desain' },
  ];

  const filteredProducts = activeCategory === 'semua'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleAskProductWA = (prod: ProductItem) => {
    const text = encodeURIComponent(
      `Halo CS ArkaSena, saya tertarik dengan produk ${prod.name}. Bisa minta detail spesifikasi bahan dan pricelist terbarunya?`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${text}`, '_blank');
  };

  return (
    <section id="katalog" className="py-20 bg-neutral-100/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Katalog Digital & Spesifikasi Lengkap
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Pilihan Produk Percetakan dengan Standar Bahan Teruji
          </h2>
          <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Semua produk dicetak menggunakan mesin berkalibrasi warna berkala dengan pilihan bahan bersertifikasi ketahanan komersial.
          </p>
        </div>

        {/* Category Filter Tabs (Zero-Pill Discipline: Segmented Buttons) */}
        <div className="flex items-center gap-1.5 p-1.5 bg-neutral-200/70 rounded-xl overflow-x-auto mb-10 max-w-fit scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ProductCategory)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-neutral-200/90 overflow-hidden hover:border-neutral-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image Showcase */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  
                  {/* Badges / Category Indicator */}
                  <div className="absolute top-3 left-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                    {product.badge || product.category.toUpperCase()}
                  </div>

                  <div className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1 drop-shadow-sm">
                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                    <span>{product.turnaroundTime}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-neutral-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Materials list */}
                  <div className="space-y-1.5 text-xs">
                    <div className="font-semibold text-neutral-700">Pilihan Bahan Utama:</div>
                    <div className="flex flex-wrap gap-1 text-[11px] text-neutral-600">
                      {product.materials.slice(0, 3).map((mat, i) => (
                        <span key={i} className="bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded">
                          {mat}
                        </span>
                      ))}
                      {product.materials.length > 3 && (
                        <span className="text-neutral-400 self-center">+{product.materials.length - 3} lainnya</span>
                      )}
                    </div>
                  </div>

                  {/* Finishing options */}
                  <div className="space-y-1 text-xs text-neutral-500">
                    <span className="font-medium text-neutral-700">Finishing: </span>
                    <span>{product.finishingOptions.slice(0, 3).join(', ')}</span>
                  </div>

                  {/* Pricing info */}
                  <div className="pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                    <div>
                      <div className="text-[11px] text-neutral-400">Mulai dari</div>
                      <div className="text-lg font-bold font-display text-amber-700 tabular-nums">
                        {formatRupiah(product.startingPrice)}
                        <span className="text-xs font-normal text-neutral-500"> / {product.unit}</span>
                      </div>
                    </div>
                    <div className="text-right text-[11px] text-neutral-500">
                      Min. Order: <strong>{product.minOrder}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onSelectProductForCalculator(product.id)}
                  className="py-2.5 px-3 text-xs font-semibold rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  <span>Hitung Harga</span>
                </button>

                <button
                  onClick={() => handleAskProductWA(product)}
                  className="py-2.5 px-3 text-xs font-semibold rounded-lg border border-neutral-300 hover:bg-emerald-50 hover:border-emerald-500 hover:text-emerald-700 text-neutral-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Tanya CS</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
