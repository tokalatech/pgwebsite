import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Users, 
  Calendar, 
  CreditCard, 
  Wrench, 
  MessageSquare, 
  FileText, 
  Settings, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  Printer, 
  MessageCircle, 
  Phone, 
  Mail, 
  ShieldCheck, 
  TrendingUp,
  MapPin,
  Save,
  Check
} from 'lucide-react';
import { formatINR, formatDate, formatDateTime, buildWhatsAppUrl } from '../../utils/formatters';
import { RoomStatus, BookingStatus, VisitStatus, EnquiryStatus, RoomType, Booking } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    rooms, 
    bookings, 
    visits, 
    enquiries, 
    tenants, 
    payments,
    settings, 
    stats,
    updateRoomStatus,
    updateBookingStatus,
    updateVisitStatus,
    updateEnquiryStatus,
    updateSettings,
    openInvoiceModal,
    showToast,
    navigateTo
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'rooms' | 'bookings' | 'visits' | 'enquiries' | 'payments' | 'tenants' | 'settings'
  >('overview');

  // Search queries for various tabs
  const [searchQuery, setSearchQuery] = useState('');

  // Property Settings Form State
  const [settingsForm, setSettingsForm] = useState(settings);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-[#101216] text-[#E8E6E3] min-h-screen animate-in fade-in">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#121417] px-2.5 py-0.5 rounded bg-[#D4AF37]">
                Executive Control
              </span>
              <span className="text-xs text-gray-400">Live Campus Operations & CRM</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-white mt-1">
              Estate Management Console
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('home')}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold uppercase tracking-wider"
            >
              Resident View
            </button>
            <div className="text-right pl-4 border-l border-white/10 hidden sm:block">
              <p className="text-xs font-bold text-white">Estate Warden: #AU-KRM-01</p>
              <p className="text-[10px] text-emerald-400">Koramangala 4th Block</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-white/10 no-scrollbar">
          {[
            { id: 'overview', label: 'Executive KPI Overview', icon: TrendingUp },
            { id: 'rooms', label: `Rooms (${rooms.length})`, icon: Building2 },
            { id: 'bookings', label: `Bookings (${bookings.length})`, icon: CreditCard },
            { id: 'visits', label: `Visits (${visits.length})`, icon: Calendar },
            { id: 'enquiries', label: `Leads (${enquiries.length})`, icon: MessageSquare },
            { id: 'payments', label: `Payments Ledger (${payments.length})`, icon: FileText },
            { id: 'tenants', label: `Tenants (${tenants.length})`, icon: Users },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSearchQuery('');
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#121417] shadow-lg shadow-[#D4AF37]/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                id={`admin-tab-${tab.id}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: EXECUTIVE KPI OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in">
            {/* KPI Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Occupancy Rate</span>
                <p className="font-mono text-2xl font-black text-emerald-400">{stats.occupancyRate}%</p>
                <span className="text-[10px] text-gray-500">{stats.occupiedBeds} of {stats.totalBeds} Beds</span>
              </div>

              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Monthly Est. ARR</span>
                <p className="font-mono text-2xl font-black text-[#E5C378]">{formatINR(stats.monthlyRevenue)}</p>
                <span className="text-[10px] text-gray-500">Run-rate Inflow</span>
              </div>

              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Active Bookings</span>
                <p className="font-mono text-2xl font-black text-white">{bookings.length}</p>
                <span className="text-[10px] text-emerald-400">Tokens Received</span>
              </div>

              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Scheduled Visits</span>
                <p className="font-mono text-2xl font-black text-sky-400">{stats.todayVisitsCount}</p>
                <span className="text-[10px] text-gray-500">Property Tours</span>
              </div>

              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">New Inquiries</span>
                <p className="font-mono text-2xl font-black text-amber-400">{stats.activeEnquiriesCount}</p>
                <span className="text-[10px] text-gray-500">Active Leads</span>
              </div>

              <div className="luxury-card p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Active Tenants</span>
                <p className="font-mono text-2xl font-black text-purple-400">{tenants.length}</p>
                <span className="text-[10px] text-gray-500">On Campus</span>
              </div>
            </div>

            {/* Quick Actions & Recent Stream */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Recent Bookings */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#161920] p-6 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                      <span>Recent Online Bookings & Tokens</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab('bookings')}
                      className="text-xs text-[#E5C378] hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {bookings.slice(0, 4).map(booking => (
                      <div
                        key={booking.id}
                        className="p-3.5 rounded-xl bg-[#121419] border border-white/5 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <strong className="text-white text-xs">{booking.customer_name}</strong>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300">
                              {booking.booking_number}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-400">
                            {booking.room_name} ({formatDate(booking.move_in_date)})
                          </p>
                        </div>

                        <div className="flex items-center gap-3 text-right">
                          <div>
                            <span className="font-mono text-xs font-bold text-[#E5C378] block">
                              {formatINR(booking.total_amount_paid)}
                            </span>
                            <span className="text-[9px] uppercase font-bold text-emerald-400">
                              {booking.booking_status}
                            </span>
                          </div>

                          <button
                            onClick={() => openInvoiceModal(booking)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#D4AF37]"
                            title="Print Invoice / Receipt"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Upcoming Scheduled Property Tours */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#161920] p-6 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" />
                      <span>Upcoming Property Visits</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab('visits')}
                      className="text-xs text-[#E5C378] hover:underline"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {visits.slice(0, 4).map(visit => (
                      <div
                        key={visit.id}
                        className="p-3.5 rounded-xl bg-[#121419] border border-white/5 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs font-bold text-white">{visit.visitor_name}</p>
                          <p className="text-[11px] text-[#D4AF37]">
                            {formatDate(visit.visit_date)} • {visit.time_slot}
                          </p>
                          <span className="text-[10px] text-gray-400">
                            {visit.visit_type === 'IN_PERSON' ? 'Campus Walk' : 'Virtual Call'} ({visit.room_type_interest})
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={buildWhatsAppUrl(visit.phone, `Hello ${visit.visitor_name}! Confirming your scheduled visit to Aura Residences on ${formatDate(visit.visit_date)} at ${visit.time_slot}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-emerald-950/70 text-emerald-400 hover:bg-emerald-900 border border-emerald-500/30"
                            title="WhatsApp Visitor"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ROOMS INVENTORY */}
        {activeTab === 'rooms' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-white">
                Live Room Inventory & Status Control
              </h2>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by room # or name..."
                  className="pl-9 pr-3 py-1.5 rounded-xl bg-[#161920] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="bg-[#161920] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#121419] text-gray-400 uppercase text-[10px] tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Room / Suite</th>
                      <th className="p-4">Occupancy</th>
                      <th className="p-4">Monthly Tariff</th>
                      <th className="p-4">Floor / Area</th>
                      <th className="p-4">Live Status</th>
                      <th className="p-4 text-right">Quick Toggle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {rooms
                      .filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.room_number.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map(room => (
                        <tr key={room.id} className="hover:bg-white/[0.02]">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img src={room.images[0]} alt={room.name} className="w-12 h-10 object-cover rounded-lg" />
                              <div>
                                <strong className="text-white text-sm block">{room.name}</strong>
                                <span className="text-[10px] text-[#D4AF37] font-mono">{room.room_number}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-white">{room.room_type}</span>
                            <span className="text-[10px] text-gray-400 block">{room.capacity} Bed(s)</span>
                          </td>
                          <td className="p-4 font-mono font-bold text-[#E5C378]">
                            {formatINR(room.price)}
                          </td>
                          <td className="p-4">
                            <span>Floor {room.floor}</span>
                            <span className="text-[10px] text-gray-400 block">{room.size_sqft} sq.ft</span>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                              room.status === 'AVAILABLE'
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                                : room.status === 'PARTIALLY_AVAILABLE'
                                ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                                : 'bg-rose-950 text-rose-300 border-rose-500/40'
                            }`}>
                              {room.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <select
                              value={room.status}
                              onChange={(e) => updateRoomStatus(room.id, e.target.value as RoomStatus)}
                              className="bg-[#121419] border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                            >
                              <option value="AVAILABLE">AVAILABLE</option>
                              <option value="PARTIALLY_AVAILABLE">PARTIAL (1 Left)</option>
                              <option value="FULL">FULL / OCCUPIED</option>
                              <option value="MAINTENANCE">MAINTENANCE</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BOOKINGS & INVOICES */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-white">
                Resident Bookings & Payment Invoices
              </h2>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resident name or booking ID..."
                  className="pl-9 pr-3 py-1.5 rounded-xl bg-[#161920] border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="bg-[#161920] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#121419] text-gray-400 uppercase text-[10px] tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Booking Number</th>
                      <th className="p-4">Resident Name</th>
                      <th className="p-4">Assigned Suite</th>
                      <th className="p-4">Move-In Date</th>
                      <th className="p-4">Amount Paid</th>
                      <th className="p-4">Booking Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings
                      .filter(b => 
                        b.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        b.booking_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        b.phone.includes(searchQuery)
                      )
                      .map(booking => (
                        <tr key={booking.id} className="hover:bg-white/[0.02]">
                          <td className="p-4 font-mono font-bold text-[#E5C378]">
                            {booking.booking_number}
                          </td>
                          <td className="p-4">
                            <strong className="text-white block">{booking.customer_name}</strong>
                            <span className="text-[10px] text-gray-400">{booking.phone} • {booking.email}</span>
                          </td>
                          <td className="p-4">
                            <span className="text-white font-semibold">{booking.room_name}</span>
                            <span className="text-[10px] text-gray-400 block">{booking.room_type}</span>
                          </td>
                          <td className="p-4">
                            {formatDate(booking.move_in_date)}
                            <span className="text-[10px] text-gray-400 block">{booking.duration_months} Months</span>
                          </td>
                          <td className="p-4">
                            <span className="font-mono font-bold text-emerald-400">{formatINR(booking.total_amount_paid)}</span>
                            <span className="text-[9px] text-gray-400 block">via {booking.payment_method}</span>
                          </td>
                          <td className="p-4">
                            <select
                              value={booking.booking_status}
                              onChange={(e) => updateBookingStatus(booking.id, e.target.value as BookingStatus)}
                              className="bg-[#121419] border border-white/15 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                            >
                              <option value="CONFIRMED">CONFIRMED</option>
                              <option value="CHECKED_IN">CHECKED IN</option>
                              <option value="CANCELLED">CANCELLED</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => openInvoiceModal(booking)}
                              className="px-3 py-1.5 rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#E5C378] border border-[#D4AF37]/30 text-xs font-semibold inline-flex items-center gap-1.5"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Invoice</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: VISITS & TOURS */}
        {activeTab === 'visits' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-display text-xl font-bold text-white">
              Scheduled Property Experience Tours
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visits.map(visit => (
                <div key={visit.id} className="luxury-card p-5 rounded-2xl space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                        {visit.visit_type.replace('_', ' ')}
                      </span>
                      <select
                        value={visit.status}
                        onChange={(e) => updateVisitStatus(visit.id, e.target.value as VisitStatus)}
                        className="bg-[#121419] border border-white/15 rounded px-2 py-0.5 text-[10px] text-white"
                      >
                        <option value="SCHEDULED">SCHEDULED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                        <option value="NO_SHOW">NO SHOW</option>
                      </select>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{visit.visitor_name}</h3>
                      <p className="text-xs text-[#E5C378] font-mono mt-0.5">
                        {formatDate(visit.visit_date)} at {visit.time_slot}
                      </p>
                    </div>

                    <div className="text-xs text-gray-400 space-y-1">
                      <p><strong>Phone:</strong> {visit.phone}</p>
                      <p><strong>Email:</strong> {visit.email}</p>
                      <p><strong>Interest:</strong> {visit.room_type_interest}</p>
                      {visit.notes && <p className="text-[11px] italic bg-white/5 p-2 rounded">"{visit.notes}"</p>}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex gap-2">
                    <a
                      href={buildWhatsAppUrl(visit.phone, `Hello ${visit.visitor_name}! Looking forward to showing you Aura Residences on ${formatDate(visit.visit_date)} at ${visit.time_slot}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-emerald-900"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Pass</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: LEADS & ENQUIRIES CRM */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-display text-xl font-bold text-white">
              Direct Admissions Inquiries & CRM
            </h2>

            <div className="space-y-4">
              {enquiries.map(enq => (
                <div key={enq.id} className="luxury-card p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <strong className="text-white text-base">{enq.name}</strong>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#E5C378] font-bold">
                        {enq.room_type_interest}
                      </span>
                      <span className="text-[10px] text-gray-500">{formatDateTime(enq.created_at)}</span>
                    </div>

                    <p className="text-xs font-semibold text-gray-300">{enq.subject}</p>
                    <p className="text-xs text-gray-400 leading-relaxed bg-[#121419] p-3 rounded-xl border border-white/5">
                      "{enq.message}"
                    </p>

                    <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-1">
                      <span>Phone: <strong className="text-white">{enq.phone}</strong></span>
                      <span>Email: <strong className="text-white">{enq.email}</strong></span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <select
                      value={enq.status}
                      onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
                      className="bg-[#121419] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="NEW">NEW LEAD</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="CONVERTED">CONVERTED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>

                    <a
                      href={buildWhatsAppUrl(enq.phone, `Hello ${enq.name}! Thank you for inquiring at Aura Residences. We would be happy to share details about available suites.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-emerald-900"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Reply on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PAYMENTS & FINANCIAL LEDGER */}
        {activeTab === 'payments' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-display text-xl font-bold text-white">
              Financial Collections & Payment Receipts
            </h2>

            <div className="bg-[#161920] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#121419] text-gray-400 uppercase text-[10px] tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Receipt #</th>
                      <th className="p-4">Resident</th>
                      <th className="p-4">Room</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Mode</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {payments.map(pay => (
                      <tr key={pay.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-mono font-bold text-[#E5C378]">{pay.receipt_no}</td>
                        <td className="p-4 font-bold text-white">{pay.tenant_name}</td>
                        <td className="p-4">{pay.room_number}</td>
                        <td className="p-4 font-mono font-bold text-white">{formatINR(pay.amount)}</td>
                        <td className="p-4 text-[10px] font-semibold">{pay.payment_type}</td>
                        <td className="p-4 text-[10px] text-gray-400">{pay.payment_method}</td>
                        <td className="p-4">{formatDate(pay.payment_date)}</td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                            {pay.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: TENANT DIRECTORY */}
        {activeTab === 'tenants' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-display text-xl font-bold text-white">
              Active Resident Directory & Records
            </h2>

            <div className="bg-[#161920] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#121419] text-gray-400 uppercase text-[10px] tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-4">Resident Name</th>
                      <th className="p-4">Assigned Room</th>
                      <th className="p-4">Profession / College</th>
                      <th className="p-4">Contact Info</th>
                      <th className="p-4">Emergency Contact</th>
                      <th className="p-4">Stay Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {tenants.map(tenant => (
                      <tr key={tenant.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-bold text-white">
                          {tenant.full_name}
                        </td>
                        <td className="p-4">
                          <span className="font-mono text-[#E5C378] font-bold">Room {tenant.room_number}</span>
                        </td>
                        <td className="p-4">
                          <span>{tenant.college_or_company}</span>
                        </td>
                        <td className="p-4">
                          <p>{tenant.phone}</p>
                          <span className="text-[10px] text-gray-400">{tenant.email}</span>
                        </td>
                        <td className="p-4">
                          <p>{tenant.emergency_contact.name} ({tenant.emergency_contact.relation})</p>
                          <span className="text-[10px] text-gray-400">{tenant.emergency_contact.phone}</span>
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                            {tenant.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: PROPERTY SETTINGS */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="bg-[#161920] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">Campus & Contact Configuration</h2>
                <p className="text-xs text-gray-400 mt-0.5">Edit public phone numbers, mess timings, and bank details.</p>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C378] text-[#121417] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow"
              >
                <Save className="w-4 h-4" />
                <span>Save All Changes</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Property Name</label>
                <input
                  type="text"
                  value={settingsForm.name}
                  onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Tagline</label>
                <input
                  type="text"
                  value={settingsForm.tagline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Helpline Phone</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">WhatsApp Direct Number</label>
                <input
                  type="text"
                  value={settingsForm.whatsapp}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Primary Email</label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Gate Closing Protocol</label>
                <input
                  type="text"
                  value={settingsForm.gate_closing_time}
                  onChange={(e) => setSettingsForm({ ...settingsForm, gate_closing_time: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#121419] border border-white/10 text-white"
                />
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
