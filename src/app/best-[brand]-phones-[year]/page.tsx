import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { phones } from "@/data/phones";

const BASE = "https://techcompare.in";

const brandConfig: Record<string, { color: string; fullName: string }> = {
  apple: { color: "#1d1d1f", fullName: "Apple" },
  samsung: { color: "#1428a0", fullName: "Samsung" },
  google: { color: "#4285f4", fullName: "Google" },
  oneplus: { color: "#f5010c", fullName: "OnePlus" },
  xiaomi: { color: "#ff6900", fullName: "Xiaomi" },
  nothing: { color: "#101010", fullName: "Nothing" },
  motorola: { color: "#5c0fc7", fullName: "Motorola" },
  realme: { color: "#f5c518", fullName: "Realme" },
  iqoo: { color: "#1a56db", fullName: "iQOO" },
};

const validYears = ["2023", "2024", "2025"];

export async function generateStaticParams() {
  return Object.keys(brandConfig).flatMap((brand) =>
    validYears.map((year) => ({ brand, year }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string; year: string }> }): Promise<Metadata> {
  const { brand, year } = await params;
  const cfg = brandConfig[brand];
  if (!cfg) return { title: "Best Phones | TechCompare" };
  return {
    title: `Best ${cfg.fullName} Phones ${year} in India — All Models Ranked`,
    description: `Best ${cfg.fullName} smartphones launched in ${year} in India. Ranked by specs, camera, battery and value. Updated ${year}.`,
    alternates: { canonical: `${BASE}/best-${brand}-phones-${year}` },
  };
}

export default async function BrandYearPage({ params }: { params: Promise<{ brand: string; year: string }> }) {
  const { brand, year } = await params;
  const cfg = brandConfig[brand];

  if (!cfg || !validYears.includes(year)) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Page not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">Browse all phones →</Link>
      </div>
    );
  }

  const brandPhones = phones
    .filter((p) => p.brand.toLowerCase() === brand && p.launchDate.includes(year))
    .sort((a, b) => {
      const sa = Object.values(a.scores).reduce((x, y) => x + y, 0);
      const sb = Object.values(b.scores).reduce((x, y) => x + y, 0);
      return sb - sa;
    });

  // If no phones found for that year, show all brand phones
  const displayPhones = brandPhones.length > 0 ? brandPhones :
    phones.filter((p) => p.brand.toLowerCase() === brand)
      .sort((a, b) => Object.values(b.scores).reduce((x, y) => x + y, 0) - Object.values(a.scores).reduce((x, y) => x + y, 0));

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `Best ${cfg.fullName} Phones ${year} India`,
        "url": `${BASE}/best-${brand}-phones-${year}`,
        "numberOfItems": displayPhones.length,
        "itemListElement": displayPhones.map((p, i) => ({
          "@type": "ListItem", "position": i + 1,
          "name": `${p.brand} ${p.model}`, "url": `${BASE}/smartphones/${p.id}`,
        })),
      }} />

      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: `Best ${cfg.fullName} Phones ${year}` }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
          Best {cfg.fullName} Phones {year}
        </h1>
        <p className="text-[var(--text-muted)]">
          {displayPhones.length} phones · Ranked by TechCompare score · Updated May 2025
        </p>
        {brandPhones.length === 0 && (
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">Showing all {cfg.fullName} phones (no specific {year} launches in database yet)</p>
        )}
      </div>

      {/* Other year links */}
      <div className="flex gap-3 mb-10">
        {validYears.map((y) => (
          <Link key={y} href={`/best-${brand}-phones-${y}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${y === year ? "bg-indigo-600 border-indigo-600 text-white" : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)]"}`}>
            {y}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {displayPhones.map((phone, idx) => {
          const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          return (
            <Link key={phone.id} href={`/smartphones/${phone.id}`}
              className="flex gap-5 items-start p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
              <div className="text-2xl font-black w-8 shrink-0 text-center"
                style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                #{idx + 1}
              </div>
              <div className="w-16 h-20 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: cfg.color + "15" }}>
                <FallbackImage src={phone.image}
                  fallbackSrc={`https://placehold.co/50x68/${cfg.color.replace("#","")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                  alt={phone.model} width={50} height={68} className="object-contain h-16 w-auto" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-base font-bold text-[var(--text)]">{phone.model}</h2>
                    <p className="text-indigo-600 font-bold">₹{phone.price.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-[var(--text-muted)]">{phone.launchDate}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: cfg.color }}>{totalScore}</div>
                    {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                  </div>
                </div>
                <p className="text-xs text-indigo-600 font-medium mt-1 mb-2">{phone.bestFor}</p>
                <ul className="flex flex-wrap gap-2">
                  {phone.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-1 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-[var(--text)] mb-1">Compare {cfg.fullName} phones side by side</p>
          <p className="text-sm text-[var(--text-muted)]">See full spec comparison with any phone</p>
        </div>
        <Link href={`/smartphones/brand/${brand}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shrink-0">
          All {cfg.fullName} Phones <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
