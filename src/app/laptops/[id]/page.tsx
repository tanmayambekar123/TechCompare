import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Star, ArrowLeft, Trophy, Calendar, ShoppingCart, ExternalLink } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { laptops, laptopSpecLabels } from "@/data/laptops";

const BASE = "https://techcompare.in";

export async function generateStaticParams() {
  return laptops.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const laptop = laptops.find((l) => l.id === id);
  if (!laptop) return { title: "Laptop | TechCompare" };
  const title = `${laptop.brand} ${laptop.model} Full Specs & Price in India`;
  const description = `${laptop.brand} ${laptop.model}: ${laptop.cpu}, ${laptop.ram} RAM, ${laptop.display}, ${laptop.battery}. Price ₹${laptop.price.toLocaleString("en-IN")} in India. Launched ${laptop.launchDate}.`;
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/laptops/${laptop.id}` },
    openGraph: {
      title,
      description,
      images: [{ url: `https://placehold.co/800x500/4f46e5/ffffff?text=${encodeURIComponent(laptop.model)}`, width: 800, height: 500 }],
    },
  };
}

const scoreLabels: { key: keyof typeof laptops[0]["scores"]; label: string }[] = [
  { key: "display", label: "Display" },
  { key: "performance", label: "Performance" },
  { key: "battery", label: "Battery" },
  { key: "portability", label: "Portability" },
  { key: "value", label: "Value" },
];

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c",
    HP: "#0096d6", Lenovo: "#e2231a", Microsoft: "#00a4ef",
    Acer: "#83b81a", LG: "#a50034",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function LaptopDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const laptop = laptops.find((l) => l.id === id);

  if (!laptop) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Laptop not found</h1>
        <Link href="/laptops" className="text-indigo-600 hover:underline">← Back to Laptops</Link>
      </div>
    );
  }

  const bc = getBrandColor(laptop.brand);
  const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
  const similarLaptops = laptops.filter((l) => l.id !== laptop.id && l.brand === laptop.brand).slice(0, 2);
  const compareLink = `/laptops?compare=${laptop.id},${laptops.filter((l) => l.id !== laptop.id)[0]?.id ?? ""}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${laptop.brand} ${laptop.model}`,
        "description": `${laptop.brand} ${laptop.model}: ${laptop.cpu}, ${laptop.ram} RAM, ${laptop.battery}`,
        "brand": { "@type": "Brand", "name": laptop.brand },
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": laptop.price,
          "availability": "https://schema.org/InStock",
          "url": `${BASE}/laptops/${laptop.id}`
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5 * 10) / 10,
          "bestRating": 10,
          "ratingCount": 1
        }
      }} />
      <Breadcrumbs crumbs={[{ label: "Laptops", href: "/laptops" }, { label: `${laptop.brand} ${laptop.model}` }]} />

      <div className="grid lg:grid-cols-[340px_1fr] gap-10 mb-12">
        <div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-4">
            <div className="h-56 flex items-center justify-center p-8" style={{ backgroundColor: bc + "12" }}>
              <FallbackImage
                src={laptop.image}
                fallbackSrc={`https://placehold.co/260x160/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(laptop.model.slice(0, 12))}`}
                alt={`${laptop.brand} ${laptop.model}`}
                width={260}
                height={160}
                className="object-contain h-40 w-auto drop-shadow-xl"
              priority
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">{laptop.brand}</p>
              <p className="text-xl font-bold text-[var(--text)] mb-2">{laptop.model}</p>
              <p className="text-3xl font-black text-indigo-600">₹{laptop.price.toLocaleString("en-IN")}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[var(--text)]">TechCompare Score</h3>
              <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-lg">
                {totalScore}
              </div>
            </div>
            <div className="space-y-3">
              {scoreLabels.map(({ key, label }) => (
                <div key={key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--text-muted)]">{label}</span>
                    <span className="font-semibold text-[var(--text)]">{laptop.scores[key]}/10</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${laptop.scores[key] * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-center text-[var(--text-muted)] mb-4">
            <Trophy className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
            Best for: <span className="font-semibold text-[var(--text)]">{laptop.bestFor}</span>
          </p>

          <Link href={compareLink} className="block w-full text-center px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
            Compare with Another Laptop
          </Link>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[var(--text)] mb-1">{laptop.brand} {laptop.model}</h1>
          <p className="text-[var(--text-muted)] mb-8">{laptop.os} · {laptop.weight}</p>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h2 className="font-semibold text-[var(--text)]">Full Specifications</h2>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {laptopSpecLabels.map(({ key, label }) => (
                <div key={key} className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                  <span className="text-sm text-[var(--text-muted)] w-36 shrink-0">{label}</span>
                  <span className="text-sm font-medium text-[var(--text)]">
                    {key === "price" ? `₹${laptop.price.toLocaleString("en-IN")}` : String(laptop[key])}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h2 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-amber-500" /> Key Features
            </h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {laptop.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {similarLaptops.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-[var(--text)] mb-5">More from {laptop.brand}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {similarLaptops.map((l) => (
              <Link key={l.id} href={`/laptops/${l.id}`} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 hover:shadow-md transition-all">
                <FallbackImage
                  src={l.image}
                  fallbackSrc={`https://placehold.co/80x50/${getBrandColor(l.brand).replace("#", "")}/ffffff?text=${encodeURIComponent(l.brand)}`}
                  alt={l.model}
                  width={80}
                  height={50}
                  className="object-contain h-12 w-auto"
                />
                <div>
                  <p className="font-semibold text-[var(--text)]">{l.model}</p>
                  <p className="text-indigo-600 font-bold">₹{l.price.toLocaleString("en-IN")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Launch date + Where to Buy */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <h3 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-indigo-500" /> Launch Date
          </h3>
          <p className="text-2xl font-bold text-[var(--text)]">{laptop.launchDate}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Official India availability</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <h3 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-4">
            <ShoppingCart className="w-4 h-4 text-indigo-500" /> Where to Buy
          </h3>
          <div className="flex flex-col gap-2">
            {laptop.buyLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group">
                <span className="text-sm font-medium text-[var(--text)]">{link.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-indigo-600 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4 flex-wrap">
        <Link href="/laptops" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Compare Laptops
        </Link>
        <Link href="/laptops/all" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> All Laptops
        </Link>
      </div>
    </div>
  );
}
