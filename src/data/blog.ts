export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Smartphones" | "Laptops" | "AI Tools" | "Comparison";
  date: string;
  readTime: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "iphone-17-pro-everything-we-know",
    title: "iPhone 17 Pro: Everything We Know So Far",
    excerpt: "Apple's next flagship is shaping up to be a massive upgrade. From the new A19 Pro chip to a radical camera redesign — here's every leak and rumour in one place.",
    category: "Smartphones",
    date: "May 3, 2025",
    readTime: "6 min read",
    image: "https://placehold.co/800x400/1d1d1f/ffffff?text=iPhone+17+Pro+Leaks",
    content: `
## What We Know About the iPhone 17 Pro

Apple's iPhone 17 Pro is expected to launch in **September 2025**, and leaks suggest it'll be one of the biggest upgrades in years.

### A19 Pro Chip (2nm)
The A19 Pro will be built on TSMC's second-generation 2nm process — a massive leap over the A18 Pro's 3nm. Expect significantly better CPU and GPU performance along with improved neural engine for on-device AI.

### Radical Camera Redesign
The rear camera module is rumoured to go horizontal, similar to the Pixel 9 Pro. Key upgrades:
- **48MP periscope telephoto** replacing the 12MP 5x lens
- Larger sensor on the main camera for better low-light performance
- Enhanced video stabilisation and 8K video recording

### Thinner Design
The iPhone 17 Pro is expected to be the thinnest Pro iPhone ever — reports suggest a sub-6.5mm profile for the regular 17 (not Pro), with the Pro being slightly thicker due to the camera module.

### Display Improvements
- Always-on ProMotion display with improved brightness (up to 3,000 nits peak)
- Smaller Dynamic Island
- Thinner bezels than iPhone 16 Pro

### Price Expectations
Given the major upgrades, expect prices to start at **₹1,39,900** for the base storage, representing a ~₹5,000 increase over the iPhone 16 Pro.

### Should You Wait?
If you're on an iPhone 14 or older, waiting for the iPhone 17 Pro makes a lot of sense. The camera and chip upgrades alone justify the wait. If you're already on an iPhone 15 Pro or 16 Pro, the upgrade is less compelling.
    `.trim(),
  },
  {
    slug: "samsung-galaxy-s26-ultra-leaked-specs",
    title: "Samsung Galaxy S26 Ultra: All Leaked Specs Revealed",
    excerpt: "Samsung's 2026 flagship is already leaking. Under-display camera, improved S Pen, and a massive battery — here's what Samsung is cooking up.",
    category: "Smartphones",
    date: "April 28, 2025",
    readTime: "5 min read",
    image: "https://placehold.co/800x400/1428a0/ffffff?text=Galaxy+S26+Ultra+Leaks",
    content: `
## Samsung Galaxy S26 Ultra — What's Coming

The Samsung Galaxy S26 Ultra isn't launching until **January 2026**, but the leaks are already flowing. Here's a comprehensive roundup.

### Under-Display Front Camera
The biggest leak: Samsung is finally ready to bring under-display camera technology to the S26 Ultra. The front camera will be hidden beneath the display, giving a true full-screen look with no hole punch.

### Snapdragon 8 Elite Gen 2
Qualcomm's next flagship chip will power the S26 Ultra globally. Expect:
- ~25% CPU performance improvement over Snapdragon 8 Elite
- Better ray tracing for gaming
- Improved on-device AI inference

### Camera System
- 200MP main camera (same sensor, improved algorithm)
- New 50MP 10x periscope telephoto (upgraded from 5x)
- 50MP ultrawide with autofocus
- 50MP 3x telephoto

### S Pen Improvements
The S Pen will reportedly get haptic feedback for a more realistic writing feel, plus improved Bluetooth connectivity for remote shutter use.

### Battery
- **6,200 mAh** — up from 5,000 mAh
- **65W wired charging** — up from 45W
- **25W wireless charging**

### Expected Price
Starting at **₹1,34,999** — a modest increase over the S25 Ultra given the major upgrades.
    `.trim(),
  },
  {
    slug: "best-smartphones-under-30000-2025",
    title: "Best Smartphones Under ₹30,000 in 2025",
    excerpt: "The mid-range segment has never been this good. We've picked the top 5 phones under ₹30,000 that offer flagship-like features without the premium price tag.",
    category: "Comparison",
    date: "April 22, 2025",
    readTime: "8 min read",
    image: "https://placehold.co/800x400/4f46e5/ffffff?text=Best+Phones+Under+30K",
    content: `
## Best Smartphones Under ₹30,000 in May 2025

The sub-₹30,000 segment in India is absolutely stacked right now. Here are our top picks.

### 1. Motorola Edge 50 Pro — ₹31,999 (Often on Sale for ₹28K)
**Best Overall Pick**

The Edge 50 Pro is arguably the best all-rounder in this price bracket:
- 125W TurboPower charging (fastest at this price)
- 6.7-inch 144Hz pOLED display
- IP68 water resistance
- 50MP front camera

### 2. Realme GT 6T — ₹29,999
**Best for Performance**

Snapdragon 7+ Gen 3, 5500mAh battery, and a gorgeous AMOLED display make this a performance monster under ₹30K.

### 3. Samsung Galaxy A55 — ₹34,999 (Regular Sales ~₹29K)
**Best for Camera**

Samsung's camera processing is unmatched at this price point. Galaxy AI features, Exynos 1480, and IP67 water resistance.

### 4. Nothing Phone 2a Plus — ₹27,999
**Best for Unique Design**

Glyph Interface, clean Android OS, Dimensity 7350 Pro, and a stunning 50MP camera at a great price.

### 5. iQOO Z9 Pro — ₹28,999
**Best Battery Life**

5,500mAh battery with 80W charging, Snapdragon 7 Gen 3, and a 120Hz AMOLED display — incredible value.

### Our Recommendation
For most users: **Motorola Edge 50 Pro** — it offers the best combination of camera, display, charging speed, and software experience under ₹30K. Watch for sale prices on Flipkart.
    `.trim(),
  },
  {
    slug: "macbook-air-m4-vs-m3-worth-upgrade",
    title: "MacBook Air M4 vs M3: Is the Upgrade Worth It?",
    excerpt: "Apple's new MacBook Air M4 is here. We compare it head-to-head with the M3 to tell you whether you should upgrade or wait.",
    category: "Laptops",
    date: "April 15, 2025",
    readTime: "7 min read",
    image: "https://placehold.co/800x400/1d1d1f/ffffff?text=MacBook+Air+M4+vs+M3",
    content: `
## MacBook Air M4 vs MacBook Air M3 — Full Comparison

Apple released the MacBook Air M4 in March 2025. Here's whether existing M3 owners should upgrade.

### Performance
The M4 chip brings approximately:
- **30% faster CPU** than M3
- **40% faster GPU** than M3
- **2x faster Neural Engine** for on-device AI tasks

In real-world tasks, the M4 Air handles 4K video editing significantly better, and AI tasks like image upscaling run noticeably faster.

### Memory
- M3 Air: 8GB / 16GB / 24GB
- M4 Air: **16GB / 24GB / 32GB** (base model starts at 16GB)

This is a significant improvement. The M3's 8GB base felt limiting for some workflows in 2025.

### Display
No change — both feature the same 13.6-inch or 15.3-inch Liquid Retina display at 60Hz.

### Battery Life
Both claim ~18 hours. In practice, the M4's efficiency gains mean you'll often exceed this in light workloads.

### Price
- M3 Air (16GB): ₹1,14,900 → Now ₹99,900 (clearance)
- M4 Air (16GB): ₹1,14,900 (same launch price)

### Verdict
**If you have an M1 or M2 MacBook Air** — upgrade immediately. The M4 is a massive leap.

**If you have an M3 MacBook Air** — skip this cycle. The improvements are real but not compelling enough to justify the cost of upgrading.

**For new buyers** — always buy the M4. The extra RAM alone is worth it.
    `.trim(),
  },
  {
    slug: "chatgpt-vs-claude-vs-gemini-2025",
    title: "ChatGPT vs Claude vs Gemini: Which AI is Best in 2025?",
    excerpt: "Three AI giants, one winner. We tested ChatGPT, Claude, and Gemini across coding, writing, reasoning, and creativity to find the best AI assistant of 2025.",
    category: "AI Tools",
    date: "May 1, 2025",
    readTime: "10 min read",
    image: "https://placehold.co/800x400/4f46e5/ffffff?text=ChatGPT+vs+Claude+vs+Gemini",
    content: `
## ChatGPT vs Claude vs Gemini — 2025 Showdown

We put all three major AI assistants through rigorous testing. Here are the results.

### Coding
**Winner: Claude 3.7 Sonnet**

Claude consistently produced cleaner, more correct code with better explanations. It handles large codebases better thanks to its 200K context window. ChatGPT's o3 model is a close second for algorithm-heavy tasks.

- Claude: ⭐⭐⭐⭐⭐
- ChatGPT (GPT-4o): ⭐⭐⭐⭐½
- Gemini 2.5 Pro: ⭐⭐⭐⭐

### Writing & Creativity
**Winner: ChatGPT (GPT-4o)**

GPT-4o produces the most natural, engaging prose. Its creative range is unmatched — from formal reports to casual blog posts.

- ChatGPT: ⭐⭐⭐⭐⭐
- Claude: ⭐⭐⭐⭐½
- Gemini: ⭐⭐⭐⭐

### Reasoning & Analysis
**Winner: Claude (Extended Thinking)**

Claude 3.7 Sonnet with Extended Thinking mode solves complex logical problems step-by-step with remarkable accuracy. For math and science, it's the best free/cheap option.

### Web Research
**Winner: Gemini 2.5 Pro**

Deep integration with Google Search gives Gemini a clear advantage for real-time research with cited sources.

### Overall Verdict
- **For coding & analysis**: Claude
- **For creative writing**: ChatGPT
- **For research & real-time info**: Gemini
- **Best free tier**: ChatGPT (GPT-4o) or Gemini 2.0 Flash

There's no single "best" AI — each excels in different areas. Use [our comparison tool](/ai-tools) to compare them side by side.
    `.trim(),
  },
  {
    slug: "google-pixel-9a-review",
    title: "Google Pixel 9a Review: The Budget Flagship Done Right",
    excerpt: "At ₹49,999, the Pixel 9a offers Tensor G4, Gemini AI, and Google's legendary camera — making it one of the best phones of 2025 at any price.",
    category: "Smartphones",
    date: "May 5, 2025",
    readTime: "9 min read",
    image: "https://placehold.co/800x400/4285f4/ffffff?text=Pixel+9a+Review",
    content: `
## Google Pixel 9a Review — The Best Value Flagship of 2025

The Pixel 9a continues Google's tradition of packing flagship camera tech into a more affordable body.

### Design & Build
The 9a features a polished flat-glass back (replacing the matte finish of the 9), a slightly thicker 8.9mm profile, and the same camera visor design as the Pixel 9. IP67 water resistance is present.

At 198g, it feels substantial but not heavy.

### Display
The 6.3-inch Actua OLED display runs at up to 120Hz and reaches 2,700 nits peak brightness. Colours are accurate, sunlight legibility is excellent. The only downside: it's still 1080p rather than the 9 Pro's sharper 1440p panel.

### Camera
This is where the Pixel 9a shines:
- **48MP main camera** with optical image stabilisation
- **13MP ultrawide** (no telephoto — key difference from Pro)
- Best-in-class Night Sight and Astrophotography mode
- Magic Eraser, Best Take, and Photo Unblur powered by Tensor G4

### Performance
The Tensor G4 handles everything thrown at it — apps, gaming, multitasking. It's not the absolute fastest chip at this price (Snapdragon 8 Elite-equipped phones win on benchmarks), but real-world performance is smooth.

### Battery
4,500mAh battery easily lasts a full day. 23W wired charging is slower than competitors, but wireless charging is appreciated at this price.

### Verdict: 9/10
The Pixel 9a is one of the best phones you can buy under ₹50,000 in India. The camera quality is unmatched, software is clean, and 7 years of updates future-proofs your investment significantly.

**Buy if**: You want the best camera experience under ₹50K and value pure Android.
**Skip if**: You need fast charging or a telephoto lens.
    `.trim(),
  },
];
