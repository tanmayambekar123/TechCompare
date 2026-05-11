export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Smartphones" | "Laptops" | "AI Tools" | "Comparison" | "Processors" | "Tablets" | "Earphones";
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

  // ── New posts ────────────────────────────────────────────────
  {
    slug: "snapdragon-8-elite-vs-apple-a18-pro",
    title: "Snapdragon 8 Elite vs Apple A18 Pro: Which is Faster in 2025?",
    excerpt: "The two most powerful mobile chips of 2025 go head to head. Benchmarks, gaming, AI performance and real-world usage — who wins?",
    category: "Processors",
    date: "April 10, 2025",
    readTime: "8 min read",
    image: "https://placehold.co/800x400/3253DC/ffffff?text=SD8+Elite+vs+A18+Pro",
    content: `
## Snapdragon 8 Elite vs Apple A18 Pro

Two chips define flagship performance in 2025. Let's break them down.

### Single-Core Performance
Apple A18 Pro wins single-core — Apple's custom Arm cores outpace Qualcomm's Oryon by ~8%. In apps that run on one core, iPhone 16 Pro feels snappier.

### Multi-Core Performance
Snapdragon 8 Elite wins multi-core. The 8-Oryon-core configuration beats A18 Pro by ~10% in sustained workloads. Better for heavy multitasking.

### Gaming
Both are exceptional. Snapdragon has **Adreno 830** (hardware ray tracing, better thermal on Android). Apple A18 Pro has **6-core GPU** better optimised for Metal API — games look stunning on iOS.

### AI Performance
- **Snapdragon 8 Elite**: 45 TOPS (Hexagon NPU)
- **Apple A18 Pro**: 38 TOPS (Neural Engine)

Snapdragon wins on paper, but Apple's real-world on-device AI (Apple Intelligence) is more mature.

### Efficiency
Apple A18 Pro is more power efficient — TSMC 3nm N3E is better tuned. iPhones last longer despite smaller batteries.

### Verdict
- **Best raw performance**: Snapdragon 8 Elite (multi-core, sustained)
- **Best single-task speed**: Apple A18 Pro
- **Best efficiency**: Apple A18 Pro
- **Best AI on paper**: Snapdragon 8 Elite
- **Best real-world AI**: Apple A18 Pro (Apple Intelligence)
    `.trim(),
  },
  {
    slug: "best-5g-phones-india-2025",
    title: "Best 5G Phones in India 2025 — All Budgets",
    excerpt: "5G is everywhere in India now. From ₹10,000 to ₹1,30,000 — we've picked the best 5G phone at every price point.",
    category: "Smartphones",
    date: "May 2, 2025",
    readTime: "10 min read",
    image: "https://placehold.co/800x400/4f46e5/ffffff?text=Best+5G+Phones+India+2025",
    content: `
## Best 5G Phones in India 2025 — Every Budget

5G coverage has expanded massively in India. Here's the best 5G phone at every price point.

### Under ₹15,000
**Redmi 13 5G — ₹12,999**
Snapdragon 4 Gen 2, 90Hz display, 5030mAh battery. Best entry 5G phone.

### Under ₹20,000
**OnePlus Nord CE4 Lite — ₹19,999**
80W charging, AMOLED display, Snapdragon 695. Outstanding value.

### Under ₹30,000
**Motorola Edge 50 Pro — ₹31,999 (often on sale)**
125W charging, IP68, 144Hz pOLED. Best mid-range 5G.

### Under ₹50,000
**Google Pixel 9 — ₹69,999**
Best camera + 7 years updates. Splurge if you can.

### Under ₹70,000
**OnePlus 13 — ₹69,999**
Snapdragon 8 Elite, 100W charging, 6000mAh. Best value flagship.

### Flagship (₹1L+)
**iPhone 16 Pro — ₹1,34,900**
A18 Pro, best video recording, titanium build.

### Our Top Pick Overall
For most Indians: **Motorola Edge 50 Pro** — IP68, 125W charging, and a gorgeous 144Hz display at ₹28K during sales.
    `.trim(),
  },
  {
    slug: "ipad-vs-android-tablet-2025",
    title: "iPad vs Android Tablet in 2025: Which Should You Buy?",
    excerpt: "iPad Pro vs Galaxy Tab S10 Ultra vs OnePlus Pad 2 — we compare the three tablet ecosystems to help you pick the right one for India.",
    category: "Tablets",
    date: "April 18, 2025",
    readTime: "9 min read",
    image: "https://placehold.co/800x400/1428a0/ffffff?text=iPad+vs+Android+Tablet+2025",
    content: `
## iPad vs Android Tablet 2025

The tablet market is heating up. Here's how to decide.

### Why Choose iPad?
- **Best apps** — most tablet-optimised apps are iOS first
- **Longest software support** (6+ years)
- **Best chip** (M4) — no Android tablet comes close in performance
- **Best for creative work** — Apple Pencil Pro + Procreate + Logic
- **Downsides**: Expensive, no file manager freedom, no USB external drives (Pro only)

### Why Choose Samsung Tab?
- **S Pen included** (no extra cost)
- **DeX desktop mode** — connect to monitor, use like a PC
- **Better multitasking** than iPad
- **More ports** — microSD slot, better USB-C
- **7 years OS updates** — matching iPad longevity

### Why Choose OnePlus Pad 2?
- **Best value** — Snapdragon 8 Gen 3 at ₹50K
- **Fastest display** (144Hz)
- **67W fast charging**
- **Smart Crossing** with OnePlus phones

### Our Recommendation
- **Professional**: iPad Pro M4 — no contest
- **Android ecosystem**: Samsung Tab S10 Ultra (S Pen + DeX = laptop replacement)
- **Value**: OnePlus Pad 2 — flagship chip at mid-range price
    `.trim(),
  },
  {
    slug: "best-anc-earphones-india-2025",
    title: "Best ANC Earphones in India 2025 — All Budgets",
    excerpt: "ANC earphones have gotten incredible at every price. From ₹1,299 boAt to ₹24,900 AirPods Pro — we rank the best for India.",
    category: "Earphones",
    date: "March 28, 2025",
    readTime: "7 min read",
    image: "https://placehold.co/800x400/101010/ffffff?text=Best+ANC+Earphones+2025",
    content: `
## Best ANC Earphones in India 2025

Noise cancellation used to cost ₹30,000. Not anymore.

### Best Under ₹2,000
**Noise Buds VS404 — ₹1,799**
ANC at this price is shocking. -25dB, 40hrs battery, USB-C. Best budget ANC in India.

### Best Under ₹5,000
**Nothing Ear (a) — ₹4,499**
Nothing's design + 42dB ANC + 42hrs battery. Stunning value.

### Best Under ₹10,000
**Nothing Ear (2) — ₹9,999**
LHDC 5.0, -40dB ANC, wireless charging. Best under 10K.

### Best Under ₹15,000
**OnePlus Buds 3 Pro — ₹11,999**
-49dB ANC at this price is unmatched. 43hrs battery. Best value overall.

### Best Premium
**Sony WF-1000XM5 — ₹19,990**
Best-in-class ANC (-40dB), LDAC Hi-Res, best call quality. The gold standard for audio enthusiasts.

### Best for iPhone Users
**AirPods Pro 2 — ₹24,900**
Adaptive Transparency, H2 chip, personalized spatial audio. Worth every rupee if you're in the Apple ecosystem.

### Our Pick for Most People
**OnePlus Buds 3 Pro** — -49dB ANC, 43hrs, wireless charging, great sound. Nothing else comes close at ₹12K.
    `.trim(),
  },
  {
    slug: "apple-m4-vs-intel-core-ultra-7-laptop",
    title: "Apple M4 vs Intel Core Ultra 7: Which Laptop Chip Wins in 2025?",
    excerpt: "MacBook vs Windows — the chip war continues. M4 vs Intel Core Ultra 7 165H in performance, battery, AI and value.",
    category: "Processors",
    date: "March 15, 2025",
    readTime: "8 min read",
    image: "https://placehold.co/800x400/1d1d1f/ffffff?text=M4+vs+Intel+Core+Ultra+7",
    content: `
## Apple M4 vs Intel Core Ultra 7 165H

MacBook or Windows laptop? The chip is a big part of that answer.

### Performance
**M4 wins single-core** — Apple's custom cores are ~20% faster. **Intel wins in some multi-core** scenarios thanks to 16-core configuration, but M4 stays faster in sustained workloads (no throttling).

### GPU Performance
**M4 wins by a mile.** Intel's Arc Xe integrated GPU scores ~55 in our GPU benchmark vs M4's 90. For creative work, M4 is no contest.

### AI Performance
- **Intel Core Ultra 7**: 11 TOPS (dedicated NPU)
- **Apple M4**: 38 TOPS (Neural Engine)

M4 is 3× more powerful for AI tasks. On-device AI features run much faster.

### Battery Life
**M4 wins dramatically.** MacBook Air M4: 18 hours real-world. Laptops with Intel Core Ultra 7: 10-13 hours. That's the efficiency of TSMC 3nm vs Intel 4.

### Price
Intel laptops are cheaper — HP Spectre x360 with Core Ultra 7 at ₹1,34,990 vs MacBook Pro M4 at ₹1,68,900.

### Verdict
- **Best performance/watt**: Apple M4 (not close)
- **Best for creative work**: Apple M4
- **Best battery**: Apple M4
- **Best if you need Windows**: Intel Core Ultra 7
- **Best value Windows chip**: AMD Ryzen 9 8945HS
    `.trim(),
  },
  {
    slug: "best-budget-smartphones-india-2025",
    title: "Best Budget Smartphones Under ₹15,000 in India (2025)",
    excerpt: "You don't need to spend big for a great phone. These 5 phones under ₹15,000 offer 5G, AMOLED displays and big batteries.",
    category: "Smartphones",
    date: "April 25, 2025",
    readTime: "6 min read",
    image: "https://placehold.co/800x400/4f46e5/ffffff?text=Best+Phones+Under+15000",
    content: `
## Best Smartphones Under ₹15,000 in India (2025)

The budget segment has never been this good. Here are the top picks.

### 1. Redmi 13 5G — ₹12,999
**Best Overall Budget 5G**
Snapdragon 4 Gen 2, 90Hz display, 5030mAh battery, IP53. Unbeatable for the price.

### 2. Motorola Moto G64 5G — ₹14,999
**Best Battery**
6000mAh battery + 120Hz display + near-stock Android. Excellent daily driver.

### 3. Realme C65 5G — ₹11,999
**Best Charging Speed**
45W charging at under ₹12K is remarkable. Gets 0-50% in 25 minutes.

### 4. Samsung Galaxy A15 5G — ₹13,999
**Best Brand Trust + AMOLED**
Super AMOLED 90Hz + Samsung's software + 4 years updates guarantee.

### 5. iQOO Z9 Lite — ₹11,999
**Best Performance**
Snapdragon 4 Gen 2 + 44W charging + 5000mAh. Smooth gaming experience.

### Our Pick
**Redmi 13 5G** — Snapdragon 4 Gen 2 is a great chip for daily use, 5G future-proofed, and the battery lasts all day. Best value in the segment.
    `.trim(),
  },
  {
    slug: "oneplus-13-vs-samsung-galaxy-s25",
    title: "OnePlus 13 vs Samsung Galaxy S25: ₹70K Flagship Battle",
    excerpt: "Both pack the Snapdragon 8 Elite but deliver very different experiences. Which ₹70K Android flagship is right for you?",
    category: "Comparison",
    date: "February 20, 2025",
    readTime: "9 min read",
    image: "https://placehold.co/800x400/f5010c/ffffff?text=OnePlus+13+vs+Galaxy+S25",
    content: `
## OnePlus 13 vs Samsung Galaxy S25 — Detailed Comparison

Both phones launch at ₹69,999-79,999 and use the Snapdragon 8 Elite. But they're very different.

### Display
**OnePlus 13**: 6.82-inch LTPO AMOLED 3168x1440 1-120Hz — bigger, sharper, more adaptive.
**Galaxy S25**: 6.2-inch Dynamic AMOLED 2340x1080 120Hz — smaller, more compact, slightly less resolution.

**Winner: OnePlus 13** — noticeably better display specs.

### Camera
**Galaxy S25**: Excellent Samsung processing, great low-light, consistent colours.
**OnePlus 13**: Hasselblad tuning, natural colours, great zoom, more versatile setup.

**Winner: Tie** — Samsung is more consistent, OnePlus is more versatile.

### Battery & Charging
**OnePlus 13**: 6000mAh + 100W SUPERVOOC (charges in ~40 min) + 50W wireless.
**Galaxy S25**: 4000mAh + 25W wired + 15W wireless.

**Winner: OnePlus 13 by far.**

### Software
**Galaxy S25**: One UI 7 with Galaxy AI, 7 years updates, DeX support.
**OnePlus 13**: OxygenOS 15, cleaner Android, Alert Slider.

**Winner: Galaxy S25** for long-term support; OnePlus for cleaner experience.

### Final Verdict
- **Buy OnePlus 13** if battery life, charging speed and display quality matter most.
- **Buy Galaxy S25** if you want compact size, Samsung ecosystem, Galaxy AI and longer guaranteed updates.
    `.trim(),
  },
];
