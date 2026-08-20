import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  Utensils, 
  Users, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Compass
} from 'lucide-react';

export const About: React.FC = () => {
  const { navigateTo, openVisitModal, openBookingModal } = useApp();

  const values = [
    {
      title: "Uncompromising Hygiene",
      description: "Daily room sanitization, commercial Diversey grade disinfection, and spotless Italian marble ensuite bathrooms.",
      icon: Sparkles
    },
    {
      title: "Nutritional Integrity",
      description: "Live commercial kitchen headed by seasoned chefs serving 4 balanced, wholesome meals daily with zero reuse of cooking oils.",
      icon: Utensils
    },
    {
      title: "Unbroken Productivity",
      description: "300 Mbps redundant fiber mesh network, 100% DG generator backup, and silent 24/7 soundproof study library with ergonomic workstations.",
      icon: Clock
    },
    {
      title: "Community & Brotherhood",
      description: "A curated residence of educated engineers, founders, analysts, and students fostering lifelong networking and camaraderie.",
      icon: Users
    }
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] animate-in fade-in">
      {/* Page Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 py-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
          Our Heritage & Philosophy
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight">
          A PLACE TO LIVE. <br />
          <span className="gold-gradient-text">A PLACE TO GROW.</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Founed at Reva university, Sai Krishna Residences is engineered for modern living.
        </p>
      </div>

      <div className="max-w-7xl mx-auto space-y-20">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Elevating Student & Professional Accommodation in Bengaluru
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              When young scholars and tech professionals relocate to Bengaluru's Silicon Valley, finding an accommodation that offers serene privacy, delicious nutritious food, genuine high-speed internet, and reliable security has traditionally been an ordeal.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Sai Krishna Residences was custom-architected from the ground up to solve this. We took the finest aspects of boutique serviced hotels—soundproof acoustic walls, premium orthopaedic memory bedding, Daikin whisper-quiet ACs, daily housekeeping, and concierge support—and combined them with a community-centric residence.
            </p>
            <div className="pt-2 flex items-center gap-6">
              <div>
                <p className="font-display text-3xl font-bold text-[#E5C378]">8+ Years</p>
                <p className="text-xs text-gray-400">Hospitality Experience</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-3xl font-bold text-[#E5C378]">1,200+</p>
                <p className="text-xs text-gray-400">Alumni Residents</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-3xl font-bold text-[#E5C378]">4.9★</p>
                <p className="text-xs text-gray-400">Trust Score</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#181C23]">
              <img
                src="/images/beds1.jpeg"
                alt="Sai Krishna Residences Architecture"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#14171E]/90 backdrop-blur-md border border-white/10">
                <p className="text-xs font-bold text-white">Sai Krishna Residences Main Property</p>
                <p className="text-[11px] text-gray-300">Koramangala 4th Block, 80 Feet Road, Bengaluru</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Guiding Principles
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              The Sai Krishna Standards of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="luxury-card p-6 rounded-2xl space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#202632] border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {v.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resident Life & Perks */}
        <div className="bg-[#181C23] p-8 sm:p-12 rounded-3xl border border-white/10 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Community & Wellbeing
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              More Than Just Four Walls
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Living at Sai Krishna Residences connects you with fellows working at top tech firms like Amazon, Google, Swiggy, Goldman Sachs, and scholars at Christ University & IIIT-B. We host monthly community dinners, table tennis tournaments, and industry speaker fireside chats.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-[#13161C] border border-white/5 space-y-1">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <p className="font-bold text-white text-sm">Dedicated Resident Manager</p>
              <p className="text-xs text-gray-400">On-premise warden for instant maintenance resolution.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#13161C] border border-white/5 space-y-1">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <p className="font-bold text-white text-sm">Parental Peace of Mind</p>
              <p className="text-xs text-gray-400">Strict biometric gates, female warden support, and emergency medical tie-ups.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#13161C] border border-white/5 space-y-1">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <p className="font-bold text-white text-sm">Zero Brokerage, Zero Stress</p>
              <p className="text-xs text-gray-400">Transparent 100% refundable security deposit and no surprise utility bills.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 space-y-4">
          <h3 className="font-display text-2xl font-bold text-white">
            Experience Sai Krishna Residences Firsthand
          </h3>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => openVisitModal()}
              className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow"
            >
              Schedule Free Campus Tour
            </button>
            <button
              onClick={() => navigateTo('rooms')}
              className="px-6 py-3 rounded-xl border border-white/20 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/5"
            >
              Browse Available Rooms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
