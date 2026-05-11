import type { ElementType } from "react";
import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";
import { Smartphone, Laptop, Bot, ArrowRight, Star, TrendingUp, Zap, Clock, Flame, CalendarClock, BookOpen, Search } from "lucide-react";
import { popularComparisons } from "@/data/phones";
import { popularLaptopComparisons } from "@/data/laptops";
import { popularAIComparisons } from "@/data/aitools";
import { blogPosts } from "@/data/blog";

const categories = [
  {
    href: "/smartphones",
    icon: Smartphone,
    title: "Smartphones",
    description: "Compare the latest iPhones, Samsung Galaxy, Pixel, OnePlus & more side by side.",
    count: "12+ phones",
    color: "from-violet-500 to-indigo-600",
    bg: "bg-violet-50 dark:bg-violet-950/20",
    border: "border-violet-200 dark:border-violet-800/40",
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    href: "/laptops",
    icon: Laptop,
    title: "Laptops",
    description: "MacBook vs Dell XPS vs ROG — find the perfect laptop for work, gaming, or creativity.",
    count: "10+ laptops",
    color: "from-sky-500 to-blue-600",
    bg: "bg-sky-50 dark:bg-sky-950/20",
    border: "border-sky-200 dark:border-sky-800/40",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
  {
    href: "/ai-tools",
    icon: Bot,
    title: "AI Tools",
    description: "ChatGPT vs Claude vs Gemini — which AI assistant is right for you?",
    count: "8+ AI tools",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/20",
    border: "border-emerald-200 dark:border-emerald-800/40",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

const allPopular = [
  ...popularComparisons.map((c) => ({ ...c, category: "Smartphones", href: `/smartphones?compare=${c.ids.join(",")}` })),
  ...popularLaptopComparisons.map((c) => ({ ...c, category: "Laptops", href: `/laptops?compare=${c.ids.join(",")}` })),
  ...popularAIComparisons.map((c) => ({ ...c, category: "AI Tools", href: `/ai-tools?compare=${c.ids.join(",")}` })),
];

const categoryBadge: Record<string, string> = {
  Smartphones: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  Laptops: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  "AI Tools": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

const latestPhones = [
  {
    name: "Samsung Galaxy S25 Edge",
    brand: "Samsung",
    date: "May 2025",
    price: "₹1,09,999",
    tag: "Just Launched",
    image: "https://fdn2.gsmarena.com/vv/bigpics/samsung-galaxy-s25-edge-12490.jpg",
    highlights: ["Snapdragon 8 Elite", "200MP camera", "Ultra-thin titanium frame", "5G"],
    color: "#1428a0",
    href: "/smartphones",
  },
  {
    name: "OnePlus 13s",
    brand: "OnePlus",
    date: "April 2025",
    price: "₹74,999",
    tag: "New",
    image: "https://fdn2.gsmarena.com/vv/bigpics/oneplus-13s-12500.jpg",
    highlights: ["Snapdragon 8 Elite", "Hasselblad cameras", "100W charging", "6000 mAh"],
    color: "#f5010c",
    href: "/smartphones",
  },
  {
    name: "Google Pixel 9a",
    brand: "Google",
    date: "May 2025",
    price: "₹49,999",
    tag: "New",
    image: "https://fdn2.gsmarena.com/vv/bigpics/google-pixel-9a-12517.jpg",
    highlights: ["Tensor G4", "48MP camera", "7 years updates", "IP67"],
    color: "#4285f4",
    href: "/smartphones",
  },
  {
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    date: "March 2025",
    price: "₹1,04,999",
    tag: "New",
    image: "https://fdn2.gsmarena.com/vv/bigpics/xiaomi-15-ultra-12456.jpg",
    highlights: ["Snapdragon 8 Elite", "Leica 200MP camera", "90W wireless", "IP68"],
    color: "#ff6900",
    href: "/smartphones",
  },
];

const latestLaptops = [
  {
    name: "MacBook Air 13 M4",
    brand: "Apple",
    date: "March 2025",
    price: "₹99,900",
    tag: "Just Launched",
    image: "https://placehold.co/280x180/1d1d1f/ffffff?text=MacBook+Air+M4",
    highlights: ["Apple M4 chip", "Up to 32GB RAM", "18-hr battery", "Fanless design"],
    color: "#1d1d1f",
    href: "/laptops",
  },
  {
    name: "Dell XPS 13 9350",
    brand: "Dell",
    date: "April 2025",
    price: "₹1,24,990",
    tag: "New",
    image: "https://placehold.co/280x180/0076CE/ffffff?text=Dell+XPS+13",
    highlights: ["Intel Core Ultra 7", "OLED 2.8K display", "1.16 kg", "Thunderbolt 4"],
    color: "#0076ce",
    href: "/laptops",
  },
  {
    name: "ASUS ROG Zephyrus G16",
    brand: "ASUS",
    date: "May 2025",
    price: "₹1,54,990",
    tag: "New",
    image: "https://placehold.co/280x180/00539C/ffffff?text=ROG+Zephyrus+G16",
    highlights: ["RTX 4080 16GB", "240Hz OLED display", "AMD Ryzen 9", "AniMe Matrix"],
    color: "#00539c",
    href: "/laptops",
  },
];

const upcomingDevices = [
  {
    name: "iPhone 17 Pro",
    brand: "Apple",
    category: "Smartphone",
    expectedDate: "September 2025",
    status: "Rumoured",
    image: "https://placehold.co/64x64/1d1d1f/ffffff?text=i17",
    leaks: [
      "A19 Pro chip (2nm TSMC)",
      "48MP periscope telephoto upgrade",
      "Thinner chassis — sub 6.5mm",
      "New vertical camera bar design",
      "ProMotion always-on with Apple Intelligence",
    ],
    color: "#1d1d1f",
  },
  {
    name: "Samsung Galaxy S26 Ultra",
    brand: "Samsung",
    category: "Smartphone",
    expectedDate: "January 2026",
    status: "Rumoured",
    image: "https://placehold.co/64x64/1428a0/ffffff?text=S26",
    leaks: [
      "Snapdragon 8 Elite 2nd Gen",
      "Under-display front camera",
      "200MP main + 50MP 10x periscope",
      "Built-in S Pen with haptic feedback",
      "6200 mAh battery — 65W charging",
    ],
    color: "#1428a0",
  },
  {
    name: "Google Pixel 10 Pro",
    brand: "Google",
    category: "Smartphone",
    expectedDate: "October 2025",
    status: "Rumoured",
    image: "https://placehold.co/64x64/4285f4/ffffff?text=P10",
    leaks: [
      "Tensor G5 chip (TSMC 3nm)",
      "Satellite connectivity",
      "Advanced Gemini AI integration",
      "Improved thermal management",
      "50MP satellite + 48MP ultrawide",
    ],
    color: "#4285f4",
  },
  {
    name: "MacBook Pro 14 M5",
    brand: "Apple",
    category: "Laptop",
    expectedDate: "Late 2025",
    status: "Expected",
    image: "https://placehold.co/64x64/1d1d1f/ffffff?text=M5",
    leaks: [
      "Apple M5 chip (3nm enhanced)",
      "Up to 256GB unified memory",
      "Improved miniLED display",
      "USB4 Gen 4 ports",
      "Longer battery life than M4",
    ],
    color: "#555555",
  },
  {
    name: "OnePlus 14",
    brand: "OnePlus",
    category: "Smartphone",
    expectedDate: "December 2025",
    status: "Rumoured",
    image: "https://placehold.co/64x64/f5010c/ffffff?text=OP14",
    leaks: [
      "Snapdragon 8 Elite Gen 2",
      "150W SuperVOOC charging",
      "Hasselblad triple camera",
      "Under-display fingerprint",
      "IP68 water resistance",
    ],
    color: "#f5010c",
  },
  {
    name: "Dell XPS 15 2025",
    brand: "Dell",
    category: "Laptop",
    expectedDate: "Q3 2025",
    status: "Expected",
    image: "https://placehold.co/64x64/0076CE/ffffff?text=XPS",
    leaks: [
      "Intel Core Ultra 9 285H",
      "RTX 5070 graphics",
      "OLED 4K 120Hz display",
      "Thunderbolt 5 ports",
      "Up to 64GB DDR5 RAM",
    ],
    color: "#0076ce",
  },
];

const statusStyle: Record<string, string> = {
  "Rumoured": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  "Expected": "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  "Confirmed": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

const categoryIcon: Record<string, ElementType> = {
  Smartphone: Smartphone,
  Laptop: Laptop,
};

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-16">
      {/* Hero */}
      <section className="py-14 md:py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/40 rounded-full px-4 py-1.5 mb-6">
          <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
            Updated May 2025 · 82+ Pages
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-[var(--text)] mb-4 leading-tight tracking-tight">
          #1 Place to Compare{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Smartphones, Laptops & AI
          </span>
        </h1>

        <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto mb-4 leading-relaxed">
          Find the <strong className="text-[var(--text)]">best smartphone</strong> in India 2025, compare laptops side-by-side, or pick the right AI tool — all in one place.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--text-muted)] mb-8">
          {[
            { val: "38+", label: "Smartphones" },
            { val: "15+", label: "Laptops" },
            { val: "8",   label: "AI Tools" },
            { val: "82",  label: "SEO Pages" },
          ].map(({ val, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="font-bold text-[var(--text)] text-base">{val}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map(({ href, title, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-all hover:scale-105 shadow-lg shadow-indigo-500/20"
            >
              <Icon className="w-4 h-4" />
              Compare {title}
            </Link>
          ))}
        </div>

        {/* Trending searches */}
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center justify-center gap-1.5">
            <Search className="w-3.5 h-3.5" /> Trending searches
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { label: "Best smartphones 2025", href: "/smartphones/all" },
              { label: "iPhone 16 Pro vs S25 Ultra", href: "/compare/iphone-16-pro-vs-samsung-galaxy-s25-ultra" },
              { label: "Best phones under ₹30K", href: "/best-phones-under-30000" },
              { label: "Best phones under ₹20K", href: "/best-phones-under-20000" },
              { label: "Best camera phone 2025", href: "/best-phones-for-camera" },
              { label: "ChatGPT vs Claude", href: "/ai-tools?compare=chatgpt,claude" },
              { label: "Best gaming laptop India", href: "/best-laptops-for-gaming" },
              { label: "Best laptop under ₹50K", href: "/best-laptops-under-50000" },
              { label: "OnePlus 13 vs Pixel 9 Pro", href: "/smartphones?compare=oneplus-13,google-pixel-9-pro" },
              { label: "Best 5G phone under ₹15K", href: "/best-phones-under-15000" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-[var(--text)] mb-8 flex items-center gap-2">
          <Zap className="w-5 h-5 text-indigo-600" />
          Choose a Category
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map(({ href, icon: Icon, title, description, count, bg, border, iconBg, iconColor, color }) => (
            <Link
              key={href}
              href={href}
              className={`group relative rounded-2xl border p-6 ${bg} ${border} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${iconColor}`} />
              </div>
              <div className="text-xs font-semibold text-[var(--text-muted)] mb-2">{count}</div>
              <h3 className="text-xl font-bold text-[var(--text)] mb-2">{title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">{description}</p>
              <div className={`inline-flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent group-hover:gap-2.5 transition-all`}>
                Start Comparing <ArrowRight className={`w-4 h-4 ${iconColor}`} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Comparisons */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-[var(--text)] mb-2 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" />
          Popular Comparisons
        </h2>
        <p className="text-[var(--text-muted)] text-sm mb-8">Most searched comparisons by our users</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allPopular.map(({ slug, label, category, href }) => (
            <Link
              key={slug}
              href={href}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all"
            >
              <div>
                <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${categoryBadge[category]}`}>
                  {category}
                </span>
                <p className="text-sm font-medium text-[var(--text)] leading-tight">{label}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Launched Smartphones */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Latest Launched Smartphones
            </h2>
            <p className="text-[var(--text-muted)] text-sm mt-1">Hot off the press — freshly released phones</p>
          </div>
          <Link href="/smartphones" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
            Compare all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {latestPhones.map((phone) => (
            <Link
              key={phone.name}
              href={phone.href}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-44 flex items-center justify-center p-4" style={{ backgroundColor: phone.color + "12" }}>
                <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: phone.color }}>
                  {phone.tag}
                </span>
                <FallbackImage
                  src={phone.image}
                  fallbackSrc={`https://placehold.co/100x140/${phone.color.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.brand)}`}
                  alt={phone.name}
                  width={100}
                  height={140}
                  className="object-contain h-36 w-auto drop-shadow-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {phone.date}
                </p>
                <p className="font-bold text-[var(--text)] text-sm leading-tight mb-1">{phone.name}</p>
                <p className="text-indigo-600 font-semibold text-sm mb-3">{phone.price}</p>
                <ul className="space-y-1">
                  {phone.highlights.map((h) => (
                    <li key={h} className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Launched Laptops */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
              <Flame className="w-5 h-5 text-sky-500" />
              Latest Launched Laptops
            </h2>
            <p className="text-[var(--text-muted)] text-sm mt-1">The newest machines worth your attention</p>
          </div>
          <Link href="/laptops" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
            Compare all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {latestLaptops.map((laptop) => (
            <Link
              key={laptop.name}
              href={laptop.href}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-40 flex items-center justify-center p-4" style={{ backgroundColor: laptop.color + "12" }}>
                <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: laptop.color }}>
                  {laptop.tag}
                </span>
                <FallbackImage
                  src={laptop.image}
                  fallbackSrc={`https://placehold.co/220x130/${laptop.color.replace("#", "")}/ffffff?text=${encodeURIComponent(laptop.brand)}`}
                  alt={laptop.name}
                  width={220}
                  height={130}
                  className="object-contain h-28 w-auto drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {laptop.date}
                </p>
                <p className="font-bold text-[var(--text)] text-sm leading-tight mb-1">{laptop.name}</p>
                <p className="text-indigo-600 font-semibold text-sm mb-3">{laptop.price}</p>
                <ul className="space-y-1">
                  {laptop.highlights.map((h) => (
                    <li key={h} className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-sky-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Devices */}
      <section className="mb-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-violet-500" />
            Upcoming Devices
          </h2>
          <p className="text-[var(--text-muted)] text-sm mt-1">Leaks, rumours & confirmed launches to watch out for</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {upcomingDevices.map((device) => {
            const CatIcon = categoryIcon[device.category] ?? Smartphone;
            return (
              <article
                key={device.name}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <FallbackImage
                    src={device.image}
                    fallbackSrc={`https://placehold.co/48x48/${device.color.replace("#", "")}/ffffff?text=${encodeURIComponent(device.brand[0])}`}
                    alt={device.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusStyle[device.status]}`}>
                        {device.status}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                        <CatIcon className="w-3 h-3" /> {device.category}
                      </span>
                    </div>
                    <p className="font-bold text-[var(--text)] text-sm leading-tight">{device.name}</p>
                    <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
                      <CalendarClock className="w-3 h-3" /> Expected {device.expectedDate}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[var(--border)] mb-4" />

                {/* Leaks */}
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2.5">What we know so far</p>
                <ul className="space-y-1.5">
                  {device.leaks.map((leak) => (
                    <li key={leak} className="text-sm text-[var(--text)] flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: device.color }} />
                      {leak}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-[var(--text-muted)] text-center">
          * Upcoming device info is based on leaks & industry rumours. Specs may change at launch.
        </p>
      </section>

      {/* Blog Preview */}
      <section className="mt-20 mb-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" /> From the Blog
            </h2>
            <p className="text-[var(--text-muted)] text-sm mt-1">Reviews, leaks, guides & comparisons</p>
          </div>
          <Link href="/blog" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
            All articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogPosts.slice(0, 3).map((post) => {
            const catStyle: Record<string, string> = {
              Smartphones: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
              Laptops: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
              "AI Tools": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
              Comparison: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
            };
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-44 overflow-hidden">
                  <FallbackImage
                    src={post.image}
                    fallbackSrc={`https://placehold.co/400x220/4f46e5/ffffff?text=Blog`}
                    alt={post.title}
                    width={400}
                    height={220}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${catStyle[post.category]}`}>
                      {post.category}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-[var(--text)] text-sm leading-snug mb-2 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
