export type RoomType = 'SINGLE' | 'DOUBLE' | 'TRIPLE';
export type RoomStatus = 'AVAILABLE' | 'PARTIALLY_AVAILABLE' | 'FULL' | 'MAINTENANCE';

export interface Room {
  id: string;
  room_number: string;
  name: string;
  slug: string;
  room_type: RoomType;
  floor: number;
  capacity: number;
  occupied_count: number;
  price: number;
  original_price?: number;
  security_deposit: number;
  description: string;
  short_description: string;
  size_sqft: number;
  bed_type: string;
  bathroom_type: string;
  has_ac: boolean;
  has_wifi: boolean;
  has_balcony: boolean;
  has_workstation: boolean;
  is_featured: boolean;
  status: RoomStatus;
  images: string[];
  features: string[];
  included_services: string[];
}

export type BookingStatus = 'PENDING' | 'APPROVED' | 'CONFIRMED' | 'CHECKED_IN' | 'CANCELLED';
export type PaymentStatus = 'PAID' | 'PENDING' | 'REFUNDED' | 'FAILED';
export type PaymentType = 'BOOKING_TOKEN' | 'SECURITY_DEPOSIT' | 'FULL_FIRST_MONTH';
export type PaymentMethod = 'UPI' | 'RAZORPAY' | 'BANK_TRANSFER' | 'CARD' | 'CASH';

export interface Booking {
  id: string;
  booking_number: string;
  customer_name: string;
  email: string;
  phone: string;
  guardian_name?: string;
  guardian_phone?: string;
  room_id: string;
  room_name: string;
  room_type: RoomType;
  room_number?: string;
  move_in_date: string;
  duration_months: number;
  occupants_count: number;
  monthly_rent: number;
  security_deposit: number;
  total_amount_paid: number;
  payment_type: PaymentType;
  payment_status: PaymentStatus;
  booking_status: BookingStatus;
  payment_method: PaymentMethod;
  transaction_id?: string;
  notes?: string;
  created_at: string;
  updated_at?: string;
}

export type VisitStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
export type VisitType = 'IN_PERSON' | 'VIRTUAL_VIDEO_CALL';

export interface Visit {
  id: string;
  visitor_name: string;
  phone: string;
  email: string;
  room_type_interest: RoomType | 'ALL';
  visit_date: string;
  time_slot: string;
  visit_type: VisitType;
  status: VisitStatus;
  notes?: string;
  created_at: string;
}

export interface Tenant {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  room_id: string;
  room_number: string;
  room_type: RoomType;
  joining_date: string;
  tenure_end_date?: string;
  emergency_contact: {
    name: string;
    relation: string;
    phone: string;
  };
  college_or_company?: string;
  id_proof_type: string;
  id_verified: boolean;
  monthly_rent: number;
  deposit_paid: number;
  rent_due_day: number;
  status: 'ACTIVE' | 'NOTICE_PERIOD' | 'VACATED';
  avatar_url?: string;
}

export interface PaymentRecord {
  id: string;
  receipt_no: string;
  tenant_name: string;
  room_number: string;
  amount: number;
  payment_date: string;
  payment_type: 'RENT' | 'SECURITY_DEPOSIT' | 'BOOKING_TOKEN' | 'MAINTENANCE' | 'MESS_FEE';
  payment_method: PaymentMethod;
  month_year: string;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  transaction_ref: string;
  notes?: string;
}

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'SCHEDULED_VISIT' | 'CONVERTED' | 'CLOSED';

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  room_type_interest?: RoomType | 'GENERAL';
  status: EnquiryStatus;
  created_at: string;
}

export type MaintenanceCategory = 'ELECTRICAL' | 'PLUMBING' | 'AC' | 'WIFI' | 'FURNITURE' | 'HOUSEKEEPING';
export type MaintenancePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
export type MaintenanceStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CANCELLED';

export interface MaintenanceTicket {
  id: string;
  ticket_id: string;
  room_number: string;
  tenant_name: string;
  category: MaintenanceCategory;
  priority: MaintenancePriority;
  description: string;
  status: MaintenanceStatus;
  created_at: string;
  resolved_at?: string;
}

export type AmenityCategory = 'COMFORT' | 'CONNECTIVITY' | 'SECURITY' | 'LIFESTYLE' | 'DINING' | 'SERVICES';

export interface Amenity {
  id: string;
  title: string;
  category: AmenityCategory;
  description: string;
  icon_name: string;
  is_featured: boolean;
  details?: string[];
}

export type GalleryCategory = 'ALL' | 'ROOMS' | 'DINING' | 'EXTERIOR' | 'COMMON_AREAS' | 'WELLNESS' | 'STUDY';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image_url: string;
  description: string;
  tag?: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  role: string;
  college_or_company: string;
  rating: number;
  review: string;
  room_type: string;
  stay_duration: string;
  avatar_url: string;
  is_verified: boolean;
  created_at: string;
}

export interface PropertySettings {
  name: string;
  tagline: string;
  property_type: string;
  phone: string;
  alt_phone: string;
  whatsapp: string;
  email?: string;
  address_line1: string;
  address_line2: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  google_maps_embed: string;
  google_maps_url: string;
  check_in_time: string;
  check_out_time: string;
  gate_closing_time: string;
  security_deposit_policy: string;
  mess_timings: {
    breakfast: string;
    lunch: string;
    evening_tea: string;
    dinner: string;
  };
  bank_details: {
    account_name: string;
    bank_name: string;
    account_no: string;
    ifsc: string;
    upi_id: string;
    qr_code_note: string;
  };
  social_links: {
    instagram: string;
    linkedin: string;
    youtube: string;
    facebook: string;
  };
  nearby_landmarks: {
    name: string;
    distance: string;
    type: 'COLLEGE' | 'IT_PARK' | 'METRO' | 'HOSPITAL' | 'MALL';
  }[];
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'MANAGER' | 'STAFF';
}

export interface DashboardStats {
  totalRooms: number;
  occupiedBeds: number;
  totalBeds: number;
  availableBeds: number;
  occupancyRate: number;
  monthlyRevenue: number;
  pendingBookingsCount: number;
  activeEnquiriesCount: number;
  todayVisitsCount: number;
  revenueByMonth: { month: string; revenue: number }[];
  occupancyByType: { type: string; total: number; occupied: number }[];
}
