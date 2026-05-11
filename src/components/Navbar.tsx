"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sun, Moon, Zap, Smartphone, Laptop, Bot, Cpu, Headphones, Tablet, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import GlobalSearch from "./GlobalSearch";

const mainLinks = [
  { href: "/smartphones", label: "Phones", icon: Smartphone },
  { href: "/laptops", label: "Laptops", icon: Laptop },
  { href: "/ai-tools", label: "AI Tools", icon: Bot },
  { href: "/processors/mobile", label: "CPU", icon: Cpu },
  { href: "/processors/laptop", label: "GPU", icon: Cpu },
];

const moreLinks = [
  { href: "/tablets", label: "Tablets", icon: Tablet },
  { href: "/earphones", label: "Earphones", icon: Headphones },
  { href: "/processors", label: "All Processors", icon: Cpu },
  { href: "/blog", label: "Blog", icon: null },
];

const mobileAllLinks = [
  { href: "/smartphones", label: "Phones", icon: Smartphone },
  { href: "/laptops", label: "Laptops", icon: Laptop },
  { href: "/ai-tools", label: "AI", icon: Bot },
  { href: "/processors/mobile", label: "CPU", icon: Cpu },
  { href: "/processors/laptop", label: "GPU", icon: Cpu },
  { href: "/tablets", label: "Tablets", icon: Tablet },
  { href: "/earphones", label: "Audio", icon: Headphones },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg-card)]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </span>
          <span className="text-[var(--text)] hidden sm:block">
            Tech<span className="text-indigo-600">Compare</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {mainLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  active ? "bg-indigo-600 text-white" : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                }`}>
                <Icon className="w-4 h-4" />{label}
              </Link>
            );
          })}

          {/* More dropdown */}
          <div className="relative">
            <button onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all">
              More <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
                <div className="absolute right-0 top-full mt-1 w-44 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl shadow-xl overflow-hidden z-50">
                  {moreLinks.map(({ href, label, icon: Icon }) => (
                    <Link key={href} href={href} onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-colors">
                      {Icon && <Icon className="w-4 h-4" />}
                      {label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <GlobalSearch />
          <button onClick={toggle} aria-label="Toggle theme"
            className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all shrink-0">
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex border-t border-[var(--border)] overflow-x-auto">
        {mobileAllLinks.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={`flex-1 min-w-fit flex flex-col items-center gap-0.5 py-2 px-2 text-[10px] font-medium transition-all ${active ? "text-indigo-600" : "text-[var(--text-muted)]"}`}>
              <Icon className="w-4 h-4" />{label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
