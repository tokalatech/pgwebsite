import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Room, Booking, PaymentType, PaymentMethod } from '../../types';
import { formatINR, formatDate, buildWhatsAppUrl } from '../../utils/formatters';
import { InvoiceReceiptModal } from './InvoiceReceiptModal';
import confetti from 'canvas-confetti';
import { 
  X, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  CreditCard, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Clock, 
  QrCode, 
  MessageCircle,
  Award
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { 
    isBookingModalOpen, 
    closeBookingModal, 
    rooms, 
    bookingPreselectedRoomId, 
    createBooking, 
    settings 
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [durationMonths, setDurationMonths] = useState<number>(6);
  const [moveInDate, setMoveInDate] = useState<string>('');
  
  // Personal Details
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [collegeOrWork, setCollegeOrWork] = useState('');
  const [notes, setNotes] = useState('');

  // Payment Options
  const [paymentType, setPaymentType] = useState<PaymentType>('BOOKING_TOKEN');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('RAZORPAY');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  // Auto-fill or initialize
  useEffect(() => {
    if (bookingPreselectedRoomId) {
      setSelectedRoomId(bookingPreselectedRoomId);
    } else if (rooms.length > 0 && !selectedRoomId) {
      setSelectedRoomId(rooms[0].id);
    }

    // Default move-in date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateFormatted = tomorrow.toISOString().split('T')[0];
    if (!moveInDate) {
      setMoveInDate(dateFormatted);
    }
  }, [bookingPreselectedRoomId, rooms]);

  const currentRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  if (!isBookingModalOpen || !currentRoom) return null;
  const monthlyRent = currentRoom ? currentRoom.price : 24500;
  const securityDeposit = currentRoom ? currentRoom.security_deposit : 24500;
  const tokenAdvance = 5000;

  let amountToPay = tokenAdvance;
  if (paymentType === 'SECURITY_DEPOSIT') {
    amountToPay = securityDeposit;
  } else if (paymentType === 'FULL_FIRST_MONTH') {
    amountToPay = monthlyRent + securityDeposit;
  }

  // Handle final submission
  const handleSubmitBooking = async () => {
    setIsProcessingPayment(true);

    // Simulate real gateway verification latency
    setTimeout(async () => {
      try {
        const txnId = paymentMethod === 'RAZORPAY' 
          ? `pay_razor_${Math.random().toString(36).substring(2, 12)}` 
          : `upi_ref_${Math.random().toString(36).substring(2, 10)}`;

        const newBk = await createBooking({
          customer_name: customerName,
          email,
          phone,
          guardian_name: guardianName,
          guardian_phone: guardianPhone,
          room_id: currentRoom.id,
          room_name: currentRoom.name,
          room_type: currentRoom.room_type,
          room_number: currentRoom.room_number,
          move_in_date: moveInDate,
          duration_months: durationMonths,
          occupants_count: 1,
          monthly_rent: monthlyRent,
          security_deposit: securityDeposit,
          total_amount_paid: amountToPay,
          payment_type: paymentType,
          payment_status: 'PAID',
          booking_status: 'CONFIRMED',
          payment_method: paymentMethod,
          transaction_id: txnId,
          notes: notes ? `${notes} (Org/College: ${collegeOrWork})` : `Org/College: ${collegeOrWork}`
        });

        setConfirmedBooking(newBk);
        setStep(4);
        setIsProcessingPayment(false);

        // Fire celebration confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        setIsProcessingPayment(false);
      }
    }, 1200);
  };

  const handleClose = () => {
    setStep(1);
    setConfirmedBooking(null);
    closeBookingModal();
  };

  const whatsappBookingMsg = confirmedBooking 
    ? `Hello Aura Residences! I have confirmed my booking #${confirmedBooking.booking_number} for ${confirmedBooking.room_name}. Please share the onboarding checklist.`
    : '';

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-in fade-in">
        <div className="bg-[#16191F] border border-[#D4AF37]/30 rounded-2xl max-w-2xl w-full p-5 sm:p-8 shadow-2xl text-[#E8E6E3] relative my-auto max-h-[92vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-widest uppercase font-bold text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                  Instant Online Reservation
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                {step === 4 ? "Booking Confirmed!" : "Book Your Luxury Residence"}
              </h2>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              aria-label="Close modal"
              id="booking-modal-close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Indicator */}
          {step < 4 && (
            <div className="py-4 border-b border-white/10 grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`pb-1 border-b-2 font-semibold transition-colors ${step >= 1 ? 'border-[#D4AF37] text-[#E5C378]' : 'border-white/10 text-gray-500'}`}>
                1. Room & Tenure
              </div>
              <div className={`pb-1 border-b-2 font-semibold transition-colors ${step >= 2 ? 'border-[#D4AF37] text-[#E5C378]' : 'border-white/10 text-gray-500'}`}>
                2. Resident Info
              </div>
              <div className={`pb-1 border-b-2 font-semibold transition-colors ${step >= 3 ? 'border-[#D4AF37] text-[#E5C378]' : 'border-white/10 text-gray-500'}`}>
                3. Secure Payment
              </div>
            </div>
          )}

          {/* STEP 1: Room & Duration Selection */}
          {step === 1 && (
            <div className="space-y-6 pt-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Select Room Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rooms.map((room) => {
                    const isSelected = room.id === selectedRoomId;
                    const isAvail = room.status === 'AVAILABLE' || room.status === 'PARTIALLY_AVAILABLE';
                    return (
                      <div
                        key={room.id}
                        onClick={() => isAvail && setSelectedRoomId(room.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#222832] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10'
                            : isAvail
                            ? 'bg-[#1A1E24] border-white/10 hover:border-white/20'
                            : 'bg-black/30 border-white/5 opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-white text-sm">{room.name}</p>
                            <p className="text-xs text-[#D4AF37]">{room.room_type} Occupancy • {room.bed_type}</p>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            room.status === 'AVAILABLE'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                              : room.status === 'PARTIALLY_AVAILABLE'
                              ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                              : 'bg-rose-950 text-rose-400'
                          }`}>
                            {room.status === 'AVAILABLE' ? 'Available' : room.status === 'PARTIALLY_AVAILABLE' ? '1 Bed Left' : 'Full'}
                          </span>
                        </div>
                        <p className="font-mono text-base font-extrabold text-[#E5C378] mt-2">
                          {formatINR(room.price)} <span className="text-xs text-gray-400 font-normal">/ month</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tenure Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Stay Duration / Tenure
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { months: 3, label: '3 Months', badge: 'Standard' },
                    { months: 6, label: '6 Months', badge: 'Most Popular' },
                    { months: 11, label: '11 Months', badge: '5% Rent Off' }
                  ].map(t => (
                    <button
                      key={t.months}
                      type="button"
                      onClick={() => setDurationMonths(t.months)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        durationMonths === t.months
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-bold'
                          : 'bg-[#1A1E24] border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      <p className="text-sm font-bold">{t.label}</p>
                      <span className="text-[10px] text-[#D4AF37]">{t.badge}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Move-in Date */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Preferred Move-in Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="date"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:brightness-110 shadow-lg"
                  id="booking-step1-next"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Resident Information */}
          {step === 2 && (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Full Name (Resident) *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Vikramaditya Roy"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Company / University
                  </label>
                  <input
                    type="text"
                    value={collegeOrWork}
                    onChange={(e) => setCollegeOrWork(e.target.value)}
                    placeholder="e.g. Amazon / Christ University"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="Father / Guardian Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Guardian Contact Number
                  </label>
                  <input
                    type="tel"
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="+91 94000 00000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Special Requests / Arrival Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="e.g. Late flight arrival, parking requirement, food preference..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1A1E24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!customerName || !phone || !email) {
                      alert('Please provide your name, phone and email.');
                      return;
                    }
                    setStep(3);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A880] text-[#121417] font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:brightness-110 shadow-lg"
                  id="booking-step2-next"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Option & Checkout Simulation */}
          {step === 3 && (
            <div className="space-y-5 pt-4">
              {/* Summary Pill */}
              <div className="bg-[#1F2530] p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <p className="font-bold text-white text-sm">{currentRoom.name}</p>
                  <p className="text-xs text-gray-300">
                    Move-in: <span className="text-[#E5C378] font-semibold">{formatDate(moveInDate)}</span> • {durationMonths} Months
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-gray-400">Monthly Rent</p>
                  <p className="font-mono text-base font-bold text-white">{formatINR(monthlyRent)}</p>
                </div>
              </div>

              {/* Payment Type Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Select Booking Payment Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setPaymentType('BOOKING_TOKEN')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentType === 'BOOKING_TOKEN'
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white'
                        : 'bg-[#1A1E24] border-white/10 text-gray-400'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-[#D4AF37]">Token Advance</p>
                    <p className="font-mono text-lg font-bold text-white mt-1">₹5,000</p>
                    <p className="text-[10px] text-gray-400 mt-1">Hold room for 7 days. Balance at check-in.</p>
                  </div>

                  <div
                    onClick={() => setPaymentType('SECURITY_DEPOSIT')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentType === 'SECURITY_DEPOSIT'
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white'
                        : 'bg-[#1A1E24] border-white/10 text-gray-400'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-[#D4AF37]">Full Deposit</p>
                    <p className="font-mono text-lg font-bold text-white mt-1">{formatINR(securityDeposit)}</p>
                    <p className="text-[10px] text-gray-400 mt-1">100% Refundable security deposit.</p>
                  </div>

                  <div
                    onClick={() => setPaymentType('FULL_FIRST_MONTH')}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentType === 'FULL_FIRST_MONTH'
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white'
                        : 'bg-[#1A1E24] border-white/10 text-gray-400'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-[#D4AF37]">Deposit + 1st Mo</p>
                    <p className="font-mono text-lg font-bold text-white mt-1">{formatINR(monthlyRent + securityDeposit)}</p>
                    <p className="text-[10px] text-gray-400 mt-1">Direct check-in ready.</p>
                  </div>
                </div>
              </div>

              {/* Payment Gateway Options */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'RAZORPAY' as PaymentMethod, label: 'Razorpay / Cards', icon: CreditCard },
                    { id: 'UPI' as PaymentMethod, label: 'UPI / GPay / PhonePe', icon: QrCode },
                    { id: 'BANK_TRANSFER' as PaymentMethod, label: 'Net Banking / IMPS', icon: ShieldCheck },
                    { id: 'CASH' as PaymentMethod, label: 'Pay at Desk', icon: Clock }
                  ].map(m => {
                    const Icon = m.icon;
                    const isSelected = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-2.5 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                          isSelected
                            ? 'bg-[#252C38] border-[#D4AF37] text-[#E5C378] font-bold'
                            : 'bg-[#1A1E24] border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-[11px]">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Summary Box */}
              <div className="bg-[#12151B] p-4 rounded-xl border border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-400">Total Payable Amount Today</p>
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 256-bit Encrypted SSL Gateway
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-black text-[#E5C378]">{formatINR(amountToPay)}</p>
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handleSubmitBooking}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A880] text-[#121417] font-black text-sm uppercase tracking-wider flex items-center gap-2 hover:brightness-110 shadow-xl disabled:opacity-50"
                  id="booking-confirm-pay-btn"
                >
                  {isProcessingPayment ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#121417] border-t-transparent rounded-full animate-spin" />
                      <span>Authorizing Payment...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Authorize & Confirm ({formatINR(amountToPay)})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Confirmation View */}
          {step === 4 && confirmedBooking && (
            <div className="space-y-6 pt-4 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Congratulations, {confirmedBooking.customer_name}!
                </h3>
                <p className="text-sm text-[#E5C378] font-mono mt-1">
                  Booking Reference: {confirmedBooking.booking_number}
                </p>
                <p className="text-xs text-gray-300 max-w-md mx-auto mt-2">
                  Your reservation for <strong className="text-white">{confirmedBooking.room_name}</strong> starting <strong className="text-white">{formatDate(confirmedBooking.move_in_date)}</strong> is confirmed.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                <button
                  onClick={() => setShowReceiptModal(true)}
                  className="py-3 px-4 rounded-xl bg-[#D4AF37] text-[#121417] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow-lg"
                  id="view-booking-receipt-btn"
                >
                  <Award className="w-4 h-4" />
                  <span>View Official Receipt</span>
                </button>

                <a
                  href={buildWhatsAppUrl(settings.whatsapp, whatsappBookingMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-900/80"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Warden WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={handleClose}
                  className="text-xs text-gray-400 hover:text-white uppercase font-semibold tracking-wider"
                >
                  Return to Home
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pop-up receipt invoice modal */}
      {showReceiptModal && confirmedBooking && (
        <InvoiceReceiptModal
          booking={confirmedBooking}
          settings={settings}
          onClose={() => setShowReceiptModal(false)}
        />
      )}
    </>
  );
};
