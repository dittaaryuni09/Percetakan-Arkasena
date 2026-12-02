import React, { useState, useRef, useId } from 'react';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  FileCheck, 
  MessageCircle, 
  Check, 
  X,
  ExternalLink
} from 'lucide-react';
import { ARTWORK_GUIDELINES, COMPANY_INFO } from '../data/printingData';

export const ArtworkGuideSection: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [productType, setProductType] = useState('Stiker Kemasan A3+');
  const [userNotes, setUserNotes] = useState('');
  const [fileAnalysis, setFileAnalysis] = useState<{
    status: 'ready' | 'warning' | 'checking' | null;
    message: string;
    details: string[];
  }>({ status: null, message: '', details: [] });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    const sizeInMB = file.size / (1024 * 1024);
    const ext = file.name.split('.').pop()?.toLowerCase();

    const allowedExts = ['pdf', 'ai', 'psd', 'tiff', 'tif', 'png', 'jpg', 'jpeg', 'zip'];
    const isPreferredFormat = ['pdf', 'tiff', 'tif', 'ai', 'psd'].includes(ext || '');

    if (!allowedExts.includes(ext || '')) {
      setFileAnalysis({
        status: 'warning',
        message: 'Format file tidak standar.',
        details: [
          `File .${ext} mungkin tidak dapat dibaca oleh RIP percetakan secara otomatis.`,
          'Disarankan mengekspor ke format PDF/X atau TIFF CMYK.'
        ]
      });
      return;
    }

    if (sizeInMB > 100) {
      setFileAnalysis({
        status: 'warning',
        message: `Ukuran file sangat besar (${sizeInMB.toFixed(1)} MB).`,
        details: [
          'File di atas 100MB disarankan dikirim melalui link Google Drive / WeTransfer pada WhatsApp admin.'
        ]
      });
      return;
    }

    // Healthy analysis
    setFileAnalysis({
      status: 'ready',
      message: `File ${file.name} (${sizeInMB.toFixed(2)} MB) Siap Diproses`,
      details: [
        isPreferredFormat ? 'Format file berstandar industri presisi.' : 'Format raster (JPG/PNG), pastikan sudah beresolusi 300 DPI.',
        'Ukuran file dalam batas normal untuk transfer cepat.',
        'Tim teknis ArkaSena akan memeriksa batas bleed dan profil CMYK sebelum cetak.'
      ]
    });
  };

  const handleResetFile = () => {
    setSelectedFile(null);
    setFileAnalysis({ status: null, message: '', details: [] });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmitOrderFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Mohon isi nama dan nomor WhatsApp Anda terlebih dahulu.');
      return;
    }

    const lines = [
      `*PENGIRIMAN FILE CETAK - ARKASENA DIGITAL PRINTING*`,
      `------------------------------------------`,
      `*Nama Pemesan:* ${customerName}`,
      `*Nomor WhatsApp:* ${customerPhone}`,
      `*Produk:* ${productType}`,
      selectedFile ? `*File yang Dilampirkan:* ${selectedFile.name} (${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)` : `*File:* Akan dikirim langsung via chat WA`,
      userNotes ? `*Catatan Pengerjaan:* ${userNotes}` : null,
      `------------------------------------------`,
      `Halo CS ArkaSena! Saya baru saja mengisi data upload file cetak di website. Saya ingin mengirimkan file ini untuk diperiksa kelayakannya (pre-flight check). Mohon arahannya. Terima kasih!`
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent(lines)}`, '_blank');
  };

  const nameInputId = useId();
  const phoneInputId = useId();
  const productSelectId = useId();
  const notesTextareaId = useId();

  return (
    <section id="panduan-file" className="py-20 bg-neutral-50/60 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Panduan File Cetak (Artwork Guide)
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Standar Teknis File untuk Hasil Cetak Tajam & Akurat
          </h2>
          <p className="mt-2 text-neutral-600 text-sm sm:text-base leading-relaxed">
            Ikuti 5 panduan teknis utama di bawah ini agar warna tidak berubah kusam, teks tidak bergeser, dan tidak ada elemen penting yang terpotong pisau potong.
          </p>
        </div>

        {/* 2-Column: Left Technical Guidelines, Right Live Upload Simulator Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 5 Guidelines + Visual Cards (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Visual Technical Comparison Box */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-white rounded-xl border border-neutral-200 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>Wajib CMYK</span>
                </div>
                <p className="text-neutral-500 text-[11px]">
                  Mode warna 4 tinta cetak (Cyan, Magenta, Yellow, Black). Hindari RGB (warna layar monitor).
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <span>Minimal 300 DPI</span>
                </div>
                <p className="text-neutral-500 text-[11px]">
                  Resolusi tinggi mencegah gambar pecah atau bergerigi saat dicetak tajam jarak dekat.
                </p>
              </div>
            </div>

            {/* Bleed Diagram Box */}
            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/70 text-xs space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold">
                <Info className="w-4 h-4 text-amber-600" />
                <span>Aturan Bleed 3mm & Safe Margin 5mm</span>
              </div>
              <p className="text-amber-800 text-[11px] leading-relaxed">
                Toleransi pisau potong otomatis adalah 1-2 mm. Selalu tambahkan <strong>Bleed minimal 3 mm</strong> di sekeliling desain (misal A3+ 31x47cm dibuat 31.6x47.6cm), dan letakkan tulisan penting minimal <strong>5 mm di dalam garis potong</strong>.
              </p>
            </div>

            {/* Detailed Accordion-style List */}
            <div className="space-y-3">
              {ARTWORK_GUIDELINES.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white rounded-xl border border-neutral-200 hover:border-neutral-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                        {item.topic}
                      </div>
                      <div className="text-sm font-bold text-neutral-900 mt-0.5">
                        {item.rule}
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Right: Interactive File Upload Simulator Form (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="border-b border-neutral-100 pb-4">
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
                Formulir Cek & Upload File Cetak
              </div>
              <h3 className="font-display text-xl font-bold text-neutral-900">
                Kirim File untuk Pre-Flight Check Langsung
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Unggah file desain Anda untuk simulasi pengecekan format dan teruskan ke admin percetakan.
              </p>
            </div>

            <form onSubmit={handleSubmitOrderFile} className="space-y-5">
              
              {/* Drag and Drop Zone */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileInputChange}
                  accept=".pdf,.ai,.psd,.tiff,.tif,.png,.jpg,.jpeg,.zip"
                  className="hidden"
                />

                {!selectedFile ? (
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      dragActive
                        ? 'border-amber-500 bg-amber-50/50'
                        : 'border-neutral-300 hover:border-amber-400 bg-neutral-50/50'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-semibold text-neutral-800">
                      Tarik & Letakkan file Anda di sini, atau <span className="text-amber-700 underline">Pilih File</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">
                      Mendukung: PDF, TIFF, AI, PSD, PNG, JPG, atau arsip ZIP (Maks. 100MB)
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-emerald-300 bg-emerald-50/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <FileCheck className="w-5 h-5 text-emerald-600" />
                        <div>
                          <div className="text-xs font-bold text-neutral-900">{selectedFile.name}</div>
                          <div className="text-[11px] text-neutral-500">
                            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetFile}
                        className="text-neutral-400 hover:text-neutral-700 p-1 text-xs"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {fileAnalysis.status && (
                      <div className="text-xs pt-2 border-t border-emerald-200/60">
                        <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>{fileAnalysis.message}</span>
                        </div>
                        <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-600 list-disc list-inside">
                          {fileAnalysis.details.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-xs font-bold text-neutral-700 mb-1">
                    Nama Lengkap / Instansi *
                  </label>
                  <input
                    id={nameInputId}
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ibu Rina (Kopi Senja)"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label htmlFor={phoneInputId} className="block text-xs font-bold text-neutral-700 mb-1">
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    id={phoneInputId}
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Product Target */}
              <div>
                <label htmlFor={productSelectId} className="block text-xs font-bold text-neutral-700 mb-1">
                  Kategori Pesanan yang Dituju
                </label>
                <select
                  id={productSelectId}
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Stiker Kemasan A3+ (Kiss-Cut / Die-Cut)">Stiker Kemasan A3+ (Kiss-Cut / Die-Cut)</option>
                  <option value="Kartu Nama Bisnis Premium">Kartu Nama Bisnis Premium</option>
                  <option value="Modul Pembelajaran & Jilid Spiral">Modul Pembelajaran & Jilid Spiral</option>
                  <option value="Jilid Skripsi Hardcover Foil Emas">Jilid Skripsi Hardcover Foil Emas</option>
                  <option value="Roll-Up Banner / X-Banner Display">Roll-Up Banner / X-Banner Display</option>
                  <option value="Spanduk Banner Flexi Outdoor">Spanduk Banner Flexi Outdoor</option>
                  <option value="Sablon Kaos DTF & Merchandise">Sablon Kaos DTF & Merchandise</option>
                  <option value="Permintaan Jasa Desain Grafis">Permintaan Jasa Desain Grafis</option>
                </select>
              </div>

              {/* Instructions */}
              <div>
                <label htmlFor={notesTextareaId} className="block text-xs font-bold text-neutral-700 mb-1">
                  Spesifikasi Khusus & Deadline
                </label>
                <textarea
                  id={notesTextareaId}
                  rows={3}
                  value={userNotes}
                  onChange={(e) => setUserNotes(e.target.value)}
                  placeholder="Sebutkan jenis bahan yang diinginkan, jumlah cetak, dan batas waktu selesai (Contoh: Bahan Vinyl Glossy, 25 lembar, selesai jam 15.00 WIB)"
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Kirim & Periksa File via WhatsApp</span>
              </button>

              <div className="text-[11px] text-neutral-400 text-center flex items-center justify-center gap-1">
                <span>File besar (&gt;100MB)?</span>
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent('Halo CS ArkaSena, saya ingin mengirim link Google Drive untuk file cetak berukuran besar.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 font-semibold underline hover:text-amber-800"
                >
                  Kirim Link Google Drive ke CS
                </a>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
