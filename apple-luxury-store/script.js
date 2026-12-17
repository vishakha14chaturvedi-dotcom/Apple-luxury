/* ==========================================================================
   APPLE LUXURY STORE — INTERACTIVE APPLICATION LOGIC
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. PRODUCT CATALOG DATA (All 6 Categories, 21 Exact Products, INR Prices)
  // ------------------------------------------------------------------------
  const PRODUCTS = [
    // CATEGORY 1 – IPHONE
    {
      id: "iphone-17-pro-max",
      name: "iPhone 17 Pro Max",
      category: "iPhone",
      price: 159900,
      shortDesc: "6.9-inch Super Retina XDR, Grade 5 Titanium, A19 Pro chip, and 5x Tetraprism telephoto.",
      fullDesc:
        "Our ultimate flagship smartphone engineered from aerospace-grade brushed titanium. Powered by the A19 Pro neural architecture with ProMotion 120Hz OLED brilliance and cinema-grade spatial video capture.",
      image: "assets/images/iphone-17-pro-max.jpg",
      badge: "Flagship",
      featured: true,
      bestSeller: true,
      colors: [
        { name: "Champagne Titanium", hex: "#D6B878" },
        { name: "Obsidian Black", hex: "#1C1C1E" },
        { name: "Natural Titanium", hex: "#A8A59E" },
        { name: "Silver Frost", hex: "#E2E4E8" }
      ],
      specs: [
        { label: "Chip", value: "A19 Pro 3nm Neural" },
        { label: "Display", value: "6.9\" LTPO ProMotion" },
        { label: "Camera", value: "48MP Pro Triple Array" },
        { label: "Chassis", value: "Grade 5 Titanium" }
      ]
    },
    {
      id: "iphone-17-pro",
      name: "iPhone 17 Pro",
      category: "iPhone",
      price: 134900,
      shortDesc: "Precision 6.3-inch titanium craftsmanship with pro triple-lens optical studio capabilities.",
      fullDesc:
        "Pro-level silicon and acoustic mastery sculpted into an ergonomic 6.3-inch form factor. Features hardware-accelerated ray tracing, Ceramic Shield glass, and USB-C 10Gb/s transfer speeds.",
      image: "assets/images/iphone-17-pro.jpg",
      badge: "Pro Studio",
      featured: false,
      bestSeller: true,
      colors: [
        { name: "Champagne Gold", hex: "#D6B878" },
        { name: "Metallic Silver", hex: "#C0C0C0" },
        { name: "Space Black", hex: "#161618" }
      ],
      specs: [
        { label: "Chip", value: "A19 Pro 6-Core GPU" },
        { label: "Display", value: "6.3\" Super Retina XDR" },
        { label: "Storage", value: "256GB – 1TB NVMe" },
        { label: "Battery", value: "Up to 29 hrs Video" }
      ]
    },
    {
      id: "iphone-17",
      name: "iPhone 17",
      category: "iPhone",
      price: 82900,
      shortDesc: "Vibrant 6.1-inch OLED display, dual 48MP Fusion camera, and all-day intelligence.",
      fullDesc:
        "Designed for effortless everyday brilliance. iPhone 17 pairs color-infused frosted glass and aerospace aluminum with next-generation computational photography and Dynamic Island.",
      image: "assets/images/iphone-17.jpg",
      badge: "Essential",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Obsidian Ink", hex: "#141416" },
        { name: "Silver Mist", hex: "#D8DCE2" },
        { name: "Champagne Sand", hex: "#D6B878" }
      ],
      specs: [
        { label: "Chip", value: "A19 Silicon" },
        { label: "Display", value: "6.1\" OLED 2000 nits" },
        { label: "Camera", value: "48MP Dual Fusion" },
        { label: "Protection", value: "IP68 Ceramic Shield" }
      ]
    },
    {
      id: "iphone-air",
      name: "iPhone Air",
      category: "iPhone",
      price: 99900,
      shortDesc: "Impossibly ultra-thin 5.5mm silhouette crafted in mirror-polished titanium-aluminum.",
      fullDesc:
        "A triumph of minimalist industrial engineering. At just 5.5mm thin, iPhone Air delivers expansive 6.6-inch edge-to-edge clarity and featherweight balance in your palm.",
      image: "assets/images/iphone-air.jpg",
      badge: "Ultra-Thin",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Ice Silver", hex: "#C8D6E5" },
        { name: "Starlight Gold", hex: "#DFC99B" },
        { name: "Graphite", hex: "#2C2C30" }
      ],
      specs: [
        { label: "Profile", value: "5.5mm Featherweight" },
        { label: "Display", value: "6.6\" 120Hz OLED" },
        { label: "Chip", value: "A19 High-Efficiency" },
        { label: "Charging", value: "MagSafe Qi2 25W" }
      ]
    },

    // CATEGORY 2 – MAC
    {
      id: "macbook-pro",
      name: "MacBook Pro",
      category: "Mac",
      price: 169900,
      shortDesc: "M4 Pro power, 1600-nit Liquid Retina XDR display, and Space Black anodized aluminum.",
      fullDesc:
        "Engineered without compromise for film directors, software architects, and studio pioneers. Features a whisper-quiet thermal system, studio-quality six-speaker array, and up to 24 hours of battery endurance.",
      image: "assets/images/macbook-pro.jpg",
      badge: "Pro Power",
      featured: true,
      bestSeller: true,
      colors: [
        { name: "Space Black", hex: "#141416" },
        { name: "Metallic Silver", hex: "#C8C8CC" }
      ],
      specs: [
        { label: "Processor", value: "Apple M4 Pro 14-Core" },
        { label: "Display", value: "14.2\" / 16.2\" XDR 120Hz" },
        { label: "Memory", value: "24GB Unified RAM" },
        { label: "Ports", value: "3x Thunderbolt 5, HDMI" }
      ]
    },
    {
      id: "macbook-air",
      name: "MacBook Air",
      category: "Mac",
      price: 114900,
      shortDesc: "Fanless silence, razor-slim profile, M4 performance, and 18-hour battery freedom.",
      fullDesc:
        "Iconic portability elevated with champagne-toned Starlight and Midnight finishes. MacBook Air breezes through creative editing, coding, and multitasking in total fanless silence.",
      image: "assets/images/macbook-air.jpg",
      badge: "Best Value",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Midnight", hex: "#191E29" },
        { name: "Starlight Gold", hex: "#E1CFA9" },
        { name: "Silver", hex: "#D2D4D9" }
      ],
      specs: [
        { label: "Processor", value: "Apple M4 10-Core CPU" },
        { label: "Display", value: "13.6\" Liquid Retina" },
        { label: "Thickness", value: "11.3mm Fanless Unibody" },
        { label: "Battery", value: "Up to 18 Hours" }
      ]
    },
    {
      id: "imac",
      name: "iMac",
      category: "Mac",
      price: 134900,
      shortDesc: "24-inch 4.5K Retina all-in-one centerpiece with M4 silicon and 12MP Center Stage.",
      fullDesc:
        "Transform any studio desk into a gallery. At just 11.5mm thin, iMac unites a billion-color 4.5K display, spatial six-speaker audio, and color-matched precision peripherals.",
      image: "assets/images/imac.jpg",
      badge: "All-in-One",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Pure Silver", hex: "#D9DCDF" },
        { name: "Champagne Gold", hex: "#D6B878" },
        { name: "Obsidian Slate", hex: "#2A2B2E" }
      ],
      specs: [
        { label: "Display", value: "24\" 4.5K Retina 500 nits" },
        { label: "Chip", value: "Apple M4 Architecture" },
        { label: "Camera", value: "12MP Center Stage" },
        { label: "Audio", value: "6-Speaker Spatial Dolby" }
      ]
    },
    {
      id: "mac-mini",
      name: "Mac mini",
      category: "Mac",
      price: 59900,
      shortDesc: "Compact 5x5-inch brushed aluminum powerhouse with front Thunderbolt & M4 speed.",
      fullDesc:
        "Monumental desktop performance condensed into a sculpted 5-by-5-inch aluminum cube. Effortlessly drives triple displays and intensive render pipelines while consuming minimal energy.",
      image: "assets/images/mac-mini.jpg",
      badge: "Compact",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Brushed Silver", hex: "#C4C6CA" }
      ],
      specs: [
        { label: "Chip", value: "Apple M4 / M4 Pro" },
        { label: "Footprint", value: "12.7 × 12.7 cm Aluminum" },
        { label: "I/O", value: "Thunderbolt 5 + Ethernet" },
        { label: "Storage", value: "512GB PCIe SSD" }
      ]
    },

    // CATEGORY 3 – IPAD
    {
      id: "ipad-pro",
      name: "iPad Pro",
      category: "iPad",
      price: 99900,
      shortDesc: "Tandem OLED Ultra Retina XDR display inside an impossibly thin 5.1mm enclosure.",
      fullDesc:
        "The thinnest Apple device ever crafted. Driven by M4 silicon with Tandem OLED extreme dynamic range, iPad Pro turns sketching, 3D sculpting, and 4K grading into pure tactile luxury.",
      image: "assets/images/ipad-pro.jpg",
      badge: "Tandem OLED",
      featured: true,
      bestSeller: false,
      colors: [
        { name: "Space Black", hex: "#171719" },
        { name: "Silver", hex: "#D4D5D9" }
      ],
      specs: [
        { label: "Display", value: "13\" Ultra Retina XDR" },
        { label: "Chip", value: "Apple M4 10-Core GPU" },
        { label: "Profile", value: "5.1mm Thin Aluminum" },
        { label: "Support", value: "Apple Pencil Pro" }
      ]
    },
    {
      id: "ipad-air",
      name: "iPad Air",
      category: "iPad",
      price: 59900,
      shortDesc: "Available in 11-inch & 13-inch Liquid Retina sizes with M3 versatility.",
      fullDesc:
        "Lightweight creative freedom with landscape stereo speakers, Touch ID precision, and desktop-class Wi-Fi 6E connectivity for studio notes or architectural blueprints.",
      image: "assets/images/ipad-air.jpg",
      badge: "Versatile",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Starlight", hex: "#E3D4B7" },
        { name: "Space Grey", hex: "#4A4B50" },
        { name: "Silver", hex: "#C8CACF" }
      ],
      specs: [
        { label: "Display", value: "11\" Liquid Retina P3" },
        { label: "Chip", value: "Apple M3 8-Core" },
        { label: "Camera", value: "12MP Landscape Ultra Wide" },
        { label: "Connectivity", value: "USB-C + Wi-Fi 6E" }
      ]
    },
    {
      id: "ipad-mini",
      name: "iPad mini",
      category: "iPad",
      price: 49900,
      shortDesc: "Pocket-sized 8.3-inch Liquid Retina brilliance with Apple Pencil Pro support.",
      fullDesc:
        "Big studio capability engineered to fit effortlessly in a coat pocket or flight bag. Ideal for executive briefings, field photography review, and rapid digital sketching.",
      image: "assets/images/ipad-mini.jpg",
      badge: "Portable",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Space Grey", hex: "#3A3B3E" },
        { name: "Starlight", hex: "#DFCEAD" }
      ],
      specs: [
        { label: "Display", value: "8.3\" True Tone Retina" },
        { label: "Chip", value: "A17 Pro Silicon" },
        { label: "Weight", value: "293g Featherlight" },
        { label: "Stylus", value: "Magnetic Pencil Pro" }
      ]
    },

    // CATEGORY 4 – APPLE WATCH
    {
      id: "apple-watch-ultra",
      name: "Apple Watch Ultra",
      category: "Apple Watch",
      price: 89900,
      shortDesc: "49mm Grade 5 Titanium case, 3000-nit sapphire display, and 72-hour expedition battery.",
      fullDesc:
        "Forged for alpine summits, deep-sea dives, and refined evening wear. Features a customizable Action button, precision dual-frequency GPS, and comprehensive biometric telemetry.",
      image: "assets/images/apple-watch-ultra.jpg",
      badge: "Titanium 49mm",
      featured: true,
      bestSeller: true,
      colors: [
        { name: "Natural Titanium", hex: "#B5AFA4" },
        { name: "Black Titanium", hex: "#1B1B1D" }
      ],
      specs: [
        { label: "Case", value: "49mm Aerospace Titanium" },
        { label: "Crystal", value: "Flat Sapphire Front" },
        { label: "Water Rating", value: "100m / EN13319 Dive" },
        { label: "Battery", value: "Up to 72 hrs Low Power" }
      ]
    },
    {
      id: "apple-watch-series",
      name: "Apple Watch Series",
      category: "Apple Watch",
      price: 46900,
      shortDesc: "Our thinnest Series watch ever with wide-angle OLED and polished Jet Black finish.",
      fullDesc:
        "Effortless elegance on the wrist. Monitors ECG, blood oxygen, sleep stages, and workout recovery inside a sleek curved sapphire-and-aluminum silhouette.",
      image: "assets/images/apple-watch-series.jpg",
      badge: "Bestseller",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Jet Black", hex: "#111113" },
        { name: "Gold Titanium", hex: "#D6B878" },
        { name: "Silver Aluminum", hex: "#D5D7DC" }
      ],
      specs: [
        { label: "Display", value: "Wide-Angle Always-On" },
        { label: "Chip", value: "S10 SiP Dual-Core" },
        { label: "Sensors", value: "ECG, Temp, Depth" },
        { label: "Charge", value: "0–80% in 30 Minutes" }
      ]
    },
    {
      id: "apple-watch-se",
      name: "Apple Watch SE",
      category: "Apple Watch",
      price: 24900,
      shortDesc: "Essential fitness tracking, Crash Detection, and seamless wrist notifications.",
      fullDesc:
        "Refined everyday intelligence with high-dynamic-range heart monitoring, Swimproof 50m resistance, and effortless pairing across the Apple ecosystem.",
      image: "assets/images/apple-watch-se.jpg",
      badge: "Essential",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Midnight", hex: "#1A1D24" },
        { name: "Starlight", hex: "#E1D4BB" },
        { name: "Silver", hex: "#C8CACF" }
      ],
      specs: [
        { label: "Case Size", value: "40mm / 44mm Aluminum" },
        { label: "Safety", value: "Crash & Fall Detection" },
        { label: "Water", value: "50m Swimproof" },
        { label: "Chip", value: "S8 SiP Fast Core" }
      ]
    },

    // CATEGORY 5 – AIRPODS
    {
      id: "airpods-pro",
      name: "AirPods Pro",
      category: "AirPods",
      price: 24900,
      shortDesc: "H2 acoustic chip, 2x Active Noise Cancellation, and Adaptive Spatial Audio.",
      fullDesc:
        "Precision acoustic engineering with Conversation Awareness, Lossless Audio pairing, and a MagSafe USB-C charging case featuring a Precision Finding U1 speaker.",
      image: "assets/images/airpods-pro.jpg",
      badge: "Pro Audio",
      featured: false,
      bestSeller: true,
      colors: [
        { name: "Pure Ceramic White", hex: "#F5F5F7" }
      ],
      specs: [
        { label: "Chip", value: "Apple H2 Audio" },
        { label: "Noise Control", value: "2x Active Cancellation" },
        { label: "Battery", value: "30 hrs with MagSafe Case" },
        { label: "Resistance", value: "IP54 Dust & Sweat" }
      ]
    },
    {
      id: "airpods-4",
      name: "AirPods 4",
      category: "AirPods",
      price: 17900,
      shortDesc: "Contoured open-ear comfort with Personalized Spatial Audio and USB-C charging.",
      fullDesc:
        "Re-engineered acoustics inside an ultra-compact sculpted contour. Delivers rich bass, crystal-clear Voice Isolation on calls, and effortless H2 device switching.",
      image: "assets/images/airpods-4.jpg",
      badge: "New Gen",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Ceramic White", hex: "#F5F5F7" }
      ],
      specs: [
        { label: "Architecture", value: "H2 Spatial Audio" },
        { label: "Case", value: "Ultra-Compact USB-C" },
        { label: "Battery", value: "Up to 30 Hours Total" },
        { label: "Audio", value: "Voice Isolation + Siri" }
      ]
    },
    {
      id: "airpods-max",
      name: "AirPods Max",
      category: "AirPods",
      price: 59900,
      shortDesc: "Anodized aluminum over-ear acoustic masterpieces with lossless USB-C fidelity.",
      fullDesc:
        "A symphony of machined aluminum, breathable knit mesh, and custom 40mm dynamic drivers. Experience reference-grade studio sound and luxurious memory-foam isolation.",
      image: "assets/images/airpods-max.jpg",
      badge: "Studio Hi-Fi",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Midnight", hex: "#1B1C20" },
        { name: "Starlight Champagne", hex: "#DFCBB0" },
        { name: "Metallic Silver", hex: "#C0C0C0" }
      ],
      specs: [
        { label: "Drivers", value: "40mm Apple Dynamic" },
        { label: "Materials", value: "Anodized Aluminum" },
        { label: "Connectivity", value: "USB-C Lossless + BT 5.3" },
        { label: "Battery", value: "20 hrs ANC Playback" }
      ]
    },

    // CATEGORY 6 – ACCESSORIES
    {
      id: "magic-keyboard",
      name: "Magic Keyboard",
      category: "Accessories",
      price: 29900,
      shortDesc: "Cantilever aluminum floating design with glass haptic trackpad and Touch ID.",
      fullDesc:
        "Crafted from solid anodized aluminum with crisp scissor-mechanism backlit keys, seamless Bluetooth or magnetic Smart Connector pairing, and USB-C pass-through charging.",
      image: "assets/images/magic-keyboard.jpg",
      badge: "Precision",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Silver Aluminum", hex: "#D6D8DC" },
        { name: "Space Black", hex: "#1C1C1E" }
      ],
      specs: [
        { label: "Mechanism", value: "1mm Scissor Switch" },
        { label: "Security", value: "Integrated Touch ID" },
        { label: "Port", value: "USB-C Fast Charge" },
        { label: "Build", value: "CNC Anodized Aluminum" }
      ]
    },
    {
      id: "magic-mouse",
      name: "Magic Mouse",
      category: "Accessories",
      price: 9500,
      shortDesc: "Seamless Multi-Touch glass surface for effortless gestures and silent glide.",
      fullDesc:
        "Sculpted to fit your minimal studio desk. Swipe fluidly across timelines, desktops, and documents on its continuous Multi-Touch surface with month-long USB-C battery life.",
      image: "assets/images/magic-mouse.jpg",
      badge: "Multi-Touch",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Crystal White", hex: "#F2F2F5" },
        { name: "Obsidian Black", hex: "#18181A" }
      ],
      specs: [
        { label: "Surface", value: "Full Multi-Touch Glass" },
        { label: "Tracking", value: "Precision Laser Engine" },
        { label: "Charge", value: "USB-C Woven Cable" },
        { label: "Battery", value: "Up to 1 Month+" }
      ]
    },
    {
      id: "apple-pencil",
      name: "Apple Pencil",
      category: "Accessories",
      price: 11900,
      shortDesc: "Pixel-perfect precision with squeeze gestures, barrel roll, and haptic feedback.",
      fullDesc:
        "Brings the natural feel of fine art instruments to iPad Pro and iPad Air. Features imperceptible latency, magnetic wireless pairing, and Find My integration.",
      image: "assets/images/apple-pencil.jpg",
      badge: "Pencil Pro",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Matte White", hex: "#F6F6F8" }
      ],
      specs: [
        { label: "Latency", value: "Imperceptible 9ms" },
        { label: "Gestures", value: "Squeeze & Barrel Roll" },
        { label: "Feedback", value: "Custom Haptic Engine" },
        { label: "Attach", value: "Magnetic Snap Charge" }
      ]
    },
    {
      id: "magsafe-charger",
      name: "MagSafe Charger",
      category: "Accessories",
      price: 4500,
      shortDesc: "25W rapid magnetic alignment wireless charging with woven braided USB-C cable.",
      fullDesc:
        "Precision-calibrated magnets snap cleanly to iPhone 17 and AirPods cases, delivering up to 25W fast wireless power inside a refined milled-aluminum puck.",
      image: "assets/images/magsafe-charger.jpg",
      badge: "Qi2 25W",
      featured: false,
      bestSeller: false,
      colors: [
        { name: "Silver & White", hex: "#EAECEF" }
      ],
      specs: [
        { label: "Output", value: "Up to 25W Fast Qi2" },
        { label: "Cable", value: "1m / 2m Braided USB-C" },
        { label: "Alignment", value: "N52 Neodymium Array" },
        { label: "Compatibility", value: "iPhone & AirPods" }
      ]
    }
  ];

  const CATEGORY_ORDER = [
    { key: "iPhone", subtitle: "Aerospace Titanium & A19 Pro Intelligence" },
    { key: "Mac", subtitle: "M4 Silicon Desktop & Portable Mastery" },
    { key: "iPad", subtitle: "Tandem OLED Canvas for Visionaries" },
    { key: "Apple Watch", subtitle: "Biometric Precision & Expedition Durability" },
    { key: "AirPods", subtitle: "Lossless Acoustic Engineering" },
    { key: "Accessories", subtitle: "Tactile Studio Peripherals & Power" }
  ];

  const INFO_CONTENT = {
    delivery: {
      title: "Complimentary Luxury Concierge Delivery",
      paragraphs: [
        "Every flagship order from Apple Luxury Store includes complimentary insured express courier delivery across major Indian metropolitan centers within 24 hours.",
        "In-person atelier pickup is available at our Bandra Kurla Complex flagship showcase in Mumbai."
      ]
    },
    warranty: {
      title: "AppleCare+ & Extended Coverage",
      paragraphs: [
        "All hardware showcased includes a 1-year limited hardware warranty and 90 days of complimentary concierge technical assistance.",
        "Optional AppleCare+ plans extend accidental damage protection and 24/7 priority replacement coverage."
      ]
    },
    returns: {
      title: "14-Day Effortless Returns",
      paragraphs: [
        "If your device does not exceed expectations, initiate an effortless complimentary pickup within 14 calendar days of delivery in original packaging.",
        "Note: This storefront is an educational academic presentation; no live transactions occur."
      ]
    },
    privacy: {
      title: "Privacy Policy (Educational Demo)",
      paragraphs: [
        "Privacy is a fundamental design principle. All cart items, wishlist selections, and demo sign-in state remain strictly inside your browser's localStorage.",
        "Zero personal data is transmitted to external servers, payment gateways, or third-party trackers."
      ]
    },
    terms: {
      title: "Terms & Conditions",
      paragraphs: [
        "This website is an unofficial student project created exclusively for educational demonstration and UI/UX portfolio presentation.",
        "All product names, trademarks, and prices in Indian Rupees (₹) are illustrative for demonstration purposes and are not affiliated with Apple Inc."
      ]
    },
    "social-instagram": {
      title: "Apple Luxury Atelier on Instagram",
      paragraphs: [
        "Follow our curated editorial lookbooks, titanium studio macro photography, and behind-the-scenes industrial design showcases.",
        "Demo handle: @appleluxury.atelier (Academic presentation showcase)."
      ]
    },
    "social-x": {
      title: "Apple Luxury Updates on X",
      paragraphs: [
        "Stay informed on keynote announcements, silicon breakthroughs, and limited champagne-gold studio editions.",
        "Demo handle: @AppleLuxuryDemo (Academic presentation showcase)."
      ]
    },
    "social-youtube": {
      title: "Keynote Films on YouTube",
      paragraphs: [
        "Experience 4K spatial product films, acoustic engineering deep-dives, and creator studio stories.",
        "Demo channel: Apple Luxury Store Showcase (Academic presentation)."
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 2. APPLICATION STATE & STORAGE HELPERS
  // ------------------------------------------------------------------------
  const STORAGE_KEYS = {
    CART: "appleLuxuryCart_v1",
    WISHLIST: "appleLuxuryWishlist_v1",
    USER: "appleLuxuryUser_v1",
    REGISTERED_USERS: "appleLuxuryRegisteredUsers_v1"
  };

  const state = {
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    user: loadUserSession(),
    activeCategory: "All",
    searchQuery: "",
    sortBy: "featured",
    modalProduct: null,
    modalColor: "",
    modalQty: 1
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function loadUserSession() {
    try {
      const fromLocal = localStorage.getItem(STORAGE_KEYS.USER);
      if (fromLocal) return JSON.parse(fromLocal);
      const fromSession = sessionStorage.getItem(STORAGE_KEYS.USER);
      return fromSession ? JSON.parse(fromSession) : null;
    } catch {
      return null;
    }
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  // ------------------------------------------------------------------------
  // 3. DOM ELEMENT REFERENCES
  // ------------------------------------------------------------------------
  const el = {
    preloader: document.getElementById("preloader"),
    navbar: document.getElementById("navbar"),
    heroParallax: document.getElementById("heroParallax"),
    heroBuyNowBtn: document.getElementById("heroBuyNowBtn"),
    featuredGrid: document.getElementById("featuredGrid"),
    bestsellersGrid: document.getElementById("bestsellersGrid"),
    catalogGrid: document.getElementById("catalogGrid"),
    catalogStatus: document.getElementById("catalogStatus"),
    categorySectionsContainer: document.getElementById("categorySectionsContainer"),
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    sortSelect: document.getElementById("sortSelect"),
    wishlistBadge: document.getElementById("wishlistBadge"),
    wishlistPillCount: document.getElementById("wishlistPillCount"),
    wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
    cartBadge: document.getElementById("cartBadge"),
    bagToggleBtn: document.getElementById("bagToggleBtn"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartHeaderCount: document.getElementById("cartHeaderCount"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),

    // Product Modal
    productModal: document.getElementById("productModal"),
    closeProductModal: document.getElementById("closeProductModal"),
    modalProductImg: document.getElementById("modalProductImg"),
    modalProductBadge: document.getElementById("modalProductBadge"),
    modalProductCategory: document.getElementById("modalProductCategory"),
    modalProductTitle: document.getElementById("modalProductTitle"),
    modalProductPrice: document.getElementById("modalProductPrice"),
    modalProductDesc: document.getElementById("modalProductDesc"),
    selectedColorName: document.getElementById("selectedColorName"),
    modalColorSwatches: document.getElementById("modalColorSwatches"),
    modalSpecsGrid: document.getElementById("modalSpecsGrid"),
    detailQtyMinus: document.getElementById("detailQtyMinus"),
    detailQtyPlus: document.getElementById("detailQtyPlus"),
    detailQtyVal: document.getElementById("detailQtyVal"),
    detailAddToCart: document.getElementById("detailAddToCart"),
    detailBuyNow: document.getElementById("detailBuyNow"),

    // Search Overlay
    searchToggleBtn: document.getElementById("searchToggleBtn"),
    searchOverlay: document.getElementById("searchOverlay"),
    closeSearchBtn: document.getElementById("closeSearchBtn"),
    globalSearchInput: document.getElementById("globalSearchInput"),
    searchResultsList: document.getElementById("searchResultsList"),

    // Mobile Menu
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileAccountBtn: document.getElementById("mobileAccountBtn"),

    // Auth Modal
    accountBtn: document.getElementById("accountBtn"),
    accountBtnLabel: document.getElementById("accountBtnLabel"),
    authModal: document.getElementById("authModal"),
    authModalTitle: document.getElementById("authModalTitle"),
    authModalSubtitle: document.getElementById("authModalSubtitle"),
    closeAuthModal: document.getElementById("closeAuthModal"),
    authFormsView: document.getElementById("authFormsView"),
    accountProfileView: document.getElementById("accountProfileView"),
    tabLogin: document.getElementById("tabLogin"),
    tabSignup: document.getElementById("tabSignup"),
    loginForm: document.getElementById("loginForm"),
    signupForm: document.getElementById("signupForm"),
    loginEmail: document.getElementById("loginEmail"),
    loginPassword: document.getElementById("loginPassword"),
    rememberMe: document.getElementById("rememberMe"),
    loginFeedback: document.getElementById("loginFeedback"),
    fillDemoBtn: document.getElementById("fillDemoBtn"),
    forgotPwdBtn: document.getElementById("forgotPwdBtn"),
    signupName: document.getElementById("signupName"),
    signupEmail: document.getElementById("signupEmail"),
    signupPassword: document.getElementById("signupPassword"),
    signupFeedback: document.getElementById("signupFeedback"),
    profileAvatar: document.getElementById("profileAvatar"),
    profileName: document.getElementById("profileName"),
    profileEmail: document.getElementById("profileEmail"),
    profileBagCount: document.getElementById("profileBagCount"),
    profileWishCount: document.getElementById("profileWishCount"),
    logoutBtn: document.getElementById("logoutBtn"),

    // Info Modal
    infoModal: document.getElementById("infoModal"),
    closeInfoModal: document.getElementById("closeInfoModal"),
    infoModalTitle: document.getElementById("infoModalTitle"),
    infoModalBody: document.getElementById("infoModalBody"),

    // Misc
    backToTopBtn: document.getElementById("backToTopBtn"),
    toastContainer: document.getElementById("toastContainer")
  };

  // ------------------------------------------------------------------------
  // 4. TOAST NOTIFICATIONS
  // ------------------------------------------------------------------------
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHTML(message)}</span>`;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ------------------------------------------------------------------------
  // 5. PRODUCT CARD TEMPLATE & RENDERERS
  // ------------------------------------------------------------------------
  function createProductCardHTML(product) {
    const isWishlisted = state.wishlist.includes(product.id);
    const swatchesHTML = product.colors
      .slice(0, 4)
      .map(
        (c) =>
          `<span class="mini-swatch" style="background:${c.hex}" title="${escapeHTML(c.name)}"></span>`
      )
      .join("");

    return `
      <article class="product-card reveal" data-product-id="${product.id}">
        <div class="card-media">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
          <span class="card-badge">${escapeHTML(product.badge)}</span>
          <button
            class="wishlist-btn ${isWishlisted ? "active" : ""}"
            type="button"
            data-wishlist-id="${product.id}"
            aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}"
            title="${isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17">
              <path d="M12 20.5s-7.5-4.8-9.3-9C1.3 8.2 3.3 5 6.8 5c2 0 3.7 1 5.2 2.7C13.5 6 15.2 5 17.2 5c3.5 0 5.5 3.2 4.1 6.5-1.8 4.2-9.3 9-9.3 9z" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <span class="card-category">${escapeHTML(product.category)}</span>
          <h3 class="card-title">${escapeHTML(product.name)}</h3>
          <p class="card-desc">${escapeHTML(product.shortDesc)}</p>
          <div class="card-price-row">
            <span class="card-price">${formatINR(product.price)}</span>
            <div class="card-swatches">${swatchesHTML}</div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-glass btn-sm" data-open-product="${product.id}">View Details</button>
            <button type="button" class="btn btn-gold btn-sm" data-quick-add="${product.id}">Add to Bag</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const featured = PRODUCTS.filter((p) => p.featured);
    el.featuredGrid.innerHTML = featured.map(createProductCardHTML).join("");
    observeReveals();
  }

  function renderBestSellers() {
    const best = PRODUCTS.filter((p) => p.bestSeller);
    el.bestsellersGrid.innerHTML = best.map(createProductCardHTML).join("");
    observeReveals();
  }

  function renderCategorySections() {
    el.categorySectionsContainer.innerHTML = CATEGORY_ORDER.map((cat) => {
      const items = PRODUCTS.filter((p) => p.category === cat.key);
      return `
        <div class="category-block reveal" id="cat-${cat.key.toLowerCase().replace(/\s+/g, "-")}">
          <div class="category-block-head">
            <div>
              <span>${escapeHTML(cat.subtitle)}</span>
              <h3>${escapeHTML(cat.key)}</h3>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-category-jump="${cat.key}">
              Filter ${escapeHTML(cat.key)} (${items.length})
            </button>
          </div>
          <div class="product-grid">
            ${items.map(createProductCardHTML).join("")}
          </div>
        </div>
      `;
    }).join("");
    observeReveals();
  }

  function renderCatalog() {
    let list = [...PRODUCTS];

    if (state.activeCategory === "Wishlist") {
      list = list.filter((p) => state.wishlist.includes(p.id));
    } else if (state.activeCategory !== "All") {
      list = list.filter((p) => p.category === state.activeCategory);
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.specs.some((s) => s.value.toLowerCase().includes(q))
      );
    }

    switch (state.sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Featured order preserved
        break;
    }

    // Update active pill styling
    document.querySelectorAll(".category-pills .pill-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === state.activeCategory);
    });

    const label = state.activeCategory === "All" ? "All Products" : state.activeCategory;
    el.catalogStatus.textContent = `Showing ${list.length} ${list.length === 1 ? "item" : "items"} in ${label}${q ? ` matching “${state.searchQuery.trim()}”` : ""}.`;

    if (list.length === 0) {
      el.catalogGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching luxury instruments found</h3>
          <p>${
            state.activeCategory === "Wishlist"
              ? "Your wishlist is currently empty. Tap the heart icon on any product to save it here."
              : "Try clearing your filter or searching another flagship model."
          }</p>
          <button type="button" id="resetCatalogBtn" class="btn btn-gold btn-sm">Show All 21 Products</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetCatalogBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          el.catalogSearchInput.value = "";
          state.sortBy = "featured";
          el.sortSelect.value = "featured";
          renderCatalog();
        });
      }
      return;
    }

    el.catalogGrid.innerHTML = list.map(createProductCardHTML).join("");
    observeReveals();
  }

  function refreshAllProductGrids() {
    renderFeatured();
    renderBestSellers();
    renderCatalog();
    renderCategorySections();
    updateWishlistUI();
  }

  // ------------------------------------------------------------------------
  // 6. WISHLIST MANAGEMENT
  // ------------------------------------------------------------------------
  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index >= 0) {
      state.wishlist.splice(index, 1);
      showToast(`${product.name} removed from Wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`${product.name} saved to Wishlist`);
    }

    saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();

    // Sync heart button states across all rendered cards without wiping scroll
    document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach((btn) => {
      const active = state.wishlist.includes(productId);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
    });

    if (state.activeCategory === "Wishlist") {
      renderCatalog();
    }
  }

  function updateWishlistUI() {
    const count = state.wishlist.length;
    el.wishlistBadge.textContent = count;
    el.wishlistBadge.classList.toggle("hidden", count === 0);
    el.wishlistPillCount.textContent = count;
    if (el.profileWishCount) {
      el.profileWishCount.textContent = count;
    }
  }

  // ------------------------------------------------------------------------
  // 7. PRODUCT DETAILS MODAL
  // ------------------------------------------------------------------------
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProduct = product;
    state.modalColor = product.colors[0].name;
    state.modalQty = 1;

    el.modalProductImg.src = product.image;
    el.modalProductImg.alt = product.name;
    el.modalProductBadge.textContent = product.badge;
    el.modalProductCategory.textContent = product.category;
    el.modalProductTitle.textContent = product.name;
    el.modalProductPrice.textContent = formatINR(product.price);
    el.modalProductDesc.textContent = product.fullDesc;
    el.selectedColorName.textContent = state.modalColor;
    el.detailQtyVal.textContent = "1";

    el.modalColorSwatches.innerHTML = product.colors
      .map(
        (color, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === 0 ? "active" : ""}"
            style="background:${color.hex}"
            data-color-name="${escapeHTML(color.name)}"
            aria-label="Select ${escapeHTML(color.name)}"
            title="${escapeHTML(color.name)}"
          ></button>
        `
      )
      .join("");

    el.modalSpecsGrid.innerHTML = product.specs
      .map(
        (spec) => `
          <div class="spec-tile">
            <span>${escapeHTML(spec.label)}</span>
            <strong>${escapeHTML(spec.value)}</strong>
          </div>
        `
      )
      .join("");

    openModal(el.productModal);
  }

  // ------------------------------------------------------------------------
  // 8. SHOPPING CART SYSTEM (localStorage Persisted)
  // ------------------------------------------------------------------------
  function addToCart(productId, colorName, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenColor = colorName || product.colors[0].name;
    const existing = state.cart.find(
      (item) => item.id === productId && item.color === chosenColor
    );

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color: chosenColor,
        qty
      });
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`Added ${product.name} (${chosenColor}) to your bag`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
      showToast(`${item.name} removed from your bag`);
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    const item = state.cart[index];
    if (!item) return;
    state.cart.splice(index, 1);
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`${item.name} removed from your bag`);
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    el.cartBadge.textContent = totalCount;
    el.cartBadge.classList.toggle("hidden", totalCount === 0);
    el.cartHeaderCount.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
    el.cartSubtotal.textContent = formatINR(subtotal);
    el.cartTotal.textContent = formatINR(subtotal);

    if (el.profileBagCount) {
      el.profileBagCount.textContent = totalCount;
    }

    if (state.cart.length === 0) {
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p>Your luxury bag is currently empty.</p>
          <button type="button" id="emptyCartBrowseBtn" class="btn btn-glass btn-sm">Explore Flagship Products</button>
        </div>
      `;
      const browseBtn = document.getElementById("emptyCartBrowseBtn");
      if (browseBtn) {
        browseBtn.addEventListener("click", () => {
          closeCart();
          document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    el.cartItemsContainer.innerHTML = state.cart
      .map(
        (item, index) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${escapeHTML(item.name)}" />
            <div>
              <div class="cart-item-top">
                <h4>${escapeHTML(item.name)}</h4>
                <button type="button" class="cart-remove-btn" data-remove-idx="${index}">Remove</button>
              </div>
              <p class="cart-item-meta">Finish: ${escapeHTML(item.color)}</p>
              <div class="cart-item-bottom">
                <div class="cart-qty">
                  <button type="button" data-qty-idx="${index}" data-qty-delta="-1" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-idx="${index}" data-qty-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price">${formatINR(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  function openCart() {
    el.cartDrawer.classList.add("open");
    el.cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeCart() {
    el.cartDrawer.classList.remove("open");
    el.cartDrawer.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.classList.remove("modal-open");
    }
  }

  // ------------------------------------------------------------------------
  // 9. DEMO AUTHENTICATION SYSTEM
  // ------------------------------------------------------------------------
  function updateAuthUI() {
    if (state.user) {
      el.accountBtn.classList.add("signed-in");
      el.accountBtnLabel.textContent = state.user.name.split(" ")[0];
      el.authFormsView.classList.add("hidden");
      el.accountProfileView.classList.remove("hidden");
      el.authModalTitle.textContent = "Welcome Back";
      el.authModalSubtitle.textContent = "Your Champagne Concierge session is active.";

      el.profileAvatar.textContent = state.user.name.charAt(0).toUpperCase();
      el.profileName.textContent = state.user.name;
      el.profileEmail.textContent = state.user.email;
      el.profileBagCount.textContent = state.cart.reduce((s, i) => s + i.qty, 0);
      el.profileWishCount.textContent = state.wishlist.length;
      if (el.mobileAccountBtn) {
        el.mobileAccountBtn.textContent = `Signed in as ${state.user.name}`;
      }
    } else {
      el.accountBtn.classList.remove("signed-in");
      el.accountBtnLabel.textContent = "Sign In";
      el.authFormsView.classList.remove("hidden");
      el.accountProfileView.classList.add("hidden");
      el.authModalTitle.textContent = "Apple Luxury ID";
      el.authModalSubtitle.textContent = "Sign in for personalized concierge access & saved bags.";
      if (el.mobileAccountBtn) {
        el.mobileAccountBtn.textContent = "Account / Sign In";
      }
    }
  }

  function persistUserSession(userObj, remember) {
    state.user = userObj;
    const serialized = JSON.stringify(userObj);
    if (remember) {
      localStorage.setItem(STORAGE_KEYS.USER, serialized);
      sessionStorage.removeItem(STORAGE_KEYS.USER);
    } else {
      sessionStorage.setItem(STORAGE_KEYS.USER, serialized);
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
    updateAuthUI();
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    const email = el.loginEmail.value.trim().toLowerCase();
    const password = el.loginPassword.value;
    const remember = el.rememberMe.checked;

    el.loginFeedback.className = "form-feedback";
    el.loginFeedback.textContent = "";

    if (!email || !password) {
      el.loginFeedback.classList.add("error");
      el.loginFeedback.textContent = "Please enter both your email address and password.";
      return;
    }

    // Check demo credentials OR locally registered users
    const registeredUsers = loadJSON(STORAGE_KEYS.REGISTERED_USERS, []);
    const matchedRegistered = registeredUsers.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    const isDemoValid = email === "demo@applestore.com" && password === "Apple@123";

    if (isDemoValid || matchedRegistered) {
      const signedInUser = isDemoValid
        ? { name: "Demo Client", email: "demo@applestore.com" }
        : { name: matchedRegistered.name, email: matchedRegistered.email };

      el.loginFeedback.classList.add("success");
      el.loginFeedback.textContent = `Authentication successful. Welcome, ${signedInUser.name}!`;
      persistUserSession(signedInUser, remember);
      showToast(`Signed in as ${signedInUser.name}`);

      setTimeout(() => {
        closeModal(el.authModal);
        el.loginFeedback.className = "form-feedback";
        el.loginFeedback.textContent = "";
      }, 900);
    } else {
      el.loginFeedback.classList.add("error");
      el.loginFeedback.textContent =
        "Invalid email or password. Use demo@applestore.com and Apple@123.";
    }
  }

  function handleSignupSubmit(e) {
    e.preventDefault();
    const name = el.signupName.value.trim();
    const email = el.signupEmail.value.trim().toLowerCase();
    const password = el.signupPassword.value;

    el.signupFeedback.className = "form-feedback";
    el.signupFeedback.textContent = "";

    if (!name || !email || !email.includes("@")) {
      el.signupFeedback.classList.add("error");
      el.signupFeedback.textContent = "Please provide a valid full name and email address.";
      return;
    }

    if (password.length < 6) {
      el.signupFeedback.classList.add("error");
      el.signupFeedback.textContent = "Password must be at least 6 characters long.";
      return;
    }

    const registeredUsers = loadJSON(STORAGE_KEYS.REGISTERED_USERS, []);
    if (
      email === "demo@applestore.com" ||
      registeredUsers.some((u) => u.email.toLowerCase() === email)
    ) {
      el.signupFeedback.classList.add("error");
      el.signupFeedback.textContent = "An account with this email already exists. Please sign in.";
      return;
    }

    registeredUsers.push({ name, email, password });
    saveJSON(STORAGE_KEYS.REGISTERED_USERS, registeredUsers);
    persistUserSession({ name, email }, true);

    el.signupFeedback.classList.add("success");
    el.signupFeedback.textContent = `Demo account created for ${name}!`;
    showToast(`Welcome to Apple Luxury Store, ${name}`);

    setTimeout(() => {
      closeModal(el.authModal);
      el.signupForm.reset();
      el.signupFeedback.className = "form-feedback";
      el.signupFeedback.textContent = "";
    }, 900);
  }

  // ------------------------------------------------------------------------
  // 10. GLOBAL SEARCH OVERLAY
  // ------------------------------------------------------------------------
  function openSearchOverlay() {
    el.searchOverlay.classList.add("open");
    el.searchOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    renderGlobalSearchResults(el.globalSearchInput.value);
    setTimeout(() => el.globalSearchInput.focus(), 80);
  }

  function closeSearchOverlay() {
    el.searchOverlay.classList.remove("open");
    el.searchOverlay.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open") && !el.cartDrawer.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
  }

  function renderGlobalSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q)
        )
      : PRODUCTS.slice(0, 6);

    if (matches.length === 0) {
      el.searchResultsList.innerHTML = `<p style="color:var(--text-grey);grid-column:1/-1;">No models found matching “${escapeHTML(query)}”.</p>`;
      return;
    }

    el.searchResultsList.innerHTML = matches
      .map(
        (p) => `
          <button type="button" class="search-hit" data-search-product="${p.id}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" />
            <div>
              <h4>${escapeHTML(p.name)}</h4>
              <span>${escapeHTML(p.category)} &middot; ${formatINR(p.price)}</span>
            </div>
          </button>
        `
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // 11. MODAL HELPERS & INFO MODAL
  // ------------------------------------------------------------------------
  function openModal(modalEl) {
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open") && !el.cartDrawer.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
  }

  function openInfoModal(key) {
    const entry = INFO_CONTENT[key];
    if (!entry) return;
    el.infoModalTitle.textContent = entry.title;
    el.infoModalBody.innerHTML = entry.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("");
    openModal(el.infoModal);
  }

  // ------------------------------------------------------------------------
  // 12. SCROLL ANIMATIONS, PARALLAX & NAVIGATION STATE
  // ------------------------------------------------------------------------
  let revealObserver = null;

  function observeReveals() {
    const targets = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }

    targets.forEach((t) => revealObserver.observe(t));
  }

  function handleScroll() {
    const y = window.scrollY;
    el.navbar.classList.toggle("scrolled", y > 24);
    el.backToTopBtn.classList.toggle("visible", y > 480);

    // Subtle Hero Parallax
    if (el.heroParallax && y < window.innerHeight * 1.2) {
      el.heroParallax.style.transform = `translate3d(0, ${Math.round(y * 0.12)}px, 0)`;
    }
  }

  function jumpToCategory(category) {
    state.activeCategory = category;
    renderCatalog();

    // Update nav highlight
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.categoryJump === category);
    });

    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  // ------------------------------------------------------------------------
  // 13. EVENT BINDINGS
  // ------------------------------------------------------------------------
  function bindEvents() {
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Delegate clicks across dynamic product cards, promos, & category jumps
    document.addEventListener("click", (e) => {
      const openProdBtn = e.target.closest("[data-open-product]");
      if (openProdBtn) {
        openProductModal(openProdBtn.dataset.openProduct);
        return;
      }

      const quickAddBtn = e.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        addToCart(quickAddBtn.dataset.quickAdd, null, 1);
        return;
      }

      const wishBtn = e.target.closest("[data-wishlist-id]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wishlistId);
        return;
      }

      const catJump = e.target.closest("[data-category-jump]");
      if (catJump) {
        e.preventDefault();
        closeMobileDrawer();
        jumpToCategory(catJump.dataset.categoryJump);
        return;
      }

      const infoTrigger = e.target.closest("[data-info-modal]");
      if (infoTrigger) {
        e.preventDefault();
        openInfoModal(infoTrigger.dataset.infoModal);
        return;
      }

      const searchHit = e.target.closest("[data-search-product]");
      if (searchHit) {
        closeSearchOverlay();
        openProductModal(searchHit.dataset.searchProduct);
      }
    });

    // Hero Buy Now opens Flagship iPhone 17 Pro Max Details
    el.heroBuyNowBtn.addEventListener("click", () => openProductModal("iphone-17-pro-max"));

    // Category filter pills
    document.querySelectorAll(".category-pills .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category;
        renderCatalog();
      });
    });

    el.catalogSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    // Wishlist button in navbar jumps to Wishlist filter
    el.wishlistFilterBtn.addEventListener("click", () => jumpToCategory("Wishlist"));

    // Product Detail Modal Events
    el.closeProductModal.addEventListener("click", () => closeModal(el.productModal));
    el.productModal.addEventListener("click", (e) => {
      if (e.target === el.productModal) closeModal(el.productModal);
    });

    el.modalColorSwatches.addEventListener("click", (e) => {
      const swatch = e.target.closest(".swatch-btn");
      if (!swatch) return;
      el.modalColorSwatches.querySelectorAll(".swatch-btn").forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      state.modalColor = swatch.dataset.colorName;
      el.selectedColorName.textContent = state.modalColor;
    });

    el.detailQtyMinus.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        el.detailQtyVal.textContent = String(state.modalQty);
      }
    });

    el.detailQtyPlus.addEventListener("click", () => {
      if (state.modalQty < 10) {
        state.modalQty += 1;
        el.detailQtyVal.textContent = String(state.modalQty);
      }
    });

    el.detailAddToCart.addEventListener("click", () => {
      if (!state.modalProduct) return;
      addToCart(state.modalProduct.id, state.modalColor, state.modalQty);
    });

    el.detailBuyNow.addEventListener("click", () => {
      if (!state.modalProduct) return;
      addToCart(state.modalProduct.id, state.modalColor, state.modalQty);
      closeModal(el.productModal);
      openCart();
    });

    // Cart Drawer Events
    el.bagToggleBtn.addEventListener("click", openCart);
    el.closeCartBtn.addEventListener("click", closeCart);
    el.cartBackdrop.addEventListener("click", closeCart);

    el.cartItemsContainer.addEventListener("click", (e) => {
      const qtyBtn = e.target.closest("[data-qty-idx]");
      if (qtyBtn) {
        updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const removeBtn = e.target.closest("[data-remove-idx]");
      if (removeBtn) {
        removeCartItem(Number(removeBtn.dataset.removeIdx));
      }
    });

    el.checkoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("Your bag is empty. Add a product first.");
        return;
      }
      const orderTotal = el.cartTotal.textContent;
      const clientName = state.user ? state.user.name : "Valued Guest";
      state.cart = [];
      saveJSON(STORAGE_KEYS.CART, state.cart);
      renderCart();
      closeCart();
      el.infoModalTitle.textContent = "Demo Order Confirmed";
      el.infoModalBody.innerHTML = `
        <p>Thank you, <strong>${escapeHTML(clientName)}</strong>! Your luxury demonstration order totaling <strong class="text-gold">${escapeHTML(orderTotal)}</strong> has been confirmed.</p>
        <p>This is a simulated academic checkout for project presentation. No payment or real shipment has been created.</p>
      `;
      openModal(el.infoModal);
      showToast("Demo order confirmed!");
    });

    // Search Overlay Events
    el.searchToggleBtn.addEventListener("click", openSearchOverlay);
    el.closeSearchBtn.addEventListener("click", closeSearchOverlay);
    el.searchOverlay.addEventListener("click", (e) => {
      if (e.target === el.searchOverlay) closeSearchOverlay();
    });
    el.globalSearchInput.addEventListener("input", (e) => {
      renderGlobalSearchResults(e.target.value);
    });
    document.querySelectorAll(".quick-tag").forEach((tag) => {
      tag.addEventListener("click", () => {
        el.globalSearchInput.value = tag.dataset.searchTerm;
        renderGlobalSearchResults(tag.dataset.searchTerm);
      });
    });

    // Mobile Menu
    el.mobileMenuBtn.addEventListener("click", () => {
      const open = el.mobileDrawer.classList.toggle("open");
      el.mobileMenuBtn.classList.toggle("open", open);
      el.mobileMenuBtn.setAttribute("aria-expanded", String(open));
      el.mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });

    el.mobileAccountBtn.addEventListener("click", () => {
      closeMobileDrawer();
      openModal(el.authModal);
    });

    // Auth Modal Events
    el.accountBtn.addEventListener("click", () => openModal(el.authModal));
    el.closeAuthModal.addEventListener("click", () => closeModal(el.authModal));
    el.authModal.addEventListener("click", (e) => {
      if (e.target === el.authModal) closeModal(el.authModal);
    });

    el.tabLogin.addEventListener("click", () => {
      el.tabLogin.classList.add("active");
      el.tabSignup.classList.remove("active");
      el.loginForm.classList.remove("hidden");
      el.signupForm.classList.add("hidden");
    });

    el.tabSignup.addEventListener("click", () => {
      el.tabSignup.classList.add("active");
      el.tabLogin.classList.remove("active");
      el.signupForm.classList.remove("hidden");
      el.loginForm.classList.add("hidden");
    });

    document.querySelectorAll("[data-toggle-pwd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePwd);
        if (!input) return;
        const isPwd = input.type === "password";
        input.type = isPwd ? "text" : "password";
        btn.textContent = isPwd ? "Hide" : "Show";
      });
    });

    el.fillDemoBtn.addEventListener("click", () => {
      el.loginEmail.value = "demo@applestore.com";
      el.loginPassword.value = "Apple@123";
      el.loginFeedback.className = "form-feedback";
      el.loginFeedback.textContent = "";
      showToast("Demo credentials auto-filled");
    });

    el.forgotPwdBtn.addEventListener("click", () => {
      el.loginFeedback.className = "form-feedback success";
      el.loginFeedback.textContent =
        "Demo Tip: Sign in anytime using demo@applestore.com and Apple@123.";
    });

    el.loginForm.addEventListener("submit", handleLoginSubmit);
    el.signupForm.addEventListener("submit", handleSignupSubmit);

    el.logoutBtn.addEventListener("click", () => {
      state.user = null;
      localStorage.removeItem(STORAGE_KEYS.USER);
      sessionStorage.removeItem(STORAGE_KEYS.USER);
      updateAuthUI();
      showToast("Signed out successfully");
    });

    // Info Modal Close
    el.closeInfoModal.addEventListener("click", () => closeModal(el.infoModal));
    el.infoModal.addEventListener("click", (e) => {
      if (e.target === el.infoModal) closeModal(el.infoModal);
    });

    // Back to top & home nav highlight
    el.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll('[data-nav="home"]').forEach((homeLink) => {
      homeLink.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
        const primaryHome = document.querySelector('.nav-link[data-nav="home"]');
        if (primaryHome) primaryHome.classList.add("active");
      });
    });

    // Escape closes active overlays
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (el.searchOverlay.classList.contains("open")) closeSearchOverlay();
      if (el.cartDrawer.classList.contains("open")) closeCart();
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m));
    });
  }

  function closeMobileDrawer() {
    el.mobileDrawer.classList.remove("open");
    el.mobileMenuBtn.classList.remove("open");
    el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    el.mobileDrawer.setAttribute("aria-hidden", "true");
  }

  // ------------------------------------------------------------------------
  // 14. INITIALIZATION
  // ------------------------------------------------------------------------
  function init() {
    refreshAllProductGrids();
    renderCart();
    updateAuthUI();
    bindEvents();
    handleScroll();

    // Smooth preloader exit
    window.addEventListener("load", () => {
      setTimeout(() => {
        el.preloader.classList.add("fade-out");
      }, 220);
    });

    // Failsafe in case load already fired
    if (document.readyState === "complete") {
      setTimeout(() => {
        el.preloader.classList.add("fade-out");
      }, 220);
    }
  }

  init();
})();
