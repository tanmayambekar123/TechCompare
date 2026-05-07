import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { phones, Phone } from "@/data/phones";

const BASE = "https://techcompare.in";

type UseConfig = {
  label: string;
  title: string;
  desc: string;
  filter?: (p: Phone) => boolean;
  sort: (a: Phone, b: Phone) => number;
};

const useConfig: Record<string, UseConfig> = {
  camera: {
    label: "Camera",
    title: "Best Camera Smartphones in India (2025)",
    desc: "Best smartphones for photography in India 2025. Ranked by camera score — from flagship shooters to value picks.",
    sort: (a, b) => b.scores.camera - a.scores.camera,
  },
  "battery-life": {
    label: "Battery Life",
    title: "Best Battery Life Smartphones in India (2025)",
    desc: "Best smartphones with the longest battery life in India 2025. Ranked by battery capacity and battery score.",
    sort: (a, b) => b.scores.battery - a.scores.battery || parseInt(b.battery) - parseInt(a.battery),
  },
  gaming: {
    label: "Gaming",
    title: "Best Gaming Smartphones in India (2025)",
    desc: "Best smartphones for gaming in India 2025. Ranked by performance, display refresh rate and battery.",
    sort: (a, b) => b.scores.performance - a.scores.performance || b.scores.battery - a.scores.battery,
  },
  students: {
    label: "Students",
    title: "Best Smartphones for Students in India (2025)",
    desc: "Best value smartphones for students in India 2025 — balanced performance, battery & price.",
    filter: (p) => p.price <= 30000,
    sort: (a, b) => b.scores.value - a.scores.value,
  },
};

export async function generateStaticParams() {
  return Object.keys(useConfig).map((use) => ({ use }));
}

export async function generateMetadata({ params }: { params: Promise<{ use: string }> }): Promise<Metadata> {
  const { use } = await params;
  const config = useConfig[use];
  if (!config) return { title: "Best Phones | TechCompare" };
  return {
    title: config.title,
    description: config.desc,
    alternates: { canonical: `${BASE}/best-phones-for-${use}` },
  };
}

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function BestPhonesForPage({ params }: { params: Promise<{ use: string }> }) {
  const { use } = await params;
  const config = useConfig[use];

  if (!config) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Page not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">Browse all phones →</Link>
      </div>
    );
  }

  const filtered = (config.filter ? phones.filter(config.filter) : phones).sort(config.sort);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": config.title,
        "description": config.desc,
        "url": `${BASE}/best-phones-for-${use}`,
        "numberOfItems": filtered.length,
        "itemListElement": filtered.slice(0, 10).map((p, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": `${p.brand} ${p.model}`,
          "url": `${BASE}/smartphones/${p.id}`,
        })),
      }} />

      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: `Best for ${config.label}` }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">{config.title}</h1>
        <p className="text-[var(--text-muted)]">Ranked by TechCompare score — updated May 2025</p>
      </div>

      {/* Use-case nav */}
      <div className="flex gap-3 flex-wrap mb-10">
        {Object.entries(useConfig).map(([u, cfg]) => (
          <Link key={u} href={`/best-phones-for-${u}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${u === use ? "bg-indigo-600 border-indigo-600 text-white" : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)]"}`}>
            {cfg.label}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((phone, idx) => {
          const bc = getBrandColor(phone.brand);
          const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          const useScore = use === "camera" ? phone.scores.camera
            : use === "battery-life" ? phone.scores.battery
            : use === "gaming" ? phone.scores.performance
            : phone.scores.value;
          const useLabel = use === "camera" ? "Camera" : use === "battery-life" ? "Battery" : use === "gaming" ? "Performance" : "Value";
          return (
            <Link key={phone.id} href={`/smartphones/${phone.id}`}
              className="flex gap-5 items-start p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
              <div className="text-2xl font-black w-8 shrink-0 text-center"
                style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                #{idx + 1}
              </div>
              <div className="w-20 h-24 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                <FallbackImage src={phone.image}
                  fallbackSrc={`https://placehold.co/60x80/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                  alt={phone.model} width={60} height={80} className="object-contain h-20 w-auto" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">{phone.brand}</p>
                    <h2 className="text-lg font-bold text-[var(--text)]">{phone.model}</h2>
                    <p className="text-indigo-600 font-bold">₹{phone.price.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{useScore}/10</div>
                      <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{useLabel}</p>
                    </div>
                    {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                  </div>
                </div>
                <p className="text-xs text-indigo-600 font-medium mt-1 mb-2">Best for: {phone.bestFor}</p>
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

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 text-center">
        <h3 className="font-bold text-[var(--text)] mb-2">Compare these phones side by side</h3>
        <p className="text-sm text-[var(--text-muted)] mb-4">Use our tool to compare up to 4 phones at once</p>
        <Link href="/smartphones" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          Open Comparison Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
