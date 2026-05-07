"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Trophy } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import { Laptop } from "@/data/laptops";

function getBrandColor(brand: string): string {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c",
    HP: "#0096d6", Lenovo: "#e2231a", Microsoft: "#00a4ef",
    Acer: "#83b81a", LG: "#a50034",
  };
  return map[brand] ?? "#4f46e5";
}

export default function AllLaptopsClient({ laptops, brands }: { laptops: Laptop[]; brands: string[] }) {
  const [selectedBrand, setSelectedBrand] = useState("All");

  const filtered = selectedBrand === "All" ? laptops : laptops.filter((l) => l.brand === selectedBrand);

  const grouped: Record<string, Laptop[]> = {};
  filtered.forEach((l) => {
    if (!grouped[l.launchDate]) grouped[l.launchDate] = [];
    grouped[l.launchDate].push(l);
  });

  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const sortedGroups = Object.entries(grouped).sort(([a], [b]) => {
    const [aM, aY] = a.split(" ");
    const [bM, bY] = b.split(" ");
    if (bY !== aY) return Number(bY) - Number(aY);
    return months.indexOf(bM) - months.indexOf(aM);
  });

  return (
    <div>
      {/* Brand filter */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-sm font-medium text-[var(--text-muted)]">Filter by brand:</span>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer min-w-[160px]"
        >
          {brands.map((b) => (
            <option key={b} value={b}>{b === "All" ? `All Brands (${laptops.length})` : b}</option>
          ))}
        </select>
        {selectedBrand !== "All" && (
          <button onClick={() => setSelectedBrand("All")} className="text-xs text-indigo-600 hover:underline">Clear</button>
        )}
      </div>

      <div className="space-y-10">
        {sortedGroups.map(([date, groupLaptops]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-bold text-[var(--text)] uppercase tracking-wide">{date}</span>
              </div>
              <div className="flex-1 h-px bg-[var(--border)]" />
              <span className="text-xs text-[var(--text-muted)]">{groupLaptops.length} laptop{groupLaptops.length > 1 ? "s" : ""}</span>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {groupLaptops.map((laptop) => {
                const bc = getBrandColor(laptop.brand);
                const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
                return (
                  <Link
                    key={laptop.id}
                    href={`/laptops/${laptop.id}`}
                    className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-40 flex items-center justify-center p-5" style={{ backgroundColor: bc + "12" }}>
                      <div className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: bc }}>
                        {laptop.brand}
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-xs">
                        {totalScore}
                      </div>
                      <FallbackImage
                        src={laptop.image}
                        fallbackSrc={`https://placehold.co/180x110/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(laptop.brand)}`}
                        alt={`${laptop.brand} ${laptop.model}`}
                        width={180}
                        height={110}
                        className="object-contain h-28 w-auto drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-4">
                      <p className="font-bold text-[var(--text)] text-sm leading-tight mb-1">{laptop.model}</p>
                      <p className="text-indigo-600 font-bold text-base">₹{laptop.price.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1">
                        <Trophy className="w-3 h-3 text-amber-500" /> {laptop.bestFor}
                      </p>

                      <div className="mt-3 space-y-1">
                        {(["performance", "battery", "portability"] as const).map((k) => (
                          <div key={k} className="flex items-center gap-2">
                            <span className="text-[10px] text-[var(--text-muted)] w-16 capitalize">{k}</span>
                            <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                              <div className="h-full rounded-full bg-indigo-500" style={{ width: `${laptop.scores[k] * 10}%`, opacity: 0.8 }} />
                            </div>
                            <span className="text-[10px] text-[var(--text-muted)] w-4 text-right">{laptop.scores[k]}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 text-xs font-semibold text-indigo-600 group-hover:text-indigo-700 flex items-center gap-1 transition-colors">
                        View details & specs →
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
