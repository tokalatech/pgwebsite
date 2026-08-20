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
  PropertySettings 
} from '../types';

export const INITIAL_SETTINGS: PropertySettings = {
  name: "Sai Krishna Boys PG",
  tagline: "A Home Away From Home • Luxury Serviced Accommodation for Men",
  property_type: "Luxury Serviced Boutique Residence",
  phone: "8688953358",
  alt_phone: "96421168451",
  whatsapp: "96421168451",
  // email: "stay@sai-krishna-boys-pg.com",
  address_line1: "Srinivasa Nagar,Yelahanka, Bengaluru",
  address_line2: "Near Reva University",
  landmark: "Near Reva University",
  city: "Bengaluru",
  state: "Karnataka",

  check_in_time: "10:00 AM",
  check_out_time: "12:00 PM",
  gate_closing_time: "11:30 PM (Biometric Overtime with prior warden notice)",
  security_deposit_policy: "1 Month Rent (100% Refundable on 30-day exit notice)",
  mess_timings: {
    breakfast: "07:30 AM – 10:00 AM (Buffet + Fresh Juice)",
    lunch: "12:30 PM – 03:00 PM (Unlimited North & South Indian)",
    evening_tea: "05:00 PM – 06:30 PM (Tea/Coffee + Fresh Snacks)",
    dinner: "08:00 PM – 10:30 PM (Special Weekend Barbeques & Biryani)"
  },
  bank_details: {
    account_name: "SAI KRISHNA BOYS PG",
    bank_name: "HDFC Bank Ltd, Koramangala Branch",
    account_no: "502000920194",
    ifsc: "HDFC00128",
    upi_id: "sai.living@hdfcbank",
    qr_code_note: "Scan to pay booking advance or monthly rent directly via UPI"
  },
  
  nearby_landmarks: [
    // { name: "Sony World Signal / 80ft Road", distance: "400 meters (4 min walk)", type: "METRO" },
    { name: "Reva University Main Gate", distance: "600 meters (7 min walk)", type: "EDUCATION" },
  ]
};

export const INITIAL_ROOMS: Room[] = [
  {
    id: "room-101",
    room_number: "Suite 101",
    name: "Executive Grand Single Suite",
    slug: "executive-grand-single-suite",
    room_type: "SINGLE",
    floor: 1,
    capacity: 1,
    occupied_count: 0,
    price: 24500,
    original_price: 27000,
    security_deposit: 24500,
    description: "Designed for ambitious tech leads, founders, and post-graduates who crave uncompromising privacy and hotel-grade luxury. Includes a private sunset balcony, Queen-size orthopedic memory mattress, dedicated high-efficiency Daikin Inverter AC, designer acoustic wooden wall paneling, and an ergonomic Herman-Miller style executive chair with wide mahogany oak desk.",
    short_description: "Private King Suite with private sunset balcony, ergonomic study desk & ensuite marble bath.",
    size_sqft: 280,
    bed_type: "Queen Ergonomic Orthopedic Bed",
    bathroom_type: "Private Ensuite Italian Marble Bathroom with Rain Shower",
    has_ac: true,
    has_wifi: true,
    has_balcony: true,
    has_workstation: true,
    is_featured: true,
    status: "AVAILABLE",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg",
      "/images/beds3.jpeg",
    ],
    features: [
      "Private Sunset Balcony with coffee lounge seating",
      "Dedicated 300 Mbps Wi-Fi + LAN Port at study table",
      "Daikin 1.5 Ton 5-Star Split AC with whisper-quiet mode",
      "55\" 4K Smart TV with Netflix & Prime Video pre-loaded",
      "Spacious 3-Door Teak Wood Wardrobe with digital locker",
      "Ensuite bathroom with Kohler sanitary ware & instant geyser",
      "Under-bed hydraulic storage & bedside charging docks"
    ],
    included_services: [
      "4-Time Gourmet Meals by In-House Executive Chef",
      "Daily Room & Bathroom Deep Sanitization & Housekeeping",
      "Unlimited Laundry & Steam Pressing Service (Bi-weekly)",
      "100% DG Power Backup including Air Conditioners & Wi-Fi",
      "Complimentary access to Rooftop Gym & Co-Working Hub",
      "Covered 2-Wheeler / 4-Wheeler Basement Parking"
    ]
  },
  {
    id: "room-201",
    room_number: "Room 201",
    name: "Deluxe Balcony Single Room",
    slug: "deluxe-balcony-single-room",
    room_type: "SINGLE",
    floor: 2,
    capacity: 1,
    occupied_count: 0,
    price: 21500,
    original_price: 23500,
    security_deposit: 21500,
    description: "An elegant sanctuary featuring floor-to-ceiling French windows that open into a lush green garden view. Furnished with a plush single orthopedic bed, full-length dressing mirror, sound-dampened acoustic setup, and dedicated workstation.",
    short_description: "Private single room with balcony, silent AC, and bespoke timber finish.",
    size_sqft: 220,
    bed_type: "Single Plush Memory Foam Bed",
    bathroom_type: "Private Ensuite Bathroom with Glass Cubicle",
    has_ac: true,
    has_wifi: true,
    has_balcony: true,
    has_workstation: true,
    is_featured: true,
    status: "AVAILABLE",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg",
      "/images/beds3.jpeg"
    ],
    features: [
      "Acoustic French windows with garden views",
      "Dedicated high-speed study workstation",
      "Split Air Conditioner with remote climate control",
      "2-Door Mirrored Wardrobe with safety vault",
      "Ensuite glass cubicle shower with 24/7 hot water",
      "High-speed dual band Wi-Fi"
    ],
    included_services: [
      "All 3 Daily Chef Meals included",
      "Daily Professional Housekeeping",
      "Weekly Laundry & Ironing (80 pieces/month)",
      "Zero-Latency Wi-Fi & 24/7 Power Backup",
      "Gym & Gaming Lounge Membership"
    ]
  },
  {
    id: "room-202",
    room_number: "Room 202",
    name: "Classic Studio Single Room",
    slug: "classic-studio-single-room",
    room_type: "SINGLE",
    floor: 2,
    capacity: 1,
    occupied_count: 1,
    price: 18500,
    original_price: 20000,
    security_deposit: 18500,
    description: "Compact yet exceptionally well-organized single occupancy room. Perfectly styled with minimalist warm wood accents, recessed warm-white ceiling lighting, ergonomic workspace, and a private ensuite bathroom.",
    short_description: "Private single room with ensuite bath and dedicated study nook.",
    size_sqft: 180,
    bed_type: "Single Custom Comfort Bed",
    bathroom_type: "Private Ensuite Bath with Geyser",
    has_ac: true,
    has_wifi: true,
    has_balcony: false,
    has_workstation: true,
    is_featured: false,
    status: "FULL",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg",
    ],
    features: [
      "Ergonomic study nook with magnetic pin-up board",
      "Inverter AC with power-saver mode",
      "Wardrobe with built-in shoe rack and mirror",
      "Ensuite ceramic bath with instant hot water",
      "Smart card keyless entry door lock"
    ],
    included_services: [
      "Breakfast, Lunch, Evening Snacks & Dinner",
      "Daily Room Cleaning",
      "Bi-Weekly Laundry",
      "High-Speed Wi-Fi & 24/7 DG Power Backup"
    ]
  },
  {
    id: "room-301",
    room_number: "Room 301",
    name: "Executive Twin Sharing Suite",
    slug: "executive-twin-sharing-suite",
    room_type: "DOUBLE",
    floor: 3,
    capacity: 2,
    occupied_count: 1,
    price: 14500,
    original_price: 16000,
    security_deposit: 14500,
    description: "Expansive 320 sq.ft dual-occupancy luxury suite with distinct separation of space. Each resident gets an independent wardrobe, private study workstation with soft LED track lighting, individual bedside power docks, and generous floor space so you never feel cramped.",
    short_description: "Spacious luxury twin sharing room with separate workstations and ensuite bathroom.",
    size_sqft: 320,
    bed_type: "2 Separate Single Orthopedic Beds with Privacy Gap",
    bathroom_type: "Large Attached Marble Bathroom with Dual Vanity Sinks",
    has_ac: true,
    has_wifi: true,
    has_balcony: true,
    has_workstation: true,
    is_featured: true,
    status: "PARTIALLY_AVAILABLE",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg",
      "/images/beds3.jpeg"
    ],
    features: [
      "Wide standing balcony with city skyline views",
      "2 Individual study desks with soft focus desk lamps",
      "Dual 2-door personal wardrobes with lockable drawers",
      "Large attached washroom with separate wet & dry zones",
      "2-Ton Dual Inverter Air Conditioner"
    ],
    included_services: [
      "All 4 Daily Nutritious Meals",
      "Daily Room & Washroom Housekeeping",
      "Laundry with Ironing Included",
      "Full Gym & Co-working Lounge Access",
      "High-Speed Wi-Fi & Power Backup"
    ]
  },
  {
    id: "room-302",
    room_number: "Room 302",
    name: "Premium Dual Comfort Room",
    slug: "premium-dual-comfort-room",
    room_type: "DOUBLE",
    floor: 3,
    capacity: 2,
    occupied_count: 0,
    price: 13500,
    original_price: 15000,
    security_deposit: 13500,
    description: "Thoughtfully balanced double sharing room equipped with premium bedding, private lockers, and separate study zones for each resident. Great ventilation, large windows, and premium wooden laminate flooring.",
    short_description: "Double sharing room with dedicated study desks and large storage wardrobes.",
    size_sqft: 290,
    bed_type: "2 Ergonomic Single Beds",
    bathroom_type: "Attached Modern Ceramic Bathroom",
    has_ac: true,
    has_wifi: true,
    has_balcony: false,
    has_workstation: true,
    is_featured: false,
    status: "AVAILABLE",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg"
    ],
    features: [
      "Individual workstations with ergonomic mesh chairs",
      "2 Full-size storage beds with hydraulic lifting",
      "Dual wardrobes with safety numeric lockers",
      "High-speed mesh Wi-Fi with zero dead spots",
      "Attached bathroom with 24/7 hot water"
    ],
    included_services: [
      "4 Chef-Curated Meals Daily",
      "Daily Cleaning & Sanitization",
      "Regular Laundry Service",
      "High-Speed Internet & Uninterrupted Power"
    ]
  },
  {
    id: "room-401",
    room_number: "Suite 401",
    name: "Club Triple Sharing Suite",
    slug: "club-triple-sharing-suite",
    room_type: "TRIPLE",
    floor: 4,
    capacity: 3,
    occupied_count: 1,
    price: 10500,
    original_price: 12000,
    security_deposit: 10500,
    description: "Extra-large 420 sq.ft suite for 3 residents who want maximum value without compromising on 5-star amenities. Features 3 separate comfortable single beds, 3 independent study stations, personal wardrobes, and an oversized bathroom.",
    short_description: "Budget luxury 3-sharing suite with abundant natural light & individual study desks.",
    size_sqft: 420,
    bed_type: "3 Individual Single Orthopedic Beds",
    bathroom_type: "Attached XL Bathroom with Two Sinks & Instant Geyser",
    has_ac: true,
    has_wifi: true,
    has_balcony: true,
    has_workstation: true,
    is_featured: true,
    status: "PARTIALLY_AVAILABLE",
    images: [
      "/images/beds1.jpeg",
      "/images/beds2.jpeg",
      "/images/beds3.jpeg"
    ],
    features: [
      "Private corner balcony overlooking the courtyard",
      "3 Private study workstations with pin boards",
      "3 Full-size wardrobes with dedicated shoe compartments",
      "Oversized washroom with premium fittings",
      "2-Ton Heavy-Duty Air Conditioner"
    ],
    included_services: [
      "All 4 Daily Hygienic Meals",
      "Daily Room Cleaning",
      "Free Laundry & Ironing",
      "Gym & Rooftop Lounge Access",
      "Wi-Fi & 24/7 Power Backup"
    ]
  }
];

export const INITIAL_AMENITIES: Amenity[] = [
  {
    id: "amenity-1",
    title: "Gourmet Chef-Crafted Meals",
    category: "DINING",
    description: "4 daily meals (Breakfast, Lunch, Evening High-Tea & Dinner) cooked live in a commercial-grade hygiene kitchen using fresh ingredients.",
    icon_name: "UtensilsCrossed",
    is_featured: true,
    details: ["FSSAI-certified kitchen", "Weekly BBQ & Biryani specials", "Nutritious balanced vegetarian & non-veg options", "Custom meal requests during exams/sickness"]
  },
  {
    id: "amenity-2",
    title: "300 Mbps Fiber Mesh Wi-Fi",
    category: "CONNECTIVITY",
    description: "Dual-ISP enterprise Cisco fiber connection with dedicated bandwidth per floor, zero packet loss for remote engineers and gamers.",
    icon_name: "Wifi",
    is_featured: true,
    details: ["Low ping (<10ms) gaming routes", "Dedicated study hall LAN ports", "Zero dead zones across all 5 floors"]
  },
  {
    id: "amenity-3",
    title: "3-Tier 24/7 Biometric Security",
    category: "SECURITY",
    description: "Guarded gates, 64+ HD AI surveillance cameras with 90-day archive, biometric fingerprint access, and resident RFID keys.",
    icon_name: "ShieldCheck",
    is_featured: true,
    details: ["Full-time licensed security guards", "Female warden assistance during daytime", "Emergency SOS buttons on all corridors"]
  },
  {
    id: "amenity-4",
    title: "Fully Air-Conditioned Living",
    category: "COMFORT",
    description: "Every room is equipped with an independent 5-star inverter split AC with ultra-quiet operation and power backup integration.",
    icon_name: "Wind",
    is_featured: true,
    details: ["Independent room temperature control", "Anti-bacterial air filters", "Supported 100% on backup generators"]
  },
  {
    id: "amenity-5",
    title: "Daily Professional Housekeeping",
    category: "SERVICES",
    description: "Hotel-standard daily room dusting, floor wet-mopping, washroom deep sanitization, and trash clearance by trained staff.",
    icon_name: "Sparkles",
    is_featured: true,
    details: ["Diversey certified cleaning chemicals", "Fresh linen & towel change weekly", "Periodic pest control treatments"]
  },
  {
    id: "amenity-6",
    title: "In-House Laundry & Steam Press",
    category: "SERVICES",
    description: "Heavy-duty commercial IFB washing machines & steam iron stations. Clothes returned washed, folded, and crisply pressed.",
    icon_name: "Shirt",
    is_featured: true,
    details: ["No per-kilo weight restriction (fair use)", "Eco-friendly fabric conditioners", "Fast 24-hour turnaround"]
  },
  {
    id: "amenity-7",
    title: "Rooftop Calisthenics & Fitness Gym",
    category: "LIFESTYLE",
    description: "State-of-the-art gym with Olympic barbell sets, dumbbell rack up to 32kg, treadmill, cross-trainer, and yoga deck.",
    icon_name: "Dumbbell",
    is_featured: true,
    details: ["Panoramic skyline view", "Air-conditioned workout area", "Bluetooth sound system"]
  },
  {
    id: "amenity-8",
    title: "Silent Co-Working & Study Hub",
    category: "CONNECTIVITY",
    description: "24/7 soundproof library and productivity zone with ergonomic seating, whiteboards, laser printer, and coffee vending machine.",
    icon_name: "BookOpen",
    is_featured: true,
    details: ["Quiet hours enforced 24/7", "Free black & white printing", "High-speed charging ports at every desk"]
  },
  {
    id: "amenity-9",
    title: "100% DG Uninterrupted Power Backup",
    category: "COMFORT",
    description: "125 kVA automatic diesel generator that kicks in within 5 seconds during city grid outages, running ACs, lights, and Wi-Fi.",
    icon_name: "Zap",
    is_featured: true,
    details: ["Zero dropped zoom/meeting calls", "Dual UPS redundancy for Wi-Fi routers", "Stabilized voltage supply"]
  },
  {
    id: "amenity-10",
    title: "Gaming & Entertainment Lounge",
    category: "LIFESTYLE",
    description: "Recreation hub featuring Sony PlayStation 5 with 4 controllers, 75\" 4K TV, 8-foot Pool table, Foosball, and board games.",
    icon_name: "Gamepad2",
    is_featured: false,
    details: ["Live cricket & Premier League screenings", "FIFA & Mortal Kombat tournaments", "Comfy bean bags & sofa recliners"]
  },
  {
    id: "amenity-11",
    title: "10-Stage RO Mineral Drinking Water",
    category: "SERVICES",
    description: "Commercial water treatment plant with UV + Copper infusion, supplying hot, ambient, and chilled water taps on every floor.",
    icon_name: "Droplets",
    is_featured: false,
    details: ["TDS regularly calibrated between 100-150", "Regular lab water quality audits", "Stainless steel storage tanks"]
  },
  {
    id: "amenity-12",
    title: "Secure Basement Parking",
    category: "LIFESTYLE",
    description: "Covered, well-lit parking with dedicated bays for two-wheelers and cars, EV charging points, and 24/7 CCTV surveillance.",
    icon_name: "Car",
    is_featured: false,
    details: ["Automated boom barrier entry", "Fast EV 2-wheeler charging sockets", "Security guard on duty"]
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Executive Single Suite Interior",
    category: "ROOMS",
    // image_url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    image_url: "/images/beds1.jpeg",
    description: "King bed, ambient wall sconces, private balcony, and custom timber wardrobe.",
    tag: "Suite 101"
  },
  {
    id: "gal-2",
    title: "Gourmet Dining Hall & Chef Buffet",
    category: "DINING",
    // image_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    image_url: "/images/dining-hall.jpeg",
    description: "Air-conditioned luxury dining lounge serving 4 freshly prepared meals daily.",
    tag: "Main Dining"
  },
  {
    id: "gal-3",
    title: "Property Facade & Arrival Portico",
    category: "EXTERIOR",
    // image_url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    image_url: "/images/outview.jpeg",
    description: "Contemporary architectural exterior with lush green landscaping & security gate.",
    tag: "Aura Facade"
  },
  {
    id: "gal-4",
    title: "Twin Sharing Room Workspace & Beds",
    category: "ROOMS",
    // image_url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    image_url: "/images/beds2.jpeg",
    description: "Spacious layout with dual study desks and individual plush memory foam beds.",
    tag: "Room 301"
  },
  
  
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    author_name: "Rohan Malhotra",
    role: "Senior Software Engineer",
    college_or_company: "Amazon Development Centre",
    rating: 5,
    review: "Sai Krishna Residences is completely in a different league compared to regular PGs in Bengaluru. The fiber internet has never had an outage during my late-night deployments, the food tastes like home-cooked goodness without excess oil, and the housekeeping keeps everything spotless every day.",
    room_type: "Executive Grand Single Suite",
    stay_duration: "14 months resident",
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    is_verified: true,
    created_at: "2026-06-12"
  },
  {
    id: "test-2",
    author_name: "Arjun Venkataraman",
    role: "B.Tech Final Year Student",
    college_or_company: "Christ University (Koramangala)",
    rating: 5,
    review: "As a student preparing for campus placements, the 24/7 quiet study library was my biggest advantage. Having chef-cooked meals ready whenever I take a study break saved me so much mental energy. My parents were relieved to see the strict biometric security and peaceful vibe.",
    room_type: "Executive Twin Sharing Suite",
    stay_duration: "9 months resident",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    is_verified: true,
    created_at: "2026-07-04"
  },
  {
    id: "test-3",
    author_name: "Devanshu Sharma",
    role: "Product Designer",
    college_or_company: "Swiggy HQ",
    rating: 5,
    review: "The aesthetic of the rooms is genuinely hotel-like. Real teak wood furniture, sleek matte black fixtures in the bath, and a private balcony where I can sip morning coffee. The manager is proactive and any maintenance request is resolved in under 2 hours.",
    room_type: "Deluxe Balcony Single Room",
    stay_duration: "11 months resident",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    is_verified: true,
    created_at: "2026-05-19"
  },
  {
    id: "test-4",
    author_name: "Aditya Nambiar",
    role: "Chartered Accountant (Articleship)",
    college_or_company: "Deloitte India",
    rating: 5,
    review: "No hidden charges, crystal-clear rent ledger on the portal, and the laundry service with steam ironing is a blessing for formals. The crowd here is educated and respectful. It truly feels like a home away from home.",
    room_type: "Executive Twin Sharing Suite",
    stay_duration: "7 months resident",
    avatar_url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
    is_verified: true,
    created_at: "2026-08-01"
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "bk-1001",
    booking_number: "AURA-BK-9482",
    customer_name: "Vikramaditya Roy",
    email: "vikram.roy@fintech.io",
    phone: "+91 98451 22934",
    guardian_name: "Dr. P. K. Roy",
    guardian_phone: "+91 94330 11982",
    room_id: "room-101",
    room_name: "Executive Grand Single Suite",
    room_type: "SINGLE",
    room_number: "Suite 101",
    move_in_date: "2026-09-01",
    duration_months: 6,
    occupants_count: 1,
    monthly_rent: 24500,
    security_deposit: 24500,
    total_amount_paid: 5000,
    payment_type: "BOOKING_TOKEN",
    payment_status: "PAID",
    booking_status: "CONFIRMED",
    payment_method: "RAZORPAY",
    transaction_id: "pay_N8zL93kX2aBcDe",
    notes: "Requires late check-in around 8 PM due to flight from Kolkata.",
    created_at: "2026-08-16T14:30:00Z"
  },
  {
    id: "bk-1002",
    booking_number: "AURA-BK-9483",
    customer_name: "Siddharth Menon",
    email: "siddharth.m@gmail.com",
    phone: "+91 97412 88410",
    guardian_name: "Rajesh Menon",
    guardian_phone: "+91 98470 55120",
    room_id: "room-301",
    room_name: "Executive Twin Sharing Suite",
    room_type: "DOUBLE",
    room_number: "Room 301",
    move_in_date: "2026-08-25",
    duration_months: 11,
    occupants_count: 1,
    monthly_rent: 14500,
    security_deposit: 14500,
    total_amount_paid: 14500,
    payment_type: "SECURITY_DEPOSIT",
    payment_status: "PAID",
    booking_status: "APPROVED",
    payment_method: "UPI",
    transaction_id: "UPI-429188029312",
    notes: "Prefers bed next to the window.",
    created_at: "2026-08-17T09:15:00Z"
  },
  {
    id: "bk-1003",
    booking_number: "AURA-BK-9484",
    customer_name: "Kabir Sengupta",
    email: "kabir.sen@iiitb.ac.in",
    phone: "+91 88849 01923",
    room_id: "room-201",
    room_name: "Deluxe Balcony Single Room",
    room_type: "SINGLE",
    room_number: "Room 201",
    move_in_date: "2026-09-05",
    duration_months: 3,
    occupants_count: 1,
    monthly_rent: 21500,
    security_deposit: 21500,
    total_amount_paid: 5000,
    payment_type: "BOOKING_TOKEN",
    payment_status: "PAID",
    booking_status: "PENDING",
    payment_method: "CARD",
    transaction_id: "txn_card_88392190",
    notes: "Joining Goldman Sachs internship.",
    created_at: "2026-08-18T18:45:00Z"
  }
];

export const INITIAL_VISITS: Visit[] = [
  {
    id: "vst-1",
    visitor_name: "Tanmay Bansal",
    phone: "+91 98112 34567",
    email: "tanmay.bansal@gmail.com",
    room_type_interest: "SINGLE",
    visit_date: "2026-08-19",
    time_slot: "11:00 AM",
    visit_type: "IN_PERSON",
    status: "SCHEDULED",
    notes: "Interested in Single Suite with balcony. Visiting with father.",
    created_at: "2026-08-17T11:20:00Z"
  },
  {
    id: "vst-2",
    visitor_name: "Nikhil Joshi",
    phone: "+91 99201 88374",
    email: "nikhil.j@microsoft.com",
    room_type_interest: "DOUBLE",
    visit_date: "2026-08-19",
    time_slot: "04:30 PM",
    visit_type: "IN_PERSON",
    status: "SCHEDULED",
    notes: "Relocating from Pune next month for new role at Bellandur office.",
    created_at: "2026-08-18T08:10:00Z"
  },
  {
    id: "vst-3",
    visitor_name: "Pranav Rao",
    phone: "+91 94481 02938",
    email: "pranav.rao@yahoo.com",
    room_type_interest: "SINGLE",
    visit_date: "2026-08-17",
    time_slot: "02:00 PM",
    visit_type: "VIRTUAL_VIDEO_CALL",
    status: "COMPLETED",
    notes: "Showed live video walk of Room 101 and the dining hall. Positive feedback.",
    created_at: "2026-08-15T16:00:00Z"
  }
];

export const INITIAL_TENANTS: Tenant[] = [
  {
    id: "tnt-1",
    full_name: "Rohan Malhotra",
    phone: "+91 98991 22334",
    email: "rohan.m@amazon.com",
    room_id: "room-202",
    room_number: "Room 202",
    room_type: "SINGLE",
    joining_date: "2025-06-01",
    tenure_end_date: "2027-05-31",
    emergency_contact: {
      name: "Suresh Malhotra",
      relation: "Father",
      phone: "+91 98110 44556"
    },
    college_or_company: "Amazon Development Centre",
    id_proof_type: "Aadhaar + Company ID",
    id_verified: true,
    monthly_rent: 18500,
    deposit_paid: 18500,
    rent_due_day: 5,
    status: "ACTIVE",
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "tnt-2",
    full_name: "Arjun Venkataraman",
    phone: "+91 97412 55667",
    email: "arjun.venkat@christ.edu.in",
    room_id: "room-301",
    room_number: "Room 301-A",
    room_type: "DOUBLE",
    joining_date: "2025-11-15",
    tenure_end_date: "2026-10-31",
    emergency_contact: {
      name: "K. Venkataraman",
      relation: "Father",
      phone: "+91 94440 12890"
    },
    college_or_company: "Christ University (Koramangala)",
    id_proof_type: "College ID + Aadhaar Card",
    id_verified: true,
    monthly_rent: 14500,
    deposit_paid: 14500,
    rent_due_day: 5,
    status: "ACTIVE",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "tnt-3",
    full_name: "Deepak Choudhary",
    phone: "+91 88001 99283",
    email: "deepak.c@cred.club",
    room_id: "room-401",
    room_number: "Suite 401-A",
    room_type: "TRIPLE",
    joining_date: "2026-02-01",
    emergency_contact: {
      name: "M. L. Choudhary",
      relation: "Father",
      phone: "+91 94140 33221"
    },
    college_or_company: "CRED (Indiranagar)",
    id_proof_type: "Passport + Offer Letter",
    id_verified: true,
    monthly_rent: 10500,
    deposit_paid: 10500,
    rent_due_day: 5,
    status: "ACTIVE",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: "pay-101",
    receipt_no: "REC-2026-0801",
    tenant_name: "Rohan Malhotra",
    room_number: "Room 202",
    amount: 18500,
    payment_date: "2026-08-03",
    payment_type: "RENT",
    payment_method: "UPI",
    month_year: "August 2026",
    status: "PAID",
    transaction_ref: "UPI/6215091823/HDFC",
    notes: "August Rent cleared on time."
  },
  {
    id: "pay-102",
    receipt_no: "REC-2026-0802",
    tenant_name: "Arjun Venkataraman",
    room_number: "Room 301-A",
    amount: 14500,
    payment_date: "2026-08-05",
    payment_type: "RENT",
    payment_method: "BANK_TRANSFER",
    month_year: "August 2026",
    status: "PAID",
    transaction_ref: "NEFT-HDFC-9938210",
    notes: "Monthly fee with food charges included."
  },
  {
    id: "pay-103",
    receipt_no: "REC-2026-0803",
    tenant_name: "Vikramaditya Roy",
    room_number: "Suite 101",
    amount: 5000,
    payment_date: "2026-08-16",
    payment_type: "BOOKING_TOKEN",
    payment_method: "RAZORPAY",
    month_year: "Advance Booking",
    status: "PAID",
    transaction_ref: "pay_N8zL93kX2aBcDe",
    notes: "Advance Token for move-in 01 Sep 2026."
  },
  {
    id: "pay-104",
    receipt_no: "REC-2026-0804",
    tenant_name: "Deepak Choudhary",
    room_number: "Suite 401-A",
    amount: 10500,
    payment_date: "2026-08-04",
    payment_type: "RENT",
    payment_method: "UPI",
    month_year: "August 2026",
    status: "PAID",
    transaction_ref: "UPI/998127391/GPay",
    notes: "Regular monthly rent."
  }
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-1",
    name: "Aakash Varma",
    phone: "+91 99887 76655",
    email: "aakash.v@gmail.com",
    subject: "Inquiry regarding Single Balcony Suite availability",
    message: "Hi, I am moving to Bengaluru on Sept 1st to join Oracle EGL. Do you have a single room with attached bath and parking available?",
    room_type_interest: "SINGLE",
    status: "CONTACTED",
    created_at: "2026-08-17T15:10:00Z"
  },
  {
    id: "enq-2",
    name: "Karan Johri",
    phone: "+91 98711 22334",
    email: "karan.johri@outlook.com",
    subject: "Twin sharing room for 2 colleagues",
    message: "Me and my colleague are looking for an executive double sharing room for 6 months. Can we schedule a video tour tomorrow?",
    room_type_interest: "DOUBLE",
    status: "NEW",
    created_at: "2026-08-18T19:20:00Z"
  }
];
