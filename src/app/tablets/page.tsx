import type { Metadata } from "next";
import TabletLoader from "./TabletLoader";

export const metadata: Metadata = {
  title: "Tablet Comparison — iPad vs Samsung Tab vs Android Tablets",
  description: "Compare iPad Pro M4 vs Samsung Galaxy Tab S10 Ultra vs OnePlus Pad 2 and more. Full specs, prices and scores in India 2025.",
  alternates: { canonical: "https://techcompare.in/tablets" },
};

export default function TabletsPage() {
  return <TabletLoader />;
}
