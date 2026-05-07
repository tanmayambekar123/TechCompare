"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home, Smartphone, Laptop, Bot, BookOpen, ArrowRight,
  Search, ChevronRight,
} from "lucide-react";

interface Suggestion {
  label: string;
  href: string;
  desc: string;
}

function getSuggestions(path: string): {
  heading: string;
  message: string;
  primary: { href: string; label: string };
  suggestions: Suggestion[];
} {
  // /smartphones/[id] or /smartphones/...
  if (path.startsWith("/smartphones")) {
    return {
      heading: "Smartphone page not found",
      message: "This phone or page doesn't exist yet. Here are some popular alternatives:",
      primary: { href: "/smartphones", label: "Smartphone Comparison Tool" },
      suggestions: [
        { label: "All Smartphones", href: "/smartphones/all", desc: "Browse all phones by brand & launch date" },
        { label: "Best Camera Phones", href: "/best-phones-for-camera", desc: "Ranked by camera score 2025" },
        { label: "Best Battery Phones", href: "/best-phones-for-battery-life", desc: "Longest battery life picks" },
        { label: "Best Gaming Phones", href: "/best-phones-for-gaming", desc: "Top performance smartphones" },
        { label: "Phones Under ₹20K", href: "/best-phones-under-20000", desc: "Best budget 5G phones" },
        { label: "Phones Under ₹30K", href: "/best-phones-under-30000", desc: "Top mid-range picks" },
        { label: "Phones Under ₹50K", href: "/best-phones-under-50000", desc: "Premium mid-range phones" },
        { label: "Phones Under ₹1L", href: "/best-phones-under-100000", desc: "Near-flagship experience" },
      ],
    };
  }

  // /laptops/[id] or /laptops/...
  if (path.startsWith("/laptops")) {
    return {
      heading: "Laptop page not found",
      message: "This laptop or page doesn't exist yet. Explore these instead:",
      primary: { href: "/laptops", label: "Laptop Comparison Tool" },
      suggestions: [
        { label: "All Laptops", href: "/laptops/all", desc: "Browse all laptops by brand & date" },
        { label: "Laptops for Students", href: "/best-laptops-for-students", desc: "Best value student picks" },
        { label: "Gaming Laptops", href: "/best-laptops-for-gaming", desc: "High-refresh, powerful GPUs" },
        { label: "Laptops for Travel", href: "/best-laptops-for-travel", desc: "Light, long battery life" },
        { label: "Laptops Under ₹50K", href: "/best-laptops-under-50000", desc: "Budget laptop picks" },
        { label: "Laptops Under ₹70K", href: "/best-laptops-under-70000", desc: "Best value mid-range" },
        { label: "Laptops Under ₹1L", href: "/best-laptops-under-100000", desc: "Premium thin & light" },
        { label: "Creative Professionals", href: "/best-laptops-for-creative-professionals", desc: "OLED display, powerful CPU" },
      ],
    };
  }

  // /ai-tools/...
  if (path.startsWith("/ai-tools")) {
    return {
      heading: "AI tool page not found",
      message: "This AI tool or page doesn't exist. Compare the most popular ones:",
      primary: { href: "/ai-tools", label: "AI Tools Comparison" },
      suggestions: [
        { label: "All AI Tools", href: "/ai-tools/all", desc: "Browse by company & launch date" },
        { label: "ChatGPT vs Claude", href: "/ai-tools?compare=chatgpt,claude", desc: "The two biggest AI assistants" },
        { label: "ChatGPT vs Gemini", href: "/ai-tools?compare=chatgpt,gemini", desc: "OpenAI vs Google" },
        { label: "Claude vs Gemini", href: "/ai-tools?compare=claude,gemini", desc: "Anthropic vs Google" },
        { label: "Grok vs ChatGPT", href: "/ai-tools?compare=grok,chatgpt", desc: "xAI vs OpenAI" },
        { label: "Best for Coding", href: "/ai-tools?compare=chatgpt,claude,gemini", desc: "Top 3 coding AI tools" },
      ],
    };
  }

  // /blog/[slug]
  if (path.startsWith("/blog")) {
    return {
      heading: "Article not found",
      message: "This article doesn't exist or may have moved. Read these instead:",
      primary: { href: "/blog", label: "Browse All Articles" },
      suggestions: [
        { label: "iPhone 17 Pro Leaks", href: "/blog/iphone-17-pro-everything-we-know", desc: "Everything we know so far" },
        { label: "Galaxy S26 Ultra Specs", href: "/blog/samsung-galaxy-s26-ultra-leaked-specs", desc: "Leaked specs revealed" },
        { label: "Best Phones Under ₹30K", href: "/blog/best-smartphones-under-30000-2025", desc: "Top 5 budget picks 2025" },
        { label: "MacBook Air M4 vs M3", href: "/blog/macbook-air-m4-vs-m3-worth-upgrade", desc: "Worth the upgrade?" },
        { label: "ChatGPT vs Claude vs Gemini", href: "/blog/chatgpt-vs-claude-vs-gemini-2025", desc: "Best AI in 2025" },
        { label: "Pixel 9a Review", href: "/blog/google-pixel-9a-review", desc: "Budget flagship done right" },
      ],
    };
  }

  // /compare/[slug]
  if (path.startsWith("/compare")) {
    return {
      heading: "Comparison not found",
      message: "This comparison doesn't exist. Try these popular ones:",
      primary: { href: "/smartphones", label: "Create Your Own Comparison" },
      suggestions: [
        { label: "iPhone 16 Pro vs S25 Ultra", href: "/compare/iphone-16-pro-vs-samsung-galaxy-s25-ultra", desc: "Ultimate flagship showdown" },
        { label: "iPhone 16 vs Pixel 9", href: "/compare/iphone-16-vs-google-pixel-9", desc: "Best ₹70K phones" },
        { label: "OnePlus 13 vs Xiaomi 15 Pro", href: "/compare/oneplus-13-vs-xiaomi-15-pro", desc: "Best under ₹90K" },
        { label: "Galaxy S25 vs Pixel 9", href: "/compare/samsung-galaxy-s25-vs-google-pixel-9", desc: "Android flagship battle" },
        { label: "Nothing Phone 3 vs OnePlus 13", href: "/compare/nothing-phone-3-vs-oneplus-13", desc: "Design vs performance" },
        { label: "Realme GT 7 Pro vs iQOO 13", href: "/compare/realme-gt-7-pro-vs-iqoo-13", desc: "Best value flagships" },
      ],
    };
  }

  // /best-phones-...
  if (path.startsWith("/best-phones")) {
    return {
      heading: "Page not found",
      message: "This curated list doesn't exist. Try these:",
      primary: { href: "/smartphones", label: "Compare Smartphones" },
      suggestions: [
        { label: "Best Camera Phones", href: "/best-phones-for-camera", desc: "Top camera rankings" },
        { label: "Best Battery Phones", href: "/best-phones-for-battery-life", desc: "Longest battery life" },
        { label: "Best Gaming Phones", href: "/best-phones-for-gaming", desc: "Top performance" },
        { label: "Phones Under ₹15K", href: "/best-phones-under-15000", desc: "Budget 5G picks" },
        { label: "Phones Under ₹20K", href: "/best-phones-under-20000", desc: "Best value budget" },
        { label: "Phones Under ₹30K", href: "/best-phones-under-30000", desc: "Mid-range top picks" },
        { label: "Phones Under ₹50K", href: "/best-phones-under-50000", desc: "Premium mid-range" },
        { label: "Phones Under ₹1L", href: "/best-phones-under-100000", desc: "Flagship experience" },
      ],
    };
  }

  // /best-laptops-...
  if (path.startsWith("/best-laptops")) {
    return {
      heading: "Page not found",
      message: "This curated list doesn't exist. Try these:",
      primary: { href: "/laptops", label: "Compare Laptops" },
      suggestions: [
        { label: "Laptops for Students", href: "/best-laptops-for-students", desc: "Best value student picks" },
        { label: "Gaming Laptops", href: "/best-laptops-for-gaming", desc: "High refresh + GPU" },
        { label: "Laptops for Travel", href: "/best-laptops-for-travel", desc: "Light + long battery" },
        { label: "Laptops Under ₹50K", href: "/best-laptops-under-50000", desc: "Budget laptop picks" },
        { label: "Laptops Under ₹70K", href: "/best-laptops-under-70000", desc: "Best value mid-range" },
        { label: "Laptops Under ₹1L", href: "/best-laptops-under-100000", desc: "Premium thin & light" },
      ],
    };
  }

  // Default fallback
  return {
    heading: "Page not found",
    message: "This page doesn't exist. Here's everything TechCompare has to offer:",
    primary: { href: "/", label: "Go to Homepage" },
    suggestions: [
      { label: "Compare Smartphones", href: "/smartphones", desc: "Side-by-side phone comparison" },
      { label: "Compare Laptops", href: "/laptops", desc: "Side-by-side laptop comparison" },
      { label: "Compare AI Tools", href: "/ai-tools", desc: "ChatGPT vs Claude vs Gemini" },
      { label: "Blog", href: "/blog", desc: "Reviews, leaks & guides" },
      { label: "Best Camera Phones", href: "/best-phones-for-camera", desc: "Top camera picks 2025" },
      { label: "Gaming Laptops", href: "/best-laptops-for-gaming", desc: "Best gaming laptops India" },
    ],
  };
}

export default function NotFoundClient() {
  const pathname = usePathname();
  const { heading, message, primary, suggestions } = getSuggestions(pathname ?? "");

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 pb-24">
      {/* Hero */}
      <div className="text-center mb-12">
        <p className="text-9xl font-black text-indigo-100 dark:text-indigo-950/60 mb-2 select-none leading-none">404</p>
        <h1 className="text-2xl font-bold text-[var(--text)] mb-3">{heading}</h1>
        <p className="text-[var(--text-muted)] max-w-md mx-auto">{message}</p>
      </div>

      {/* Primary CTA */}
      <div className="flex justify-center mb-10">
        <Link
          href={primary.href}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/20 hover:scale-105"
        >
          {primary.label} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Dynamic suggestions */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
        <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex items-center gap-2">
          <Search className="w-4 h-4 text-[var(--text-muted)]" />
          <span className="text-sm font-semibold text-[var(--text)]">Suggested pages</span>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {suggestions.map(({ label, href, desc }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between px-5 py-3.5 hover:bg-[var(--bg-subtle)] transition-colors group"
            >
              <div>
                <p className="text-sm font-medium text-[var(--text)] group-hover:text-indigo-600 transition-colors">{label}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex flex-wrap gap-3 justify-center">
        {[
          { href: "/", icon: Home, label: "Home" },
          { href: "/smartphones", icon: Smartphone, label: "Smartphones" },
          { href: "/laptops", icon: Laptop, label: "Laptops" },
          { href: "/ai-tools", icon: Bot, label: "AI Tools" },
          { href: "/blog", icon: BookOpen, label: "Blog" },
        ].map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border)] text-sm text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all"
          >
            <Icon className="w-3.5 h-3.5" /> {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
