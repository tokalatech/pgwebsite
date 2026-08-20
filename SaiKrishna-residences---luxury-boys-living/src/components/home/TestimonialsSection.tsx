import React from 'react';
import { useApp } from '../../context/AppContext';
import { Star, CheckCircle2, Quote, Award } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F1115] border-b border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E5C378] text-xs font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>4.9 / 5.0 Rating from 180+ Residents</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Words From Our Residents
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Hear directly from tech professionals and university scholars who call Aura Residences their sanctuary.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="luxury-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative group"
            >
              <Quote className="w-8 h-8 text-[#D4AF37]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                {/* Star rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < test.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-600'
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-white ml-1.5">5.0 / 5.0</span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                  "{test.review}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatar_url}
                    alt={test.author_name}
                    className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]/40"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-white">{test.author_name}</p>
                      {test.is_verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" title="Verified Resident" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#E5C378]">{test.role} • {test.college_or_company}</p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] text-gray-400 block">{test.room_type}</span>
                  <span className="text-[9px] text-[#D4AF37] font-semibold">{test.stay_duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
