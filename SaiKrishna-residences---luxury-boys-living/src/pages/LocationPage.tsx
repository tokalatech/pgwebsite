import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  MapPin, 
  Navigation, 
  GraduationCap, 
  Briefcase, 
  Train, 
  ShoppingBag, 
  Hospital, 
  Bus, 
  Calendar, 
  CheckCircle2,
  ExternalLink,
  Car
} from 'lucide-react';

export const LocationPage: React.FC = () => {
  const { settings, openVisitModal } = useApp();

  const landmarkCategories = [
    {
      title: "Major Tech Hubs & IT Parks",
      icon: Briefcase,
      items: [
        { name: "Sony World Signal / Tech Junction", distance: "400 meters • 4 mins walk" },
        { name: "Embassy GolfLinks (EGL) Tech Park", distance: "2.8 km • 8 mins drive" },
        { name: "EcoSpace & RMZ Ecoworld (Outer Ring Road)", distance: "5.5 km • 14 mins drive" },
        { name: "Electronic City Phase 1 via Flyover", distance: "12 km • 20 mins via Expressway" },
        { name: "Bagmane Tech Park (CV Raman Nagar)", distance: "6.8 km • 18 mins drive" }
      ]
    },
    {
      title: "Colleges & Universities",
      icon: GraduationCap,
      items: [
        { name: "Christ University (Main Campus Hosur Rd)", distance: "2.2 km • 6 mins drive" },
        { name: "St. John's Medical College & Hospital", distance: "1.2 km • 4 mins drive" },
        { name: "NMIMS Bangalore Koramangala", distance: "1.4 km • 4 mins drive" },
        { name: "IIIT Bangalore (Electronics City)", distance: "12 km • Direct AC BMTC Bus" },
        { name: "National Institute of Fashion Tech (NIFT)", distance: "3.1 km • 8 mins drive" }
      ]
    },
    {
      title: "Transit & Metro Connectivity",
      icon: Train,
      items: [
        { name: "Koramangala 80 Feet Road BMTC Bus Stop", distance: "50 meters • 1 min walk" },
        { name: "Rashtriya Vidyalaya Road Green Line Metro", distance: "4.8 km • 12 mins" },
        { name: "Indiranagar 100 Feet Road / Purple Line Metro", distance: "5.2 km • 14 mins" },
        { name: "Krantivira Sangolli Rayanna (SBC) Railway Station", distance: "8.5 km • 22 mins" },
        { name: "Kempegowda International Airport (BLR)", distance: "38 km • KIA-7 Direct AC Airport Shuttle" }
      ]
    },
    {
      title: "Lifestyle, Dining & Healthcare",
      icon: ShoppingBag,
      items: [
        { name: "Nexus Mall Koramangala (Forum)", distance: "1.5 km • 5 mins" },
        { name: "100+ Cafes & Restaurants (Third Wave, Starbucks)", distance: "Within 200m radius" },
        { name: "St. John's Multispeciality Hospital", distance: "1.2 km • 24/7 Emergency" },
        { name: "Apollo Clinic & Manipal Koramangala", distance: "800 meters • 3 mins" }
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Strategic Bengaluru Hub
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Prime Koramangala Location
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Located in Koramangala 4th Block along 80 Feet Road. Walk to cafes, gymnasiums, supermarkets, and express bus stations.
          </p>
        </div>

        {/* Map & Key Address Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl h-[420px] bg-[#16191E] relative">
            <iframe
              title="Aura Residences Full Map"
              src={settings.google_maps_embed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-120"
            />
          </div>

          <div className="lg:col-span-4 bg-[#181C23] p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <MapPin className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Exact Campus Coordinates</span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white">Aura Residences</h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  {settings.address_line1}, {settings.address_line2}, {settings.city} - {settings.pincode}
                </p>
              </div>

              <div className="space-y-2 text-xs text-gray-400 pt-2 border-t border-white/10">
                <p><strong className="text-white">Phone:</strong> {settings.phone}</p>
                <p><strong className="text-white">WhatsApp:</strong> {settings.whatsapp}</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>

              <button
                onClick={() => openVisitModal()}
                className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Schedule Property Visit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Landmarks & Commute Breakdown */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Neighborhood Connectivity
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Effortless Commute to Everywhere That Matters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {landmarkCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div key={idx} className="luxury-card p-6 rounded-2xl space-y-4">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                    <div className="p-2.5 rounded-xl bg-[#202530] text-[#E5C378]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {cat.title}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-xs">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-start justify-between gap-4 p-2 rounded-lg bg-[#14171D] border border-white/5">
                        <span className="text-white font-medium">{item.name}</span>
                        <span className="text-[#D4AF37] font-semibold shrink-0">{item.distance}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
