"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";

export interface SearchOption {
  id: string;
  label: string;
  subLabel?: string;
  group?: string;
}

interface SearchableSelectProps {
  options: SearchOption[];
  value: string | null;
  onChange: (id: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Search...",
  disabled = false,
}: SearchableSelectProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = options.find((o) => o.id === value) ?? null;

  const filtered = query.trim()
    ? options.filter(
        (o) =>
          o.label.toLowerCase().includes(query.toLowerCase()) ||
          o.subLabel?.toLowerCase().includes(query.toLowerCase()) ||
          o.group?.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleSelect(id: string) {
    onChange(id);
    setOpen(false);
    setQuery("");
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange(null);
    setQuery("");
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <div
        className={`flex items-center gap-2 w-full bg-[var(--bg-subtle)] border rounded-xl px-3 py-2.5 text-sm transition-all cursor-pointer ${
          open
            ? "border-indigo-500 ring-2 ring-indigo-500/20"
            : "border-[var(--border)] hover:border-indigo-400"
        } ${disabled ? "opacity-40 pointer-events-none" : ""}`}
        onClick={() => {
          setOpen(true);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
      >
        <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        {open ? (
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent outline-none text-[var(--text)] placeholder:text-[var(--text-muted)]"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={`flex-1 truncate ${selected ? "text-[var(--text)]" : "text-[var(--text-muted)]"}`}>
            {selected ? selected.label : placeholder}
          </span>
        )}
        {selected && !open && (
          <button onClick={handleClear} className="text-[var(--text-muted)] hover:text-[var(--text)]">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div className="absolute z-50 top-full mt-1 w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-xl shadow-xl overflow-hidden max-h-64 overflow-y-auto">
          {filtered.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-[var(--bg-subtle)] transition-colors ${
                opt.id === value ? "bg-indigo-50 dark:bg-indigo-950/30" : ""
              }`}
            >
              <div>
                <p className="text-sm font-medium text-[var(--text)]">{opt.label}</p>
                {opt.subLabel && <p className="text-xs text-[var(--text-muted)]">{opt.subLabel}</p>}
              </div>
              {opt.group && (
                <span className="text-xs text-[var(--text-muted)] shrink-0 ml-2">{opt.group}</span>
              )}
            </button>
          ))}
        </div>
      )}

      {open && filtered.length === 0 && (
        <div className="absolute z-50 top-full mt-1 w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-xl shadow-xl p-4 text-center text-sm text-[var(--text-muted)]">
          No results for &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
