import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Calendar, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/formatters';

export const CtaBanner: React.FC = () => {
  const { openBookingModal, openVisitModal, settings, createEnquiry } = useApp();
  const [quickPhone, setQuickPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleQuickCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPhone) return;
    await createEnquiry({
      name: "Callback Request",
      phone: quickPhone,
      email: "callback@website.lead",
      subject: "Quick Callback Request from Homepage Banner",
      message: "Visitor requested a rapid callback regarding luxury room availability.",
      room_type_interest: "GENERAL"
    });
    setIsSubmitted(true);
    setQuickPhone('');
  };

  const whatsappMsg = "Hello! I am looking for immediate room availability at Aura Residences.";
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, whatsappMsg);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F1115] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1B202A] via-[#161920] to-[#121418] border border-[#D4AF37]/40 shadow-2xl text-center space-y-8">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 inline-block">
              Experience Serviced Luxury
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Ready to Upgrade Your Living Standard?
            </h2>
            <p className="text-xs sm:text-sm text-gray-300">
              Join Bengaluru's premier community of engineers, consultants, and scholars. Reserve your suite today with zero brokerage.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openBookingModal()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-black text-xs uppercase tracking-wider shadow-xl shadow-[#D4AF37]/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              id="cta-book-stay-btn"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Your Suite Now</span>
            </button>

            <button
              onClick={() => openVisitModal()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#14171E] border border-[#D4AF37]/50 text-[#E5C378] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/15 transition-all flex items-center justify-center gap-2"
              id="cta-schedule-visit-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Free Visit & Tasting</span>
            </button>
          </div>

          {/* Quick Callback Form */}
          <div className="pt-4 border-t border-white/10 max-w-md mx-auto">
            <p className="text-xs text-gray-400 mb-3">Or request an instant call from our Estate Warden</p>
            {!isSubmitted ? (
              <form onSubmit={handleQuickCallback} className="flex gap-2">
                <input
                  type="tel"
                  value={quickPhone}
                  onChange={(e) => setQuickPhone(e.target.value)}
                  placeholder="Enter your mobile number"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#12151B] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] font-bold text-xs uppercase tracking-wider shrink-0 transition-colors"
                >
                  Request Call
                </button>
              </form>
            ) : (
              <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-semibold">
                Callback request received! Our warden will ring you within 15 minutes.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
