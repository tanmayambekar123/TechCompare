export interface LaptopScores {
  display: number;
  performance: number;
  battery: number;
  portability: number;
  value: number;
}

export interface Laptop {
  id: string;
  brand: string;
  model: string;
  price: number;
  image: string;
  display: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  battery: string;
  weight: string;
  os: string;
  ports: string;
  features: string[];
  scores: LaptopScores;
  bestFor: string;
  launchDate: string;
  buyLinks: { name: string; url: string }[];
}

export const laptops: Laptop[] = [
  {
    id: "macbook-air-m3",
    brand: "Apple",
    model: "MacBook Air 13 M3",
    price: 114900,
    image: "https://placehold.co/280x180/1d1d1f/ffffff?text=MacBook+Air+M3",
    display: "13.6-inch Liquid Retina, 2560x1664, 60Hz, 500 nits",
    cpu: "Apple M3 (8-core CPU)",
    gpu: "Apple M3 (10-core GPU)",
    ram: "8 GB / 16 GB / 24 GB unified",
    storage: "256GB / 512GB / 1TB / 2TB SSD",
    battery: "52.6 Wh — up to 18 hrs",
    weight: "1.24 kg",
    os: "macOS Sequoia",
    ports: "2x Thunderbolt 3, MagSafe 3, 3.5mm headphone",
    scores: { display: 8, performance: 9, battery: 10, portability: 10, value: 8 },
    bestFor: "MacOS users & all-day battery life",
    launchDate: "March 2024",
    buyLinks: [
      { name: "Apple India", url: "https://www.apple.com/in/shop/buy-mac/macbook-air/13-inch" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=macbook+air+m3" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=macbook+air+m3" },
    ],
    features: [
      "Fanless silent design",
      "Up to 18 hours battery life",
      "Apple M3 chip — incredible efficiency",
      "Liquid Retina display with P3 wide color",
      "MagSafe charging",
      "1080p FaceTime HD camera",
      "6-speaker Sound System with Spatial Audio",
      "Up to 24GB unified memory",
    ],
  },
  {
    id: "macbook-pro-14-m4",
    brand: "Apple",
    model: "MacBook Pro 14 M4",
    price: 168900,
    image: "https://placehold.co/280x180/1d1d1f/ffffff?text=MacBook+Pro+M4",
    display: "14.2-inch Liquid Retina XDR, 3024x1964, ProMotion 120Hz, 1000 nits (1600 peak)",
    cpu: "Apple M4 (10-core CPU)",
    gpu: "Apple M4 (10-core GPU)",
    ram: "16 GB / 24 GB / 32 GB unified",
    storage: "512GB / 1TB / 2TB / 4TB SSD",
    battery: "72.4 Wh — up to 24 hrs",
    weight: "1.55 kg",
    os: "macOS Sequoia",
    ports: "3x Thunderbolt 5, HDMI, SD card, MagSafe 3, 3.5mm",
    scores: { display: 10, performance: 10, battery: 10, portability: 7, value: 7 },
    bestFor: "Professional creative work",
    launchDate: "November 2024",
    buyLinks: [
      { name: "Apple India", url: "https://www.apple.com/in/shop/buy-mac/macbook-pro/14-inch" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=macbook+pro+14+m4" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=macbook+pro+m4" },
    ],
    features: [
      "Apple M4 chip — industry-leading performance",
      "ProMotion 120Hz XDR display",
      "Up to 24 hours battery",
      "Thunderbolt 5 (up to 120Gbps)",
      "12MP Center Stage camera",
      "Advanced thermal architecture",
      "Up to 128GB unified memory (Pro/Max)",
      "Nano-texture glass display option",
    ],
  },
  {
    id: "dell-xps-15",
    brand: "Dell",
    model: "XPS 15 9530",
    price: 149990,
    image: "https://placehold.co/280x180/0076CE/ffffff?text=Dell+XPS+15",
    display: "15.6-inch OLED, 3456x2160, 60Hz, 400 nits",
    cpu: "Intel Core i7-13700H / i9-13900H",
    gpu: "NVIDIA GeForce RTX 4060 8GB",
    ram: "16 GB / 32 GB / 64 GB DDR5",
    storage: "512GB / 1TB / 2TB NVMe SSD",
    battery: "86 Wh — up to 13 hrs",
    weight: "1.86 kg",
    os: "Windows 11 Home / Pro",
    ports: "2x Thunderbolt 4, USB-A 3.2, SD card, 3.5mm, HDMI 2.1",
    scores: { display: 9, performance: 8, battery: 7, portability: 7, value: 7 },
    bestFor: "Windows creators & designers",
    launchDate: "June 2023",
    buyLinks: [
      { name: "Dell India", url: "https://www.dell.com/en-in/shop/laptops/xps-15-laptop/spd/xps-15-9530-laptop" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=dell+xps+15" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=dell+xps+15" },
    ],
    features: [
      "Gorgeous OLED 3.5K display",
      "RTX 4060 for creative & gaming",
      "Premium aluminium & carbon fibre build",
      "CNC-machined chassis",
      "Killer Wi-Fi 6E",
      "Compact bezels — InfinityEdge display",
      "Thunderbolt 4 x2",
    ],
  },
  {
    id: "asus-rog-zephyrus-g14",
    brand: "ASUS",
    model: "ROG Zephyrus G14 2024",
    price: 139990,
    image: "https://placehold.co/280x180/CC0000/ffffff?text=ASUS+ROG+G14",
    display: "14-inch QHD+ OLED, 2560x1600, 165Hz, 500 nits",
    cpu: "AMD Ryzen 9 8945HS",
    gpu: "NVIDIA GeForce RTX 4070 8GB",
    ram: "16 GB / 32 GB LPDDR5X",
    storage: "1TB NVMe SSD",
    battery: "73 Wh — up to 10 hrs",
    weight: "1.65 kg",
    os: "Windows 11 Home",
    ports: "2x USB-A 3.2, USB-C 3.2, Thunderbolt 4, HDMI 2.1, SD card, 3.5mm",
    scores: { display: 9, performance: 9, battery: 7, portability: 8, value: 8 },
    bestFor: "Gaming & content creation",
    launchDate: "March 2024",
    buyLinks: [
      { name: "ASUS India", url: "https://www.asus.com/in/laptops/for-gaming/rog-zephyrus/rog-zephyrus-g14-2024/" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=asus+rog+zephyrus+g14+2024" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=rog+zephyrus+g14" },
    ],
    features: [
      "165Hz OLED display — buttery smooth",
      "RTX 4070 for AAA gaming & AI",
      "AniMe Matrix LED display on lid",
      "AMD Ryzen 9 8945HS — best mobile CPU",
      "MUX Switch for max gaming performance",
      "ROG Intelligent Cooling",
      "Dolby Atmos speakers",
      "Wi-Fi 6E + Bluetooth 5.3",
    ],
  },
  {
    id: "hp-spectre-x360",
    brand: "HP",
    model: "Spectre x360 14",
    price: 134990,
    image: "https://placehold.co/280x180/0096D6/ffffff?text=HP+Spectre+x360",
    display: "13.5-inch OLED 2.8K, 2880x1920, 60Hz, 400 nits",
    cpu: "Intel Core Ultra 7 165H",
    gpu: "Intel Arc Graphics",
    ram: "16 GB / 32 GB LPDDR5",
    storage: "1TB / 2TB NVMe SSD",
    battery: "66 Wh — up to 17 hrs",
    weight: "1.41 kg",
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, USB-A, 3.5mm, microSD",
    scores: { display: 8, performance: 7, battery: 8, portability: 9, value: 7 },
    bestFor: "2-in-1 convertible & touch input",
    launchDate: "January 2024",
    buyLinks: [
      { name: "HP India", url: "https://www.hp.com/in-en/shop/pdp/hp-spectre-x360-14-eu0022tu" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=hp+spectre+x360+14" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=hp+spectre+x360" },
    ],
    features: [
      "360° touchscreen 2-in-1 convertible",
      "OLED display with pen support",
      "Intel Core Ultra with AI engine",
      "Fingerprint reader + IR face unlock",
      "Bang & Olufsen audio",
      "HP Tilt Pen included",
      "Gemstone Blue premium design",
    ],
  },
  {
    id: "lenovo-thinkpad-x1-carbon",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 12",
    price: 129990,
    image: "https://placehold.co/280x180/E2231A/ffffff?text=ThinkPad+X1",
    display: "14-inch IPS, 1920x1200, 60Hz, 400 nits",
    cpu: "Intel Core Ultra 7 165U",
    gpu: "Intel Graphics",
    ram: "16 GB / 32 GB LPDDR5",
    storage: "512GB / 1TB / 2TB SSD",
    battery: "57 Wh — up to 15 hrs",
    weight: "1.12 kg",
    os: "Windows 11 Pro",
    ports: "2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.1, 3.5mm",
    scores: { display: 7, performance: 7, battery: 9, portability: 10, value: 7 },
    bestFor: "Ultralight business & enterprise",
    launchDate: "January 2024",
    buyLinks: [
      { name: "Lenovo India", url: "https://www.lenovo.com/in/en/c/laptops/thinkpad/thinkpadx1/" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=thinkpad+x1+carbon+gen+12" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=thinkpad+x1+carbon" },
    ],
    features: [
      "Ultra-light 1.12 kg business laptop",
      "MIL-SPEC 810H durability tested",
      "TrackPoint pointing device",
      "Intel vPro for enterprise security",
      "Rapid Charge — 80% in 1 hour",
      "AI-powered noise cancellation",
      "4G LTE / 5G optional",
    ],
  },
  {
    id: "acer-swift-14-ai",
    brand: "Acer",
    model: "Swift 14 AI",
    price: 89990,
    image: "https://placehold.co/280x180/83B81A/ffffff?text=Acer+Swift+14",
    display: "14-inch 2.8K OLED, 2880x1800, 90Hz, 500 nits",
    cpu: "Intel Core Ultra 5 125H",
    gpu: "Intel Arc Graphics",
    ram: "16 GB LPDDR5X",
    storage: "512GB / 1TB SSD",
    battery: "75 Wh — up to 12 hrs",
    weight: "1.4 kg",
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, USB-A 3.2, HDMI 2.1, SD card, 3.5mm",
    scores: { display: 8, performance: 7, battery: 8, portability: 9, value: 9 },
    bestFor: "Best value AI laptop under ₹90K",
    launchDate: "January 2024",
    buyLinks: [
      { name: "Acer India", url: "https://www.acer.com/in-en/laptops/swift/swift-14-ai" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=acer+swift+14+ai" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=acer+swift+14+ai" },
    ],
    features: [
      "Intel AI Boost (NPU) for on-device AI",
      "OLED 2.8K 90Hz vibrant display",
      "Copilot+ PC certified",
      "Thin 14.9mm chassis",
      "WiFi 6E + Bluetooth 5.3",
      "FHD webcam with privacy shutter",
      "Great value premium laptop",
    ],
  },
  {
    id: "microsoft-surface-pro-11",
    brand: "Microsoft",
    model: "Surface Pro 11",
    price: 109990,
    image: "https://placehold.co/280x180/00A4EF/ffffff?text=Surface+Pro+11",
    display: "13-inch PixelSense Flow, 2880x1920, 120Hz, 600 nits",
    cpu: "Snapdragon X Elite / X Plus",
    gpu: "Qualcomm Adreno GPU",
    ram: "16 GB / 32 GB / 64 GB LPDDR5x",
    storage: "256GB / 512GB / 1TB SSD",
    battery: "53 Wh — up to 14 hrs",
    weight: "0.895 kg (tablet only)",
    os: "Windows 11 Home",
    ports: "2x USB4 / Thunderbolt 4, Surface Connect, 3.5mm",
    scores: { display: 9, performance: 7, battery: 8, portability: 10, value: 7 },
    bestFor: "Portability & tablet-laptop hybrid",
    launchDate: "May 2024",
    buyLinks: [
      { name: "Microsoft Store", url: "https://www.microsoft.com/en-in/d/surface-pro-11th-edition" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=microsoft+surface+pro+11" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=microsoft+surface+pro+11" },
    ],
    features: [
      "Ultra-portable 2-in-1 tablet + laptop",
      "Copilot+ PC with on-device AI",
      "Snapdragon X Elite — ARM performance",
      "PixelSense touchscreen & pen support",
      "Fanless silent operation (X Plus)",
      "Slim kickstand with keyboard cover",
      "Wi-Fi 6E + optional 5G",
    ],
  },
  {
    id: "asus-vivobook-s15",
    brand: "ASUS",
    model: "Vivobook S 15 OLED",
    price: 79990,
    image: "https://placehold.co/280x180/00539C/ffffff?text=ASUS+Vivobook+S15",
    display: "15.6-inch 3K OLED, 2880x1620, 120Hz, 600 nits",
    cpu: "AMD Ryzen 7 7745HX / Intel Core Ultra 7",
    gpu: "NVIDIA GeForce RTX 4060 / Integrated",
    ram: "16 GB LPDDR5",
    storage: "512GB / 1TB SSD",
    battery: "70 Wh — up to 10 hrs",
    weight: "1.7 kg",
    os: "Windows 11 Home",
    ports: "USB-C 3.2, USB-A x2, HDMI 2.1, SD card, 3.5mm",
    scores: { display: 9, performance: 8, battery: 7, portability: 7, value: 9 },
    bestFor: "Best OLED display under ₹80K",
    launchDate: "June 2024",
    buyLinks: [
      { name: "ASUS India", url: "https://www.asus.com/in/laptops/for-home/vivobook/vivobook-s-15-oled-k5504/" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=asus+vivobook+s15+oled" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=asus+vivobook+s15+oled" },
    ],
    features: [
      "OLED 3K 120Hz display — best in segment",
      "AMD Ryzen 7 performance",
      "Thin 17.9mm chassis",
      "ASUS AI Noise Cancellation",
      "Copilot key & AI features",
      "Great battery at 70Wh",
      "Fingerprint sensor",
    ],
  },
  {
    id: "lg-gram-16",
    brand: "LG",
    model: "Gram 16 2024",
    price: 119990,
    image: "https://placehold.co/280x180/A50034/ffffff?text=LG+Gram+16",
    display: "16-inch IPS, 2560x1600, 60Hz, 350 nits",
    cpu: "Intel Core Ultra 7 155H",
    gpu: "Intel Arc Graphics",
    ram: "16 GB / 32 GB LPDDR5",
    storage: "512GB / 1TB / 2TB SSD",
    battery: "99 Wh — up to 22 hrs",
    weight: "1.19 kg",
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI, microSD, 3.5mm",
    scores: { display: 8, performance: 7, battery: 10, portability: 9, value: 8 },
    bestFor: "Travel & longest battery life",
    launchDate: "January 2024",
    buyLinks: [
      { name: "LG India", url: "https://www.lg.com/in/laptops/lg-gram/" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=lg+gram+16+2024" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=lg+gram+16" },
    ],
    features: [
      "Lightest 16-inch laptop at 1.19 kg",
      "Massive 99 Wh battery — 22 hrs",
      "MIL-SPEC 810H military-grade durability",
      "Anti-glare display — usable outdoors",
      "Thunderbolt 4 x2",
      "Backlit keyboard",
      "Fingerprint + IR face unlock",
    ],
  },

  // ── Budget laptops (₹38K – ₹55K) ──────────────────────────────
  {
    id: "lenovo-ideapad-slim-3",
    brand: "Lenovo",
    model: "IdeaPad Slim 3 15",
    price: 37990,
    image: "https://placehold.co/280x180/E2231A/ffffff?text=IdeaPad+Slim+3",
    display: "15.6-inch IPS, 1920x1080, 60Hz, 300 nits",
    cpu: "Intel Core i5-13420H (10-core)",
    gpu: "Intel UHD Graphics",
    ram: "8 GB / 16 GB DDR5",
    storage: "512GB SSD",
    battery: "47 Wh — up to 8 hrs",
    weight: "1.66 kg",
    os: "Windows 11 Home",
    ports: "USB-A x2, USB-C, HDMI, SD card, 3.5mm",
    scores: { display: 5, performance: 6, battery: 6, portability: 7, value: 10 },
    bestFor: "Budget student laptop under ₹38K",
    launchDate: "January 2024",
    buyLinks: [
      { name: "Lenovo India", url: "https://www.lenovo.com/in/en/laptops/ideapad/ideapad-3-series/" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=lenovo+ideapad+slim+3" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=lenovo+ideapad+slim+3" },
    ],
    features: ["Intel Core i5-13420H 10-core", "Affordable student pick", "512GB SSD storage", "Microsoft Office bundled", "Rapid Charge support", "Narrow bezels"],
  },
  {
    id: "asus-vivobook-15",
    brand: "ASUS",
    model: "Vivobook 15 X1504",
    price: 44990,
    image: "https://placehold.co/280x180/00539C/ffffff?text=Vivobook+15",
    display: "15.6-inch IPS, 1920x1080, 60Hz, 250 nits",
    cpu: "Intel Core i5-1235U (10-core)",
    gpu: "Intel Iris Xe Graphics",
    ram: "8 GB / 16 GB DDR4",
    storage: "512GB SSD",
    battery: "42 Wh — up to 7 hrs",
    weight: "1.7 kg",
    os: "Windows 11 Home",
    ports: "USB-A x2, USB-C, HDMI, SD card, 3.5mm",
    scores: { display: 5, performance: 6, battery: 5, portability: 7, value: 9 },
    bestFor: "Everyday college & office work",
    launchDate: "March 2023",
    buyLinks: [
      { name: "ASUS India", url: "https://www.asus.com/in/laptops/for-home/vivobook/vivobook-15-x1504/" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=asus+vivobook+15+x1504" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=asus+vivobook+15" },
    ],
    features: ["Intel Core i5 12th Gen", "Thin 17.9mm chassis", "NumberPad on touchpad", "ASUS AI Noise Cancellation", "Fingerprint sensor", "Wi-Fi 6 support"],
  },
  {
    id: "acer-aspire-5",
    brand: "Acer",
    model: "Aspire 5 A515-58M",
    price: 47990,
    image: "https://placehold.co/280x180/83B81A/ffffff?text=Acer+Aspire+5",
    display: "15.6-inch IPS, 1920x1080, 60Hz, 300 nits",
    cpu: "Intel Core i5-1335U (10-core)",
    gpu: "Intel Iris Xe Graphics",
    ram: "8 GB / 16 GB DDR5",
    storage: "512GB SSD",
    battery: "56 Wh — up to 10 hrs",
    weight: "1.76 kg",
    os: "Windows 11 Home",
    ports: "USB-A x2, USB-C (Thunderbolt 4), HDMI 2.1, SD card, 3.5mm",
    scores: { display: 6, performance: 6, battery: 7, portability: 7, value: 9 },
    bestFor: "Best value under ₹50K — Thunderbolt 4",
    launchDate: "June 2023",
    buyLinks: [
      { name: "Acer India", url: "https://www.acer.com/in-en/laptops/aspire/aspire-5" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=acer+aspire+5+a515" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=acer+aspire+5" },
    ],
    features: ["Thunderbolt 4 at ₹48K", "10-hr battery life", "DDR5 RAM future-proof", "HDMI 2.1 port", "Backlit keyboard", "PurifiedVoice microphone"],
  },
  {
    id: "hp-laptop-15",
    brand: "HP",
    model: "Laptop 15s-fy5007TU",
    price: 49990,
    image: "https://placehold.co/280x180/0096D6/ffffff?text=HP+Laptop+15",
    display: "15.6-inch IPS, 1920x1080, 60Hz, 250 nits",
    cpu: "Intel Core i5-1235U (12-core)",
    gpu: "Intel Iris Xe Graphics",
    ram: "16 GB DDR4",
    storage: "512GB SSD",
    battery: "41 Wh — up to 8 hrs",
    weight: "1.69 kg",
    os: "Windows 11 Home",
    ports: "USB-A x2, USB-C, HDMI, SD card, 3.5mm",
    scores: { display: 5, performance: 6, battery: 6, portability: 7, value: 9 },
    bestFor: "16GB RAM out-of-box under ₹50K",
    launchDate: "August 2023",
    buyLinks: [
      { name: "HP India", url: "https://www.hp.com/in-en/laptops/home-and-home-office-laptops.html" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=hp+laptop+15s+core+i5" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=hp+15s+i5+laptop" },
    ],
    features: ["16GB RAM pre-installed", "Intel Core i5 12th Gen", "HP Fast Charge (50% in 45 min)", "Dual speakers tuned by B&O", "HP Wide Vision webcam", "WLAN with HP Connection Optimizer"],
  },
  {
    id: "dell-inspiron-15-3530",
    brand: "Dell",
    model: "Inspiron 15 3530",
    price: 54990,
    image: "https://placehold.co/280x180/0076CE/ffffff?text=Dell+Inspiron+15",
    display: "15.6-inch WVA, 1920x1080, 60Hz, 250 nits",
    cpu: "Intel Core i5-1334U (10-core)",
    gpu: "Intel Iris Xe Graphics",
    ram: "8 GB / 16 GB DDR5",
    storage: "512GB SSD",
    battery: "54 Wh — up to 9 hrs",
    weight: "1.73 kg",
    os: "Windows 11 Home",
    ports: "USB-A x2, USB-C 3.2, HDMI, SD card, 3.5mm",
    scores: { display: 6, performance: 6, battery: 7, portability: 7, value: 9 },
    bestFor: "Dell reliability under ₹55K",
    launchDate: "September 2023",
    buyLinks: [
      { name: "Dell India", url: "https://www.dell.com/en-in/shop/laptops/inspiron-15-laptop/spd/inspiron-15-3530-laptop" },
      { name: "Amazon", url: "https://www.amazon.in/s?k=dell+inspiron+15+3530" },
      { name: "Flipkart", url: "https://www.flipkart.com/search?q=dell+inspiron+15+3530" },
    ],
    features: ["Dell build quality & reliability", "USB-C 3.2 Gen 1", "9-hr battery life", "DDR5 RAM upgradeable", "Comfortable chiclet keyboard", "Dell SupportAssist warranty"],
  },
];

export const laptopSpecLabels: { key: keyof Laptop; label: string }[] = [
  { key: "price", label: "Price (INR)" },
  { key: "display", label: "Display" },
  { key: "cpu", label: "Processor" },
  { key: "gpu", label: "Graphics" },
  { key: "ram", label: "RAM" },
  { key: "storage", label: "Storage" },
  { key: "battery", label: "Battery" },
  { key: "weight", label: "Weight" },
  { key: "os", label: "Operating System" },
  { key: "ports", label: "Ports" },
];

export const laptopSpecGroups = [
  { label: "Overview", keys: ["price", "os", "weight"] as (keyof Laptop)[] },
  { label: "Display", keys: ["display"] as (keyof Laptop)[] },
  { label: "Performance", keys: ["cpu", "gpu", "ram", "storage"] as (keyof Laptop)[] },
  { label: "Battery", keys: ["battery"] as (keyof Laptop)[] },
  { label: "Connectivity", keys: ["ports"] as (keyof Laptop)[] },
];

export const popularLaptopComparisons = [
  { slug: "macbook-air-m3-vs-dell-xps-15", ids: ["macbook-air-m3", "dell-xps-15"], label: "MacBook Air M3 vs Dell XPS 15" },
  { slug: "macbook-pro-14-m4-vs-asus-rog-zephyrus-g14", ids: ["macbook-pro-14-m4", "asus-rog-zephyrus-g14"], label: "MacBook Pro M4 vs ROG Zephyrus G14" },
  { slug: "hp-spectre-x360-vs-lenovo-thinkpad-x1-carbon", ids: ["hp-spectre-x360", "lenovo-thinkpad-x1-carbon"], label: "HP Spectre x360 vs ThinkPad X1 Carbon" },
  { slug: "acer-swift-14-ai-vs-microsoft-surface-pro-11", ids: ["acer-swift-14-ai", "microsoft-surface-pro-11"], label: "Acer Swift 14 AI vs Surface Pro 11" },
];

export function getLaptopWinnerIndex(key: keyof Laptop, laptopList: (Laptop | null)[]): number | null {
  const filled = laptopList.filter(Boolean) as Laptop[];
  if (filled.length < 2) return null;
  if (key === "price") {
    const min = Math.min(...filled.map((l) => l.price));
    const idx = laptopList.findIndex((l) => l?.price === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "weight") {
    const parse = (w: string) => parseFloat(w);
    const vals = filled.map((l) => parse(l.weight));
    const min = Math.min(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.weight) === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "battery") {
    const parse = (b: string) => parseInt(b);
    const vals = filled.map((l) => parse(l.battery));
    const max = Math.max(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.battery) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "ram") {
    const parse = (r: string) => Math.max(...r.split("/").map((x) => parseInt(x)));
    const vals = filled.map((l) => parse(l.ram));
    const max = Math.max(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.ram) === max);
    return idx >= 0 ? idx : null;
  }
  return null;
}
