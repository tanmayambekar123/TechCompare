import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, Calendar, ArrowRight, Filter } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { phones } from "@/data/phones";
import AllPhonesClient from "./AllPhonesClient";

export const metadata: Metadata = {
  title: "All Smartphones — Browse by Brand & Launch Date",
  description: "Browse all smartphones by brand. Filter by company, see launch month/year, scores and compare side by side.",
};

export default function AllSmartphonesPage() {
  const brands = ["All", "Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Nothing", "Motorola", "Realme", "iQOO"];
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: "All Smartphones" }]} />
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-indigo-600" /> All Smartphones
          </h1>
          <p className="text-[var(--text-muted)]">{phones.length} phones across {brands.length - 1} brands — click any phone to see full details</p>
        </div>
        <Link href="/smartphones" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all">
          Compare Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <AllPhonesClient phones={phones} brands={brands} />
    </div>
  );
}
