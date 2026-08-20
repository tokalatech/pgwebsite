import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GalleryCategory } from '../types';
import { Maximize2, Sparkles, Camera } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const { gallery, openLightbox, openVisitModal } = useApp();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: 'ALL', label: 'All Photos' },
    { id: 'ROOMS', label: 'Suites & Interiors' },
    { id: 'DINING', label: 'Chef Dining Hall' },
    { id: 'STUDY', label: 'Study Library' },
    { id: 'WELLNESS', label: 'Gym & Fitness' },
    { id: 'EXTERIOR', label: 'Rooftop & Facade' }
  ];

  const filtered = activeCategory === 'ALL'
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Visual Experience
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Property Photo Gallery
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            A high-definition tour of our living rooms, gourmet live dining facility, acoustic co-working study library, and fitness center.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#D4AF37] text-[#121417] font-bold shadow-lg shadow-[#D4AF37]/20'
                  : 'bg-[#181C23] text-gray-300 border border-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-[#D4AF37]/20 bg-[#16191E] shadow-xl"
            >
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              {item.tag && (
                <div className="absolute top-3.5 left-3.5 bg-black/70 backdrop-blur-md border border-[#D4AF37]/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#E5C378]">
                  {item.tag}
                </div>
              )}

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <p className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-wider">
                  {item.category.replace('_', ' ')}
                </p>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-[#E5C378] transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <p className="text-xs text-gray-400 mb-3">Want to see the real property with your own eyes?</p>
          <button
            onClick={() => openVisitModal()}
            className="px-8 py-3.5 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-xl"
          >
            Schedule In-Person Walkthrough
          </button>
        </div>
      </div>
    </div>
  );
};
