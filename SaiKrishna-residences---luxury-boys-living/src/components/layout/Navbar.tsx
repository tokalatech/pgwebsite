import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ShieldCheck, 
  Calendar, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/formatters';

export const Navbar: React.FC = () => {
  const { currentPage, navigateTo, openBookingModal, openVisitModal, settings, isAdminLoggedIn } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' as const },
    { name: 'About', id: 'about' as const },
    { name: 'Rooms', id: 'rooms' as const },
    { name: 'Amenities', id: 'amenities' as const },
    { name: 'Gallery', id: 'gallery' as const },
    { name: 'Location', id: 'location' as const },
    { name: 'Pricing', id: 'pricing' as const },
    { name: 'Contact', id: 'contact' as const }
  ];

  const handleNavClick = (pageId: typeof navLinks[number]['id']) => {
    navigateTo(pageId);
    setIsMobileMenuOpen(false);
  };

  const whatsappMsg = "Hello Aura Residences! I would like to inquire about luxury room availability and rates.";
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, whatsappMsg);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#121417]/95 backdrop-blur-md border-b border-[#D4AF37]/20 shadow-2xl py-3.5'
            : 'bg-gradient-to-b from-[#121417]/90 via-[#121417]/60 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <button 
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 text-left group focus:outline-none"
              id="brand-logo-btn"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6D1F] p-0.5 shadow-lg flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-[#16191E] rounded-[6px] flex items-center justify-center">
                  <span className="font-display text-xl font-bold text-[#E5C378]">A</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#E5C378] transition-colors">
                    Sai Krishna
                  </span>
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#D4AF37] border border-[#D4AF37]/30 px-1.5 py-0.5 rounded">
                    LUXURY PG
                  </span>
                </div>
                <p className="text-[11px] text-[#A6ADB8] tracking-wider uppercase font-medium -mt-0.5 hidden sm:block">
                  Serviced Residences
                </p>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-3.5 py-2 text-sm font-medium tracking-wide transition-all rounded-md relative ${
                      isActive
                        ? 'text-[#E5C378] font-semibold'
                        : 'text-[#D1D5DB] hover:text-white hover:bg-white/5'
                    }`}
                    id={`nav-link-${link.id}`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#E5C378] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Header Actions */}
            <div className="hidden sm:flex items-center gap-3">
              {/* WhatsApp Quick Chat */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/50 hover:border-emerald-400/50 transition-all flex items-center gap-2 text-xs font-medium"
                title="Chat with Warden on WhatsApp"
                id="header-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>

              {/* Schedule Visit Button */}
              <button
                onClick={() => openVisitModal()}
                className="px-3.5 py-2 rounded-lg border border-[#D4AF37]/40 bg-[#1F242C]/80 text-[#E5C378] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5"
                id="header-schedule-visit-btn"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Visit Property</span>
              </button>

              {/* Book Room CTA */}
              <button
                onClick={() => openBookingModal()}
                className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#D4AF37]/20 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5"
                id="header-book-stay-btn"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book Your Stay</span>
              </button>

              {/* Admin Portal Shortcut */}
              <button
                onClick={() => navigateTo('admin')}
                className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1 ${
                  currentPage === 'admin' || isAdminLoggedIn
                    ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#E5C378]'
                    : 'border-white/10 text-gray-400 hover:text-white hover:border-white/25'
                }`}
                title="Admin Dashboard Portal"
                id="header-admin-portal-btn"
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden 2xl:inline text-[11px]">Portal</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => openBookingModal()}
                className="px-3 py-1.5 rounded bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase sm:hidden"
                id="mobile-header-book-btn"
              >
                Book
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-lg border border-white/15 text-white hover:bg-white/10 focus:outline-none"
                aria-label="Toggle navigation menu"
                id="mobile-menu-toggle-btn"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-[65px] left-0 right-0 bg-[#16191F] border-b border-[#D4AF37]/30 shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      isActive
                        ? 'bg-[#D4AF37]/15 text-[#E5C378] font-semibold border-l-4 border-[#D4AF37]'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                    id={`mobile-nav-${link.id}`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-gray-500" />
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openBookingModal();
                }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                id="mobile-drawer-book-btn"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book Your Room</span>
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openVisitModal();
                }}
                className="w-full py-3 rounded-lg border border-[#D4AF37]/40 bg-[#1A1F26] text-[#E5C378] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                id="mobile-drawer-visit-btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule a Property Visit</span>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('admin');
                  }}
                  className="py-2.5 px-3 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>Admin Portal</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
