import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AmenityCategory } from '../types';
import { 
  Wind, 
  Wifi, 
  ShieldCheck, 
  Dumbbell, 
  UtensilsCrossed, 
  Sparkles, 
  Shirt, 
  BookOpen, 
  Zap, 
  Gamepad2, 
  Droplets, 
  Car,
  CheckCircle2,
  Clock,
  Sparkle
} from 'lucide-react';

export const AmenitiesPage: React.FC = () => {
  const { amenities, openVisitModal, settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<AmenityCategory | 'ALL'>('ALL');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Wind': return Wind;
      case 'Wifi': return Wifi;
      case 'ShieldCheck': return ShieldCheck;
      case 'Dumbbell': return Dumbbell;
      case 'UtensilsCrossed': return UtensilsCrossed;
      case 'Sparkles': return Sparkles;
      case 'Shirt': return Shirt;
      case 'BookOpen': return BookOpen;
      case 'Zap': return Zap;
      case 'Gamepad2': return Gamepad2;
      case 'Droplets': return Droplets;
      case 'Car': return Car;
      default: return Sparkles;
    }
  };

  const filtered = selectedCategory === 'ALL'
    ? amenities
    : amenities.filter(a => a.category === selectedCategory);

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            5-Star Serviced Living
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Comprehensive Amenities & Services
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Every facility at Aura Residences is purpose-built to deliver hotel-grade comfort, peace of mind, and uninterrupted academic and professional focus.
          </p>
        </div>

        {/* Meal Timings Highlight Banner */}
        <div className="bg-gradient-to-r from-[#1B202A] to-[#161922] p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">In-House Executive Kitchen</p>
              <h2 className="font-display text-2xl font-bold text-white">Daily Meal Schedule</h2>
            </div>
            <span className="text-xs text-emerald-400 font-semibold px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 self-start sm:self-auto">
              FSSAI Certified • 100% Hygienic
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs">
            <div className="p-3.5 bg-[#12151B] rounded-xl border border-white/5 space-y-1">
              <span className="text-[#D4AF37] font-bold block">Breakfast & Fresh Juice</span>
              <p className="text-gray-200">{settings.mess_timings.breakfast}</p>
            </div>
            <div className="p-3.5 bg-[#12151B] rounded-xl border border-white/5 space-y-1">
              <span className="text-[#D4AF37] font-bold block">Grand Lunch Buffet</span>
              <p className="text-gray-200">{settings.mess_timings.lunch}</p>
            </div>
            <div className="p-3.5 bg-[#12151B] rounded-xl border border-white/5 space-y-1">
              <span className="text-[#D4AF37] font-bold block">Evening High Tea & Snacks</span>
              <p className="text-gray-200">{settings.mess_timings.evening_tea}</p>
            </div>
            <div className="p-3.5 bg-[#12151B] rounded-xl border border-white/5 space-y-1">
              <span className="text-[#D4AF37] font-bold block">Dinner & Weekend Special</span>
              <p className="text-gray-200">{settings.mess_timings.dinner}</p>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {[
            { id: 'ALL', label: 'All Amenities' },
            { id: 'COMFORT', label: 'Comfort & AC' },
            { id: 'CONNECTIVITY', label: 'Wi-Fi & Study' },
            { id: 'SECURITY', label: 'Biometric Security' },
            { id: 'DINING', label: 'Chef Dining' },
            { id: 'SERVICES', label: 'Cleaning & Laundry' },
            { id: 'LIFESTYLE', label: 'Gym & Recreation' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === tab.id
                  ? 'bg-[#D4AF37] text-[#121417] font-bold shadow-lg shadow-[#D4AF37]/20'
                  : 'bg-[#181C23] text-gray-300 border border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Detailed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((amenity) => {
            const Icon = getIcon(amenity.icon_name);
            return (
              <div
                key={amenity.id}
                className="luxury-card p-6 rounded-2xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#202530] border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block mb-1">
                      {amenity.category.replace('_', ' ')}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {amenity.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>

                  {amenity.details && (
                    <div className="pt-3 border-t border-white/5 space-y-1.5">
                      <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Features & Specs:</p>
                      {amenity.details.map((det, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span>{det}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visit CTA */}
        <div className="text-center pt-8">
          <button
            onClick={() => openVisitModal()}
            className="px-8 py-3.5 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-xl"
          >
            Experience Our Amenities in Person
          </button>
        </div>
      </div>
    </div>
  );
};
