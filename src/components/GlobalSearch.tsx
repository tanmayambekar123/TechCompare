"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, Smartphone, Laptop, Bot, Cpu, Headphones, Tablet as TabletIcon } from "lucide-react";
import { phones } from "@/data/phones";
import { laptops } from "@/data/laptops";
import { aitools } from "@/data/aitools";
import { processors } from "@/data/processors";

interface Result {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  category: string;
  icon: React.ElementType;
  color: string;
}

function buildIndex(): Result[] {
  return [
    ...phones.map((p) => ({ id: p.id, title: `${p.brand} ${p.model}`, subtitle: `₹${p.price.toLocaleString("en-IN")} · Smartphone`, href: `/smartphones/${p.id}`, category: "Smartphone", icon: Smartphone, color: "#4f46e5" })),
    ...laptops.map((l) => ({ id: l.id, title: `${l.brand} ${l.model}`, subtitle: `₹${l.price.toLocaleString("en-IN")} · Laptop`, href: `/laptops/${l.id}`, category: "Laptop", icon: Laptop, color: "#0284c7" })),
    ...aitools.map((t) => ({ id: t.id, title: t.name, subtitle: `${t.company} · AI Tool`, href: `/ai-tools/${t.id}`, category: "AI Tool", icon: Bot, color: "#059669" })),
    ...processors.map((p) => ({ id: p.id, title: p.name, subtitle: `${p.brand} · ${p.category === "mobile" ? "Mobile SoC" : "Laptop CPU"} · ${p.year}`, href: `/processors/${p.id}`, category: "Processor", icon: Cpu, color: "#7c3aed" })),
  ];
}

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const index = useRef(buildIndex());

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setOpen(true); }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    const filtered = index.current.filter((r) =>
      r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)
    ).slice(0, 8);
    setResults(filtered);
  }, [query]);

  function handleSelect(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-indigo-400 transition-all text-sm group"
        aria-label="Search">
        <Search className="w-4 h-4" />
        <span className="hidden md:block text-xs">Search...</span>
        <kbd className="hidden md:block text-[10px] border border-[var(--border)] rounded px-1.5 py-0.5 bg-[var(--bg-card)] font-mono">⌘K</kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4" onClick={() => setOpen(false)}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-xl bg-[var(--bg-card)] rounded-2xl shadow-2xl border border-[var(--border)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search phones, laptops, AI tools, chips..."
            className="flex-1 bg-transparent text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none text-sm" />
          {query && <button onClick={() => setQuery("")}><X className="w-4 h-4 text-[var(--text-muted)] hover:text-[var(--text)]" /></button>}
          <kbd className="text-[10px] border border-[var(--border)] rounded px-1.5 py-0.5 bg-[var(--bg-subtle)] font-mono text-[var(--text-muted)]">Esc</kbd>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="max-h-96 overflow-y-auto">
            {results.map((r) => (
              <button key={r.id} onClick={() => handleSelect(r.href)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-subtle)] transition-colors text-left group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: r.color + "20" }}>
                  <r.icon className="w-4 h-4" style={{ color: r.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text)] truncate group-hover:text-indigo-600 transition-colors">{r.title}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate">{r.subtitle}</p>
                </div>
                <span className="text-[10px] text-[var(--text-muted)] shrink-0">{r.category}</span>
              </button>
            ))}
          </div>
        ) : query ? (
          <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
            No results for &ldquo;{query}&rdquo;
          </div>
        ) : (
          <div className="px-4 py-6">
            <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Quick links</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Compare Phones", href: "/smartphones", icon: Smartphone, color: "#4f46e5" },
                { label: "Compare Laptops", href: "/laptops", icon: Laptop, color: "#0284c7" },
                { label: "Compare AI Tools", href: "/ai-tools", icon: Bot, color: "#059669" },
                { label: "Compare Chips", href: "/processors", icon: Cpu, color: "#7c3aed" },
                { label: "Compare Tablets", href: "/tablets", icon: TabletIcon, color: "#db2777" },
                { label: "Compare Earphones", href: "/earphones", icon: Headphones, color: "#ea580c" },
              ].map(({ label, href, icon: Icon, color }) => (
                <button key={href} onClick={() => handleSelect(href)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all text-left">
                  <Icon className="w-4 h-4 shrink-0" style={{ color }} />
                  <span className="text-xs font-medium text-[var(--text)]">{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
