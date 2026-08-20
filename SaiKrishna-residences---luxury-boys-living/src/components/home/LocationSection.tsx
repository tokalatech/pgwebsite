import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MapPin, 
  Navigation, 
  GraduationCap, 
  Briefcase, 
  Train, 
  ShoppingBag, 
  Hospital, 
  ExternalLink,
  Calendar,
  Sparkles
} from 'lucide-react';

export const LocationSection: React.FC = () => {
  const { settings, openVisitModal, navigateTo } = useApp();

  const getLandmarkIcon = (type: string) => {
    switch (type) {
      case 'COLLEGE': return GraduationCap;
      case 'IT_PARK': return Briefcase;
      case 'METRO': return Train;
      case 'MALL': return ShoppingBag;
      case 'HOSPITAL': return Hospital;
      default: return MapPin;
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121417] border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
            Prime Bengaluru Location
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            At the Heart of Reva University
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            {settings.address_line1}, {settings.address_line2}, {settings.city} • Steps away from premier tech hubs, universities, metro, and fine dining.
          </p>
        </div>

        {/* Two-Column Grid: Map + Commute Proximity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Map Container */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-96 rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl bg-[#16191E]">
              <iframe
                title="Sai Krishna Residences Location"
                src={settings.google_maps_embed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-120"
              />
              
              {/* Floating Address Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#14171E]/95 backdrop-blur-md border border-[#D4AF37]/30 p-3.5 rounded-xl shadow-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37] text-[#121417] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Sai Krishna Residences Main Campus</p>
                    <p className="text-[10px] text-gray-400">near Reva University</p>
                  </div>
                </div>

                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 shrink-0"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Navigate</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => openVisitModal()}
                className="flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow"
                id="location-schedule-visit-btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule In-Person Property Visit</span>
              </button>

              <button
                onClick={() => navigateTo('location')}
                className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <span>Full Neighborhood Guide</span>
              </button>
            </div>
          </div>

          {/* Right: Commute Distances Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#181C23] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Commute Matrix & Nearby Landmarks
                </p>
                <span className="text-[10px] text-emerald-400 font-medium px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
                  Prime Tech Hub
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {settings.nearby_landmarks.map((lm, idx) => {
                  const Icon = getLandmarkIcon(lm.type);
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#14171D] border border-white/5 flex items-start gap-2.5 hover:border-[#D4AF37]/30 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-[#202530] text-[#E5C378] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{lm.name}</p>
                        <p className="text-[11px] text-[#D4AF37] font-medium mt-0.5">{lm.distance}</p>
                        <span className="text-[9px] text-gray-500 uppercase tracking-widest block mt-0.5">{lm.type.replace('_', ' ')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Transit Note */}
              <div className="pt-2 border-t border-white/5 text-[11px] text-gray-400 flex items-center justify-between">
                <span>Quick BMTC AC Volvo & Metro Shuttle connectivity right outside the gate.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
