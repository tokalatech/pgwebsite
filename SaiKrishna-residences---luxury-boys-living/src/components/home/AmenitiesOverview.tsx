import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AmenityCategory } from '../../types';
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
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const AmenitiesOverview: React.FC = () => {
  const { amenities, navigateTo } = useApp();
  const [activeCategory, setActiveCategory] = useState<AmenityCategory | 'ALL'>('ALL');

  const categoryTabs: { id: AmenityCategory | 'ALL'; label: string }[] = [
    { id: 'ALL', label: 'All 5-Star Amenities' },
    { id: 'COMFORT', label: 'Comfort & Rooms' },
    { id: 'CONNECTIVITY', label: 'Connectivity & Study' },
    { id: 'SECURITY', label: '3-Tier Security' },
    { id: 'DINING', label: 'Chef Dining' },
    { id: 'SERVICES', label: 'Housekeeping & Laundry' },
    { id: 'LIFESTYLE', label: 'Fitness & Recreation' }
  ];

  const filteredAmenities = activeCategory === 'ALL'
    ? amenities
    : amenities.filter(a => a.category === activeCategory);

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

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121417] border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            Hospitality Standards
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Designed for Comfort, Focus & Peace
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            From acoustic study library desks to live chef kitchens and 100% DG power backup, experience hospitality built around your ambition.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#121417] font-bold shadow-lg shadow-[#D4AF37]/20'
                    : 'bg-[#181C23] text-gray-300 border border-white/10 hover:border-white/20 hover:text-white'
                }`}
                id={`amenity-tab-${tab.id}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Amenities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAmenities.map((amenity) => {
            const Icon = getIcon(amenity.icon_name);
            return (
              <div
                key={amenity.id}
                className="luxury-card p-6 rounded-2xl flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#202530] border border-[#D4AF37]/25 flex items-center justify-center text-[#E5C378] group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block mb-1">
                      {amenity.category.replace('_', ' ')}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#E5C378] transition-colors">
                      {amenity.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>

                  {amenity.details && (
                    <ul className="pt-2 space-y-1.5 border-t border-white/5 text-[11px] text-gray-300">
                      {amenity.details.slice(0, 3).map((det, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
                          <span>{det}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore all amenities CTA */}
        <div className="text-center pt-12">
          <button
            onClick={() => navigateTo('amenities')}
            className="px-6 py-3 rounded-xl border border-[#D4AF37]/40 bg-[#181C23] text-[#E5C378] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/15 transition-all inline-flex items-center gap-2"
          >
            <span>Explore Complete Amenities Catalogue & Timings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
