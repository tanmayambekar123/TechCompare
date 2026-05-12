import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Trophy } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import type { Phone } from "@/data/phones/types";

const brandImports: Record<string, () => Promise<{ default?: Phone[]; [k: string]: unknown }>> = {
  apple: () => import("@/data/phones/apple").then((m) => ({ applePhones: m.applePhones })),
  samsung: () => import("@/data/phones/samsung").then((m) => ({ samsungPhones: m.samsungPhones })),
  google: () => import("@/data/phones/google").then((m) => ({ googlePhones: m.googlePhones })),
  oneplus: () => import("@/data/phones/oneplus").then((m) => ({ oneplusPhones: m.oneplusPhones })),
  xiaomi: () => import("@/data/phones/xiaomi").then((m) => ({ xiaomiPhones: m.xiaomiPhones })),
  nothing: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  motorola: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  realme: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  iqoo: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  vivo: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  oppo: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  infinix: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  tecno: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
  nokia: () => import("@/data/phones/others").then((m) => ({ othersPhones: m.othersPhones })),
};

async function getPhonesForBrand(brandKey: string, brandName: string): Promise<Phone[]> {
  const importer = brandImports[brandKey];
  if (!importer) return [];
  const mod = await importer();
  const arr = Object.values(mod).find(Array.isArray) as Phone[] | undefined;
  return (arr ?? []).filter((p) => p.brand === brandName);
}

const brandConfig: Record<string, { color: string; desc: string }> = {
  Apple: { color: "#1d1d1f", desc: "All Apple iPhone models — compare specs, prices and features of every iPhone available in India." },
  Samsung: { color: "#1428a0", desc: "All Samsung Galaxy smartphones — from budget A-series to flagship S-series with S Pen." },
  Google: { color: "#4285f4", desc: "All Google Pixel phones — pure Android, 7 years updates and the best computational photography." },
  OnePlus: { color: "#f5010c", desc: "All OnePlus phones — flagship specs at competitive prices with 100W fast charging." },
  Xiaomi: { color: "#ff6900", desc: "All Xiaomi & Redmi phones — from Redmi budget phones to Xiaomi flagship Leica cameras." },
  Nothing: { color: "#101010", desc: "All Nothing phones — unique Glyph Interface, clean OS and transparent design." },
  Motorola: { color: "#5c0fc7", desc: "All Motorola phones — near-stock Android, IP68 water resistance and fast charging." },
  Realme: { color: "#f5c518", desc: "All Realme phones — 120W charging, periscope cameras and AMOLED displays at every price." },
  iQOO: { color: "#1a56db", desc: "All iQOO phones — gaming-focused with Snapdragon flagship chips and 120W charging." },
  Vivo: { color: "#415FFF", desc: "All Vivo phones — Zeiss cameras, ultra-slim designs and fast charging from X-series to Y-series." },
  Oppo: { color: "#1E6834", desc: "All Oppo phones — Hasselblad cameras, Find X flagship to Reno mid-range and F-series." },
  Infinix: { color: "#FF4500", desc: "All Infinix phones — budget-friendly feature-packed phones with AMOLED displays and big batteries." },
  Tecno: { color: "#00A878", desc: "All Tecno phones — affordable smartphones with good cameras and long battery life." },
  Nokia: { color: "#124191", desc: "All Nokia phones — pure Android, guaranteed OS updates and durable reliable builds." },
};

const brandList = Object.keys(brandConfig);

export async function generateStaticParams() {
  return brandList.map((brand) => ({ brand: brand.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const brandName = brandList.find((b) => b.toLowerCase() === brand) ?? brand;
  const config = brandConfig[brandName];
  return {
    title: `Best ${brandName} Smartphones in India 2025 — All Models`,
    description: config?.desc ?? `All ${brandName} smartphones available in India 2025. Compare specs, prices and features.`,
    alternates: { canonical: `https://techcompare.in/smartphones/brand/${brand}` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const brandName = brandList.find((b) => b.toLowerCase() === brand);

  if (!brandName) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Brand not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">Browse all phones →</Link>
      </div>
    );
  }

  const brandPhones = (await getPhonesForBrand(brand, brandName)).sort((a, b) => b.price - a.price);
  const config = brandConfig[brandName];
  const topScore = Math.max(...brandPhones.map((p) => Math.round(Object.values(p.scores).reduce((a, b) => a + b, 0) / 5)));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `Best ${brandName} Smartphones India 2025`,
        "url": `https://techcompare.in/smartphones/brand/${brand}`,
        "numberOfItems": brandPhones.length,
        "itemListElement": brandPhones.map((p, i) => ({
          "@type": "ListItem", "position": i + 1,
          "name": `${p.brand} ${p.model}`, "url": `https://techcompare.in/smartphones/${p.id}`,
        })),
      }} />

      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: `All ${brandName} Phones` }]} />

      {/* Brand header */}
      <div className="rounded-2xl p-8 mb-10 text-white" style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}cc)` }}>
        <p className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-2">{brandPhones.length} phones in India</p>
        <h1 className="text-3xl md:text-4xl font-black mb-3">All {brandName} Smartphones 2025</h1>
        <p className="text-white/80 max-w-2xl">{config.desc}</p>
      </div>

      {/* All phones grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {brandPhones.map((phone) => {
          const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          return (
            <Link key={phone.id} href={`/smartphones/${phone.id}`}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-48 flex items-center justify-center p-6" style={{ backgroundColor: config.color + "12" }}>
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                {totalScore === topScore && <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">Top Rated</div>}
                <FallbackImage src={phone.image}
                  fallbackSrc={`https://placehold.co/100x140/${config.color.replace("#","")}/ffffff?text=${encodeURIComponent(phone.model.split(" ").slice(-1)[0])}`}
                  alt={`${phone.brand} ${phone.model}`} width={100} height={140}
                  className="object-contain h-40 w-auto drop-shadow-xl group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <p className="font-bold text-[var(--text)] text-base mb-1">{phone.model}</p>
                <p className="text-indigo-600 font-bold text-lg">₹{phone.price.toLocaleString("en-IN")}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1"><Calendar className="w-3 h-3" />{phone.launchDate}</p>
                <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-0.5"><Trophy className="w-3 h-3 text-amber-500" />{phone.bestFor}</p>
                <div className="mt-3 space-y-1">
                  {(["camera", "battery", "performance"] as const).map((k) => (
                    <div key={k} className="flex items-center gap-2">
                      <span className="text-[10px] text-[var(--text-muted)] w-16 capitalize">{k}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${phone.scores[k] * 10}%`, backgroundColor: config.color, opacity: 0.7 }} />
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)] w-4 text-right">{phone.scores[k]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Other brands */}
      <div className="pt-8 border-t border-[var(--border)]">
        <h3 className="font-semibold text-[var(--text)] mb-4">Browse Other Brands</h3>
        <div className="flex flex-wrap gap-3">
          {brandList.filter((b) => b !== brandName).map((b) => (
            <Link key={b} href={`/smartphones/brand/${b.toLowerCase()}`}
              className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-sm text-[var(--text-muted)] hover:border-indigo-300 hover:text-indigo-600 transition-all">
              {b}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Link href="/smartphones" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
          Compare phones side by side <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
