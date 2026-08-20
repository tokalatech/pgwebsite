import React from 'react';
import { useApp } from '../../context/AppContext';
import { Room } from '../../types';
import { formatINR } from '../../utils/formatters';
import { 
  Maximize2, 
  BedDouble, 
  Bath, 
  Wind, 
  Wifi, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Calendar,
  UtensilsCrossed
} from 'lucide-react';

export const FeaturedRooms: React.FC = () => {
  const { rooms, navigateTo, openBookingModal, openVisitModal } = useApp();

  const featuredRooms = rooms.filter(r => r.is_featured).slice(0, 3);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F1115] border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Suites & Accommodations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
              Curated Luxury Living Spaces
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
              All suites include 4-time chef meals, high-speed fiber internet, daily housekeeping, and full DG power backup.
            </p>
          </div>

          <button
            onClick={() => navigateTo('rooms')}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#161920] text-[#E5C378] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/15 transition-all flex items-center gap-2 group"
            id="view-all-rooms-btn"
          >
            <span>View All {rooms.length} Suites</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredRooms.map((room) => {
            const isAvailable = room.status === 'AVAILABLE' || room.status === 'PARTIALLY_AVAILABLE';

            return (
              <div
                key={room.id}
                className="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                {/* Photo & Badges */}
                <div className="relative h-64 overflow-hidden bg-[#16191E]">
                  <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-black/30" />

                  {/* Status Badge */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full backdrop-blur-md border ${
                      room.status === 'AVAILABLE'
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                        : room.status === 'PARTIALLY_AVAILABLE'
                        ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                        : 'bg-rose-950/80 text-rose-300 border-rose-500/40'
                    }`}>
                      {room.status === 'AVAILABLE' ? '• Available Now' : room.status === 'PARTIALLY_AVAILABLE' ? '• 1 Bed Left' : '• Fully Booked'}
                    </span>
                  </div>

                  {/* Room Type Tag */}
                  <div className="absolute top-3.5 right-3.5 bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white">
                    {room.room_type} Occupancy
                  </div>

                  {/* Price Tag Overlay on Bottom Image */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] text-gray-300 uppercase tracking-wider block">All-Inclusive Rent</span>
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-2xl font-black text-[#E5C378]">
                          {formatINR(room.price)}
                        </span>
                        <span className="text-xs text-gray-400 font-normal">/ mo</span>
                        {room.original_price && (
                          <span className="text-xs text-gray-500 line-through">
                            {formatINR(room.original_price)}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
                      4 Meals Included
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div>
                      <p className="text-[11px] text-[#D4AF37] font-semibold uppercase tracking-wider">{room.room_number}</p>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#E5C378] transition-colors">
                        {room.name}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {room.short_description}
                    </p>

                    {/* Quick Spec Pills */}
                    <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-gray-300">
                      <div className="flex items-center gap-1.5 bg-[#14171D] p-2 rounded-lg border border-white/5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{room.size_sqft} sq.ft</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#14171D] p-2 rounded-lg border border-white/5 truncate">
                        <BedDouble className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span className="truncate">{room.bed_type}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#14171D] p-2 rounded-lg border border-white/5 truncate">
                        <Bath className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span className="truncate">Ensuite Bath</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#14171D] p-2 rounded-lg border border-white/5">
                        <Wind className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Split AC & Wi-Fi</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                    <button
                      onClick={() => navigateTo('room-details', room.slug)}
                      className="flex-1 py-2.5 px-3 rounded-xl border border-white/15 hover:border-[#D4AF37] text-white hover:text-[#E5C378] text-xs font-semibold uppercase tracking-wider transition-colors text-center"
                      id={`view-details-${room.slug}`}
                    >
                      View Details
                    </button>

                    <button
                      disabled={!isAvailable}
                      onClick={() => openBookingModal(room.id)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] text-xs font-black uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow disabled:opacity-40 disabled:cursor-not-allowed text-center flex items-center justify-center gap-1"
                      id={`book-now-${room.slug}`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAvailable ? 'Book Room' : 'Waitlist'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
