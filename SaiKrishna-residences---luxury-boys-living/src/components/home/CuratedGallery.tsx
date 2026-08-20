import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GalleryCategory } from '../../types';
import { Maximize2, ArrowRight, Camera } from 'lucide-react';

export const CuratedGallery: React.FC = () => {
  const { gallery, openLightbox, navigateTo } = useApp();
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('ALL');

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: 'ALL', label: 'All Photos' },
    { id: 'ROOMS', label: 'Suites & Bath' },
    { id: 'DINING', label: 'Chef Dining' },
    { id: 'STUDY', label: 'Study Library' },
    { id: 'WELLNESS', label: 'Gym & Fitness' },
    { id: 'EXTERIOR', label: 'Terrace & Facade' }
  ];

  const filteredItems = activeFilter === 'ALL'
    ? gallery.slice(0, 6)
    : gallery.filter(item => item.category === activeFilter);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F1115] border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Visual Showcase
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              Experience the Ambiance
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-lg">
              Take a visual tour through our boutique suites, sunlit dining hall, acoustic study library, and rooftop deck.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeFilter === cat.id
                    ? 'bg-[#D4AF37] text-[#121417]'
                    : 'bg-[#181C23] text-gray-400 hover:text-white border border-white/10'
                }`}
                id={`gallery-filter-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer border border-[#D4AF37]/20 bg-[#16191E] shadow-xl"
            >
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Tag */}
              {item.tag && (
                <div className="absolute top-3.5 left-3.5 bg-black/70 backdrop-blur-md border border-[#D4AF37]/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#E5C378]">
                  {item.tag}
                </div>
              )}

              {/* Expand Icon */}
              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-[#D4AF37]" />
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <p className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-wider">
                  {item.category.replace('_', ' ')}
                </p>
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#E5C378] transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery CTA */}
        <div className="text-center pt-10">
          <button
            onClick={() => navigateTo('gallery')}
            className="px-6 py-3 rounded-xl border border-[#D4AF37]/40 bg-[#181C23] text-[#E5C378] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/15 transition-all inline-flex items-center gap-2"
          >
            <Camera className="w-4 h-4" />
            <span>View Full Visual Property Archive ({gallery.length} Photos)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
