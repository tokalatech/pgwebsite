import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RoomType, VisitType } from '../../types';
import { formatDate, buildWhatsAppUrl } from '../../utils/formatters';
import { 
  X, 
  Calendar, 
  Clock, 
  Video, 
  MapPin, 
  CheckCircle2, 
  MessageCircle, 
  User, 
  Phone, 
  Mail,
  Sparkles
} from 'lucide-react';

export const ScheduleVisitModal: React.FC = () => {
  const { isVisitModalOpen, closeVisitModal, visitPreselectedRoomType, scheduleVisit, settings } = useApp();

  const [visitorName, setVisitorName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [roomTypeInterest, setRoomTypeInterest] = useState<RoomType | 'ALL'>(
    (visitPreselectedRoomType as RoomType) || 'ALL'
  );
  
  // Date & Time
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  const [visitDate, setVisitDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [visitType, setVisitType] = useState<VisitType>('IN_PERSON');
  const [notes, setNotes] = useState('');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isVisitModalOpen) return null;

  const timeSlots = [
    '10:00 AM',
    '11:30 AM',
    '02:30 PM',
    '04:30 PM',
    '06:00 PM',
    '07:30 PM'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !phone || !email) return;

    setIsSubmitting(true);
    try {
      await scheduleVisit({
        visitor_name: visitorName,
        phone,
        email,
        room_type_interest: roomTypeInterest,
        visit_date: visitDate,
        time_slot: timeSlot,
        visit_type: visitType,
        notes
      });
      setIsSuccess(true);
    } catch (err) {
      // Handled in context
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    closeVisitModal();
  };

  const whatsappVisitMsg = `Hello Aura Residences! I have scheduled a property visit for ${formatDate(visitDate)} at ${timeSlot} (${visitType.replace('_', ' ')}). Visitor: ${visitorName} (${phone}).`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-[#16191F] border border-[#D4AF37]/30 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl text-[#E8E6E3] relative my-auto max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
          id="visit-modal-close"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-widest uppercase font-bold text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                  Complimentary Tour & Food Tasting
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                Schedule a Property Experience
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Explore our luxury rooms, meet our estate warden, and taste our chef's live meal buffet.
              </p>
            </div>

            {/* Tour Format Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                Select Tour Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVisitType('IN_PERSON')}
                  className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                    visitType === 'IN_PERSON'
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-bold'
                      : 'bg-[#1A1E24] border-white/10 text-gray-400'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">In-Person Campus Tour</p>
                    <p className="text-[10px] text-gray-400">Walkthrough & Chef Meal</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setVisitType('VIRTUAL_VIDEO_CALL')}
                  className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                    visitType === 'VIRTUAL_VIDEO_CALL'
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-bold'
                      : 'bg-[#1A1E24] border-white/10 text-gray-400'
                  }`}
                >
                  <Video className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white">Virtual Video Tour</p>
                    <p className="text-[10px] text-gray-400">Live WhatsApp Video Walk</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Date & Time Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#D4AF37] absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Time Slot *
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Room Interest */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Room Category Interest
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'ALL', label: 'Any / All' },
                  { id: 'SINGLE', label: 'Single Suite' },
                  { id: 'DOUBLE', label: 'Twin Sharing' },
                  { id: 'TRIPLE', label: 'Triple Suite' }
                ].map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoomTypeInterest(r.id as any)}
                    className={`py-2 px-1 rounded-lg text-xs font-medium border text-center transition-all ${
                      roomTypeInterest === r.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#E5C378] font-bold'
                        : 'bg-[#1A1E24] border-white/10 text-gray-400'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g. Tanmay Bansal"
                  className="w-full px-3 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                required
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow-lg disabled:opacity-50"
                id="schedule-visit-submit-btn"
              >
                {isSubmitting ? (
                  <span>Reserving Slot...</span>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Property Visit Slot</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              Visit Appointment Scheduled!
            </h3>
            <p className="text-xs text-[#E5C378] font-mono">
              Date: {formatDate(visitDate)} • Time: {timeSlot}
            </p>
            <p className="text-xs text-gray-300 max-w-sm mx-auto">
              We look forward to welcoming you at Aura Residences ({visitType === 'IN_PERSON' ? 'In-Person at Koramangala' : 'Virtual Video Tour'}).
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={buildWhatsAppUrl(settings.whatsapp, whatsappVisitMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-900"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Save Pass to WhatsApp</span>
              </a>

              <button
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
