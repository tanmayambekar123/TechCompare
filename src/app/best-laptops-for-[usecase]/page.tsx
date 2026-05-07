import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { laptops, Laptop } from "@/data/laptops";

const usecaseConfig: Record<string, {
  label: string;
  desc: string;
  filter: (l: Laptop) => boolean;
  sortKey: keyof Laptop["scores"];
}> = {
  students: {
    label: "Students",
    desc: "Best laptops for students in India 2025 — lightweight, great battery, affordable",
    filter: (l) => l.price <= 120000,
    sortKey: "value",
  },
  gaming: {
    label: "Gaming",
    desc: "Best gaming laptops in India 2025 — high refresh displays, dedicated GPU",
    filter: (l) => l.scores.performance >= 8,
    sortKey: "performance",
  },
  "creative-professionals": {
    label: "Creative Professionals",
    desc: "Best laptops for designers, video editors & creators in India 2025",
    filter: (l) => l.scores.display >= 8 && l.scores.performance >= 8,
    sortKey: "display",
  },
  travel: {
    label: "Travel",
    desc: "Best ultralight laptops for travel in India 2025 — long battery, light weight",
    filter: (l) => l.scores.portability >= 8,
    sortKey: "portability",
  },
};

export async function generateStaticParams() {
  return Object.keys(usecaseConfig).map((usecase) => ({ usecase }));
}

export async function generateMetadata({ params }: { params: Promise<{ usecase: string }> }): Promise<Metadata> {
  const { usecase } = await params;
  const config = usecaseConfig[usecase];
  if (!config) return { title: "Best Laptops | TechCompare" };
  return {
    title: `Best Laptops for ${config.label} in India (2025)`,
    description: config.desc,
  };
}

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c",
    HP: "#0096d6", Lenovo: "#e2231a", Microsoft: "#00a4ef",
    Acer: "#83b81a", LG: "#a50034",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function BestLaptopsPage({ params }: { params: Promise<{ usecase: string }> }) {
  const { usecase } = await params;
  const config = usecaseConfig[usecase];

  if (!config) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Page not found</h1>
        <Link href="/laptops" className="text-indigo-600 hover:underline">Browse all laptops →</Link>
      </div>
    );
  }

  const filtered = laptops
    .filter(config.filter)
    .sort((a, b) => b.scores[config.sortKey] - a.scores[config.sortKey]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "Laptops", href: "/laptops" }, { label: `Best for ${config.label}` }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
          Best Laptops for {config.label}
        </h1>
        <p className="text-[var(--text-muted)]">Ranked by our TechCompare score — updated May 2025</p>
      </div>

      {/* Use case links */}
      <div className="flex gap-3 flex-wrap mb-10">
        {Object.entries(usecaseConfig).map(([uc, cfg]) => (
          <Link
            key={uc}
            href={`/best-laptops-for-${uc}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
              uc === usecase
                ? "bg-indigo-600 border-indigo-600 text-white"
                : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)]"
            }`}
          >
            {cfg.label}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((laptop, idx) => {
          const bc = getBrandColor(laptop.brand);
          const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
          return (
            <div key={laptop.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 flex gap-5 items-start hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
              <div className="text-2xl font-black w-8 shrink-0 text-center" style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                #{idx + 1}
              </div>

              <div className="w-24 h-16 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                <FallbackImage
                  src={laptop.image}
                  fallbackSrc={`https://placehold.co/80x50/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(laptop.brand)}`}
                  alt={laptop.model}
                  width={80}
                  height={50}
                  className="object-contain h-12 w-auto"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">{laptop.brand}</p>
                    <h2 className="text-lg font-bold text-[var(--text)]">{laptop.model}</h2>
                    <p className="text-indigo-600 font-bold text-lg">₹{laptop.price.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                      {totalScore}
                    </div>
                    {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                  </div>
                </div>

                <p className="text-xs text-indigo-600 font-medium mt-1 mb-3">Best for: {laptop.bestFor}</p>

                <ul className="flex flex-wrap gap-2">
                  {laptop.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-1 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <Link href={`/laptops/${laptop.id}`} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold text-center transition-all">
                  View Specs
                </Link>
                <Link href={`/laptops?compare=${laptop.id}`} className="px-4 py-2 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-semibold text-center transition-all">
                  Compare
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 text-center">
        <h3 className="font-bold text-[var(--text)] mb-2">Compare these laptops side by side</h3>
        <p className="text-[var(--text-muted)] text-sm mb-4">Use our comparison tool to see full specs head to head.</p>
        <Link href="/laptops" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          Open Comparison Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
