import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR, buildWhatsAppUrl } from '../utils/formatters';
import { 
  Maximize2, 
  BedDouble, 
  Bath, 
  Wind, 
  Wifi, 
  ShieldCheck, 
  Sparkles, 
  UtensilsCrossed, 
  Calendar, 
  Check, 
  ArrowLeft, 
  Phone, 
  MessageCircle, 
  Clock, 
  Zap, 
  Shirt, 
  Dumbbell,
  BookOpen,
  Share2
} from 'lucide-react';

export const RoomDetails: React.FC = () => {
  const { rooms, selectedRoomSlug, navigateTo, openBookingModal, openVisitModal, settings, showToast } = useApp();

  // Find room by slug or default to first
  const room = rooms.find(r => r.slug === selectedRoomSlug) || rooms[0];
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!room) {
    return (
      <div className="pt-32 pb-20 text-center text-white">
        <p>Room not found.</p>
        <button onClick={() => navigateTo('rooms')} className="mt-4 text-[#D4AF37] underline">
          Back to all rooms
        </button>
      </div>
    );
  }

  const isAvailable = room.status === 'AVAILABLE' || room.status === 'PARTIALLY_AVAILABLE';

  const similarRooms = rooms.filter(r => r.id !== room.id && r.room_type === room.room_type).slice(0, 2);

  const whatsappInquiryMsg = `Hello Aura Residences! I am interested in ${room.name} (${room.room_number}) priced at ₹${room.price}/month. Is it available for move-in soon?`;
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, whatsappInquiryMsg);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${room.name} - Aura Residences`,
        text: room.short_description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Room link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigateTo('rooms')}
            className="text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-[#E5C378] flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Rooms</span>
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-[#181C23] border border-white/10 hover:border-[#D4AF37] text-gray-300 hover:text-[#E5C378] flex items-center gap-1.5 text-xs font-medium"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share Suite</span>
          </button>
        </div>

        {/* Top Two-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Multi-Photo Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Active Image */}
            <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden bg-[#16191E] border border-[#D4AF37]/30 shadow-2xl">
              <img
                src={room.images[activePhotoIdx] || room.images[0]}
                alt={room.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-black/20" />

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full backdrop-blur-md border ${
                  room.status === 'AVAILABLE'
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                    : room.status === 'PARTIALLY_AVAILABLE'
                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                    : 'bg-rose-950/80 text-rose-300 border-rose-500/40'
                }`}>
                  {room.status === 'AVAILABLE' ? '• Available Now' : room.status === 'PARTIALLY_AVAILABLE' ? '• 1 Bed Left' : '• Fully Booked'}
                </span>
              </div>

              {/* Occupancy pill */}
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-semibold text-white">
                {room.room_type} Occupancy • Floor {room.floor}
              </div>
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {room.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`relative w-24 h-18 sm:w-28 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activePhotoIdx === idx
                      ? 'border-[#D4AF37] scale-105 shadow-lg shadow-[#D4AF37]/20'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Pricing & Action Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                {room.room_number} • {room.room_type} SUITE
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {room.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Pricing Box */}
            <div className="bg-[#181C23] p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4 shadow-xl">
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider block">Monthly All-Inclusive Tariff</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-mono text-3xl font-black text-[#E5C378]">
                      {formatINR(room.price)}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">/ month</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-emerald-400 font-semibold px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30">
                    4 Chef Meals Included
                  </span>
                </div>
              </div>

              {/* Deposit policy */}
              <div className="space-y-1 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span className="text-gray-400">Security Deposit (100% Refundable):</span>
                  <span className="font-bold text-white">{formatINR(room.security_deposit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Token Advance to Reserve:</span>
                  <span className="font-bold text-[#D4AF37]">₹5,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Lock-in Period:</span>
                  <span className="text-white">Zero (30-day exit notice)</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-2">
                <button
                  disabled={!isAvailable}
                  onClick={() => openBookingModal(room.id)}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-black text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 disabled:opacity-40"
                  id="room-details-book-btn"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isAvailable ? 'Reserve This Room Online' : 'Currently Fully Booked'}</span>
                </button>

                <button
                  onClick={() => openVisitModal(room.room_type)}
                  className="w-full py-3 px-4 rounded-xl bg-[#13161C] border border-[#D4AF37]/40 text-[#E5C378] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37]/15 transition-all flex items-center justify-center gap-2"
                  id="room-details-visit-btn"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Free Property Tour</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider hover:bg-emerald-900/60 transition-all flex items-center justify-center gap-2"
                  id="room-details-whatsapp-btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Warden About This Room</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Specs & Inclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
          {/* Specifications */}
          <div className="bg-[#181C23] p-6 rounded-2xl border border-white/10 space-y-4">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Maximize2 className="w-5 h-5 text-[#D4AF37]" />
              <span>Room Specifications</span>
            </h2>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#13161C] rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block">Total Carpet Area</span>
                <span className="font-bold text-white text-sm">{room.size_sqft} sq.ft</span>
              </div>

              <div className="p-3 bg-[#13161C] rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block">Bed Setup</span>
                <span className="font-bold text-white text-sm">{room.bed_type}</span>
              </div>

              <div className="p-3 bg-[#13161C] rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block">Bathroom</span>
                <span className="font-bold text-white text-sm">{room.bathroom_type}</span>
              </div>

              <div className="p-3 bg-[#13161C] rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block">Climate Control</span>
                <span className="font-bold text-white text-sm">Split Inverter AC</span>
              </div>
            </div>

            {/* Feature Bullets */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Room Amenities & Furnishings
              </p>
              <ul className="space-y-2 text-xs text-gray-300">
                {room.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Included Services */}
          <div className="bg-[#181C23] p-6 rounded-2xl border border-white/10 space-y-4">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-[#D4AF37]" />
              <span>100% Included In Monthly Rent</span>
            </h2>

            <div className="space-y-3 text-xs text-gray-300">
              {room.included_services.map((srv, i) => (
                <div key={i} className="p-3 bg-[#13161C] rounded-xl border border-white/5 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 text-[#E5C378] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{srv}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Zero additional utility or maintenance surcharge.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Similar Rooms */}
        {similarRooms.length > 0 && (
          <div className="pt-12 border-t border-white/10 space-y-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Similar {room.room_type} Occupancy Options
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {similarRooms.map(sim => (
                <div
                  key={sim.id}
                  onClick={() => navigateTo('room-details', sim.slug)}
                  className="luxury-card p-4 rounded-2xl flex gap-4 cursor-pointer group"
                >
                  <img src={sim.images[0]} alt={sim.name} className="w-32 h-24 object-cover rounded-xl shrink-0" />
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#D4AF37] font-semibold uppercase">{sim.room_number}</span>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-[#E5C378] transition-colors">{sim.name}</h3>
                    <p className="font-mono text-sm font-bold text-[#E5C378]">{formatINR(sim.price)} <span className="text-xs text-gray-400 font-normal">/ mo</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
