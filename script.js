/**
 * ============================================================================
 * DriveX - Modern Exotic & Supercar Showcase
 * Frontend Engineering (Vanilla JavaScript ES6+ / Vite & Production Ready)
 * 
 * CORE MODULES & FEATURES:
 * 1. Comprehensive Car Catalog Dataset & High-Res Image Galleries
 * 2. Application State Management & LocalStorage Persistence (Theme, Favs, Compare)
 * 3. Light / Dark Mode Toggle with HTML & Body Class Synchronization
 * 4. Instant Live Search, Multi-Criteria Filtering (Category, Brand, Max Price), & Sorting
 * 5. Featured Cars Hero Carousel (Auto-play, Touch Swipe, Manual Controls, Progress Bar)
 * 6. Animated Milestone Statistics Counters (IntersectionObserver)
 * 7. Interactive Car Details HUD Modal with Multi-Image Gallery Slider
 * 8. Car Comparison Tool (Select up to 2 vehicles, sticky tray, side-by-side specs, winner highlights)
 * 9. Responsive Mobile Navigation Drawer & Smooth Scroll
 * 10. Client-Side Contact Form Validation with Real-time Feedback & Loading State
 * 11. Global Event Delegation & Window Function Exports for Production Bundling
 * ============================================================================
 */

// ============================================================================
// 1. CAR CATALOG DATASET (Complete Specifications & High-Res Image Galleries)
// ============================================================================
const CARS_DATABASE = [
  {
    id: "porsche-911-gt3rs",
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2024,
    category: "Track Special",
    price: 241300,
    hp: 518,
    zeroToSixty: "3.0s",
    topSpeed: "184 mph",
    transmission: "7-Speed PDK Dual-Clutch",
    engine: "4.0L Naturally Aspirated Boxer-6",
    mileage: "850 mi",
    featured: true,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The 911 GT3 RS is purposefully designed for uncompromising circuit performance. Featuring active motorsport aerodynamics, extreme carbon fiber lightweighting, and a roaring 9,000 RPM naturally aspirated flat-six powerplant.",
    features: [
      "Active Drag Reduction System (DRS)",
      "Full Carbon Fiber Bucket Racing Seats",
      "Motorsport Double-Wishbone Front Axle",
      "PCCB Carbon Ceramic Matrix Brakes",
      "Porsche Track Precision App Telemetry",
      "Weissach Package Magnesium Wheels"
    ]
  },
  {
    id: "ferrari-sf90-stradale",
    brand: "Ferrari",
    model: "SF90 Stradale",
    year: 2024,
    category: "Hypercar",
    price: 528765,
    hp: 986,
    zeroToSixty: "2.5s",
    topSpeed: "211 mph",
    transmission: "8-Speed Dual-Clutch F1",
    engine: "4.0L Twin-Turbo V8 + 3 Electric Motors",
    mileage: "320 mi",
    featured: true,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Ferrari's flagship plug-in hybrid hypercar combines a blistering twin-turbocharged V8 with three electric motors to deliver near-instantaneous 4WD acceleration and unmatched Maranello racing pedigree.",
    features: [
      "eManettino Digital Drive Mode Selector",
      "RAC-e Electric Front Axle Torque Vectoring",
      "16-inch Curved Digital Instrument Cockpit",
      "FDE 2.0 Dynamic Lateral Brake Control",
      "Forged Lightweight Wheels with Titanium Bolts",
      "Assetto Fiorano Aerodynamic Package"
    ]
  },
  {
    id: "lamborghini-huracan-sterrato",
    brand: "Lamborghini",
    model: "Huracán Sterrato",
    year: 2024,
    category: "Supercar",
    price: 278972,
    hp: 602,
    zeroToSixty: "3.4s",
    topSpeed: "162 mph",
    transmission: "7-Speed LDF Dual-Clutch",
    engine: "5.2L Naturally Aspirated V10",
    mileage: "1,200 mi",
    featured: true,
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Defying traditional supercar boundaries, the Huracán Sterrato is engineered for high-speed thrills across asphalt, gravel, and dirt trails with heightened ground clearance and reinforced underbody armor.",
    features: [
      "Raised Ground Clearance (+44mm Lift)",
      "Reinforced Aluminum Front Underbody Protection",
      "Integrated Dual Rally Hood Headlights",
      "Custom Bridgestone Dueler All-Terrain Tires",
      "Roof Air Scoop Direct Engine Induction",
      "Exclusive LDVI Off-Road Rally Calibration"
    ]
  },
  {
    id: "mclaren-720s-coupe",
    brand: "McLaren",
    model: "720S Performance",
    year: 2023,
    category: "Supercar",
    price: 310500,
    hp: 710,
    zeroToSixty: "2.8s",
    topSpeed: "212 mph",
    transmission: "7-Speed Seamless Shift Gearbox",
    engine: "4.0L Twin-Turbo M840T V8",
    mileage: "3,400 mi",
    featured: true,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Sculpted by aerodynamic necessity, the McLaren 720S features distinctive dihedral butterfly doors and a carbon Monocage II chassis that produces incredible stiffness, agility, and pure supercar drama.",
    features: [
      "Full Carbon Fiber Monocage II Chassis",
      "Proactive Chassis Control II Hydraulics",
      "Variable Drift Control (VDC) System",
      "Motorized Folding Driver Instrument Cluster",
      "Active Rear Airbrake Wing System",
      "Bowers & Wilkins 12-Speaker Sound Suite"
    ]
  },
  {
    id: "aston-martin-dbs",
    brand: "Aston Martin",
    model: "DBS Superleggera",
    year: 2024,
    category: "Grand Tourer",
    price: 334700,
    hp: 715,
    zeroToSixty: "3.2s",
    topSpeed: "211 mph",
    transmission: "ZF 8-Speed Automatic",
    engine: "5.2L Twin-Turbocharged V12",
    mileage: "1,150 mi",
    featured: true,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The ultimate production Aston Martin: an impeccably proportioned super grand tourer with ferocious V12 torque wrapped inside athletic carbon fiber coachwork and bespoke British luxury.",
    features: [
      "Aeroblade II Aerodynamic Downforce System",
      "Hand-Stitched Quilted Semi-Aniline Leather",
      "Carbon Ceramic Matrix (CCM) Braking",
      "Quad Matte Black Performance Exhaust Outlets",
      "Three-Stage Adaptive Damping Suspension",
      "360-Degree Surround View Camera Suite"
    ]
  },
  {
    id: "bmw-m8-competition",
    brand: "BMW",
    model: "M8 Competition Coupé",
    year: 2024,
    category: "Grand Tourer",
    price: 138800,
    hp: 617,
    zeroToSixty: "3.0s",
    topSpeed: "190 mph",
    transmission: "8-Speed M Steptronic with Drivelogic",
    engine: "4.4L BMW M TwinPower Turbo V8",
    mileage: "2,100 mi",
    featured: false,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Combining track-honed precision with refined grand touring poise, the M8 Competition commands the road with switchable M xDrive, an aggressive aerodynamic profile, and full Merino leather luxury.",
    features: [
      "M xDrive with Switchable Pure 2WD RWD Mode",
      "M Carbon Ceramic High-Performance Brakes",
      "Carbon Fiber Double-Bubble Aerodynamic Roof",
      "M Sport Dual-Branch Valved Exhaust System",
      "Harman Kardon Premium Surround Sound",
      "Live Cockpit Professional HUD with M Modes"
    ]
  },
  {
    id: "mercedes-amg-gt-black",
    brand: "Mercedes-AMG",
    model: "AMG GT Black Series",
    year: 2023,
    category: "Track Special",
    price: 325000,
    hp: 720,
    zeroToSixty: "3.1s",
    topSpeed: "202 mph",
    transmission: "AMG SPEEDSHIFT 7G-DCT",
    engine: "4.0L Flat-Plane Crank Biturbo V8",
    mileage: "620 mi",
    featured: false,
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The pinnacle of Affalterbach track engineering. Featuring an ultra-responsive flat-plane crank V8, extensive carbon aerodynamics directly from GT3 racing, and adjustable front carbon splitters.",
    features: [
      "Motorsport Flat-Plane Crankshaft Engine",
      "Two-Stage Active Carbon Rear Aerofoil Wing",
      "AMG 9-Step Motorsport Traction Control",
      "Full Carbon Fiber Vented Hood & Hatch",
      "Titanium Roll Cage Cabin Structure",
      "Forged AMG 10-Spoke Lightweight Wheels"
    ]
  },
  {
    id: "audi-r8-v10-performance",
    brand: "Audi",
    model: "R8 V10 Performance",
    year: 2024,
    category: "Supercar",
    price: 209700,
    hp: 602,
    zeroToSixty: "3.1s",
    topSpeed: "205 mph",
    transmission: "7-Speed S tronic Dual-Clutch",
    engine: "5.2L FSI Naturally Aspirated V10",
    mileage: "1,890 mi",
    featured: false,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A legendary mid-engine masterpiece. The Audi R8 delivers a breathtaking high-revving symphony, Quattro all-wheel drive stability, and signature laser light technology in a versatile daily-drivable package.",
    features: [
      "Quattro All-Wheel Drive with Sport Rear Diff",
      "Audi Laser Headlights with Dynamic Indicators",
      "Monoposto Driver-Centric Virtual Cockpit",
      "Carbon Sigma Exterior Aero Sideblades",
      "Bang & Olufsen Sound with Headrest Speakers",
      "Milled Titanium Center-Lock Wheels"
    ]
  },
  {
    id: "ford-mustang-shelby-gt500",
    brand: "Ford",
    model: "Shelby GT500 Heritage",
    year: 2023,
    category: "Track Special",
    price: 79420,
    hp: 760,
    zeroToSixty: "3.3s",
    topSpeed: "180 mph",
    transmission: "TREMEC 7-Speed Dual-Clutch",
    engine: "5.2L Supercharged Predator V8",
    mileage: "4,100 mi",
    featured: false,
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The most powerful street-legal Ford ever engineered. Packing 760 supercharged horses, massive Brembo brakes, and adaptive MagneRide damping, the GT500 dominates both drag strips and technical road courses.",
    features: [
      "Eaton 2.65L Inverted Supercharger System",
      "Brembo 420mm Two-Piece Front Rotors",
      "MagneRide Active Real-Time Damping",
      "Electronic Launch Control with Line Lock",
      "Exposed Carbon Fiber Track Aero Wing",
      "Recaro Leather & Alcantara Sport Buckets"
    ]
  },
  {
    id: "chevrolet-corvette-z06",
    brand: "Chevrolet",
    model: "Corvette Z06 3LZ",
    year: 2024,
    category: "Supercar",
    price: 126150,
    hp: 670,
    zeroToSixty: "2.6s",
    topSpeed: "195 mph",
    transmission: "8-Speed Dual-Clutch Paddle Shift",
    engine: "5.5L Flat-Plane Crank LT6 V8",
    mileage: "1,540 mi",
    featured: false,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Home of the world's highest-horsepower naturally aspirated production V8. Screaming up to an exhilarating 8,600 RPM, the Z06 challenges exotic European rivals with world-class aerodynamics and razor-sharp reflexes.",
    features: [
      "LT6 8,600 RPM Flat-Plane Crank Hand-Built V8",
      "Magnetic Selective Ride Control 4.0",
      "Full Carbon Fiber Ground Effects Package",
      "Performance Data Recorder (PDR) with 1080p",
      "Level 3 Carbon Fiber Interior Trim Package",
      "Carbon Ceramic Matrix Rotors with Red Calipers"
    ]
  }
];

// Popular Brands Dataset
const POPULAR_BRANDS = [
  { name: "Porsche", icon: "fa-solid fa-shield-halved", country: "Germany" },
  { name: "Ferrari", icon: "fa-solid fa-horse-head", country: "Italy" },
  { name: "Lamborghini", icon: "fa-solid fa-bullseye", country: "Italy" },
  { name: "McLaren", icon: "fa-solid fa-bolt", country: "United Kingdom" },
  { name: "Aston Martin", icon: "fa-solid fa-feather-pointed", country: "United Kingdom" },
  { name: "BMW", icon: "fa-solid fa-gauge-high", country: "Germany" },
  { name: "Mercedes-AMG", icon: "fa-solid fa-star", country: "Germany" },
  { name: "Audi", icon: "fa-solid fa-circle-nodes", country: "Germany" }
];

// ============================================================================
// 2. STATE MANAGEMENT & LOCALSTORAGE SYNCHRONIZATION
// ============================================================================
const STORAGE_KEYS = {
  THEME: "drivex_theme",
  FAVORITES: "drivex_favorites",
  COMPARISON: "drivex_comparison"
};

// Safe LocalStorage getters
function getStoredTheme() {
  try {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      if (stored === "light" || stored === "dark") return stored;
    }
  } catch (e) {
    console.warn("LocalStorage theme access warning:", e);
  }
  return "dark";
}

function getStoredFavorites() {
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter(id => typeof id === "string");
      }
    }
  } catch (e) {
    console.warn("LocalStorage favorites access warning:", e);
  }
  return [];
}

function getStoredComparison() {
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPARISON);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter(id => typeof id === "string");
      }
    }
  } catch (e) {
    console.warn("LocalStorage comparison access warning:", e);
  }
  return [];
}

// Global Application State
const State = {
  theme: getStoredTheme(),
  favorites: getStoredFavorites(),
  comparison: getStoredComparison(),
  filters: {
    searchQuery: "",
    brand: "All",
    category: "All",
    maxPrice: 600000,
    sortBy: "featured",
    favoritesOnly: false
  },
  modal: {
    activeCarId: null,
    galleryIndex: 0
  },
  carousel: {
    slides: CARS_DATABASE.filter(car => car.featured),
    currentIndex: 0,
    intervalId: null,
    isPlaying: true,
    progress: 0,
    progressIntervalId: null,
    slideDuration: 4500
  }
};

// ============================================================================
// 3. DOM ELEMENTS CACHE
// ============================================================================
const DOM = {
  // Navigation & Theme
  header: document.getElementById("header"),
  navMenu: document.getElementById("navMenu"),
  navBackdrop: document.getElementById("navBackdrop"),
  hamburgerBtn: document.getElementById("hamburgerBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  themeIcon: document.getElementById("themeToggleIcon"),
  navLinks: document.querySelectorAll(".nav-link"),
  
  // Grids & Sections
  popularBrandsGrid: document.getElementById("popularBrandsGrid"),
  carsGrid: document.getElementById("carsGrid"),
  carsResultCount: document.getElementById("carsResultCount"),
  
  // Filter & Search Controls
  searchInput: document.getElementById("carSearchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  brandFilterSelect: document.getElementById("brandFilterSelect"),
  priceRangeInput: document.getElementById("priceRangeInput"),
  priceRangeVal: document.getElementById("priceRangeValue"),
  carSortSelect: document.getElementById("carSortSelect"),
  categoryFilterTabs: document.querySelectorAll(".filter-btn:not(.filter-btn-fav)"),
  favFilterBtn: document.getElementById("favFilterBtn"),
  favFilterCount: document.getElementById("favFilterCount"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  
  // Featured Carousel
  featuredCarousel: document.getElementById("featuredCarousel"),
  carouselProgressBar: document.getElementById("carouselProgressBar"),
  carouselIndicators: document.getElementById("carouselIndicators"),
  carouselPrevBtn: document.getElementById("carouselPrevBtn"),
  carouselNextBtn: document.getElementById("carouselNextBtn"),
  carouselPlayPauseBtn: document.getElementById("carouselPlayPauseBtn"),
  carouselPlayPauseIcon: document.getElementById("carouselPlayPauseIcon"),
  carouselWrapper: document.getElementById("featuredCarouselWrapper"),
  
  // Details Modal Dialog
  detailsModal: document.getElementById("carDetailsModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalHeroImg: document.getElementById("modalHeroImg"),
  galleryPrevBtn: document.getElementById("galleryPrevBtn"),
  galleryNextBtn: document.getElementById("galleryNextBtn"),
  galleryCounterText: document.getElementById("galleryCounterText"),
  modalFavBtn: document.getElementById("modalFavBtn"),
  modalFavIcon: document.getElementById("modalFavIcon"),
  modalThumbnailsStrip: document.getElementById("modalThumbnailsStrip"),
  modalBrand: document.getElementById("modalBrand"),
  modalTitle: document.getElementById("modalTitle"),
  modalPrice: document.getElementById("modalPrice"),
  modalHp: document.getElementById("modalHp"),
  modalMileage: document.getElementById("modalMileage"),
  modalZeroToSixty: document.getElementById("modalZeroToSixty"),
  modalTopSpeed: document.getElementById("modalTopSpeed"),
  modalTransmission: document.getElementById("modalTransmission"),
  modalEngine: document.getElementById("modalEngine"),
  modalDescription: document.getElementById("modalDescription"),
  modalFeaturesList: document.getElementById("modalFeaturesList"),
  modalInquireBtn: document.getElementById("modalInquireBtn"),
  modalCompareBtn: document.getElementById("modalCompareBtn"),
  
  // Comparison Dock & Modal
  comparisonDock: document.getElementById("comparisonDock"),
  comparisonCountText: document.getElementById("comparisonCountText"),
  comparisonSlots: document.getElementById("comparisonSlots"),
  openComparisonModalBtn: document.getElementById("openComparisonModalBtn"),
  clearComparisonBtn: document.getElementById("clearComparisonBtn"),
  comparisonModal: document.getElementById("carComparisonModal"),
  comparisonModalCloseBtn: document.getElementById("comparisonModalCloseBtn"),
  comparisonModalBody: document.getElementById("comparisonModalBody"),
  
  // Contact Form
  contactForm: document.getElementById("contactForm"),
  contactName: document.getElementById("contactName"),
  contactEmail: document.getElementById("contactEmail"),
  contactSubject: document.getElementById("contactSubject"),
  contactMessage: document.getElementById("contactMessage"),
  nameError: document.getElementById("nameError"),
  emailError: document.getElementById("emailError"),
  subjectError: document.getElementById("subjectError"),
  messageError: document.getElementById("messageError"),
  contactSubmitBtn: document.getElementById("contactSubmitBtn"),
  formSuccessBanner: document.getElementById("formSuccessBanner"),
  
  // Utilities
  toastContainer: document.getElementById("toastContainer"),
  scrollTopBtn: document.getElementById("scrollTopBtn"),
  newsletterForm: document.getElementById("newsletterForm")
};

// ============================================================================
// 4. FORMATTING & TOAST UTILITIES
// ============================================================================
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function showToast(message, icon = "fa-solid fa-circle-check", type = "info") {
  const container = DOM.toastContainer || document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="${icon} text-accent"></i> <span>${message}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ============================================================================
// 5. THEME SYSTEM (Dark / Light Mode & LocalStorage Sync)
// ============================================================================
function applyTheme(theme) {
  State.theme = theme;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    }
  } catch (e) {}

  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);
  document.documentElement.setAttribute("data-theme", theme);

  const iconEl = DOM.themeIcon || document.getElementById("themeToggleIcon");
  if (iconEl) {
    iconEl.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
  }

  const toggleBtn = DOM.themeToggleBtn || document.getElementById("themeToggleBtn");
  if (toggleBtn) {
    toggleBtn.setAttribute("title", isLight ? "Switch to Dark Mode" : "Switch to Light Mode");
    toggleBtn.setAttribute("aria-label", isLight ? "Switch to Dark Mode" : "Switch to Light Mode");
  }
}

function toggleTheme() {
  const nextTheme = State.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  showToast(`Switched to ${nextTheme === "dark" ? "Stealth Dark" : "Daylight Crisp"} Theme`, "fa-solid fa-circle-half-stroke");
}

// ============================================================================
// 6. POPULAR BRANDS MODULE
// ============================================================================
function renderPopularBrands() {
  const grid = DOM.popularBrandsGrid || document.getElementById("popularBrandsGrid");
  if (!grid) return;

  grid.innerHTML = POPULAR_BRANDS.map(brand => {
    const carCount = CARS_DATABASE.filter(c => c.brand.toLowerCase() === brand.name.toLowerCase()).length;
    const isActive = State.filters.brand.toLowerCase() === brand.name.toLowerCase();
    
    return `
      <div 
        class="brand-card ${isActive ? 'active-brand' : ''}" 
        data-action="filter-brand"
        data-brand="${brand.name}"
        role="button" 
        tabindex="0" 
        aria-label="Filter by ${brand.name}"
      >
        <div class="brand-icon">
          <i class="${brand.icon}"></i>
        </div>
        <div class="brand-name">${brand.name}</div>
        <div class="brand-count">${carCount} ${carCount === 1 ? 'Model Available' : 'Models Available'}</div>
      </div>
    `;
  }).join("");
}

function filterCarsByBrand(brandName) {
  if (State.filters.brand.toLowerCase() === brandName.toLowerCase()) {
    State.filters.brand = "All";
    const select = DOM.brandFilterSelect || document.getElementById("brandFilterSelect");
    if (select) select.value = "All";
    showToast(`Cleared brand filter: Showing all marques`, "fa-solid fa-rotate-left");
  } else {
    State.filters.brand = brandName;
    const select = DOM.brandFilterSelect || document.getElementById("brandFilterSelect");
    if (select) select.value = brandName;
    showToast(`Filtering inventory by ${brandName}`, "fa-solid fa-filter");
  }
  
  renderPopularBrands();
  renderCarsGrid();
  
  const carsSection = document.getElementById("cars");
  if (carsSection) {
    carsSection.scrollIntoView({ behavior: "smooth" });
  }
}

// ============================================================================
// 7. FEATURED CARS HERO CAROUSEL MODULE
// ============================================================================
function renderFeaturedCarousel() {
  const carousel = DOM.featuredCarousel || document.getElementById("featuredCarousel");
  if (!carousel) return;

  const slides = State.carousel.slides;
  if (!slides || slides.length === 0) return;

  carousel.innerHTML = slides.map((car, idx) => {
    const isFav = State.favorites.includes(car.id);
    const isComparing = State.comparison.includes(car.id);
    const isActive = idx === State.carousel.currentIndex;

    return `
      <div class="carousel-slide ${isActive ? 'active' : ''}" data-index="${idx}" id="carousel-slide-${idx}">
        <div class="carousel-slide-image-col">
          <div class="carousel-slide-badge">
            <i class="fa-solid fa-star text-accent"></i>
            <span>Featured Spotlight</span>
          </div>
          <img 
            src="${car.image}" 
            alt="${car.brand} ${car.model}" 
            class="carousel-slide-img" 
            referrerpolicy="no-referrer"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';"
          />
        </div>
        <div class="carousel-slide-content-col">
          <div class="carousel-slide-brand">${car.brand} • ${car.category}</div>
          <h3 class="carousel-slide-title">${car.model}</h3>
          <p class="carousel-slide-desc">${car.description}</p>
          
          <div class="carousel-slide-specs-row">
            <div class="carousel-spec-box">
              <span class="carousel-spec-val">${car.hp} HP</span>
              <span class="carousel-spec-lbl">Power</span>
            </div>
            <div class="carousel-spec-box">
              <span class="carousel-spec-val">${car.zeroToSixty}</span>
              <span class="carousel-spec-lbl">0-60 MPH</span>
            </div>
            <div class="carousel-spec-box">
              <span class="carousel-spec-val">${car.topSpeed}</span>
              <span class="carousel-spec-lbl">Top Speed</span>
            </div>
          </div>

          <div class="carousel-slide-footer">
            <div class="carousel-price-wrapper">
              <span class="carousel-price-lbl">Starting Price</span>
              <span class="carousel-price-val">${formatCurrency(car.price)}</span>
            </div>
            <div class="carousel-actions-row">
              <button 
                type="button" 
                class="btn-card-compare ${isComparing ? 'is-comparing' : ''}" 
                data-action="toggle-compare"
                data-id="${car.id}"
                title="${isComparing ? 'Remove from comparison' : 'Add to compare'}"
                aria-label="Toggle comparison"
              >
                <i class="fa-solid fa-code-compare"></i>
              </button>
              <button 
                type="button" 
                class="btn-card-compare ${isFav ? 'is-comparing' : ''}" 
                data-action="toggle-fav"
                data-id="${car.id}"
                title="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
                aria-label="Toggle favorite"
              >
                <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
              </button>
              <button 
                type="button" 
                class="btn btn-primary btn-sm" 
                data-action="open-modal"
                data-id="${car.id}"
              >
                <span>View Details</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Render Indicators
  const indicators = DOM.carouselIndicators || document.getElementById("carouselIndicators");
  if (indicators) {
    indicators.innerHTML = slides.map((_, idx) => `
      <div 
        class="carousel-dot ${idx === State.carousel.currentIndex ? 'active' : ''}" 
        data-action="go-slide"
        data-slide-index="${idx}"
        role="button" 
        aria-label="Go to slide ${idx + 1}"
        tabindex="0"
      ></div>
    `).join("");
  }
}

function goToCarouselSlide(index) {
  const slides = State.carousel.slides;
  if (!slides || slides.length === 0) return;

  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  State.carousel.currentIndex = index;
  renderFeaturedCarousel();
  resetCarouselProgress();
}

function nextCarouselSlide() {
  goToCarouselSlide(State.carousel.currentIndex + 1);
}

function prevCarouselSlide() {
  goToCarouselSlide(State.carousel.currentIndex - 1);
}

function resetCarouselProgress() {
  State.carousel.progress = 0;
  const bar = DOM.carouselProgressBar || document.getElementById("carouselProgressBar");
  if (bar) {
    bar.style.width = "0%";
  }
}

function startCarouselTimer() {
  stopCarouselTimer();
  
  const stepMs = 50;
  const totalSteps = State.carousel.slideDuration / stepMs;
  
  State.carousel.progressIntervalId = setInterval(() => {
    if (!State.carousel.isPlaying) return;

    State.carousel.progress += (100 / totalSteps);
    const bar = DOM.carouselProgressBar || document.getElementById("carouselProgressBar");
    if (bar) {
      bar.style.width = `${Math.min(State.carousel.progress, 100)}%`;
    }

    if (State.carousel.progress >= 100) {
      nextCarouselSlide();
    }
  }, stepMs);
}

function stopCarouselTimer() {
  if (State.carousel.progressIntervalId) {
    clearInterval(State.carousel.progressIntervalId);
    State.carousel.progressIntervalId = null;
  }
}

function toggleCarouselPlayPause() {
  State.carousel.isPlaying = !State.carousel.isPlaying;
  const icon = DOM.carouselPlayPauseIcon || document.getElementById("carouselPlayPauseIcon");
  if (icon) {
    icon.className = State.carousel.isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
  }
  const btn = DOM.carouselPlayPauseBtn || document.getElementById("carouselPlayPauseBtn");
  if (btn) {
    btn.title = State.carousel.isPlaying ? "Pause Autoplay" : "Resume Autoplay";
  }
  showToast(State.carousel.isPlaying ? "Carousel autoplay resumed" : "Carousel autoplay paused", "fa-solid fa-circle-info");
}

function initFeaturedCarousel() {
  renderFeaturedCarousel();
  startCarouselTimer();

  const nextBtn = DOM.carouselNextBtn || document.getElementById("carouselNextBtn");
  const prevBtn = DOM.carouselPrevBtn || document.getElementById("carouselPrevBtn");
  const playPauseBtn = DOM.carouselPlayPauseBtn || document.getElementById("carouselPlayPauseBtn");
  const wrapper = DOM.carouselWrapper || document.getElementById("featuredCarouselWrapper");

  if (nextBtn) nextBtn.addEventListener("click", nextCarouselSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevCarouselSlide);
  if (playPauseBtn) playPauseBtn.addEventListener("click", toggleCarouselPlayPause);

  if (wrapper) {
    wrapper.addEventListener("mouseenter", () => {
      State.carousel.isPlaying = false;
    });
    wrapper.addEventListener("mouseleave", () => {
      const icon = DOM.carouselPlayPauseIcon || document.getElementById("carouselPlayPauseIcon");
      if (icon && icon.classList.contains("fa-pause")) {
        State.carousel.isPlaying = true;
      }
    });

    // Touch Swipe Support
    let startX = 0;
    let endX = 0;
    wrapper.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    wrapper.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX;
      if (startX - endX > 45) {
        nextCarouselSlide();
      } else if (endX - startX > 45) {
        prevCarouselSlide();
      }
    }, { passive: true });
  }
}

// ============================================================================
// 8. ANIMATED MILESTONE STATISTICS COUNTERS (IntersectionObserver)
// ============================================================================
function initStatsCounters() {
  const statNumbers = document.querySelectorAll(".stat-number");
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        if (!isNaN(target)) {
          animateCounter(el, target);
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentVal = Math.floor(easeOut * target);

    element.textContent = currentVal.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}

// ============================================================================
// 9. CARS CATALOG FILTERING, SEARCH, & RENDERING ENGINE
// ============================================================================
function getFilteredAndSortedCars() {
  const { searchQuery, brand, category, maxPrice, sortBy, favoritesOnly } = State.filters;

  let results = CARS_DATABASE.filter(car => {
    // 1. Search Query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      const matchBrand = car.brand.toLowerCase().includes(q);
      const matchModel = car.model.toLowerCase().includes(q);
      const matchEngine = car.engine.toLowerCase().includes(q);
      const matchCategory = car.category.toLowerCase().includes(q);
      const matchYear = car.year.toString().includes(q);
      if (!matchBrand && !matchModel && !matchEngine && !matchCategory && !matchYear) {
        return false;
      }
    }

    // 2. Brand Filter
    if (brand !== "All" && car.brand.toLowerCase() !== brand.toLowerCase()) {
      return false;
    }

    // 3. Category Filter
    if (category !== "All" && car.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }

    // 4. Max Price Filter
    if (car.price > maxPrice) {
      return false;
    }

    // 5. Favorites Only Filter
    if (favoritesOnly && !State.favorites.includes(car.id)) {
      return false;
    }

    return true;
  });

  // Sorting
  switch (sortBy) {
    case "price-asc":
      results.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      results.sort((a, b) => b.price - a.price);
      break;
    case "power-desc":
      results.sort((a, b) => b.hp - a.hp);
      break;
    case "mileage-asc":
      results.sort((a, b) => parseInt(a.mileage.replace(/\D/g, ""), 10) - parseInt(b.mileage.replace(/\D/g, ""), 10));
      break;
    case "name-asc":
      results.sort((a, b) => a.model.localeCompare(b.model));
      break;
    case "featured":
    default:
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }

  return results;
}

function renderCarsGrid() {
  const grid = DOM.carsGrid || document.getElementById("carsGrid");
  if (!grid) return;

  const cars = getFilteredAndSortedCars();
  
  // Results count
  const countEl = DOM.carsResultCount || document.getElementById("carsResultCount");
  if (countEl) {
    const total = CARS_DATABASE.length;
    if (cars.length === total) {
      countEl.textContent = `Showing all ${total} exotic vehicles`;
    } else {
      countEl.textContent = `Showing ${cars.length} of ${total} vehicles matching criteria`;
    }
  }

  // Favorites count
  const favCountEl = DOM.favFilterCount || document.getElementById("favFilterCount");
  if (favCountEl) {
    favCountEl.textContent = State.favorites.length;
  }

  // Empty state
  if (cars.length === 0) {
    grid.innerHTML = `
      <div class="empty-cars-state">
        <div class="empty-icon"><i class="fa-solid fa-car-burst"></i></div>
        <h3 class="empty-title">No Matching Supercars Found</h3>
        <p class="empty-desc">
          No vehicles in our current fleet match your selected search terms or price filter parameters. Try resetting your criteria.
        </p>
        <button type="button" class="btn btn-primary" data-action="reset-filters">
          <i class="fa-solid fa-rotate-left"></i>
          <span>Reset All Filters</span>
        </button>
      </div>
    `;
    return;
  }

  // Render cards
  grid.innerHTML = cars.map(car => {
    const isFav = State.favorites.includes(car.id);
    const isComparing = State.comparison.includes(car.id);

    return `
      <div class="car-card" id="car-card-${car.id}">
        <!-- Image & Badges -->
        <div class="car-image-container">
          <span class="car-tag-brand">${car.brand}</span>
          
          <button 
            type="button" 
            class="card-fav-btn ${isFav ? 'is-favorite' : ''}" 
            data-action="toggle-fav"
            data-id="${car.id}"
            aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
            title="${isFav ? 'Saved in Favorites' : 'Add to Favorites'}"
          >
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>

          <button 
            type="button" 
            class="card-compare-badge ${isComparing ? 'is-comparing' : ''}" 
            data-action="toggle-compare"
            data-id="${car.id}"
            title="${isComparing ? 'Remove from side-by-side comparison' : 'Add to compare (up to 2)'}"
          >
            <i class="fa-solid fa-code-compare"></i>
            <span>${isComparing ? 'Comparing' : 'Compare'}</span>
          </button>

          <img 
            src="${car.image}" 
            alt="${car.brand} ${car.model}" 
            class="car-image" 
            loading="lazy" 
            referrerpolicy="no-referrer"
            data-action="open-modal"
            data-id="${car.id}"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';"
          />
        </div>

        <!-- Content -->
        <div class="car-content">
          <div class="car-header">
            <div class="car-category-row">
              <span class="car-category">${car.category}</span>
              <span class="car-year">${car.year}</span>
            </div>
            <h3 class="car-title" data-action="open-modal" data-id="${car.id}" style="cursor: pointer;">${car.model}</h3>
          </div>

          <!-- Specs Pill Grid -->
          <div class="car-specs-grid">
            <div class="car-spec">
              <span class="car-spec-val">${car.hp} HP</span>
              <span class="car-spec-lbl">Power</span>
            </div>
            <div class="car-spec">
              <span class="car-spec-val">${car.zeroToSixty}</span>
              <span class="car-spec-lbl">0-60 MPH</span>
            </div>
            <div class="car-spec">
              <span class="car-spec-val">${car.mileage}</span>
              <span class="car-spec-lbl">Mileage</span>
            </div>
          </div>

          <!-- Footer: Price & CTA Actions -->
          <div class="car-footer">
            <div class="car-price-wrapper">
              <span class="car-price-lbl">Starting Price</span>
              <span class="car-price-val">${formatCurrency(car.price)}</span>
            </div>
            <div class="car-card-actions">
              <button 
                type="button" 
                class="btn-card-compare ${isComparing ? 'is-comparing' : ''}" 
                data-action="toggle-compare"
                data-id="${car.id}"
                title="${isComparing ? 'Remove from compare' : 'Compare vehicle'}"
              >
                <i class="fa-solid fa-code-compare"></i>
              </button>
              <button 
                type="button" 
                class="btn btn-primary btn-sm" 
                data-action="open-modal"
                data-id="${car.id}"
                aria-label="View specifications for ${car.brand} ${car.model}"
              >
                <span>Details</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Category filter helper
function filterCarsByCategory(cat) {
  State.filters.category = cat;
  State.filters.favoritesOnly = (cat === "Favorites");

  const tabs = DOM.categoryFilterTabs || document.querySelectorAll(".filter-btn:not(.filter-btn-fav)");
  if (tabs) {
    tabs.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-category") === cat);
    });
  }

  const favTab = DOM.favFilterBtn || document.getElementById("favFilterBtn");
  if (favTab) {
    favTab.classList.toggle("active", cat === "Favorites");
  }

  renderCarsGrid();
  
  const carsSection = document.getElementById("cars");
  if (carsSection) {
    carsSection.scrollIntoView({ behavior: "smooth" });
  }
}

function resetAllFilters() {
  State.filters.searchQuery = "";
  State.filters.brand = "All";
  State.filters.category = "All";
  State.filters.maxPrice = 600000;
  State.filters.sortBy = "featured";
  State.filters.favoritesOnly = false;

  const searchInput = DOM.searchInput || document.getElementById("carSearchInput");
  const clearBtn = DOM.clearSearchBtn || document.getElementById("clearSearchBtn");
  const brandSelect = DOM.brandFilterSelect || document.getElementById("brandFilterSelect");
  const priceInput = DOM.priceRangeInput || document.getElementById("priceRangeInput");
  const priceVal = DOM.priceRangeVal || document.getElementById("priceRangeValue");
  const sortSelect = DOM.carSortSelect || document.getElementById("carSortSelect");

  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.classList.remove("visible");
  if (brandSelect) brandSelect.value = "All";
  if (priceInput) priceInput.value = "600000";
  if (priceVal) priceVal.textContent = "$600,000";
  if (sortSelect) sortSelect.value = "featured";

  const tabs = DOM.categoryFilterTabs || document.querySelectorAll(".filter-btn:not(.filter-btn-fav)");
  if (tabs) {
    tabs.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === 0);
    });
  }
  const favTab = DOM.favFilterBtn || document.getElementById("favFilterBtn");
  if (favTab) favTab.classList.remove("active");

  renderPopularBrands();
  renderCarsGrid();
  showToast("All filters and searches have been reset", "fa-solid fa-rotate-left");
}

// ============================================================================
// 10. FAVORITES SYSTEM (LocalStorage Persistence)
// ============================================================================
function toggleCarFavorite(event, carId) {
  if (event && event.stopPropagation) event.stopPropagation();

  const car = CARS_DATABASE.find(c => c.id === carId);
  if (!car) return;

  const idx = State.favorites.indexOf(carId);
  if (idx > -1) {
    State.favorites.splice(idx, 1);
    showToast(`Removed ${car.brand} ${car.model} from favorites`, "fa-solid fa-heart-crack");
  } else {
    State.favorites.push(carId);
    showToast(`Added ${car.brand} ${car.model} to favorites`, "fa-solid fa-heart");
  }

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(State.favorites));
    }
  } catch (e) {}

  if (State.modal.activeCarId === carId) {
    updateModalFavIcon();
  }

  renderCarsGrid();
  renderFeaturedCarousel();
}

// ============================================================================
// 11. CAR DETAILS MODAL HUD & MULTI-IMAGE GALLERY
// ============================================================================
function openCarModal(carId) {
  const car = CARS_DATABASE.find(c => c.id === carId);
  if (!car) return;

  State.modal.activeCarId = carId;
  State.modal.galleryIndex = 0;

  // Populate Details
  const modalBrand = DOM.modalBrand || document.getElementById("modalBrand");
  const modalTitle = DOM.modalTitle || document.getElementById("modalTitle");
  const modalPrice = DOM.modalPrice || document.getElementById("modalPrice");
  const modalHp = DOM.modalHp || document.getElementById("modalHp");
  const modalMileage = DOM.modalMileage || document.getElementById("modalMileage");
  const modalZero = DOM.modalZeroToSixty || document.getElementById("modalZeroToSixty");
  const modalTop = DOM.modalTopSpeed || document.getElementById("modalTopSpeed");
  const modalTrans = DOM.modalTransmission || document.getElementById("modalTransmission");
  const modalEng = DOM.modalEngine || document.getElementById("modalEngine");
  const modalDesc = DOM.modalDescription || document.getElementById("modalDescription");
  const featuresList = DOM.modalFeaturesList || document.getElementById("modalFeaturesList");

  if (modalBrand) modalBrand.textContent = `${car.brand} • ${car.category}`;
  if (modalTitle) modalTitle.textContent = car.model;
  if (modalPrice) modalPrice.textContent = formatCurrency(car.price);
  if (modalHp) modalHp.textContent = `${car.hp} HP`;
  if (modalMileage) modalMileage.textContent = car.mileage;
  if (modalZero) modalZero.textContent = car.zeroToSixty;
  if (modalTop) modalTop.textContent = car.topSpeed;
  if (modalTrans) modalTrans.textContent = car.transmission;
  if (modalEng) modalEng.textContent = car.engine;
  if (modalDesc) modalDesc.textContent = car.description;

  if (featuresList) {
    featuresList.innerHTML = car.features.map(f => `
      <div class="modal-feature-item">
        <i class="fa-solid fa-check"></i>
        <span>${f}</span>
      </div>
    `).join("");
  }

  // Compare Button in modal
  const compareBtn = DOM.modalCompareBtn || document.getElementById("modalCompareBtn");
  if (compareBtn) {
    const isComparing = State.comparison.includes(car.id);
    compareBtn.innerHTML = `
      <i class="fa-solid fa-code-compare"></i>
      <span>${isComparing ? 'Remove from Compare' : 'Add to Compare'}</span>
    `;
    compareBtn.onclick = () => {
      toggleCarComparison(null, car.id);
      openCarModal(car.id);
    };
  }

  // Inquire Action in modal
  const inquireBtn = DOM.modalInquireBtn || document.getElementById("modalInquireBtn");
  if (inquireBtn) {
    inquireBtn.onclick = () => {
      closeCarModal();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      const messageInput = DOM.contactMessage || document.getElementById("contactMessage");
      if (messageInput) {
        messageInput.value = `Hello DriveX Concierge, I would like to schedule a private viewing/test drive for the ${car.year} ${car.brand} ${car.model} (${formatCurrency(car.price)}).`;
      }
      const subjectInput = DOM.contactSubject || document.getElementById("contactSubject");
      if (subjectInput) {
        subjectInput.value = "test-drive";
      }
    };
  }

  updateModalFavIcon();
  renderModalGallery();

  const modal = DOM.detailsModal || document.getElementById("carDetailsModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeCarModal() {
  const modal = DOM.detailsModal || document.getElementById("carDetailsModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  State.modal.activeCarId = null;
}

function updateModalFavIcon() {
  const favBtn = DOM.modalFavBtn || document.getElementById("modalFavBtn");
  const favIcon = DOM.modalFavIcon || document.getElementById("modalFavIcon");
  if (!favBtn || !favIcon || !State.modal.activeCarId) return;

  const isFav = State.favorites.includes(State.modal.activeCarId);
  favBtn.classList.toggle("is-favorite", isFav);
  favIcon.className = isFav ? "fa-solid fa-heart text-accent" : "fa-regular fa-heart";
  favBtn.onclick = (e) => toggleCarFavorite(e, State.modal.activeCarId);
}

function renderModalGallery() {
  const car = CARS_DATABASE.find(c => c.id === State.modal.activeCarId);
  if (!car || !car.images || car.images.length === 0) return;

  const total = car.images.length;
  const curr = State.modal.galleryIndex;

  const heroImg = DOM.modalHeroImg || document.getElementById("modalHeroImg");
  if (heroImg) {
    heroImg.src = car.images[curr];
    heroImg.onerror = () => {
      heroImg.src = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80";
    };
  }

  const counterText = DOM.galleryCounterText || document.getElementById("galleryCounterText");
  if (counterText) {
    counterText.textContent = `${curr + 1} / ${total}`;
  }

  const strip = DOM.modalThumbnailsStrip || document.getElementById("modalThumbnailsStrip");
  if (strip) {
    strip.innerHTML = car.images.map((imgUrl, i) => `
      <div 
        class="modal-thumb ${i === curr ? 'active' : ''}" 
        data-action="gallery-thumb"
        data-thumb-index="${i}"
        role="button"
        tabindex="0"
        aria-label="Gallery image ${i + 1}"
      >
        <img src="${imgUrl}" alt="${car.brand} thumbnail ${i + 1}" referrerpolicy="no-referrer" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';" />
      </div>
    `).join("");
  }
}

function setModalGalleryIndex(index) {
  const car = CARS_DATABASE.find(c => c.id === State.modal.activeCarId);
  if (!car) return;

  if (index < 0) index = car.images.length - 1;
  if (index >= car.images.length) index = 0;

  State.modal.galleryIndex = index;
  renderModalGallery();
}

// ============================================================================
// 12. CAR COMPARISON MODULE (Side-by-Side Matchup & Spec Highlighting)
// ============================================================================
function toggleCarComparison(event, carId) {
  if (event && event.stopPropagation) event.stopPropagation();

  const car = CARS_DATABASE.find(c => c.id === carId);
  if (!car) return;

  const idx = State.comparison.indexOf(carId);

  if (idx > -1) {
    State.comparison.splice(idx, 1);
    showToast(`Removed ${car.brand} ${car.model} from comparison`, "fa-solid fa-code-compare");
  } else {
    if (State.comparison.length >= 2) {
      showToast("Maximum 2 vehicles can be compared. Please remove one first.", "fa-solid fa-triangle-exclamation");
      return;
    }
    State.comparison.push(carId);
    showToast(`Added ${car.brand} ${car.model} to comparison (${State.comparison.length}/2)`, "fa-solid fa-code-compare");
  }

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(State.comparison));
    }
  } catch (e) {}

  renderComparisonDock();
  renderCarsGrid();
  renderFeaturedCarousel();
}

function renderComparisonDock() {
  const dock = DOM.comparisonDock || document.getElementById("comparisonDock");
  const slotsContainer = DOM.comparisonSlots || document.getElementById("comparisonSlots");
  if (!dock || !slotsContainer) return;

  const count = State.comparison.length;

  if (count === 0) {
    dock.classList.remove("visible");
    return;
  }

  dock.classList.add("visible");

  const countText = DOM.comparisonCountText || document.getElementById("comparisonCountText");
  if (countText) {
    countText.innerHTML = `<strong>${count}/2</strong> Vehicles Selected`;
  }

  const openBtn = DOM.openComparisonModalBtn || document.getElementById("openComparisonModalBtn");
  if (openBtn) {
    openBtn.disabled = (count < 2);
    openBtn.innerHTML = `
      <i class="fa-solid fa-code-compare"></i>
      <span>${count === 2 ? 'Compare Now (2/2)' : 'Select 1 More Car'}</span>
    `;
  }

  // Render Slots 1 & 2
  let slotsHtml = "";
  for (let i = 0; i < 2; i++) {
    const carId = State.comparison[i];
    if (carId) {
      const car = CARS_DATABASE.find(c => c.id === carId);
      slotsHtml += `
        <div class="comparison-slot-item">
          <img src="${car.image}" alt="${car.model}" class="comparison-slot-thumb" referrerpolicy="no-referrer" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';" />
          <div class="comparison-slot-details">
            <span class="comparison-slot-name">${car.brand} ${car.model}</span>
            <span class="comparison-slot-price">${formatCurrency(car.price)}</span>
          </div>
          <button type="button" class="comparison-slot-remove" data-action="toggle-compare" data-id="${car.id}" title="Remove car">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `;
    } else {
      slotsHtml += `
        <div class="comparison-slot-empty">
          <i class="fa-solid fa-plus text-accent"></i>
          <span>Select ${i === 0 ? 'First' : 'Second'} Vehicle from Catalog</span>
        </div>
      `;
    }
  }

  slotsContainer.innerHTML = slotsHtml;
}

function clearAllComparison() {
  State.comparison = [];
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify([]));
    }
  } catch (e) {}

  renderComparisonDock();
  renderCarsGrid();
  renderFeaturedCarousel();
  showToast("Cleared vehicle comparison queue", "fa-solid fa-trash-can");
}

function openComparisonModal() {
  if (State.comparison.length < 2) {
    showToast("Please select 2 vehicles to view side-by-side comparison", "fa-solid fa-circle-info");
    return;
  }

  renderComparisonModalContent();

  const modal = DOM.comparisonModal || document.getElementById("carComparisonModal");
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeComparisonModal() {
  const modal = DOM.comparisonModal || document.getElementById("carComparisonModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function renderComparisonModalContent() {
  const body = DOM.comparisonModalBody || document.getElementById("comparisonModalBody");
  if (!body) return;

  const carA = CARS_DATABASE.find(c => c.id === State.comparison[0]);
  const carB = CARS_DATABASE.find(c => c.id === State.comparison[1]);

  if (!carA || !carB) return;

  const hpA = carA.hp;
  const hpB = carB.hp;
  const priceA = carA.price;
  const priceB = carB.price;
  const zeroToSixtyA = parseFloat(carA.zeroToSixty.replace("s", ""));
  const zeroToSixtyB = parseFloat(carB.zeroToSixty.replace("s", ""));
  const topSpeedA = parseInt(carA.topSpeed.replace(/\D/g, ""), 10);
  const topSpeedB = parseInt(carB.topSpeed.replace(/\D/g, ""), 10);
  const mileageA = parseInt(carA.mileage.replace(/\D/g, ""), 10);
  const mileageB = parseInt(carB.mileage.replace(/\D/g, ""), 10);

  body.innerHTML = `
    <!-- Top Vehicle Cards Grid -->
    <div class="comparison-cards-header-grid">
      <!-- Vehicle 1 Card -->
      <div class="comparison-car-hero-card">
        <div class="comparison-car-hero-img-wrap">
          <img src="${carA.image}" alt="${carA.model}" class="comparison-car-hero-img" referrerpolicy="no-referrer" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';" />
        </div>
        <div class="comparison-car-hero-info">
          <div class="comparison-car-brand">${carA.brand} • ${carA.category}</div>
          <h3 class="comparison-car-title">${carA.model}</h3>
          <div class="comparison-car-price">${formatCurrency(carA.price)}</div>
          
          <select class="comparison-selector-select" data-action="swap-slot" data-slot="0" aria-label="Change vehicle 1">
            ${CARS_DATABASE.map(c => `
              <option value="${c.id}" ${c.id === carA.id ? 'selected' : ''}>${c.brand} ${c.model}</option>
            `).join("")}
          </select>
        </div>
      </div>

      <!-- Vehicle 2 Card -->
      <div class="comparison-car-hero-card">
        <div class="comparison-car-hero-img-wrap">
          <img src="${carB.image}" alt="${carB.model}" class="comparison-car-hero-img" referrerpolicy="no-referrer" onerror="this.src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';" />
        </div>
        <div class="comparison-car-hero-info">
          <div class="comparison-car-brand">${carB.brand} • ${carB.category}</div>
          <h3 class="comparison-car-title">${carB.model}</h3>
          <div class="comparison-car-price">${formatCurrency(carB.price)}</div>
          
          <select class="comparison-selector-select" data-action="swap-slot" data-slot="1" aria-label="Change vehicle 2">
            ${CARS_DATABASE.map(c => `
              <option value="${c.id}" ${c.id === carB.id ? 'selected' : ''}>${c.brand} ${c.model}</option>
            `).join("")}
          </select>
        </div>
      </div>
    </div>

    <!-- Technical Side-by-Side Comparison Table -->
    <div class="comparison-table-wrapper">
      <table class="comparison-table">
        <tbody>
          <!-- Price Row -->
          <tr>
            <td class="${priceA < priceB ? 'winner-highlight' : ''}">
              ${formatCurrency(priceA)} ${priceA < priceB ? '<span class="winner-badge">Best Value</span>' : ''}
            </td>
            <th>Starting Price</th>
            <td class="${priceB < priceA ? 'winner-highlight' : ''}">
              ${formatCurrency(priceB)} ${priceB < priceA ? '<span class="winner-badge">Best Value</span>' : ''}
            </td>
          </tr>

          <!-- Horsepower Row -->
          <tr>
            <td class="${hpA > hpB ? 'winner-highlight' : ''}">
              ${hpA} HP ${hpA > hpB ? '<span class="winner-badge">Highest Power</span>' : ''}
            </td>
            <th>Horsepower</th>
            <td class="${hpB > hpA ? 'winner-highlight' : ''}">
              ${hpB} HP ${hpB > hpA ? '<span class="winner-badge">Highest Power</span>' : ''}
            </td>
          </tr>

          <!-- 0-60 MPH Row -->
          <tr>
            <td class="${zeroToSixtyA < zeroToSixtyB ? 'winner-highlight' : ''}">
              ${carA.zeroToSixty} ${zeroToSixtyA < zeroToSixtyB ? '<span class="winner-badge">Faster Launch</span>' : ''}
            </td>
            <th>0-60 Acceleration</th>
            <td class="${zeroToSixtyB < zeroToSixtyA ? 'winner-highlight' : ''}">
              ${carB.zeroToSixty} ${zeroToSixtyB < zeroToSixtyA ? '<span class="winner-badge">Faster Launch</span>' : ''}
            </td>
          </tr>

          <!-- Top Speed Row -->
          <tr>
            <td class="${topSpeedA > topSpeedB ? 'winner-highlight' : ''}">
              ${carA.topSpeed} ${topSpeedA > topSpeedB ? '<span class="winner-badge">Higher Top Speed</span>' : ''}
            </td>
            <th>Top Speed</th>
            <td class="${topSpeedB > topSpeedA ? 'winner-highlight' : ''}">
              ${carB.topSpeed} ${topSpeedB > topSpeedA ? '<span class="winner-badge">Higher Top Speed</span>' : ''}
            </td>
          </tr>

          <!-- Mileage Row -->
          <tr>
            <td class="${mileageA < mileageB ? 'winner-highlight' : ''}">
              ${carA.mileage} ${mileageA < mileageB ? '<span class="winner-badge">Lowest Mileage</span>' : ''}
            </td>
            <th>Odometer Mileage</th>
            <td class="${mileageB < mileageA ? 'winner-highlight' : ''}">
              ${carB.mileage} ${mileageB < mileageA ? '<span class="winner-badge">Lowest Mileage</span>' : ''}
            </td>
          </tr>

          <!-- Powertrain Engine -->
          <tr>
            <td>${carA.engine}</td>
            <th>Engine Powertrain</th>
            <td>${carB.engine}</td>
          </tr>

          <!-- Transmission -->
          <tr>
            <td>${carA.transmission}</td>
            <th>Transmission</th>
            <td>${carB.transmission}</td>
          </tr>

          <!-- Model Year -->
          <tr>
            <td>${carA.year}</td>
            <th>Model Year</th>
            <td>${carB.year}</td>
          </tr>

          <!-- Classification -->
          <tr>
            <td>${carA.category}</td>
            <th>Category</th>
            <td>${carB.category}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Action Buttons -->
    <div class="modal-actions">
      <button type="button" class="btn btn-secondary" data-action="close-comparison">
        <i class="fa-solid fa-xmark"></i>
        <span>Close Comparison</span>
      </button>
      <a href="#contact" class="btn btn-primary" data-action="close-comparison">
        <i class="fa-solid fa-calendar-check"></i>
        <span>Book Test Drive</span>
      </a>
    </div>
  `;
}

function swapComparisonSlot(slotIndex, newCarId) {
  State.comparison[slotIndex] = newCarId;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(State.comparison));
    }
  } catch (e) {}

  renderComparisonDock();
  renderComparisonModalContent();
}

// ============================================================================
// 13. JAVASCRIPT CONTACT FORM VALIDATION
// ============================================================================
function initContactFormValidation() {
  const form = DOM.contactForm || document.getElementById("contactForm");
  if (!form) return;

  const nameInput = DOM.contactName || document.getElementById("contactName");
  const emailInput = DOM.contactEmail || document.getElementById("contactEmail");
  const subjectInput = DOM.contactSubject || document.getElementById("contactSubject");
  const messageInput = DOM.contactMessage || document.getElementById("contactMessage");

  const nameErr = DOM.nameError || document.getElementById("nameError");
  const emailErr = DOM.emailError || document.getElementById("emailError");
  const subjectErr = DOM.subjectError || document.getElementById("subjectError");
  const messageErr = DOM.messageError || document.getElementById("messageError");

  function validateName() {
    const val = nameInput ? nameInput.value.trim() : "";
    const isValid = val.length >= 2;
    setFieldValidation(nameInput, nameErr, isValid);
    return isValid;
  }

  function validateEmail() {
    const val = emailInput ? emailInput.value.trim() : "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(val);
    setFieldValidation(emailInput, emailErr, isValid);
    return isValid;
  }

  function validateSubject() {
    const val = subjectInput ? subjectInput.value : "";
    const isValid = val !== "";
    setFieldValidation(subjectInput, subjectErr, isValid);
    return isValid;
  }

  function validateMessage() {
    const val = messageInput ? messageInput.value.trim() : "";
    const isValid = val.length >= 10;
    setFieldValidation(messageInput, messageErr, isValid);
    return isValid;
  }

  function setFieldValidation(inputEl, errorEl, isValid) {
    if (!inputEl) return;
    if (isValid) {
      inputEl.classList.remove("is-invalid");
      inputEl.classList.add("is-valid");
      if (errorEl) errorEl.style.display = "none";
    } else {
      inputEl.classList.add("is-invalid");
      inputEl.classList.remove("is-valid");
      if (errorEl) errorEl.style.display = "block";
    }
  }

  if (nameInput) nameInput.addEventListener("input", validateName);
  if (emailInput) emailInput.addEventListener("input", validateEmail);
  if (subjectInput) subjectInput.addEventListener("change", validateSubject);
  if (messageInput) messageInput.addEventListener("input", validateMessage);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      const submitBtn = DOM.contactSubmitBtn || document.getElementById("contactSubmitBtn");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <i class="fa-solid fa-spinner fa-spin"></i>
          <span>Transmitting VIP Request...</span>
        `;
      }

      setTimeout(() => {
        const successBanner = DOM.formSuccessBanner || document.getElementById("formSuccessBanner");
        if (successBanner) {
          successBanner.classList.add("visible");
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <i class="fa-solid fa-paper-plane"></i>
            <span>Send VIP Inquiry</span>
          `;
        }

        showToast("Your inquiry has been submitted successfully to DriveX Concierge!", "fa-solid fa-circle-check");

        form.reset();
        [nameInput, emailInput, subjectInput, messageInput].forEach(el => {
          if (el) el.classList.remove("is-valid", "is-invalid");
        });

        setTimeout(() => {
          if (successBanner) {
            successBanner.classList.remove("visible");
          }
        }, 6000);
      }, 700);
    } else {
      showToast("Please correct the errors in the highlighted fields.", "fa-solid fa-triangle-exclamation");
    }
  });
}

// ============================================================================
// 14. SCROLL REVEAL & NAVIGATION ACTIVE STATE OBSERVER
// ============================================================================
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

function initNavigationScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;

    const scrollTopBtn = DOM.scrollTopBtn || document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, { passive: true });
}

// ============================================================================
// 15. GLOBAL EVENT DELEGATION & APPLICATION BOOTSTRAP
// ============================================================================
function initGlobalEventDelegation() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const action = target.getAttribute("data-action");
    const id = target.getAttribute("data-id");

    switch (action) {
      case "toggle-fav":
        e.preventDefault();
        e.stopPropagation();
        toggleCarFavorite(e, id);
        break;

      case "toggle-compare":
        e.preventDefault();
        e.stopPropagation();
        toggleCarComparison(e, id);
        break;

      case "open-modal":
        e.preventDefault();
        openCarModal(id);
        break;

      case "close-modal":
        e.preventDefault();
        closeCarModal();
        break;

      case "close-comparison":
        closeComparisonModal();
        break;

      case "filter-brand":
        const brand = target.getAttribute("data-brand");
        if (brand) filterCarsByBrand(brand);
        break;

      case "reset-filters":
        resetAllFilters();
        break;

      case "go-slide":
        const slideIdx = parseInt(target.getAttribute("data-slide-index"), 10);
        if (!isNaN(slideIdx)) goToCarouselSlide(slideIdx);
        break;

      case "gallery-thumb":
        const thumbIdx = parseInt(target.getAttribute("data-thumb-index"), 10);
        if (!isNaN(thumbIdx)) setModalGalleryIndex(thumbIdx);
        break;

      default:
        break;
    }
  });

  document.addEventListener("change", (e) => {
    const target = e.target.closest("[data-action='swap-slot']");
    if (target) {
      const slot = parseInt(target.getAttribute("data-slot"), 10);
      const newCarId = target.value;
      if (!isNaN(slot) && newCarId) {
        swapComparisonSlot(slot, newCarId);
      }
    }
  });
}

function initializeApp() {
  // 1. Theme Setup
  applyTheme(State.theme);
  const themeToggle = DOM.themeToggleBtn || document.getElementById("themeToggleBtn");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // 2. Mobile Hamburger Menu
  const hamburger = DOM.hamburgerBtn || document.getElementById("hamburgerBtn");
  const navMenu = DOM.navMenu || document.getElementById("navMenu");
  const navBackdrop = DOM.navBackdrop || document.getElementById("navBackdrop");

  if (hamburger && navMenu && navBackdrop) {
    const toggleMenu = () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
      navBackdrop.classList.toggle("active");
      document.body.style.overflow = navMenu.classList.contains("active") ? "hidden" : "";
    };

    const closeMenu = () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      navBackdrop.classList.remove("active");
      document.body.style.overflow = "";
    };

    hamburger.addEventListener("click", toggleMenu);
    navBackdrop.addEventListener("click", closeMenu);
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => link.addEventListener("click", closeMenu));
  }

  // 3. Search Bar with Debounce
  const searchInput = DOM.searchInput || document.getElementById("carSearchInput");
  const clearSearchBtn = DOM.clearSearchBtn || document.getElementById("clearSearchBtn");

  if (searchInput) {
    let searchDebounceTimer = null;
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value;
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("visible", query.length > 0);
      }
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        State.filters.searchQuery = query;
        renderCarsGrid();
      }, 200);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        State.filters.searchQuery = searchInput.value;
        renderCarsGrid();
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      clearSearchBtn.classList.remove("visible");
      State.filters.searchQuery = "";
      renderCarsGrid();
    });
  }

  // 4. Filter Selects & Sliders
  const brandSelect = DOM.brandFilterSelect || document.getElementById("brandFilterSelect");
  if (brandSelect) {
    brandSelect.addEventListener("change", (e) => {
      State.filters.brand = e.target.value;
      renderPopularBrands();
      renderCarsGrid();
    });
  }

  const priceInput = DOM.priceRangeInput || document.getElementById("priceRangeInput");
  const priceVal = DOM.priceRangeVal || document.getElementById("priceRangeValue");
  if (priceInput) {
    priceInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      State.filters.maxPrice = val;
      if (priceVal) {
        priceVal.textContent = `$${val.toLocaleString()}`;
      }
      renderCarsGrid();
    });
  }

  const sortSelect = DOM.carSortSelect || document.getElementById("carSortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      State.filters.sortBy = e.target.value;
      renderCarsGrid();
    });
  }

  // 5. Category Filter Buttons
  const categoryTabs = DOM.categoryFilterTabs || document.querySelectorAll(".filter-btn:not(.filter-btn-fav)");
  if (categoryTabs) {
    categoryTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-category");
        filterCarsByCategory(cat);
      });
    });
  }

  const favFilterBtn = DOM.favFilterBtn || document.getElementById("favFilterBtn");
  if (favFilterBtn) {
    favFilterBtn.addEventListener("click", () => {
      filterCarsByCategory("Favorites");
    });
  }

  const resetFiltersBtn = DOM.resetFiltersBtn || document.getElementById("resetFiltersBtn");
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", resetAllFilters);
  }

  // 6. Details Modal Navigation Buttons
  const modalCloseBtn = DOM.modalCloseBtn || document.getElementById("modalCloseBtn");
  const galleryNext = DOM.galleryNextBtn || document.getElementById("galleryNextBtn");
  const galleryPrev = DOM.galleryPrevBtn || document.getElementById("galleryPrevBtn");

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeCarModal);
  if (galleryNext) galleryNext.addEventListener("click", () => setModalGalleryIndex(State.modal.galleryIndex + 1));
  if (galleryPrev) galleryPrev.addEventListener("click", () => setModalGalleryIndex(State.modal.galleryIndex - 1));

  // 7. Comparison Dock Actions & Modal
  const openCompBtn = DOM.openComparisonModalBtn || document.getElementById("openComparisonModalBtn");
  const clearCompBtn = DOM.clearComparisonBtn || document.getElementById("clearComparisonBtn");
  const compCloseBtn = DOM.comparisonModalCloseBtn || document.getElementById("comparisonModalCloseBtn");

  if (openCompBtn) openCompBtn.addEventListener("click", openComparisonModal);
  if (clearCompBtn) clearCompBtn.addEventListener("click", clearAllComparison);
  if (compCloseBtn) compCloseBtn.addEventListener("click", closeComparisonModal);

  // Close modals on backdrop click
  const detailsModal = DOM.detailsModal || document.getElementById("carDetailsModal");
  if (detailsModal) {
    detailsModal.addEventListener("click", (e) => {
      if (e.target === detailsModal) closeCarModal();
    });
  }

  const comparisonModal = DOM.comparisonModal || document.getElementById("carComparisonModal");
  if (comparisonModal) {
    comparisonModal.addEventListener("click", (e) => {
      if (e.target === comparisonModal) closeComparisonModal();
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCarModal();
      closeComparisonModal();
      if (navMenu && navMenu.classList.contains("active")) {
        hamburger.click();
      }
    } else if (State.modal.activeCarId) {
      if (e.key === "ArrowRight") setModalGalleryIndex(State.modal.galleryIndex + 1);
      if (e.key === "ArrowLeft") setModalGalleryIndex(State.modal.galleryIndex - 1);
    }
  });

  // 8. Back to Top Button
  const scrollTopBtn = DOM.scrollTopBtn || document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 9. Newsletter Form
  const newsletterForm = DOM.newsletterForm || document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Thank you for subscribing to DriveX VIP Gazette!", "fa-solid fa-envelope-circle-check");
      newsletterForm.reset();
    });
  }

  // 10. Initialize Component Renders & Listeners
  initGlobalEventDelegation();
  renderPopularBrands();
  initFeaturedCarousel();
  initStatsCounters();
  renderCarsGrid();
  renderComparisonDock();
  initContactFormValidation();
  initScrollReveal();
  initNavigationScrollSpy();
}

// Global window function attachments (guarantees inline HTML handlers & production bundle accessibility)
if (typeof window !== "undefined") {
  window.toggleTheme = toggleTheme;
  window.applyTheme = applyTheme;
  window.filterCarsByBrand = filterCarsByBrand;
  window.filterCarsByCategory = filterCarsByCategory;
  window.resetAllFilters = resetAllFilters;
  window.toggleCarFavorite = toggleCarFavorite;
  window.toggleCarComparison = toggleCarComparison;
  window.openCarModal = openCarModal;
  window.closeCarModal = closeCarModal;
  window.setModalGalleryIndex = setModalGalleryIndex;
  window.goToCarouselSlide = goToCarouselSlide;
  window.nextCarouselSlide = nextCarouselSlide;
  window.prevCarouselSlide = prevCarouselSlide;
  window.toggleCarouselPlayPause = toggleCarouselPlayPause;
  window.openComparisonModal = openComparisonModal;
  window.closeComparisonModal = closeComparisonModal;
  window.swapComparisonSlot = swapComparisonSlot;
  window.clearAllComparison = clearAllComparison;
}

// Bootstrap on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
