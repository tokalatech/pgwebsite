import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle2, 
  Navigation,
  Calendar,
  Sparkles
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/formatters';

export const ContactPage: React.FC = () => {
  const { settings, createEnquiry, openVisitModal } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [roomType, setRoomType] = useState('ALL');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) return;

    setIsSubmitting(true);
    try {
      await createEnquiry({
        name,
        phone,
        email,
        room_type_interest: roomType,
        subject: subject || 'General Enquiry',
        message
      });
      setIsSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      // Handled in context
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappGeneralUrl = buildWhatsAppUrl(
    settings.whatsapp,
    "Hello Aura Residences! I would like to inquire about room availability and tariffs."
  );

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Get In Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Connect With Our Estate Team
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Have questions about admissions, room availability, or customized corporate stay packages? Our team is available 7 days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Cards & WhatsApp Direct */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#181C23] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
              <h3 className="font-display text-xl font-bold text-white border-b border-white/10 pb-3">
                Property Office Coordinates
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#202530] text-[#E5C378] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm">Main Campus Address</strong>
                    <p className="text-gray-300 mt-1">{settings.address_line1}, {settings.address_line2}, {settings.city} - {settings.pincode}</p>
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4AF37] hover:underline font-semibold mt-1 inline-flex items-center gap-1"
                    >
                      <Navigation className="w-3 h-3" /> Get Turn-by-Turn Directions
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-xl bg-[#202530] text-[#E5C378] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm">Direct Phone Numbers</strong>
                    <p className="text-gray-300">Office: {settings.phone}</p>
                    <p className="text-gray-400 text-[11px]">Resident Warden (24/7): {settings.alt_phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-xl bg-[#202530] text-[#E5C378] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm">Visiting & Office Hours</strong>
                    <p className="text-gray-300">{settings.office_hours}</p>
                    <p className="text-emerald-400 text-[11px]">Walk-in tours welcomed without appointment</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="pt-4 border-t border-white/10">
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-900 shadow transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Send Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#181C23] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">Send a Direct Message</span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  How Can We Assist You?
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Our admissions manager will respond with room availability and brochure within 2 hours.
                </p>
              </div>

              {isSuccess ? (
                <div className="p-8 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">Message Received!</h4>
                  <p className="text-xs text-gray-300 max-w-md mx-auto">
                    Thank you for reaching out. We have registered your enquiry and our admissions manager will contact you promptly.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-3 px-5 py-2 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Siddharth Rao"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Mobile / WhatsApp *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">Room Interest</label>
                      <select
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="ALL">Any / General Query</option>
                        <option value="SINGLE">Single Private Suite</option>
                        <option value="DOUBLE">Twin Sharing</option>
                        <option value="TRIPLE">Triple Sharing</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Move-in date query / Academic semester stay"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Message *</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your requirements, college/company, and preferred move-in timeline..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#13161C] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow disabled:opacity-50 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Transmitting...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
