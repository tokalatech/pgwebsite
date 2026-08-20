import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  ShieldCheck, 
  Utensils, 
  Award, 
  CheckCircle2, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Facebook,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/formatters';

export const Footer: React.FC = () => {
  const { settings, navigateTo, openBookingModal, openVisitModal } = useApp();

  const whatsappMsg = "Hello Sai Krishna Residences! I would like to inquire about luxury room bookings.";
  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, whatsappMsg);

  return (
    <footer className="bg-[#0D0F12] text-gray-400 pt-16 pb-24 sm:pb-16 border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-white/10 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold">4-Time Chef Meals</p>
              <p className="text-xs text-gray-400">Fresh, hygienic & unlimited</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold">3-Tier Biometric Security</p>
              <p className="text-xs text-gray-400">64+ CCTV & 24/7 Guards</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold">Zero Brokerage Fee</p>
              <p className="text-xs text-gray-400">Direct booking & fixed deposit</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C378]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold">100% Power & Wi-Fi Backup</p>
              <p className="text-xs text-gray-400">High-speed Cisco fiber</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C6D1F] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#16191E] rounded-[6px] flex items-center justify-center">
                  <span className="font-display text-lg font-bold text-[#E5C378]">A</span>
                </div>
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-wider text-white">
                  Sai Krishna RESIDENCES
                </span>
                <p className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-semibold">
                  Luxury Boys Living & Serviced Suites
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              A Home Away From Home. Setting new benchmarks in luxury student and executive boys accommodation in Bengaluru. Fully furnished private suites, chef dining, rooftop fitness, and 24/7 hospitality.
            </p>

            {/* <div className="flex items-center gap-3 pt-2">
              <a 
                href={settings.social_links.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#E5C378] flex items-center justify-center transition-colors text-gray-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={settings.social_links.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#E5C378] flex items-center justify-center transition-colors text-gray-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={settings.social_links.youtube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#E5C378] flex items-center justify-center transition-colors text-gray-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href={settings.social_links.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#E5C378] flex items-center justify-center transition-colors text-gray-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div> */}
          </div>

          {/* Quick Navigation */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-2">
              Explore Property
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-[#E5C378] transition-colors">
                  Overview
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-[#E5C378] transition-colors">
                  Our Story & Heritage
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('rooms')} className="hover:text-[#E5C378] transition-colors">
                  Rooms & Suites
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('amenities')} className="hover:text-[#E5C378] transition-colors">
                  5-Star Amenities
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('gallery')} className="hover:text-[#E5C378] transition-colors">
                  Visual Gallery
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('location')} className="hover:text-[#E5C378] transition-colors">
                  Neighborhood & Map
                </button>
              </li>
            </ul>
          </div>

          {/* Room Categories & Legal */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-2">
              Stay & Rules
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigateTo('rooms')} className="hover:text-[#E5C378] transition-colors">
                  Single Private Suites
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('rooms')} className="hover:text-[#E5C378] transition-colors">
                  Executive Dual Sharing
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('rooms')} className="hover:text-[#E5C378] transition-colors">
                  Triple Sharing Suites
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('pricing')} className="hover:text-[#E5C378] transition-colors">
                  Pricing & Inclusions
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('house-rules')} className="hover:text-[#E5C378] transition-colors">
                  House Rules & Policies
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('privacy-policy')} className="hover:text-[#E5C378] transition-colors">
                  Privacy & Data Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Location Details */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-2">
              Connect Directly
            </p>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p>
                  {settings.address_line1}, {settings.address_line2}, {settings.city} - {settings.pincode}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </div>
              {/* <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </div> */}
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-medium hover:bg-emerald-900/50"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Instant WhatsApp Connect</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Admin Link */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Sai Krishna Residences LLP. All rights reserved. Serviced living crafted for excellence.</p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigateTo('house-rules')} 
              className="hover:text-[#E5C378] transition-colors"
            >
              Resident Code
            </button>
            <span>•</span>
            <button 
              onClick={() => navigateTo('terms')} 
              className="hover:text-[#E5C378] transition-colors"
            >
              Terms of Stay
            </button>
            <span>•</span>
            <button 
              onClick={() => navigateTo('admin')} 
              className="text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
              id="footer-admin-link"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Staff / Estate Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
