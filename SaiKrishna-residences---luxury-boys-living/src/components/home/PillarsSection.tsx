import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  ShieldCheck, 
  Utensils, 
  Wifi, 
  Users, 
  Award, 
  Sparkles, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export const PillarsSection: React.FC = () => {
  const { navigateTo } = useApp();

  const pillars = [
    {
      icon: Utensils,
      title: "Executive Chef Dining",
      description: "4 daily fresh meals prepared in our FSSAI-certified live kitchen. Wholesome North & South Indian regional cuisines with weekend specials.",
      badge: "4 Meals Daily Included"
    },
    {
      icon: Wifi,
      title: "Zero-Latency Work & Study",
      description: "Dual enterprise fiber optic connections with 300 Mbps bandwidth, UPS backup, and a 24/7 silent acoustic study library.",
      badge: "Remote-Work Ready"
    },
    {
      icon: ShieldCheck,
      title: "3-Tier Biometric Security",
      description: "Smart RFID locks, biometric check-in, 64+ HD AI surveillance cameras, full-time licensed guards, and dedicated emergency protocols.",
      badge: "24/7 Guarded"
    },
    {
      icon: Sparkles,
      title: "Boutique Housekeeping",
      description: "Daily professional room sanitization, bathroom deep cleaning with Diversey chemicals, and bi-weekly laundry with steam ironing.",
      badge: "Hotel Standards"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121417] border-b border-[#D4AF37]/10 relative">
      <div className="max-w-7xl mx-auto">
        {/* Story Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-white/10">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              A Place to Live. A Place to Grow.
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Designed for the modern gentleman's lifestyle.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
            <p>
              Sai Krishna Residences was conceived with a singular philosophy: student and young professional living should never compromise on peace, privacy, hygiene, or prestige.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm">
              We combine the warmth and care of home with the stringent operational standards of a five-star serviced boutique hotel. From ergonomic posture study chairs to freshly brewed morning filter coffee, every detail is engineered for your success.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigateTo('about')}
                className="text-xs font-bold uppercase tracking-wider text-[#E5C378] hover:text-white flex items-center gap-1.5 group"
              >
                <span>Read Full Property Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12 border-b border-white/10 text-center">
          <div className="space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#E5C378]">50+</p>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Luxury Rooms</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#E5C378]">180+</p>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Satisfied Residents</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#E5C378]">4.9★</p>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Average Rating</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#E5C378]">100%</p>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Power & Wi-Fi Uptime</p>
          </div>
        </div>

        {/* 4 Core Luxury Pillars Grid */}
        <div className="pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Uncompromising Standards
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Why Discerning Residents Choose Sai Krishna
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="luxury-card p-6 rounded-2xl relative flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#222834] border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378] group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/20 inline-block">
                        {pillar.badge}
                      </span>
                      <h4 className="font-display text-lg font-bold text-white group-hover:text-[#E5C378] transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
