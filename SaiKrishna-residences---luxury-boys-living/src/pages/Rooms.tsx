import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Room, RoomType, RoomStatus } from '../types';
import { formatINR } from '../utils/formatters';
import { 
  Search, 
  Filter, 
  Maximize2, 
  BedDouble, 
  Bath, 
  Wind, 
  Wifi, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  SlidersHorizontal,
  LayoutGrid,
  List,
  Calendar
} from 'lucide-react';

export const Rooms: React.FC = () => {
  const { rooms, navigateTo, openBookingModal, openVisitModal } = useApp();

  // Filters State
  const [occupancyFilter, setOccupancyFilter] = useState<RoomType | 'ALL'>('ALL');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [balconyOnly, setBalconyOnly] = useState(false);
  const [maxBudget, setMaxBudget] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<'POPULAR' | 'PRICE_ASC' | 'PRICE_DESC'>('POPULAR');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter logic
  let filtered = rooms.filter(room => {
    if (occupancyFilter !== 'ALL' && room.room_type !== occupancyFilter) return false;
    if (availabilityOnly && (room.status === 'FULL' || room.status === 'MAINTENANCE')) return false;
    if (balconyOnly && !room.has_balcony) return false;
    if (room.price > maxBudget) return false;
    return true;
  });

  // Sort logic
  if (sortBy === 'PRICE_ASC') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'PRICE_DESC') {
    filtered.sort((a, b) => b.price - a.price);
  } else {
    // Default featured first
    filtered.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
  }

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Furnished Serviced Suites
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Discover Your Ideal Living Space
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Compare all single, double, and triple occupancy suites. Every reservation includes 4-time chef meals, 300 Mbps Wi-Fi, laundry, and daily housekeeping.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#181C23] p-5 sm:p-6 rounded-2xl border border-white/10 space-y-5 shadow-xl">
          {/* Top Row: Occupancy Tabs & View Mode */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {[
                { id: 'ALL', label: 'All Suites' },
                { id: 'SINGLE', label: 'Single Occupancy' },
                { id: 'DOUBLE', label: 'Double Sharing' },
                { id: 'TRIPLE', label: 'Triple Sharing' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setOccupancyFilter(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                    occupancyFilter === tab.id
                      ? 'bg-[#D4AF37] text-[#121417] font-bold shadow-lg shadow-[#D4AF37]/20'
                      : 'bg-[#13161C] text-gray-300 border border-white/10 hover:text-white'
                  }`}
                  id={`room-tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 self-end md:self-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#13161C] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="POPULAR">Sort: Most Popular</option>
                <option value="PRICE_ASC">Price: Low to High</option>
                <option value="PRICE_DESC">Price: High to Low</option>
              </select>

              <div className="flex items-center bg-[#13161C] border border-white/10 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-[#D4AF37] text-[#121417]' : 'text-gray-400 hover:text-white'}`}
                  aria-label="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-[#D4AF37] text-[#121417]' : 'text-gray-400 hover:text-white'}`}
                  aria-label="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Filters: Budget Slider & Checkboxes */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-xs">
            {/* Budget Range */}
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-gray-400">Max Budget:</span>
                <span className="font-bold text-[#E5C378] font-mono">{formatINR(maxBudget)} / mo</span>
              </div>
              <input
                type="range"
                min="10000"
                max="30000"
                step="1000"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            {/* Checkbox Options */}
            <div className="flex items-center gap-6 sm:col-span-2 justify-start sm:justify-end">
              <label className="flex items-center gap-2 cursor-pointer text-gray-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={availabilityOnly}
                  onChange={(e) => setAvailabilityOnly(e.target.checked)}
                  className="rounded border-white/20 bg-[#13161C] accent-[#D4AF37] w-4 h-4"
                />
                <span>Available / Move-in Ready Only</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-gray-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={balconyOnly}
                  onChange={(e) => setBalconyOnly(e.target.checked)}
                  className="rounded border-white/20 bg-[#13161C] accent-[#D4AF37] w-4 h-4"
                />
                <span>Private Balcony</span>
              </label>
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center text-xs text-gray-400">
          <p>Showing <strong className="text-white">{filtered.length}</strong> living options matching your criteria</p>
        </div>

        {/* Rooms Display */}
        {filtered.length === 0 ? (
          <div className="p-12 text-center bg-[#181C23] rounded-2xl border border-white/10 space-y-4">
            <p className="text-gray-400 text-sm">No suites match your specific filter criteria.</p>
            <button
              onClick={() => {
                setOccupancyFilter('ALL');
                setAvailabilityOnly(false);
                setBalconyOnly(false);
                setMaxBudget(30000);
              }}
              className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((room) => {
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
                        {room.status === 'AVAILABLE' ? '• Available' : room.status === 'PARTIALLY_AVAILABLE' ? '• 1 Bed Left' : '• Fully Booked'}
                      </span>
                    </div>

                    <div className="absolute top-3.5 right-3.5 bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white">
                      {room.room_type} Occupancy
                    </div>

                    {/* Price Overlay */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] text-gray-300 uppercase tracking-wider block">Monthly All-Inclusive</span>
                        <span className="font-mono text-2xl font-black text-[#E5C378]">
                          {formatINR(room.price)}
                        </span>
                        <span className="text-xs text-gray-400 font-normal"> / mo</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30">
                        4 Meals Incl.
                      </span>
                    </div>
                  </div>

                  {/* Body */}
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

                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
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
                          <span>AC & Wi-Fi</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                      <button
                        onClick={() => navigateTo('room-details', room.slug)}
                        className="flex-1 py-2.5 px-3 rounded-xl border border-white/15 hover:border-[#D4AF37] text-white hover:text-[#E5C378] text-xs font-semibold uppercase tracking-wider transition-colors text-center"
                      >
                        View Details
                      </button>

                      <button
                        disabled={!isAvailable}
                        onClick={() => openBookingModal(room.id)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] text-xs font-black uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow disabled:opacity-40 disabled:cursor-not-allowed text-center flex items-center justify-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isAvailable ? 'Book Stay' : 'Waitlist'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="space-y-4">
            {filtered.map((room) => {
              const isAvailable = room.status === 'AVAILABLE' || room.status === 'PARTIALLY_AVAILABLE';
              return (
                <div
                  key={room.id}
                  className="luxury-card rounded-2xl overflow-hidden p-4 sm:p-6 flex flex-col md:flex-row gap-6 items-center justify-between"
                >
                  <div className="w-full md:w-56 h-44 rounded-xl overflow-hidden bg-[#16191E] shrink-0 relative">
                    <img
                      src={room.images[0]}
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black/80 text-[#E5C378]">
                        {room.room_type}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-2 text-left w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#D4AF37] font-semibold">{room.room_number}</span>
                      <span className="text-[10px] text-gray-500">• Floor {room.floor}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {room.name}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {room.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-gray-300">
                      <span>• {room.size_sqft} sq.ft</span>
                      <span>• {room.bed_type}</span>
                      <span>• {room.has_balcony ? 'Private Balcony' : 'Large Window'}</span>
                      <span>• Inverter AC</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/10 gap-4">
                    <div className="text-right">
                      <span className="font-mono text-2xl font-bold text-[#E5C378]">{formatINR(room.price)}</span>
                      <p className="text-[10px] text-gray-400">Per Month (4 Meals Included)</p>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <button
                        onClick={() => navigateTo('room-details', room.slug)}
                        className="py-2.5 px-4 rounded-xl border border-white/15 text-white hover:border-[#D4AF37] text-xs font-semibold uppercase"
                      >
                        Details
                      </button>
                      <button
                        disabled={!isAvailable}
                        onClick={() => openBookingModal(room.id)}
                        className="py-2.5 px-4 rounded-xl bg-[#D4AF37] text-[#121417] text-xs font-bold uppercase hover:brightness-110 shadow disabled:opacity-40"
                      >
                        {isAvailable ? 'Book Room' : 'Full'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
