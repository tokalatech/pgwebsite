import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is included in the monthly rent?",
      a: "The monthly tariff is 100% all-inclusive. It includes 4 chef-prepared daily meals (breakfast, lunch, evening high-tea, dinner), high-speed 300 Mbps Wi-Fi, split air-conditioning with 100% DG generator backup, daily room & washroom housekeeping, bi-weekly laundry with steam ironing, 24/7 biometric security, and unrestricted access to the gym, co-working library, and recreation lounge."
    },
    {
      q: "How does the security deposit refund policy work?",
      a: "We maintain a strict 1-month rent security deposit policy with zero lock-in penalty. When you decide to vacate, provide a standard 30-day notice via the portal or warden office. On your checkout day, after a quick room inventory check, your full deposit is transferred directly to your bank account within 24 hours."
    },
    {
      q: "Are the meals cooked fresh inside the property?",
      a: "Yes! Aura Residences operates an in-house commercial FSSAI-certified live kitchen led by executive chefs. We do not source cold tiffin catering. All meals are served hot buffet-style with fresh juices and wholesome North & South Indian menus, plus weekend BBQ and biryani feasts."
    },
    {
      q: "Can I schedule a visit to inspect the property before booking?",
      a: "Absolutely. You can schedule a complimentary in-person tour or a 1-on-1 virtual video walk. If you visit in person around lunch or dinner timings, you are welcome to sample our chef buffet as our guest!"
    },
    {
      q: "What are the gate closing and visitor policies?",
      a: "For the safety and quiet study environment of all residents, main gates close at 11:30 PM. However, residents returning late from office shifts or flights can access biometric overtime entry with a quick warden intimation. Male day-guests are welcome in the lobby and dining lounge until 9:00 PM."
    },
    {
      q: "How does the token booking process work?",
      a: "You can reserve any available room online immediately with a nominal ₹5,000 token advance. This blocks the room under your name for up to 7 days, giving you ample time to arrive and complete move-in documentation."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121417] border-b border-[#D4AF37]/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            Clarity & Transparency
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Have questions before making Aura Residences your home? Here is everything you need to know.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="luxury-card rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                  id={`faq-btn-${idx}`}
                >
                  <span className="font-display text-base font-semibold text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
