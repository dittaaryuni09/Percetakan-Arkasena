import React, { useState, useId } from 'react';
import { Calculator, Check, MessageCircle, Info, RefreshCw, Sparkles, Tag, ArrowRight } from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/printingData';
import { ProductItem } from '../types';

interface PriceCalculatorProps {
  selectedProductId?: string;
  onProductChange?: (productId: string) => void;
}

export const PriceCalculator: React.FC<PriceCalculatorProps> = ({ 
  selectedProductId,
  onProductChange
}) => {
  // Select initial product
  const defaultProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  
  const [currentProductId, setCurrentProductId] = useState<string>(defaultProduct.id);
  const currentProduct = PRODUCTS.find(p => p.id === currentProductId) || PRODUCTS[0];

  const [selectedMaterial, setSelectedMaterial] = useState<string>(currentProduct.materials[0]);
  const [selectedFinishing, setSelectedFinishing] = useState<string>(currentProduct.finishingOptions[0] || 'Standar');
  const [quantity, setQuantity] = useState<number>(currentProduct.id === 'spanduk-banner' ? 6 : currentProduct.id === 'stiker-label' ? 25 : 50);
  const [customDimension, setCustomDimension] = useState<{ width: number; height: number }>({ width: 3, height: 1 });
  const [orderNotes, setOrderNotes] = useState<string>('');

  // Handle product selection switch
  const handleProductSelect = (prodId: string) => {
    setCurrentProductId(prodId);
    if (onProductChange) onProductChange(prodId);
    const prod = PRODUCTS.find(p => p.id === prodId);
    if (prod) {
      setSelectedMaterial(prod.materials[0]);
      setSelectedFinishing(prod.finishingOptions[0] || 'Standar');
      if (prod.category === 'banner' && prod.id === 'spanduk-banner') {
        setQuantity(3); // 3 m²
      } else if (prod.category === 'promosi') {
        setQuantity(20);
      } else {
        setQuantity(10);
      }
    }
  };

  // Base unit price logic
  const getBaseUnitPrice = () => {
    let base = currentProduct.startingPrice;

    // Material adjustment
    if (selectedMaterial.includes('Korea') || selectedMaterial.includes('Linen') || selectedMaterial.includes('310gsm') || selectedMaterial.includes('Albatros')) {
      base = Math.round(base * 1.35);
    } else if (selectedMaterial.includes('Vinyl Glossy') || selectedMaterial.includes('Transparan')) {
      base = Math.round(base * 1.15);
    } else if (selectedMaterial.includes('Hardcover') || selectedMaterial.includes('Beludru')) {
      base = Math.round(base * 1.4);
    }

    // Finishing adjustment
    if (selectedFinishing.includes('Die-Cut') || selectedFinishing.includes('Spiral') || selectedFinishing.includes('Foil') || selectedFinishing.includes('Hardcover')) {
      base += 3500;
    } else if (selectedFinishing.includes('Laminasi Doff') || selectedFinishing.includes('Laminasi Glossy')) {
      base += 2000;
    } else if (selectedFinishing.includes('Mata Ayam') || selectedFinishing.includes('Lipat')) {
      base += 500;
    }

    return base;
  };

  const unitPrice = getBaseUnitPrice();

  // Tiered discount calculator
  const getDiscountPercent = (qty: number) => {
    if (qty >= 1000) return 18;
    if (qty >= 300) return 10;
    if (qty >= 100) return 5;
    return 0;
  };

  const discountPercent = getDiscountPercent(quantity);
  const grossTotal = unitPrice * quantity;
  const discountAmount = Math.round((grossTotal * discountPercent) / 100);
  const netTotal = grossTotal - discountAmount;

  // Format currency
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(val);
  };

  // Direct WhatsApp Handoff Generator
  const handleCheckoutViaWhatsApp = () => {
    const lines = [
      `*FORM ESTIMASI PESANAN - ARKASENA DIGITAL PRINTING*`,
      `------------------------------------------`,
      `*Produk:* ${currentProduct.name}`,
      `*Kategori:* ${currentProduct.category.toUpperCase()}`,
      `*Pilihan Bahan:* ${selectedMaterial}`,
      `*Pilihan Finishing:* ${selectedFinishing}`,
      `*Kuantitas:* ${quantity} ${currentProduct.unit}`,
      currentProduct.id === 'spanduk-banner' ? `*Dimensi Banner:* ${customDimension.width}m x ${customDimension.height}m` : null,
      `*Harga Satuan:* ${formatRupiah(unitPrice)}`,
      discountPercent > 0 ? `*Diskon Volume (${discountPercent}%):* -${formatRupiah(discountAmount)}` : null,
      `*Total Estimasi:* *${formatRupiah(netTotal)}*`,
      `*Estimasi Pengerjaan:* ${currentProduct.turnaroundTime}`,
      orderNotes ? `*Catatan Khusus:* ${orderNotes}` : null,
      `------------------------------------------`,
      `Halo CS ArkaSena, saya ingin memesan cetak sesuai estimasi di atas. Mohon konfirmasi ketersediaan slot antrean dan panduan pengiriman file. Terima kasih!`
    ].filter(Boolean).join('\n');

    const encoded = encodeURIComponent(lines);
    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encoded}`, '_blank');
  };

  const categoryId = useId();
  const materialId = useId();
  const finishingId = useId();
  const quantityId = useId();
  const notesId = useId();

  return (
    <section id="kalkulator" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2 flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-amber-600" />
            <span>Kalkulator Estimasi Harga Transparan</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Hitung Biaya Cetak Anda Secara Instan & Akurat
          </h2>
          <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Tidak perlu menunggu balasan admin berjam-jam untuk cek harga. Sesuaikan bahan, opsi finishing, dan jumlah cetak untuk melihat rincian biaya real-time beserta diskon volume otomatis.
          </p>
        </div>

        {/* Main Interactive Tool Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Form Controls (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-50/80 rounded-2xl border border-neutral-200/90 p-6 sm:p-8 space-y-6">
            
            {/* Step 1: Select Product */}
            <div>
              <label htmlFor={categoryId} className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                1. Pilih Jenis Produk
              </label>
              <select
                id={categoryId}
                value={currentProductId}
                onChange={(e) => handleProductSelect(e.target.value)}
                className="w-full bg-white border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
              >
                {PRODUCTS.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {prod.name} ({prod.badge || prod.category})
                  </option>
                ))}
              </select>
              <p className="text-xs text-neutral-500 mt-1.5">
                {currentProduct.description}
              </p>
            </div>

            {/* Step 2: Choose Material */}
            <div>
              <label htmlFor={materialId} className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                2. Spesifikasi Jenis Bahan & Kertas
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentProduct.materials.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => setSelectedMaterial(mat)}
                    className={`text-left p-3 rounded-lg border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                      selectedMaterial === mat
                        ? 'border-amber-600 bg-amber-50/70 text-amber-950 font-semibold ring-1 ring-amber-500'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    <span>{mat}</span>
                    {selectedMaterial === mat && (
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 ml-1.5" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Finishing & Options */}
            <div>
              <label htmlFor={finishingId} className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                3. Opsi Tambahan & Finishing
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentProduct.finishingOptions.map((finish) => (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => setSelectedFinishing(finish)}
                    className={`text-left p-3 rounded-lg border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                      selectedFinishing === finish
                        ? 'border-amber-600 bg-amber-50/70 text-amber-950 font-semibold ring-1 ring-amber-500'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
                    }`}
                  >
                    <span>{finish}</span>
                    {selectedFinishing === finish && (
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 ml-1.5" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* If banner: Custom dimension calculation */}
            {currentProduct.id === 'spanduk-banner' && (
              <div className="p-4 bg-amber-50/50 rounded-lg border border-amber-200/60 space-y-3">
                <div className="text-xs font-bold text-amber-900">
                  Dimensi Ukuran Spanduk (Meter)
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-neutral-600">Panjang (Meter)</label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={customDimension.width}
                      onChange={(e) => {
                        const val = Math.max(1, Number(e.target.value) || 1);
                        setCustomDimension(prev => ({ ...prev, width: val }));
                        setQuantity(Math.ceil(val * customDimension.height));
                      }}
                      className="w-full bg-white border border-neutral-300 rounded px-2.5 py-1.5 text-xs text-neutral-900 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-600">Tinggi / Lebar (Meter)</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={customDimension.height}
                      onChange={(e) => {
                        const val = Math.max(1, Number(e.target.value) || 1);
                        setCustomDimension(prev => ({ ...prev, height: val }));
                        setQuantity(Math.ceil(customDimension.width * val));
                      }}
                      className="w-full bg-white border border-neutral-300 rounded px-2.5 py-1.5 text-xs text-neutral-900 mt-1"
                    />
                  </div>
                </div>
                <div className="text-[11px] text-amber-800">
                  Total Luas: <strong>{customDimension.width * customDimension.height} m²</strong> (Jumlah kuantitas otomatis disesuaikan).
                </div>
              </div>
            )}

            {/* Step 4: Quantity & Tiered Discounts */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor={quantityId} className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  4. Kuantitas Jumlah Pesanan
                </label>
                <div className="text-xs text-neutral-500">
                  Minimal: <strong>{currentProduct.minOrder}</strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id={quantityId}
                  type="number"
                  min="1"
                  max="100000"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-36 bg-white border border-neutral-300 rounded-lg px-3.5 py-2 text-sm text-neutral-900 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 tabular-nums"
                />
                <span className="text-sm font-medium text-neutral-600">
                  {currentProduct.unit}
                </span>

                {/* Quick Increment Buttons */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => prev + 10)}
                    className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded hover:bg-neutral-100 font-medium cursor-pointer"
                  >
                    +10
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => prev + 50)}
                    className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded hover:bg-neutral-100 font-medium cursor-pointer"
                  >
                    +50
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => prev + 100)}
                    className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded hover:bg-neutral-100 font-medium cursor-pointer"
                  >
                    +100
                  </button>
                </div>
              </div>

              {/* Volume Discount Notice */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-neutral-600">
                <span className="font-semibold text-neutral-700">Tier Diskon:</span>
                <span className={quantity >= 100 && quantity < 300 ? 'text-amber-700 font-bold' : 'text-neutral-400'}>
                  100+ (-5%)
                </span>
                <span>·</span>
                <span className={quantity >= 300 && quantity < 1000 ? 'text-amber-700 font-bold' : 'text-neutral-400'}>
                  300+ (-10%)
                </span>
                <span>·</span>
                <span className={quantity >= 1000 ? 'text-emerald-700 font-bold' : 'text-neutral-400'}>
                  1.000+ (-18% Grosir)
                </span>
              </div>
            </div>

            {/* Step 5: Optional Notes */}
            <div>
              <label htmlFor={notesId} className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                5. Catatan Tambahan (Opsional)
              </label>
              <input
                id={notesId}
                type="text"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Contoh: Butuh selesai sebelum jam 16.00 WIB untuk seminar besok"
                className="w-full bg-white border border-neutral-300 rounded-lg px-3.5 py-2 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

          </div>

          {/* Right: Live Quote Summary & WhatsApp Conversion Box (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-7 shadow-xl border border-neutral-800 space-y-6">
              
              <div className="border-b border-neutral-800 pb-4">
                <div className="flex items-center justify-between text-xs text-amber-400 font-semibold mb-1">
                  <span>RINGKASAN ESTIMASI BIAYA</span>
                  <span className="bg-amber-400/10 text-amber-300 px-2 py-0.5 rounded text-[10px]">
                    GARANSI HARGA FIX
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {currentProduct.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Estimasi pengerjaan: <strong className="text-neutral-200">{currentProduct.turnaroundTime}</strong>
                </p>
              </div>

              {/* Specification Specs List */}
              <div className="space-y-2.5 text-xs text-neutral-300 border-b border-neutral-800 pb-4">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Bahan Terpilih:</span>
                  <span className="font-medium text-white text-right max-w-[200px] truncate">{selectedMaterial}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Finishing:</span>
                  <span className="font-medium text-white text-right max-w-[200px] truncate">{selectedFinishing}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Jumlah Volume:</span>
                  <span className="font-medium text-white tabular-nums">{quantity} {currentProduct.unit}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Tarif Satuan:</span>
                  <span className="font-medium text-white tabular-nums">{formatRupiah(unitPrice)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between items-center text-emerald-400 font-medium">
                    <span>Diskon Volume ({discountPercent}%):</span>
                    <span className="tabular-nums">- {formatRupiah(discountAmount)}</span>
                  </div>
                )}
              </div>

              {/* Total Price Display */}
              <div>
                <div className="text-xs text-neutral-400 mb-1">Estimasi Total Biaya</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-amber-400 tabular-nums">
                    {formatRupiah(netTotal)}
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-1.5 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Harga sudah termasuk potong & packing standar rapi.</span>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleCheckoutViaWhatsApp}
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-950 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-100" />
                  <span>Lanjutkan Pesanan via WhatsApp</span>
                </button>

                <p className="text-center text-[11px] text-neutral-400">
                  Rincian kalkulasi di atas akan otomatis disalin ke chat WhatsApp CS ArkaSena.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Garansi Cetak Ulang</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Pembayaran QRIS/Transfer</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
