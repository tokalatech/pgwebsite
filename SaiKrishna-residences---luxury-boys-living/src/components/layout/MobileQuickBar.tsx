import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageCircle, Phone, Sparkles, Calendar } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/formatters';

export const MobileQuickBar: React.FC = () => {
  const { settings, openBookingModal, openVisitModal, currentPage } = useApp();

  // Hide on admin page to give full room to admin tables
  if (currentPage === 'admin') return null;

  const whatsappMsg = "Hello! I am inquiring about room availability and tariffs at Aura Residences.";
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, whatsappMsg);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#14171D]/95 backdrop-blur-lg border-t border-[#D4AF37]/30 px-3 py-2.5 shadow-[0_-10px_25px_rgba(0,0,0,0.6)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 active:scale-95 transition-transform"
          id="mobile-bottom-whatsapp"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] font-bold mt-0.5">WhatsApp</span>
        </a>

        {/* Call Button */}
        <a
          href={`tel:${settings.phone}`}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-lg bg-[#1F242D] border border-white/10 text-gray-200 active:scale-95 transition-transform"
          id="mobile-bottom-call"
        >
          <Phone className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[10px] font-bold mt-0.5">Call Office</span>
        </a>

        {/* Book Room / Schedule Visit */}
        <button
          onClick={() => openBookingModal()}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] font-extrabold shadow-md active:scale-95 transition-transform"
          id="mobile-bottom-book"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-wider mt-0.5">Book Stay</span>
        </button>
      </div>
    </div>
  );
};
