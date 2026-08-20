import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RoomType } from '../../types';
import { 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Wifi, 
  Utensils, 
  Search, 
  CheckCircle2, 
  Flame,
  ChevronDown
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { navigateTo, openBookingModal, openVisitModal, rooms } = useApp();
  const [selectedType, setSelectedType] = useState<RoomType | 'ALL'>('ALL');
  const [targetMoveDate, setTargetMoveDate] = useState('');

  const availableRoomsCount = rooms.filter(r => r.status === 'AVAILABLE' || r.status === 'PARTIALLY_AVAILABLE').length;

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('rooms');
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0F1115]">
      {/* Background Image with Dark Vignette & Gold Hue */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=85"
          alt="Sai Residences Luxury Living Suite"
          className="w-full h-full object-cover object-center scale-105 filter brightness-40 contrast-110"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/70 to-[#121417]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-black/60" />
      </div>

      {/* Decorative Gold Border Lines */}
      <div className="absolute top-24 left-8 right-8 bottom-12 border border-[#D4AF37]/15 rounded-3xl pointer-events-none hidden md:block" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#181C23]/90 border border-[#D4AF37]/40 backdrop-blur-md shadow-xl animate-in fade-in slide-in-from-top duration-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E5C378]">
            Admissions Open for 2026-27 • {availableRoomsCount} Luxury Suites Left
          </span>
        </div>

        {/* Cinematic Headline */}
        <div className="space-y-3">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
            Premium Serviced Residences for Men
          </h2>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
            A HOME <br className="hidden sm:inline" />
            <span className="gold-gradient-text">AWAY FROM HOME</span>
          </h1>
          <p className="text-sm sm:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed pt-2">
            Boutique furnished suites crafted exclusively for ambitious students & tech professionals in Koramangala. 
            Enjoy 4-time chef meals, 300 Mbps Wi-Fi, and 24/7 hospitality.
          </p>
        </div>

        {/* Feature Highlights Pill */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-gray-300">
          <span className="flex items-center gap-1.5 text-white">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> Fully Furnished
          </span>
          <span className="text-gray-600 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-white">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> 3-Tier Security
          </span>
          <span className="text-gray-600 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-white">
            <Utensils className="w-4 h-4 text-[#D4AF37]" /> 4-Time Chef Meals
          </span>
          <span className="text-gray-600 hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5 text-white">
            <Wifi className="w-4 h-4 text-[#D4AF37]" /> 300 Mbps Wi-Fi
          </span>
        </div>

        {/* Hero Primary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => navigateTo('rooms')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-extrabold text-sm tracking-wider uppercase shadow-2xl shadow-[#D4AF37]/30 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 group"
            id="hero-explore-rooms-btn"
          >
            <span>Explore Rooms & Rates</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => openVisitModal()}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#161920]/90 border border-[#D4AF37]/40 text-[#E5C378] font-bold text-sm tracking-wider uppercase backdrop-blur-md hover:bg-[#D4AF37]/15 hover:border-[#D4AF37] active:scale-95 transition-all flex items-center justify-center gap-2"
            id="hero-book-visit-btn"
          >
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>Schedule Property Visit</span>
          </button>
        </div>

        {/* Floating Quick Availability Search Bar */}
        <div className="pt-6 max-w-3xl mx-auto">
          <form
            onSubmit={handleQuickSearch}
            className="bg-[#181C23]/95 backdrop-blur-lg border border-[#D4AF37]/30 p-3 sm:p-4 rounded-2xl shadow-2xl grid grid-cols-1 sm:grid-cols-4 gap-3 text-left"
          >
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">
                Occupancy
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="w-full bg-[#121417] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="ALL">All Room Types</option>
                <option value="SINGLE">Single Luxury Suite</option>
                <option value="DOUBLE">Twin Sharing</option>
                <option value="TRIPLE">Triple Sharing</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">
                Move-In Month
              </label>
              <select
                value={targetMoveDate}
                onChange={(e) => setTargetMoveDate(e.target.value)}
                className="w-full bg-[#121417] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="">Immediate / Any</option>
                <option value="Aug 2026">August 2026</option>
                <option value="Sep 2026">September 2026</option>
                <option value="Oct 2026">October 2026</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">
                Preferred Budget
              </label>
              <select
                className="w-full bg-[#121417] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">Any Budget</option>
                <option value="10-15k">₹10,000 – ₹15,000 / mo</option>
                <option value="15-20k">₹15,000 – ₹20,000 / mo</option>
                <option value="20k+">₹20,000+ (Private Suites)</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow"
                id="hero-quick-search-btn"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Find Rooms</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
