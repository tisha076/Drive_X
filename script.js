/**
 * ============================================================================
 * DriveX - Modern Exotic & Supercar Showcase
 * Frontend Engineering (Vanilla JavaScript ES6+)
 * 
 * Final University Web Programming Project
 * 
 * CORE MODULES & FEATURES:
 * 1. Car Catalog Dataset & Marque Information
 * 2. Application State Management & LocalStorage Persistence (Theme, Favs, Compare)
 * 3. Instant Search, Multi-Criteria Filtering & Sorting Engine
 * 4. Featured Cars Hero Carousel (Auto-play, Touch Swipe, Manual Controls)
 * 5. Animated Milestone Statistics Counters (IntersectionObserver)
 * 6. Interactive Car Details HUD Modal with Multi-Image Gallery
 * 7. Car Comparison Tool (Select up to 2 vehicles, side-by-side specs, winner highlights)
 * 8. Responsive Mobile Navigation Drawer & Smooth Scroll
 * 9. JavaScript Contact Form Validation with Real-time Feedback
 * 10. Floating Back-to-Top Button & Accessible Toast Notification System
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

// Safe LocalStorage helpers
function getStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  } catch (e) {
    return "dark";
  }
}

function getStoredFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function getStoredComparison() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPARISON);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// Global Reactive Application State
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
// 4. FORMATTING & HELPER UTILITIES
// ============================================================================
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function showToast(message, icon = "fa-solid fa-circle-check", type = "info") {
  if (!DOM.toastContainer) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="${icon} text-accent"></i> <span>${message}</span>`;
  
  DOM.toastContainer.appendChild(toast);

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
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (e) {}

  if (theme === "light") {
    document.body.classList.add("light-theme");
    if (DOM.themeIcon) {
      DOM.themeIcon.className = "fa-solid fa-moon";
    }
  } else {
    document.body.classList.remove("light-theme");
    if (DOM.themeIcon) {
      DOM.themeIcon.className = "fa-solid fa-sun";
    }
  }
}

function toggleTheme() {
  const nextTheme = State.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  showToast(`Switched to ${nextTheme === "dark" ? "Dark Stealth" : "Daylight Crisp"} Theme`, "fa-solid fa-circle-half-stroke");
}

// ============================================================================
// 6. POPULAR BRANDS MODULE
// ============================================================================
function renderPopularBrands() {
  if (!DOM.popularBrandsGrid) return;

  DOM.popularBrandsGrid.innerHTML = POPULAR_BRANDS.map(brand => {
    const carCount = CARS_DATABASE.filter(c => c.brand.toLowerCase() === brand.name.toLowerCase()).length;
    const isActive = State.filters.brand.toLowerCase() === brand.name.toLowerCase();
    
    return `
      <div class="brand-card ${isActive ? 'active-brand' : ''}" onclick="filterCarsByBrand('${brand.name}')" role="button" tabindex="0" aria-label="Filter by ${brand.name}">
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
    if (DOM.brandFilterSelect) DOM.brandFilterSelect.value = "All";
    showToast(`Cleared brand filter: Showing all marques`, "fa-solid fa-rotate-left");
  } else {
    State.filters.brand = brandName;
    if (DOM.brandFilterSelect) DOM.brandFilterSelect.value = brandName;
    showToast(`Filtering inventory by ${brandName}`, "fa-solid fa-filter");
  }
  
  renderPopularBrands();
  renderCarsGrid();
  
  // Smooth scroll to catalog
  const carsSection = document.getElementById("cars");
  if (carsSection) {
    carsSection.scrollIntoView({ behavior: "smooth" });
  }
}

// ============================================================================
// 7. FEATURED CARS HERO CAROUSEL MODULE
// ============================================================================
function renderFeaturedCarousel() {
  if (!DOM.featuredCarousel) return;

  const slides = State.carousel.slides;
  if (!slides || slides.length === 0) return;

  // Render Slides
  DOM.featuredCarousel.innerHTML = slides.map((car, idx) => {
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
                onclick="toggleCarComparison(event, '${car.id}')"
                title="${isComparing ? 'Remove from comparison' : 'Add to compare'}"
                aria-label="Toggle comparison"
              >
                <i class="fa-solid fa-code-compare"></i>
              </button>
              <button 
                type="button" 
                class="btn-card-compare ${isFav ? 'is-comparing' : ''}" 
                onclick="toggleCarFavorite(event, '${car.id}')"
                title="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
                aria-label="Toggle favorite"
              >
                <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
              </button>
              <button type="button" class="btn btn-primary btn-sm" onclick="openCarModal('${car.id}')">
                <span>View Details</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Render Indicators (Dots)
  if (DOM.carouselIndicators) {
    DOM.carouselIndicators.innerHTML = slides.map((_, idx) => `
      <div 
        class="carousel-dot ${idx === State.carousel.currentIndex ? 'active' : ''}" 
        onclick="goToCarouselSlide(${idx})" 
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
  if (DOM.carouselProgressBar) {
    DOM.carouselProgressBar.style.width = "0%";
  }
}

function startCarouselTimer() {
  stopCarouselTimer();
  
  const stepMs = 50;
  const totalSteps = State.carousel.slideDuration / stepMs;
  
  State.carousel.progressIntervalId = setInterval(() => {
    if (!State.carousel.isPlaying) return;

    State.carousel.progress += (100 / totalSteps);
    if (DOM.carouselProgressBar) {
      DOM.carouselProgressBar.style.width = `${Math.min(State.carousel.progress, 100)}%`;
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
  if (DOM.carouselPlayPauseIcon) {
    DOM.carouselPlayPauseIcon.className = State.carousel.isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
  }
  if (DOM.carouselPlayPauseBtn) {
    DOM.carouselPlayPauseBtn.title = State.carousel.isPlaying ? "Pause Autoplay" : "Resume Autoplay";
  }
  showToast(State.carousel.isPlaying ? "Carousel autoplay resumed" : "Carousel autoplay paused", "fa-solid fa-circle-info");
}

function initFeaturedCarousel() {
  renderFeaturedCarousel();
  startCarouselTimer();

  // Controls Event Listeners
  if (DOM.carouselNextBtn) DOM.carouselNextBtn.addEventListener("click", nextCarouselSlide);
  if (DOM.carouselPrevBtn) DOM.carouselPrevBtn.addEventListener("click", prevCarouselSlide);
  if (DOM.carouselPlayPauseBtn) DOM.carouselPlayPauseBtn.addEventListener("click", toggleCarouselPlayPause);

  // Pause on hover
  if (DOM.carouselWrapper) {
    DOM.carouselWrapper.addEventListener("mouseenter", () => {
      State.carousel.isPlaying = false;
    });
    DOM.carouselWrapper.addEventListener("mouseleave", () => {
      if (DOM.carouselPlayPauseIcon && DOM.carouselPlayPauseIcon.classList.contains("fa-pause")) {
        State.carousel.isPlaying = true;
      }
    });

    // Touch Swipe Support for Mobile
    let startX = 0;
    let endX = 0;
    DOM.carouselWrapper.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    DOM.carouselWrapper.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) {
        nextCarouselSlide();
      } else if (endX - startX > 50) {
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
  const duration = 1800; // ms
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic calculation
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
    // 1. Search Query (Brand, Model, Engine, Category, Year)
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

    // 5. Favorites Only
    if (favoritesOnly && !State.favorites.includes(car.id)) {
      return false;
    }

    return true;
  });

  // Sorting Logic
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
  if (!DOM.carsGrid) return;

  const cars = getFilteredAndSortedCars();
  
  // Update Results Count Indicator
  if (DOM.carsResultCount) {
    const total = CARS_DATABASE.length;
    if (cars.length === total) {
      DOM.carsResultCount.textContent = `Showing all ${total} exotic vehicles`;
    } else {
      DOM.carsResultCount.textContent = `Showing ${cars.length} of ${total} vehicles matching criteria`;
    }
  }

  // Update Favorites Filter Badge Count
  if (DOM.favFilterCount) {
    DOM.favFilterCount.textContent = State.favorites.length;
  }

  // Empty State Rendering
  if (cars.length === 0) {
    DOM.carsGrid.innerHTML = `
      <div class="empty-cars-state">
        <div class="empty-icon"><i class="fa-solid fa-car-burst"></i></div>
        <h3 class="empty-title">No Matching Supercars Found</h3>
        <p class="empty-desc">
          No vehicles in our current fleet match your selected search terms or price filter parameters. Try resetting your criteria.
        </p>
        <button type="button" class="btn btn-primary" onclick="resetAllFilters()">
          <i class="fa-solid fa-rotate-left"></i>
          <span>Reset All Filters</span>
        </button>
      </div>
    `;
    return;
  }

  // Render Vehicle Cards
  DOM.carsGrid.innerHTML = cars.map(car => {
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
            onclick="toggleCarFavorite(event, '${car.id}')"
            aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
            title="${isFav ? 'Saved in Favorites' : 'Add to Favorites'}"
          >
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>

          <button 
            type="button" 
            class="card-compare-badge ${isComparing ? 'is-comparing' : ''}" 
            onclick="toggleCarComparison(event, '${car.id}')"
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
            <h3 class="car-title">${car.model}</h3>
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
                onclick="toggleCarComparison(event, '${car.id}')"
                title="${isComparing ? 'Remove from compare' : 'Compare vehicle'}"
              >
                <i class="fa-solid fa-code-compare"></i>
              </button>
              <button 
                type="button" 
                class="btn btn-primary btn-sm" 
                onclick="openCarModal('${car.id}')"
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

  if (DOM.categoryFilterTabs) {
    DOM.categoryFilterTabs.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-category") === cat);
    });
  }

  if (DOM.favFilterBtn) {
    DOM.favFilterBtn.classList.toggle("active", cat === "Favorites");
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

  if (DOM.searchInput) DOM.searchInput.value = "";
  if (DOM.clearSearchBtn) DOM.clearSearchBtn.classList.remove("visible");
  if (DOM.brandFilterSelect) DOM.brandFilterSelect.value = "All";
  if (DOM.priceRangeInput) DOM.priceRangeInput.value = "600000";
  if (DOM.priceRangeVal) DOM.priceRangeVal.textContent = "$600,000";
  if (DOM.carSortSelect) DOM.carSortSelect.value = "featured";

  if (DOM.categoryFilterTabs) {
    DOM.categoryFilterTabs.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === 0);
    });
  }
  if (DOM.favFilterBtn) DOM.favFilterBtn.classList.remove("active");

  renderPopularBrands();
  renderCarsGrid();
  showToast("All filters and searches have been reset", "fa-solid fa-rotate-left");
}

// ============================================================================
// 10. FAVORITES SYSTEM (LocalStorage Persistence)
// ============================================================================
function toggleCarFavorite(event, carId) {
  if (event) event.stopPropagation();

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
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(State.favorites));
  } catch (e) {}

  // Sync Modal Favorite icon if active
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
  if (DOM.modalBrand) DOM.modalBrand.textContent = `${car.brand} • ${car.category}`;
  if (DOM.modalTitle) DOM.modalTitle.textContent = car.model;
  if (DOM.modalPrice) DOM.modalPrice.textContent = formatCurrency(car.price);
  if (DOM.modalHp) DOM.modalHp.textContent = `${car.hp} HP`;
  if (DOM.modalMileage) DOM.modalMileage.textContent = car.mileage;
  if (DOM.modalZeroToSixty) DOM.modalZeroToSixty.textContent = car.zeroToSixty;
  if (DOM.modalTopSpeed) DOM.modalTopSpeed.textContent = car.topSpeed;
  if (DOM.modalTransmission) DOM.modalTransmission.textContent = car.transmission;
  if (DOM.modalEngine) DOM.modalEngine.textContent = car.engine;
  if (DOM.modalDescription) DOM.modalDescription.textContent = car.description;

  // Features List
  if (DOM.modalFeaturesList) {
    DOM.modalFeaturesList.innerHTML = car.features.map(f => `
      <div class="modal-feature-item">
        <i class="fa-solid fa-check"></i>
        <span>${f}</span>
      </div>
    `).join("");
  }

  // Compare Button in modal
  if (DOM.modalCompareBtn) {
    const isComparing = State.comparison.includes(car.id);
    DOM.modalCompareBtn.innerHTML = `
      <i class="fa-solid fa-code-compare"></i>
      <span>${isComparing ? 'Remove from Compare' : 'Add to Compare'}</span>
    `;
    DOM.modalCompareBtn.onclick = () => {
      toggleCarComparison(null, car.id);
      openCarModal(car.id);
    };
  }

  // Inquire Action
  if (DOM.modalInquireBtn) {
    DOM.modalInquireBtn.onclick = () => {
      closeCarModal();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (DOM.contactMessage) {
        DOM.contactMessage.value = `Hello DriveX Concierge, I would like to schedule a private viewing/test drive for the ${car.year} ${car.brand} ${car.model} ($${car.price.toLocaleString()}).`;
      }
      if (DOM.contactSubject) {
        DOM.contactSubject.value = "test-drive";
      }
    };
  }

  updateModalFavIcon();
  renderModalGallery();

  if (DOM.detailsModal) {
    DOM.detailsModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeCarModal() {
  if (DOM.detailsModal) {
    DOM.detailsModal.classList.remove("open");
    document.body.style.overflow = "";
  }
  State.modal.activeCarId = null;
}

function updateModalFavIcon() {
  if (!DOM.modalFavBtn || !DOM.modalFavIcon || !State.modal.activeCarId) return;

  const isFav = State.favorites.includes(State.modal.activeCarId);
  DOM.modalFavBtn.classList.toggle("is-favorite", isFav);
  DOM.modalFavIcon.className = isFav ? "fa-solid fa-heart text-accent" : "fa-regular fa-heart";
  DOM.modalFavBtn.onclick = (e) => toggleCarFavorite(e, State.modal.activeCarId);
}

function renderModalGallery() {
  const car = CARS_DATABASE.find(c => c.id === State.modal.activeCarId);
  if (!car || !car.images || car.images.length === 0) return;

  const total = car.images.length;
  const curr = State.modal.galleryIndex;

  if (DOM.modalHeroImg) {
    DOM.modalHeroImg.src = car.images[curr];
    DOM.modalHeroImg.onerror = () => {
      DOM.modalHeroImg.src = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80";
    };
  }

  if (DOM.galleryCounterText) {
    DOM.galleryCounterText.textContent = `${curr + 1} / ${total}`;
  }

  if (DOM.modalThumbnailsStrip) {
    DOM.modalThumbnailsStrip.innerHTML = car.images.map((imgUrl, i) => `
      <div 
        class="modal-thumb ${i === curr ? 'active' : ''}" 
        onclick="setModalGalleryIndex(${i})"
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
  if (event) event.stopPropagation();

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
    localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(State.comparison));
  } catch (e) {}

  renderComparisonDock();
  renderCarsGrid();
  renderFeaturedCarousel();
}

function renderComparisonDock() {
  if (!DOM.comparisonDock || !DOM.comparisonSlots) return;

  const count = State.comparison.length;

  if (count === 0) {
    DOM.comparisonDock.classList.remove("visible");
    return;
  }

  DOM.comparisonDock.classList.add("visible");

  if (DOM.comparisonCountText) {
    DOM.comparisonCountText.innerHTML = `<strong>${count}/2</strong> Vehicles Selected`;
  }

  if (DOM.openComparisonModalBtn) {
    DOM.openComparisonModalBtn.disabled = (count < 2);
    DOM.openComparisonModalBtn.innerHTML = `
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
          <button type="button" class="comparison-slot-remove" onclick="toggleCarComparison(event, '${car.id}')" title="Remove car">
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

  DOM.comparisonSlots.innerHTML = slotsHtml;
}

function clearAllComparison() {
  State.comparison = [];
  try {
    localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify([]));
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

  if (DOM.comparisonModal) {
    DOM.comparisonModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeComparisonModal() {
  if (DOM.comparisonModal) {
    DOM.comparisonModal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function renderComparisonModalContent() {
  if (!DOM.comparisonModalBody) return;

  const carA = CARS_DATABASE.find(c => c.id === State.comparison[0]);
  const carB = CARS_DATABASE.find(c => c.id === State.comparison[1]);

  if (!carA || !carB) return;

  // Numerical comparison metrics for winner highlights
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

  DOM.comparisonModalBody.innerHTML = `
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
          
          <select class="comparison-selector-select" onchange="swapComparisonSlot(0, this.value)" aria-label="Change vehicle 1">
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
          
          <select class="comparison-selector-select" onchange="swapComparisonSlot(1, this.value)" aria-label="Change vehicle 2">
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
      <button type="button" class="btn btn-secondary" onclick="closeComparisonModal()">
        <i class="fa-solid fa-xmark"></i>
        <span>Close Comparison</span>
      </button>
      <a href="#contact" class="btn btn-primary" onclick="closeComparisonModal()">
        <i class="fa-solid fa-calendar-check"></i>
        <span>Book Test Drive</span>
      </a>
    </div>
  `;
}

function swapComparisonSlot(slotIndex, newCarId) {
  State.comparison[slotIndex] = newCarId;
  try {
    localStorage.setItem(STORAGE_KEYS.COMPARISON, JSON.stringify(State.comparison));
  } catch (e) {}

  renderComparisonDock();
  renderComparisonModalContent();
}

// ============================================================================
// 13. JAVASCRIPT CONTACT FORM VALIDATION
// ============================================================================
function initContactFormValidation() {
  if (!DOM.contactForm) return;

  function validateName() {
    const val = DOM.contactName ? DOM.contactName.value.trim() : "";
    const isValid = val.length >= 2;
    setFieldValidation(DOM.contactName, DOM.nameError, isValid);
    return isValid;
  }

  function validateEmail() {
    const val = DOM.contactEmail ? DOM.contactEmail.value.trim() : "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(val);
    setFieldValidation(DOM.contactEmail, DOM.emailError, isValid);
    return isValid;
  }

  function validateSubject() {
    const val = DOM.contactSubject ? DOM.contactSubject.value : "";
    const isValid = val !== "";
    setFieldValidation(DOM.contactSubject, DOM.subjectError, isValid);
    return isValid;
  }

  function validateMessage() {
    const val = DOM.contactMessage ? DOM.contactMessage.value.trim() : "";
    const isValid = val.length >= 10;
    setFieldValidation(DOM.contactMessage, DOM.messageError, isValid);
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

  // Real-time input listeners
  if (DOM.contactName) DOM.contactName.addEventListener("input", validateName);
  if (DOM.contactEmail) DOM.contactEmail.addEventListener("input", validateEmail);
  if (DOM.contactSubject) DOM.contactSubject.addEventListener("change", validateSubject);
  if (DOM.contactMessage) DOM.contactMessage.addEventListener("input", validateMessage);

  // Form Submit Handler
  DOM.contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      if (DOM.contactSubmitBtn) {
        DOM.contactSubmitBtn.disabled = true;
        DOM.contactSubmitBtn.innerHTML = `
          <i class="fa-solid fa-spinner fa-spin"></i>
          <span>Transmitting VIP Request...</span>
        `;
      }

      // Simulate asynchronous server transmission
      setTimeout(() => {
        if (DOM.formSuccessBanner) {
          DOM.formSuccessBanner.classList.add("visible");
        }

        if (DOM.contactSubmitBtn) {
          DOM.contactSubmitBtn.disabled = false;
          DOM.contactSubmitBtn.innerHTML = `
            <i class="fa-solid fa-paper-plane"></i>
            <span>Send VIP Inquiry</span>
          `;
        }

        showToast("Your inquiry has been submitted successfully to DriveX Concierge!", "fa-solid fa-circle-check");

        // Reset form inputs & valid states
        DOM.contactForm.reset();
        [DOM.contactName, DOM.contactEmail, DOM.contactSubject, DOM.contactMessage].forEach(el => {
          if (el) el.classList.remove("is-valid", "is-invalid");
        });

        // Hide success banner after 6 seconds
        setTimeout(() => {
          if (DOM.formSuccessBanner) {
            DOM.formSuccessBanner.classList.remove("visible");
          }
        }, 6000);
      }, 900);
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

    // Back to top visibility
    if (DOM.scrollTopBtn) {
      if (scrollY > 400) {
        DOM.scrollTopBtn.classList.add("visible");
      } else {
        DOM.scrollTopBtn.classList.remove("visible");
      }
    }

    // Nav Spy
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
// 15. GLOBAL EVENT LISTENERS & APPLICATION BOOTSTRAP
// ============================================================================
function initializeApp() {
  // 1. Theme Setup
  applyTheme(State.theme);
  if (DOM.themeToggleBtn) {
    DOM.themeToggleBtn.addEventListener("click", toggleTheme);
  }

  // 2. Mobile Hamburger Menu
  if (DOM.hamburgerBtn && DOM.navMenu && DOM.navBackdrop) {
    const toggleMenu = () => {
      DOM.hamburgerBtn.classList.toggle("active");
      DOM.navMenu.classList.toggle("active");
      DOM.navBackdrop.classList.toggle("active");
      document.body.style.overflow = DOM.navMenu.classList.contains("active") ? "hidden" : "";
    };

    const closeMenu = () => {
      DOM.hamburgerBtn.classList.remove("active");
      DOM.navMenu.classList.remove("active");
      DOM.navBackdrop.classList.remove("active");
      document.body.style.overflow = "";
    };

    DOM.hamburgerBtn.addEventListener("click", toggleMenu);
    DOM.navBackdrop.addEventListener("click", closeMenu);
    DOM.navLinks.forEach(link => link.addEventListener("click", closeMenu));
  }

  // 3. Search Bar with Debounce
  if (DOM.searchInput) {
    let searchDebounceTimer = null;
    DOM.searchInput.addEventListener("input", (e) => {
      const query = e.target.value;
      if (DOM.clearSearchBtn) {
        DOM.clearSearchBtn.classList.toggle("visible", query.length > 0);
      }
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        State.filters.searchQuery = query;
        renderCarsGrid();
      }, 250);
    });
  }

  if (DOM.clearSearchBtn) {
    DOM.clearSearchBtn.addEventListener("click", () => {
      if (DOM.searchInput) DOM.searchInput.value = "";
      DOM.clearSearchBtn.classList.remove("visible");
      State.filters.searchQuery = "";
      renderCarsGrid();
    });
  }

  // 4. Filter Selects & Sliders
  if (DOM.brandFilterSelect) {
    DOM.brandFilterSelect.addEventListener("change", (e) => {
      State.filters.brand = e.target.value;
      renderPopularBrands();
      renderCarsGrid();
    });
  }

  if (DOM.priceRangeInput) {
    DOM.priceRangeInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      State.filters.maxPrice = val;
      if (DOM.priceRangeVal) {
        DOM.priceRangeVal.textContent = `$${val.toLocaleString()}`;
      }
      renderCarsGrid();
    });
  }

  if (DOM.carSortSelect) {
    DOM.carSortSelect.addEventListener("change", (e) => {
      State.filters.sortBy = e.target.value;
      renderCarsGrid();
    });
  }

  // 5. Category Filter Buttons
  if (DOM.categoryFilterTabs) {
    DOM.categoryFilterTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-category");
        filterCarsByCategory(cat);
      });
    });
  }

  if (DOM.favFilterBtn) {
    DOM.favFilterBtn.addEventListener("click", () => {
      filterCarsByCategory("Favorites");
    });
  }

  if (DOM.resetFiltersBtn) {
    DOM.resetFiltersBtn.addEventListener("click", resetAllFilters);
  }

  // 6. Details Modal Navigation Buttons
  if (DOM.modalCloseBtn) DOM.modalCloseBtn.addEventListener("click", closeCarModal);
  if (DOM.galleryNextBtn) DOM.galleryNextBtn.addEventListener("click", () => setModalGalleryIndex(State.modal.galleryIndex + 1));
  if (DOM.galleryPrevBtn) DOM.galleryPrevBtn.addEventListener("click", () => setModalGalleryIndex(State.modal.galleryIndex - 1));

  // 7. Comparison Dock Actions & Modal
  if (DOM.openComparisonModalBtn) DOM.openComparisonModalBtn.addEventListener("click", openComparisonModal);
  if (DOM.clearComparisonBtn) DOM.clearComparisonBtn.addEventListener("click", clearAllComparison);
  if (DOM.comparisonModalCloseBtn) DOM.comparisonModalCloseBtn.addEventListener("click", closeComparisonModal);

  // Close modals on backdrop click
  if (DOM.detailsModal) {
    DOM.detailsModal.addEventListener("click", (e) => {
      if (e.target === DOM.detailsModal) closeCarModal();
    });
  }
  if (DOM.comparisonModal) {
    DOM.comparisonModal.addEventListener("click", (e) => {
      if (e.target === DOM.comparisonModal) closeComparisonModal();
    });
  }

  // Keyboard navigation (ESC to close, Arrow keys for gallery)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCarModal();
      closeComparisonModal();
      if (DOM.navMenu && DOM.navMenu.classList.contains("active")) {
        DOM.hamburgerBtn.click();
      }
    } else if (State.modal.activeCarId) {
      if (e.key === "ArrowRight") setModalGalleryIndex(State.modal.galleryIndex + 1);
      if (e.key === "ArrowLeft") setModalGalleryIndex(State.modal.galleryIndex - 1);
    }
  });

  // 8. Back to Top Button
  if (DOM.scrollTopBtn) {
    DOM.scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 9. Newsletter Form
  if (DOM.newsletterForm) {
    DOM.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Thank you for subscribing to DriveX VIP Gazette!", "fa-solid fa-envelope-circle-check");
      DOM.newsletterForm.reset();
    });
  }

  // 10. Initialize Component Renders
  renderPopularBrands();
  initFeaturedCarousel();
  initStatsCounters();
  renderCarsGrid();
  renderComparisonDock();
  initContactFormValidation();
  initScrollReveal();
  initNavigationScrollSpy();
}

// Boot the application on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
