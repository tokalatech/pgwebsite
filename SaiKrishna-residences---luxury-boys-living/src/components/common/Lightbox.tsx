import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const Lightbox: React.FC = () => {
  const { lightboxImage, closeLightbox, gallery, openLightbox } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    if (lightboxImage) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImage, gallery]);

  if (!lightboxImage) return null;

  const currentIndex = gallery.findIndex(item => item.id === lightboxImage.id);

  const handleNext = () => {
    if (currentIndex < gallery.length - 1) {
      openLightbox(gallery[currentIndex + 1]);
    } else {
      openLightbox(gallery[0]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      openLightbox(gallery[currentIndex - 1]);
    } else {
      openLightbox(gallery[gallery.length - 1]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 animate-in fade-in duration-200">
      {/* Close Button */}
      <button
        onClick={closeLightbox}
        className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#121417] text-white transition-all focus:outline-none"
        aria-label="Close Lightbox"
        id="lightbox-close-btn"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Navigation */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 z-50 p-3 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#121417] text-white transition-all focus:outline-none"
        aria-label="Previous Image"
        id="lightbox-prev-btn"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Navigation */}
      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 z-50 p-3 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#121417] text-white transition-all focus:outline-none"
        aria-label="Next Image"
        id="lightbox-next-btn"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image & Caption Container */}
      <div className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center">
        <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 shadow-2xl bg-[#16191E] max-h-[75vh] flex items-center justify-center">
          <img
            src={lightboxImage.image_url}
            alt={lightboxImage.title}
            className="max-h-[75vh] w-auto max-w-full object-contain select-none"
          />
          {lightboxImage.tag && (
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1 rounded-full text-xs font-semibold text-[#E5C378]">
              {lightboxImage.tag}
            </div>
          )}
        </div>

        {/* Caption */}
        <div className="mt-4 text-center max-w-2xl px-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
            {lightboxImage.title}
          </h3>
          <p className="text-sm text-gray-300">
            {lightboxImage.description}
          </p>
          <p className="text-xs text-[#D4AF37] mt-2 font-mono">
            Image {currentIndex + 1} of {gallery.length} • Category: {lightboxImage.category}
          </p>
        </div>
      </div>
    </div>
  );
};
