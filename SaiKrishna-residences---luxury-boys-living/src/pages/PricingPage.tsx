import React from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/formatters';
import { 
  Check, 
  X, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  Receipt, 
  ArrowRight,
  CreditCard,
  Building,
  CheckCircle2
} from 'lucide-react';

export const PricingPage: React.FC = () => {
  const { openBookingModal, openVisitModal, navigateTo } = useApp();

  const pricingTiers = [
    {
      name: "Triple Sharing Suite",
      type: "Budget Luxury",
      price: 13500,
      deposit: 13500,
      description: "Spacious multi-occupancy suite with individual study desks, orthopaedic bedding, and shared ensuite bathroom.",
      badge: "Most Affordable",
      popular: false,
      features: [
        "4-Time Chef Buffets Included",
        "Individual Wardrobe with Digital Locker",
        "Dedicated Ergonomic Study Desk",
        "Daily Room & Bathroom Cleaning",
        "300 Mbps Mesh Wi-Fi Access",
        "Bi-Weekly Laundry & Ironing",
        "24/7 Biometric Security & Gym"
      ]
    },
    {
      name: "Twin Sharing Executive",
      type: "Most Popular Choice",
      price: 17500,
      deposit: 17500,
      description: "Optimal balance of privacy and camaraderie. Features wide French windows, premium study nook, and ensuite shower.",
      badge: "High Demand",
      popular: true,
      features: [
        "4-Time Chef Buffets Included",
        "High-Speed Split AC with Power Backup",
        "Spacious Floorplan (240 sq.ft)",
        "Premium Orthopaedic Pocket Spring Bed",
        "Individual 3-Door Solid Teak Wardrobe",
        "Daily Housekeeping & Linen Change",
        "Full Access to Gym, Lounge & Co-Work Library"
      ]
    },
    {
      name: "Private Single Suite",
      type: "Ultimate Privacy",
      price: 24000,
      deposit: 24000,
      description: "Exclusive private haven with king bed, dedicated balcony option, executive study station, and zero room-sharing.",
      badge: "Executive Class",
      popular: false,
      features: [
        "100% Private Room & Attached Bath",
        "4-Time Gourmet Meals Included",
        "Queen/King Orthopaedic Mattress",
        "Private Balcony / Skyline View",
        "Executive Ergonomic Office Chair & Desk",
        "Smart 43\" 4K TV & Soundbar Option",
        "Priority Housekeeping & Concierge Support"
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Transparent Pricing
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            All-Inclusive Monthly Tariffs
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Zero hidden charges. Zero brokerage. Every tariff includes 4 daily meals, electricity, AC backup, 300 Mbps Wi-Fi, laundry, and daily cleaning.
          </p>
        </div>

        {/* 3-Tier Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`luxury-card rounded-3xl p-8 flex flex-col justify-between relative ${
                tier.popular ? 'border-2 border-[#D4AF37] shadow-2xl shadow-[#D4AF37]/20 bg-[#161A22]' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow">
                  ★ Most Popular Choice
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <span className="text-xs text-[#D4AF37] font-semibold uppercase tracking-wider block">{tier.type}</span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">{tier.name}</h3>
                  <p className="text-xs text-gray-400 mt-2">{tier.description}</p>
                </div>

                {/* Price Display */}
                <div className="border-y border-white/10 py-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-4xl font-black text-[#E5C378]">
                      {formatINR(tier.price)}
                    </span>
                    <span className="text-xs text-gray-400 font-normal"> / month</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Refundable Deposit: <strong className="text-white">{formatINR(tier.deposit)}</strong> (1 Month)
                  </p>
                </div>

                {/* Inclusions List */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-300">All-Inclusive Inclusions:</p>
                  <ul className="space-y-2.5 text-xs text-gray-300">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 space-y-3">
                <button
                  onClick={() => openBookingModal()}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow ${
                    tier.popular
                      ? 'bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] shadow-lg shadow-[#D4AF37]/20'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  Book with ₹5,000 Token
                </button>

                <button
                  onClick={() => openVisitModal()}
                  className="w-full py-2.5 px-4 rounded-xl border border-white/10 hover:border-[#D4AF37] text-gray-300 hover:text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Schedule Tour First
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Security Deposit & Payment Terms Box */}
        <div className="bg-[#181C23] p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Deposit Transparency</span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              How Deposits & Token Bookings Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-300">
            <div className="p-4 rounded-2xl bg-[#13161C] border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#202530] text-[#E5C378] flex items-center justify-center font-bold font-mono">1</div>
              <h4 className="font-bold text-white text-sm">₹5,000 Token Advance</h4>
              <p className="text-gray-400">Lock any room for up to 7 days before your arrival. This amount is adjusted into your 1st month rent.</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#13161C] border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#202530] text-[#E5C378] flex items-center justify-center font-bold font-mono">2</div>
              <h4 className="font-bold text-white text-sm">1-Month Security Deposit</h4>
              <p className="text-gray-400">Paid at check-in. Kept in an escrow-managed account. No unfair lock-in deduction penalty.</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#13161C] border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#202530] text-[#E5C378] flex items-center justify-center font-bold font-mono">3</div>
              <h4 className="font-bold text-white text-sm">24-Hour Move-Out Refund</h4>
              <p className="text-gray-400">Provide 30 days notice. On checkout day, after inventory check, 100% of your deposit is credited to your bank within 24h.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
