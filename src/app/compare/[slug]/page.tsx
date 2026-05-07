import type { Metadata } from "next";
import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";
import { CheckCircle2, XCircle, ArrowLeft, Star } from "lucide-react";
import { phones, specLabels, popularComparisons, Phone } from "@/data/phones";

export async function generateStaticParams() {
  return popularComparisons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const comparison = popularComparisons.find((c) => c.slug === slug);
  if (!comparison) return { title: "Comparison | TechCompare" };
  return {
    title: `${comparison.label} — Full Spec Comparison`,
    description: `Compare ${comparison.label} side by side. See full specs, features, price, display, camera, battery & more to find which is best for you.`,
    openGraph: {
      title: `${comparison.label} | TechCompare`,
      description: `Detailed side-by-side comparison: ${comparison.label}`,
    },
  };
}

function formatValue(key: keyof Phone, value: unknown): string {
  if (key === "price") return `₹${Number(value).toLocaleString("en-IN")}`;
  if (key === "nfc") return value ? "Yes" : "No";
  return String(value);
}

function getBrandColor(brand: string): string {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = popularComparisons.find((c) => c.slug === slug);

  if (!comparison) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Comparison not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">Browse smartphones →</Link>
      </div>
    );
  }

  const comparedPhones = comparison.ids.map((id) => phones.find((p) => p.id === id)).filter(Boolean) as Phone[];
  const minPrice = Math.min(...comparedPhones.map((p) => p.price));
  const maxBattery = Math.max(...comparedPhones.map((p) => parseInt(p.battery)));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-8">
        <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/smartphones" className="hover:text-indigo-600 transition-colors">Smartphones</Link>
        <span>/</span>
        <span className="text-[var(--text)] font-medium">{comparison.label}</span>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
        {comparison.label}
      </h1>
      <p className="text-[var(--text-muted)] mb-10">
        Full spec comparison — display, chipset, camera, battery, charging & more
      </p>

      {/* Phone cards */}
      <div className={`grid gap-6 mb-10 ${comparedPhones.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
        {comparedPhones.map((phone) => {
          const bc = getBrandColor(phone.brand);
          return (
            <div key={phone.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden shadow-sm">
              <div className="relative h-56 flex items-center justify-center p-6" style={{ backgroundColor: bc + "15" }}>
                <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: bc }}>
                  {phone.brand}
                </div>
                <FallbackImage
                  src={phone.image}
                  fallbackSrc={`https://placehold.co/140x185/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.model.split(" ").slice(-1)[0])}`}
                  alt={`${phone.brand} ${phone.model}`}
                  width={140}
                  height={185}
                  className="object-contain h-44 w-auto drop-shadow-2xl"
                />
              </div>
              <div className="p-5">
                <p className="font-bold text-[var(--text)] text-xl">{phone.brand} {phone.model}</p>
                <p className="text-2xl font-bold text-indigo-600 mt-1">₹{phone.price.toLocaleString("en-IN")}</p>
                {phone.price === minPrice && (
                  <span className="inline-block mt-2 text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full">
                    Best Price
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Specs table */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8 shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)] text-lg">Full Specifications</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left px-6 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-40">Spec</th>
                {comparedPhones.map((phone) => (
                  <th key={phone.id} className="px-6 py-3 text-center text-sm font-bold text-[var(--text)]">
                    {phone.brand} {phone.model}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specLabels.map(({ key, label }, rowIdx) => (
                <tr key={key} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                  <td className="px-6 py-4 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap">{label}</td>
                  {comparedPhones.map((phone) => {
                    const val = formatValue(key, phone[key]);
                    const isLowest = key === "price" && phone.price === minPrice;
                    const isBestBattery = key === "battery" && parseInt(phone.battery) === maxBattery;
                    const isNFCyes = key === "nfc" && phone.nfc;
                    const isNFCno = key === "nfc" && !phone.nfc;
                    return (
                      <td
                        key={phone.id}
                        className={`px-6 py-4 text-center text-sm ${
                          isLowest || isBestBattery || isNFCyes
                            ? "text-[var(--green)] font-semibold"
                            : isNFCno
                            ? "text-[var(--red)]"
                            : "text-[var(--text)]"
                        }`}
                      >
                        {isNFCyes ? (
                          <span className="inline-flex items-center justify-center gap-1"><CheckCircle2 className="w-4 h-4" /> Yes</span>
                        ) : isNFCno ? (
                          <span className="inline-flex items-center justify-center gap-1"><XCircle className="w-4 h-4" /> No</span>
                        ) : val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Features */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-10 shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)] text-lg flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" /> Key Features & Highlights
          </h2>
        </div>
        <div className={`grid divide-x divide-[var(--border)] ${comparedPhones.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
          {comparedPhones.map((phone) => (
            <div key={phone.id} className="p-6">
              <p className="text-sm font-bold text-[var(--text)] mb-4">{phone.brand} {phone.model}</p>
              <ul className="space-y-2.5">
                {phone.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Other comparisons */}
      <div className="pt-6 border-t border-[var(--border)]">
        <h3 className="font-semibold text-[var(--text)] mb-4">More Smartphone Comparisons</h3>
        <div className="flex flex-wrap gap-3">
          {popularComparisons
            .filter((c) => c.slug !== slug)
            .map(({ slug: s, label }) => (
              <Link
                key={s}
                href={`/compare/${s}`}
                className="text-sm px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-indigo-300 hover:text-indigo-600 transition-all"
              >
                {label}
              </Link>
            ))}
        </div>
      </div>

      <div className="mt-8">
        <Link href="/smartphones" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Smartphone Comparison Tool
        </Link>
      </div>
    </div>
  );
}
