import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, Clock, HelpCircle, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/printingData';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openWhatsAppWithMessage = (topic: string) => {
    let text = `Halo CS ArkaSena Digital Printing! `;
    if (topic === 'express') {
      text += `Saya butuh layanan cetak express (deadline mendesak hari ini). Apakah ada slot antrean mesin?`;
    } else if (topic === 'status') {
      text += `Saya ingin menanyakan status pengerjaan pesanan cetak saya.`;
    } else if (topic === 'bahan') {
      text += `Saya ingin bertanya rekomendasi bahan kertas/stiker/banner yang paling cocok untuk kebutuhan saya.`;
    } else if (topic === 'desain') {
      text += `Saya butuh bantuan setting file cetak atau jasa desain grafis dari awal.`;
    } else {
      text += `Saya ingin konsultasi umum seputar order cetak.`;
    }

    window.open(`https://wa.me/${COMPANY_INFO.phoneClean}?text=${encodeURIComponent(text)}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Quick Action Popup Modal */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-sm">Customer Care ArkaSena</div>
                <div className="text-[11px] text-emerald-100 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  <span>Online • Respon Rata-rata 2 Menit</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-md hover:bg-emerald-700 transition-colors"
              aria-label="Tutup Popup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Options */}
          <div className="p-4 space-y-2 text-xs">
            <p className="text-neutral-600 mb-3">
              Silakan pilih topik bantuan untuk langsung terhubung dengan staf spesialis kami:
            </p>

            <button
              onClick={() => openWhatsAppWithMessage('express')}
              className="w-full text-left p-2.5 rounded-xl border border-neutral-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 group-hover:text-emerald-700">Order Kilat Express 3 Jam</div>
                  <div className="text-[10px] text-neutral-500">Kebutuhan mendesak hari ini</div>
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600" />
            </button>

            <button
              onClick={() => openWhatsAppWithMessage('bahan')}
              className="w-full text-left p-2.5 rounded-xl border border-neutral-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 group-hover:text-emerald-700">Konsultasi Bahan & Sampel</div>
                  <div className="text-[10px] text-neutral-500">Rekomendasi kertas & stiker</div>
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600" />
            </button>

            <button
              onClick={() => openWhatsAppWithMessage('desain')}
              className="w-full text-left p-2.5 rounded-xl border border-neutral-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 group-hover:text-emerald-700">Setting File & Jasa Desain</div>
                  <div className="text-[10px] text-neutral-500">Perbaikan resolusi & bleed</div>
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600" />
            </button>

            <button
              onClick={() => openWhatsAppWithMessage('status')}
              className="w-full text-left p-2.5 rounded-xl border border-neutral-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-neutral-100 text-neutral-700 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 group-hover:text-emerald-700">Cek Status Pesanan Anda</div>
                  <div className="text-[10px] text-neutral-500">Pantau proses cetak & resi</div>
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600" />
            </button>
          </div>

          <div className="p-3 bg-neutral-50 border-t border-neutral-100 text-center">
            <button
              onClick={() => openWhatsAppWithMessage('general')}
              className="text-xs text-emerald-700 hover:text-emerald-800 font-bold underline cursor-pointer"
            >
              Atau mulai obrolan umum langsung &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-full shadow-2xl transition-all cursor-pointer ring-4 ring-emerald-500/20"
        aria-label="Direct Chat WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 border-2 border-emerald-600 rounded-full"></span>
        </div>
        <span className="hidden sm:inline font-bold">Chat WhatsApp</span>
      </button>
    </div>
  );
};
