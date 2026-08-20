import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Room, 
  Booking, 
  Visit, 
  Tenant, 
  PaymentRecord, 
  Enquiry, 
  Amenity, 
  GalleryItem, 
  Testimonial, 
  PropertySettings,
  AdminUser,
  DashboardStats
} from '../types';
import { 
  INITIAL_ROOMS, 
  INITIAL_BOOKINGS, 
  INITIAL_VISITS, 
  INITIAL_TENANTS, 
  INITIAL_PAYMENTS, 
  INITIAL_ENQUIRIES, 
  INITIAL_AMENITIES, 
  INITIAL_GALLERY, 
  INITIAL_TESTIMONIALS, 
  INITIAL_SETTINGS 
} from '../data/mockData';
import { generateBookingNumber, generateReceiptNumber } from '../utils/formatters';

export type PageRoute = 
  | 'home' 
  | 'about' 
  | 'rooms' 
  | 'room-details' 
  | 'amenities' 
  | 'gallery' 
  | 'location' 
  | 'pricing'
  | 'schedule-visit' 
  | 'booking' 
  | 'contact' 
  | 'house-rules' 
  | 'privacy-policy' 
  | 'terms'
  | 'admin';

export type AdminTab = 
  | 'dashboard' 
  | 'rooms' 
  | 'bookings' 
  | 'tenants' 
  | 'payments' 
  | 'visits' 
  | 'enquiries' 
  | 'gallery' 
  | 'testimonials' 
  | 'settings';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Navigation
  currentPage: PageRoute;
  selectedRoomSlug: string | null;
  adminActiveTab: AdminTab;
  navigateTo: (page: PageRoute, roomSlug?: string) => void;
  setAdminActiveTab: (tab: AdminTab) => void;

  // Data collections
  rooms: Room[];
  bookings: Booking[];
  visits: Visit[];
  tenants: Tenant[];
  payments: PaymentRecord[];
  enquiries: Enquiry[];
  amenities: Amenity[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  settings: PropertySettings;

  // Modals & Action overlays
  isBookingModalOpen: boolean;
  bookingPreselectedRoomId: string | null;
  openBookingModal: (roomId?: string) => void;
  closeBookingModal: () => void;

  isVisitModalOpen: boolean;
  visitPreselectedRoomType: string | null;
  openVisitModal: (roomType?: string) => void;
  closeVisitModal: () => void;

  lightboxImage: GalleryItem | null;
  openLightbox: (item: GalleryItem) => void;
  closeLightbox: () => void;

  activeInvoiceBooking: Booking | null;
  openInvoiceModal: (booking: Booking) => void;
  closeInvoiceModal: () => void;

  // Admin Auth
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;

  // Actions
  createBooking: (bookingData: Omit<Booking, 'id' | 'booking_number' | 'created_at'>) => Promise<Booking>;
  updateBookingStatus: (bookingId: string, status: Booking['booking_status']) => void;
  scheduleVisit: (visitData: Omit<Visit, 'id' | 'status' | 'created_at'>) => Promise<Visit>;
  updateVisitStatus: (visitId: string, status: Visit['status']) => void;
  createEnquiry: (enquiryData: Omit<Enquiry, 'id' | 'status' | 'created_at'>) => Promise<Enquiry>;
  updateEnquiryStatus: (enquiryId: string, status: Enquiry['status']) => void;
  
  // Room CRUD
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;

  // Tenant CRUD
  addTenant: (tenant: Omit<Tenant, 'id'>) => void;
  updateTenant: (id: string, tenant: Partial<Tenant>) => void;
  deleteTenant: (id: string) => void;

  // Payment CRUD
  recordPayment: (payment: Omit<PaymentRecord, 'id' | 'receipt_no'>) => void;
  updatePaymentStatus: (id: string, status: PaymentRecord['status']) => void;

  // Content CRUD
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  addTestimonial: (test: Omit<Testimonial, 'id' | 'created_at'>) => void;
  deleteTestimonial: (id: string) => void;
  updateSettings: (newSettings: PropertySettings) => void;

  // Analytics Stats
  stats: DashboardStats;

  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'aura_luxury_pg_db_v3';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation state
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedRoomSlug, setSelectedRoomSlug] = useState<string | null>(null);
  const [adminActiveTab, setAdminActiveTab] = useState<AdminTab>('dashboard');

  // Load from local storage or fallback to initial mock data
  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_rooms`);
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_bookings`);
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [visits, setVisits] = useState<Visit[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_visits`);
    return saved ? JSON.parse(saved) : INITIAL_VISITS;
  });

  const [tenants, setTenants] = useState<Tenant[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_tenants`);
    return saved ? JSON.parse(saved) : INITIAL_TENANTS;
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_payments`);
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_enquiries`);
    return saved ? JSON.parse(saved) : INITIAL_ENQUIRIES;
  });

  const [amenities] = useState<Amenity[]>(INITIAL_AMENITIES);

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_gallery`);
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_testimonials`);
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [settings, setSettings] = useState<PropertySettings>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_settings`);
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // Modals state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPreselectedRoomId, setBookingPreselectedRoomId] = useState<string | null>(null);

  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [visitPreselectedRoomType, setVisitPreselectedRoomType] = useState<string | null>(null);

  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [activeInvoiceBooking, setActiveInvoiceBooking] = useState<Booking | null>(null);

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('aura_admin_token') === 'true';
  });
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    return localStorage.getItem('aura_admin_token') === 'true' 
      ? { id: 'admin-1', name: 'Estate General Manager', email: 'gm@aura-residences.com', role: 'SUPER_ADMIN' } 
      : null;
  });

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_rooms`, JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_bookings`, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_visits`, JSON.stringify(visits));
  }, [visits]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_tenants`, JSON.stringify(tenants));
  }, [tenants]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_payments`, JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_enquiries`, JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_gallery`, JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_testimonials`, JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_settings`, JSON.stringify(settings));
  }, [settings]);

  // Toast Helpers
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Navigation function
  const navigateTo = (page: PageRoute, roomSlug?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'room-details' && roomSlug) {
      setSelectedRoomSlug(roomSlug);
    }
    setCurrentPage(page);
  };

  // Modals controls
  const openBookingModal = (roomId?: string) => {
    setBookingPreselectedRoomId(roomId || null);
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setBookingPreselectedRoomId(null);
  };

  const openVisitModal = (roomType?: string) => {
    setVisitPreselectedRoomType(roomType || null);
    setIsVisitModalOpen(true);
  };

  const closeVisitModal = () => {
    setIsVisitModalOpen(false);
    setVisitPreselectedRoomType(null);
  };

  const openLightbox = (item: GalleryItem) => {
    setLightboxImage(item);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const openInvoiceModal = (booking: Booking) => {
    setActiveInvoiceBooking(booking);
  };

  const closeInvoiceModal = () => {
    setActiveInvoiceBooking(null);
  };

  // Admin Auth Methods
  const loginAdmin = (email: string, pass: string): boolean => {
    // Demo login handles default demo credentials or any standard input for ease of review
    if ((email && pass) || email === 'admin@aura.com') {
      setIsAdminLoggedIn(true);
      const user: AdminUser = {
        id: 'admin-01',
        name: 'Chief Warden & Estate Manager',
        email: email || 'admin@aura-residences.com',
        role: 'SUPER_ADMIN'
      };
      setAdminUser(user);
      localStorage.setItem('aura_admin_token', 'true');
      showToast('Welcome back, Estate Administrator.', 'success');
      return true;
    }
    showToast('Invalid credentials. Please enter email and password.', 'error');
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    localStorage.removeItem('aura_admin_token');
    showToast('Logged out of Admin Portal.', 'info');
    navigateTo('home');
  };

  // Booking creation
  const createBooking = async (bookingData: Omit<Booking, 'id' | 'booking_number' | 'created_at'>): Promise<Booking> => {
    const newBooking: Booking = {
      ...bookingData,
      id: `bk-${Date.now()}`,
      booking_number: generateBookingNumber(),
      created_at: new Date().toISOString()
    };

    setBookings(prev => [newBooking, ...prev]);

    // Record initial token/deposit payment in payment records if paid
    if (newBooking.payment_status === 'PAID' && newBooking.total_amount_paid > 0) {
      const newPayment: PaymentRecord = {
        id: `pay-${Date.now()}`,
        receipt_no: generateReceiptNumber(),
        tenant_name: newBooking.customer_name,
        room_number: newBooking.room_number || newBooking.room_name,
        amount: newBooking.total_amount_paid,
        payment_date: new Date().toISOString().split('T')[0],
        payment_type: newBooking.payment_type === 'BOOKING_TOKEN' ? 'BOOKING_TOKEN' : 'SECURITY_DEPOSIT',
        payment_method: newBooking.payment_method,
        month_year: 'Advance Booking',
        status: 'PAID',
        transaction_ref: newBooking.transaction_id || `TXN-${Date.now()}`,
        notes: `Online booking payment for ${newBooking.room_name} (${newBooking.booking_number})`
      };
      setPayments(prev => [newPayment, ...prev]);
    }

    showToast(`Booking ${newBooking.booking_number} confirmed successfully!`, 'success');
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: Booking['booking_status']) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, booking_status: status, updated_at: new Date().toISOString() } : b));
    showToast(`Booking status updated to ${status}.`, 'info');
  };

  // Scheduled Visit
  const scheduleVisit = async (visitData: Omit<Visit, 'id' | 'status' | 'created_at'>): Promise<Visit> => {
    const newVisit: Visit = {
      ...visitData,
      id: `vst-${Date.now()}`,
      status: 'SCHEDULED',
      created_at: new Date().toISOString()
    };
    setVisits(prev => [newVisit, ...prev]);
    showToast('Your property visit has been scheduled! We sent details to your WhatsApp.', 'success');
    return newVisit;
  };

  const updateVisitStatus = (visitId: string, status: Visit['status']) => {
    setVisits(prev => prev.map(v => v.id === visitId ? { ...v, status } : v));
    showToast(`Visit status updated to ${status}.`, 'info');
  };

  // Enquiry
  const createEnquiry = async (enquiryData: Omit<Enquiry, 'id' | 'status' | 'created_at'>): Promise<Enquiry> => {
    const newEnquiry: Enquiry = {
      ...enquiryData,
      id: `enq-${Date.now()}`,
      status: 'NEW',
      created_at: new Date().toISOString()
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
    showToast('Thank you! Our estate manager will contact you shortly.', 'success');
    return newEnquiry;
  };

  const updateEnquiryStatus = (enquiryId: string, status: Enquiry['status']) => {
    setEnquiries(prev => prev.map(e => e.id === enquiryId ? { ...e, status } : e));
    showToast(`Enquiry status updated to ${status}.`, 'info');
  };

  // Room CRUD
  const addRoom = (roomData: Omit<Room, 'id'>) => {
    const newRoom: Room = {
      ...roomData,
      id: `room-${Date.now()}`
    };
    setRooms(prev => [...prev, newRoom]);
    showToast(`Room ${newRoom.room_number} added successfully.`, 'success');
  };

  const updateRoom = (id: string, roomUpdates: Partial<Room>) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, ...roomUpdates } : r));
    showToast('Room details updated.', 'success');
  };

  const deleteRoom = (id: string) => {
    setRooms(prev => prev.filter(r => r.id !== id));
    showToast('Room removed.', 'info');
  };

  // Tenant CRUD
  const addTenant = (tenantData: Omit<Tenant, 'id'>) => {
    const newTenant: Tenant = {
      ...tenantData,
      id: `tnt-${Date.now()}`
    };
    setTenants(prev => [newTenant, ...prev]);
    showToast(`Tenant ${newTenant.full_name} registered.`, 'success');
  };

  const updateTenant = (id: string, updates: Partial<Tenant>) => {
    setTenants(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    showToast('Tenant record updated.', 'success');
  };

  const deleteTenant = (id: string) => {
    setTenants(prev => prev.filter(t => t.id !== id));
    showToast('Tenant removed.', 'info');
  };

  // Payment CRUD
  const recordPayment = (paymentData: Omit<PaymentRecord, 'id' | 'receipt_no'>) => {
    const newPayment: PaymentRecord = {
      ...paymentData,
      id: `pay-${Date.now()}`,
      receipt_no: generateReceiptNumber()
    };
    setPayments(prev => [newPayment, ...prev]);
    showToast(`Payment receipt ${newPayment.receipt_no} generated.`, 'success');
  };

  const updatePaymentStatus = (id: string, status: PaymentRecord['status']) => {
    setPayments(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    showToast(`Payment status marked as ${status}.`, 'info');
  };

  // Content CRUD
  const addGalleryItem = (itemData: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...itemData,
      id: `gal-${Date.now()}`
    };
    setGallery(prev => [newItem, ...prev]);
    showToast('Photo added to gallery.', 'success');
  };

  const deleteGalleryItem = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
    showToast('Photo deleted.', 'info');
  };

  const addTestimonial = (testData: Omit<Testimonial, 'id' | 'created_at'>) => {
    const newTest: Testimonial = {
      ...testData,
      id: `test-${Date.now()}`,
      created_at: new Date().toISOString().split('T')[0]
    };
    setTestimonials(prev => [newTest, ...prev]);
    showToast('Review submitted.', 'success');
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    showToast('Testimonial deleted.', 'info');
  };

  const updateSettings = (newSettings: PropertySettings) => {
    setSettings(newSettings);
    showToast('Property settings saved successfully.', 'success');
  };

  // Compute Dashboard Statistics
  const totalRooms = rooms.length;
  const totalBeds = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const occupiedBeds = rooms.reduce((acc, r) => acc + r.occupied_count, 0);
  const availableBeds = Math.max(0, totalBeds - occupiedBeds);
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

  // Monthly revenue calculated from active tenants + paid rent
  const monthlyRevenue = tenants.reduce((acc, t) => acc + (t.status === 'ACTIVE' ? t.monthly_rent : 0), 0) + 48000;
  const pendingBookingsCount = bookings.filter(b => b.booking_status === 'PENDING').length;
  const activeEnquiriesCount = enquiries.filter(e => e.status === 'NEW' || e.status === 'CONTACTED').length;
  const todayVisitsCount = visits.filter(v => v.status === 'SCHEDULED').length;

  const stats: DashboardStats = {
    totalRooms,
    totalBeds,
    occupiedBeds,
    availableBeds,
    occupancyRate,
    monthlyRevenue,
    pendingBookingsCount,
    activeEnquiriesCount,
    todayVisitsCount,
    revenueByMonth: [
      { month: 'Apr', revenue: 480000 },
      { month: 'May', revenue: 540000 },
      { month: 'Jun', revenue: 620000 },
      { month: 'Jul', revenue: 690000 },
      { month: 'Aug', revenue: 750000 }
    ],
    occupancyByType: [
      { type: 'Single', total: 3, occupied: 1 },
      { type: 'Double', total: 4, occupied: 2 },
      { type: 'Triple', total: 3, occupied: 1 }
    ]
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        selectedRoomSlug,
        adminActiveTab,
        navigateTo,
        setAdminActiveTab,

        rooms,
        bookings,
        visits,
        tenants,
        payments,
        enquiries,
        amenities,
        gallery,
        testimonials,
        settings,

        isBookingModalOpen,
        bookingPreselectedRoomId,
        openBookingModal,
        closeBookingModal,

        isVisitModalOpen,
        visitPreselectedRoomType,
        openVisitModal,
        closeVisitModal,

        lightboxImage,
        openLightbox,
        closeLightbox,

        activeInvoiceBooking,
        openInvoiceModal,
        closeInvoiceModal,

        isAdminLoggedIn,
        adminUser,
        loginAdmin,
        logoutAdmin,

        createBooking,
        updateBookingStatus,
        scheduleVisit,
        updateVisitStatus,
        createEnquiry,
        updateEnquiryStatus,

        addRoom,
        updateRoom,
        deleteRoom,

        addTenant,
        updateTenant,
        deleteTenant,

        recordPayment,
        updatePaymentStatus,

        addGalleryItem,
        deleteGalleryItem,
        addTestimonial,
        deleteTestimonial,
        updateSettings,

        stats,

        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
