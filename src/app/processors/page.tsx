import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, ArrowRight, Zap, Laptop } from "lucide-react";
import { mobileProcessors, laptopProcessors } from "@/data/processors";

export const metadata: Metadata = {
  title: "Processor Comparison — Compare Mobile SoCs & Laptop CPUs",
  description: "Compare Snapdragon 8 Elite vs Apple A18 Pro vs Dimensity 9400 vs Tensor G4. Laptop: M4 vs Intel Core Ultra vs Ryzen 9. Benchmarks, specs & which phones use each chip.",
  alternates: { canonical: "https://techcompare.in/processors" },
};

const categories = [
  {
    href: "/processors/mobile",
    icon: Zap,
    title: "Mobile Processors",
    desc: "Snapdragon 8 Elite · Apple A18 Pro · Dimensity 9400 · Tensor G4 · Exynos",
    count: `${mobileProcessors.length} chips`,
    color: "from-violet-500 to-indigo-600",
    bg: "bg-violet-50 dark:bg-violet-950/20",
    border: "border-violet-200 dark:border-violet-800/40",
    iconBg: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600",
  },
  {
    href: "/processors/laptop",
    icon: Laptop,
    title: "Laptop Processors",
    desc: "Apple M4 · Intel Core Ultra · AMD Ryzen 9 · Snapdragon X Elite",
    count: `${laptopProcessors.length} chips`,
    color: "from-sky-500 to-blue-600",
    bg: "bg-sky-50 dark:bg-sky-950/20",
    border: "border-sky-200 dark:border-sky-800/40",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconColor: "text-sky-600",
  },
];

const topMobile = mobileProcessors.sort((a, b) => b.overallScore - a.overallScore).slice(0, 4);
const topLaptop = laptopProcessors.sort((a, b) => b.overallScore - a.overallScore).slice(0, 4);

export default function ProcessorsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3 flex items-center gap-3">
          <Cpu className="w-8 h-8 text-indigo-600" /> Processor Comparison
        </h1>
        <p className="text-[var(--text-muted)] max-w-2xl">
          Compare mobile SoCs and laptop CPUs side by side — benchmarks, specs, which devices use each chip, and generation-over-generation improvements.
        </p>
      </div>

      {/* Category cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {categories.map(({ href, icon: Icon, title, desc, count, bg, border, iconBg, iconColor, color }) => (
          <Link key={href} href={href}
            className={`group rounded-2xl border p-7 ${bg} ${border} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
            <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-4`}>
              <Icon className={`w-6 h-6 ${iconColor}`} />
            </div>
            <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">{count}</p>
            <h2 className="text-xl font-bold text-[var(--text)] mb-2">{title}</h2>
            <p className="text-sm text-[var(--text-muted)] mb-5">{desc}</p>
            <div className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent group-hover:gap-3 transition-all`}>
              Compare Chips <ArrowRight className={`w-4 h-4 ${iconColor}`} />
            </div>
          </Link>
        ))}
      </div>

      {/* Top mobile chips */}
      <section className="mb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[var(--text)]">Top Mobile Processors 2024–25</h2>
          <Link href="/processors/mobile" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">Compare all <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topMobile.map((p, idx) => (
            <Link key={p.id} href={`/processors/${p.id}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[var(--text-muted)]">#{idx + 1}</span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm"
                  style={{ backgroundColor: p.color }}>
                  {p.overallScore}
                </div>
              </div>
              <p className="text-xs text-[var(--text-muted)] mb-0.5">{p.brand}</p>
              <p className="font-bold text-[var(--text)] text-sm mb-1">{p.name}</p>
              <p className="text-xs text-[var(--text-muted)] mb-2">{p.process} · {p.year}</p>
              <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${p.overallScore}%`, backgroundColor: p.color }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top laptop chips */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[var(--text)]">Top Laptop Processors 2024–25</h2>
          <Link href="/processors/laptop" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">Compare all <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topLaptop.map((p, idx) => (
            <Link key={p.id} href={`/processors/${p.id}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[var(--text-muted)]">#{idx + 1}</span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm"
                  style={{ backgroundColor: p.color }}>
                  {p.overallScore}
                </div>
              </div>
              <p className="text-xs text-[var(--text-muted)] mb-0.5">{p.brand}</p>
              <p className="font-bold text-[var(--text)] text-sm mb-1">{p.name}</p>
              <p className="text-xs text-[var(--text-muted)] mb-2">{p.process} · {p.year}</p>
              <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${p.overallScore}%`, backgroundColor: p.color }} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
