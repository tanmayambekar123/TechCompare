import type { Metadata } from "next";
import Link from "next/link";
import { Laptop, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { laptops } from "@/data/laptops";
import AllLaptopsClient from "./AllLaptopsClient";

export const metadata: Metadata = {
  title: "All Laptops — Browse by Brand & Launch Date",
  description: "Browse all laptops by brand. Filter by company, see launch month/year, scores and compare side by side.",
};

export default function AllLaptopsPage() {
  const brands = ["All", "Apple", "Dell", "ASUS", "HP", "Lenovo", "Microsoft", "Acer", "LG"];
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "Laptops", href: "/laptops" }, { label: "All Laptops" }]} />
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2 flex items-center gap-3">
            <Laptop className="w-8 h-8 text-indigo-600" /> All Laptops
          </h1>
          <p className="text-[var(--text-muted)]">{laptops.length} laptops across {brands.length - 1} brands — click any laptop to see full details</p>
        </div>
        <Link href="/laptops" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all">
          Compare Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <AllLaptopsClient laptops={laptops} brands={brands} />
    </div>
  );
}
