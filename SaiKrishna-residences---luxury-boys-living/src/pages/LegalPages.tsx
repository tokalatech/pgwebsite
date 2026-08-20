import React, { useState } from 'react';

export const LegalPages: React.FC = () => {
  const [tab, setTab] = useState<'privacy' | 'terms'>('terms');

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#121417] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 py-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Legal & Compliance</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {tab === 'terms' ? 'Terms & Conditions of Stay' : 'Privacy & Data Protection Policy'}
          </h1>
          <div className="flex justify-center gap-2 pt-2">
            <button
              onClick={() => setTab('terms')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                tab === 'terms' ? 'bg-[#D4AF37] text-[#121417] font-bold' : 'bg-[#181C23] text-gray-400 border border-white/10'
              }`}
            >
              Terms of Stay
            </button>
            <button
              onClick={() => setTab('privacy')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                tab === 'privacy' ? 'bg-[#D4AF37] text-[#121417] font-bold' : 'bg-[#181C23] text-gray-400 border border-white/10'
              }`}
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="bg-[#181C23] p-6 sm:p-10 rounded-3xl border border-white/10 text-xs sm:text-sm text-gray-300 space-y-6 leading-relaxed">
          {tab === 'terms' ? (
            <>
              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">1. Agreement of Occupancy</h3>
                <p>
                  By submitting an online booking or occupying a suite at Aura Residences ("Property"), the resident agrees to comply with all terms set forth in this agreement and the house rules. This agreement constitutes a licensee arrangement for serviced residency and does not create a tenancy or leasehold right.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">2. Rent & Security Deposit</h3>
                <p>
                  Monthly tariff is payable strictly in advance by the 5th calendar day of each month. A refundable security deposit equivalent to one month's tariff is held in escrow. Security deposit is refunded in full via NEFT/UPI within 24 hours of exit, subject to compliance with the 30-day notice period and zero damages.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">3. Token Advance & Cancellation</h3>
                <p>
                  The ₹5,000 reservation token advance secures room availability for up to 7 calendar days. Token advances cancelled at least 72 hours prior to scheduled move-in receive 100% refund.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">4. Resident Conduct & Safety</h3>
                <p>
                  Aura Residences enforces zero tolerance towards substance abuse, smoking, alcohol consumption, violence, or disturbance of other residents. Breach of these fundamental guidelines entails immediate forfeiture of residency.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">1. Data Collection & Purpose</h3>
                <p>
                  Aura Residences collects essential personal identification details (Aadhaar / Passport copy, phone number, email, emergency contacts) purely for government compliance, tenant verification, emergency communications, and generating payment invoices.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">2. Confidentiality</h3>
                <p>
                  Resident personal data is never sold, rented, or shared with third-party advertising companies. Data is protected with industry-standard encryption protocols and accessible only to authorized estate management personnel.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-white">3. Biometric & Surveillance Data</h3>
                <p>
                  Biometric door access templates and CCTV footage are recorded exclusively for premises safety and are stored on secured local network video recorders with automatic 30-day rolling overwriting.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
