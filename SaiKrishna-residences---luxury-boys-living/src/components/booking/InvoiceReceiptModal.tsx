import React from 'react';
import { useApp } from '../../context/AppContext';
import { Booking, PropertySettings } from '../../types';
import { formatINR, formatDate, formatDateTime } from '../../utils/formatters';
import { Printer, X, CheckCircle2, Phone, Mail } from 'lucide-react';

interface InvoiceReceiptModalProps {
  booking?: Booking | null;
  settings?: PropertySettings;
  onClose?: () => void;
}

export const InvoiceReceiptModal: React.FC<InvoiceReceiptModalProps> = ({ 
  booking: propBooking, 
  settings: propSettings, 
  onClose: propOnClose 
}) => {
  const { activeInvoiceBooking, closeInvoiceModal, settings: contextSettings } = useApp();

  const currentBooking = propBooking || activeInvoiceBooking;
  const currentSettings = propSettings || contextSettings;
  const handleClose = propOnClose || closeInvoiceModal;

  if (!currentBooking || !currentSettings) {
    return null;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-[#181C23] border border-[#D4AF37]/40 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl text-[#E8E6E3] relative my-auto">
        {/* Action Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 no-print">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Official Booking Receipt
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#121417] font-bold text-xs flex items-center gap-1.5 hover:brightness-110 shadow"
              id="print-receipt-btn"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
              aria-label="Close modal"
              id="close-receipt-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper Container */}
        <div id="printable-receipt" className="bg-[#13161C] p-6 sm:p-8 rounded-xl border border-white/10 space-y-6 text-sm">
          {/* Header Brand */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/15">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-[#D4AF37] text-[#121417] font-display font-black flex items-center justify-center text-lg">
                  A
                </div>
                <h2 className="font-display text-2xl font-bold text-white tracking-wide">
                  {currentSettings.name}
                </h2>
              </div>
              <p className="text-xs text-[#D4AF37] font-medium tracking-wider uppercase mt-1">
                Luxury Serviced Accommodations
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {currentSettings.address_line1}, {currentSettings.city} - {currentSettings.pincode}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Booking Reference</p>
              <p className="font-mono text-base font-bold text-[#E5C378]">{currentBooking.booking_number}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Date: {formatDateTime(currentBooking.created_at)}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/30">
                Payment Status: {currentBooking.payment_status}
              </span>
            </div>
          </div>

          {/* Resident & Room Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#181C24] p-4 rounded-lg border border-white/5">
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Resident Information</p>
              <p className="font-bold text-white text-base">{currentBooking.customer_name}</p>
              <p className="text-xs text-gray-300 flex items-center gap-1.5 mt-1">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {currentBooking.phone}
              </p>
              <p className="text-xs text-gray-300 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {currentBooking.email}
              </p>
              {currentBooking.guardian_name && (
                <p className="text-xs text-gray-400 mt-2">
                  Emergency: <span className="text-gray-200">{currentBooking.guardian_name} ({currentBooking.guardian_phone})</span>
                </p>
              )}
            </div>

            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">Reserved Accommodation</p>
              <p className="font-bold text-white text-base">{currentBooking.room_name}</p>
              <p className="text-xs text-[#E5C378] font-semibold">{currentBooking.room_type} Occupancy • {currentBooking.room_number || 'Room Allocated on Check-in'}</p>
              <p className="text-xs text-gray-300 mt-1">
                Move-in Date: <span className="font-bold text-white">{formatDate(currentBooking.move_in_date)}</span>
              </p>
              <p className="text-xs text-gray-300">
                Reserved Tenure: <span className="font-bold text-white">{currentBooking.duration_months} Months</span>
              </p>
            </div>
          </div>

          {/* Itemized Financial Breakdown */}
          <div className="space-y-3">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Fee Structure Breakdown</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold uppercase">
                    <th className="py-2">Item Description</th>
                    <th className="py-2 text-right">Tenure Rate</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-200">
                  <tr>
                    <td className="py-2.5">
                      <p className="font-semibold text-white">Monthly Tariff (Includes 4 Meals, AC, Wi-Fi & Housekeeping)</p>
                      <p className="text-[11px] text-gray-400">Fixed rate per resident per month</p>
                    </td>
                    <td className="py-2.5 text-right">{formatINR(currentBooking.monthly_rent)} / mo</td>
                    <td className="py-2.5 text-right font-medium">{formatINR(currentBooking.monthly_rent)}</td>
                  </tr>

                  <tr>
                    <td className="py-2.5">
                      <p className="font-semibold text-white">Refundable Security Deposit</p>
                      <p className="text-[11px] text-gray-400">100% refundable at end of tenure on 30-day notice</p>
                    </td>
                    <td className="py-2.5 text-right">One-time</td>
                    <td className="py-2.5 text-right font-medium">{formatINR(currentBooking.security_deposit)}</td>
                  </tr>

                  <tr className="bg-[#1F2530]/60 font-bold text-white text-sm">
                    <td className="py-3 px-2">Total Amount Paid Today ({currentBooking.payment_type.replace(/_/g, ' ')})</td>
                    <td className="py-3 text-right text-xs text-[#D4AF37]">Mode: {currentBooking.payment_method}</td>
                    <td className="py-3 px-2 text-right text-[#E5C378] text-base">{formatINR(currentBooking.total_amount_paid)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {currentBooking.total_amount_paid < (currentBooking.monthly_rent + currentBooking.security_deposit) && (
              <div className="p-3 bg-amber-950/40 border border-amber-500/30 rounded-lg text-xs text-amber-200 flex justify-between items-center">
                <span>Remaining Balance payable at check-in:</span>
                <span className="font-bold text-amber-300">
                  {formatINR((currentBooking.monthly_rent + currentBooking.security_deposit) - currentBooking.total_amount_paid)}
                </span>
              </div>
            )}
          </div>

          {/* Transaction Metadata & Terms */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-[11px] text-gray-400">
            <div>
              <p><span className="font-semibold text-gray-300">Transaction Ref:</span> {currentBooking.transaction_id || 'VERIFIED-GATEWAY-AUTH'}</p>
              <p><span className="font-semibold text-gray-300">Check-in Timing:</span> {currentSettings.check_in_time}</p>
              <p><span className="font-semibold text-gray-300">Warden Helpline:</span> {currentSettings.phone}</p>
              <p className="mt-2 text-[10px] text-gray-500 max-w-sm">
                * Please present a valid Government Photo ID (Aadhaar / Passport) and this digital slip during room handover.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="w-20 h-20 bg-white p-1 rounded inline-block">
                <div className="w-full h-full border border-black flex items-center justify-center text-black text-[9px] font-mono text-center font-bold">
                  [AURA-VERIFIED<br/>QR-CODE]
                </div>
              </div>
              <p className="text-[10px] text-emerald-400 font-semibold mt-1">Authorized Digital Stamp</p>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex justify-end gap-3 no-print">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-xs uppercase tracking-wider"
          >
            Done / Close
          </button>
        </div>
      </div>
    </div>
  );
};
