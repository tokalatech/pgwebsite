import React from 'react';
import { ShieldCheck, Moon, Clock, Users, Ban, Sparkles, CheckCircle2 } from 'lucide-react';

export const HouseRulesPage: React.FC = () => {
  const ruleCategories = [
    {
      title: "Quiet Hours & Study Sanctuary",
      icon: Moon,
      rules: [
        "Quiet hours are observed strictly from 10:30 PM to 07:00 AM across all residential corridors and suites.",
        "The 24/7 Co-working Study Library is a designated zero-noise zone. Calls and discussions must be conducted in the terrace lounge.",
        "Headphones are required when listening to audio or gaming in twin and triple sharing suites."
      ]
    },
    {
      title: "Gate Timings & Night Access",
      icon: Clock,
      rules: [
        "Main property gates are secured at 11:30 PM for campus safety.",
        "Residents with late office shifts or early travel flights must inform the Warden via portal or phone for smooth biometric overtime access.",
        "Night sign-outs for outstation travel require a quick digital checkout submission in the resident portal."
      ]
    },
    {
      title: "Guest & Visitor Protocols",
      icon: Users,
      rules: [
        "Male friends and immediate family members are warmly welcome in the ground-floor reception lounge and dining hall until 09:00 PM.",
        "To preserve the comfort, privacy, and hygiene of all roommates, non-resident visitors are not permitted inside private bedroom suites.",
        "Parent visits can be coordinated with the Warden for campus walkthroughs."
      ]
    },
    {
      title: "Safety, Security & Zero-Tolerance",
      icon: Ban,
      rules: [
        "Aura Residences maintains a strict zero-tolerance policy regarding smoking, vaping, alcohol consumption, or illicit substances on premises.",
        "Tampering with smoke detectors, CCTV hardware, or fire safety equipment results in immediate termination of stay.",
        "Residents are responsible for locking their digital wardrobe safes; management provides individual keycards."
      ]
    },
    {
      title: "Dining Etiquette & Hygiene",
      icon: Sparkles,
      rules: [
        "All 4 chef meals are served fresh in the dining hall during scheduled buffet hours.",
        "Food items are not permitted inside bedroom suites to maintain highest standards of pest control and cleanliness.",
        "Self-service water dispensers with RO UV filtration are available on every residential floor."
      ]
    },
    {
      title: "Notice Period & Security Deposit Refund",
      icon: ShieldCheck,
      rules: [
        "A standard 30-day written notice prior to checkout is required to facilitate smooth deposit refund.",
        "A room inventory inspection is conducted on checkout day in the presence of the resident.",
        "100% of the refundable security deposit is electronically credited to your verified bank account within 24 business hours."
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Community Guidelines
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            House Rules & Code of Living
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Our guidelines ensure an environment where ambitious scholars and professionals thrive with dignity, security, and undisturbed focus.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ruleCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="luxury-card p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="p-2.5 rounded-xl bg-[#202530] text-[#E5C378]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {cat.title}
                  </h3>
                </div>

                <ul className="space-y-2.5 text-xs text-gray-300">
                  {cat.rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
