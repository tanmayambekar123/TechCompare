import type { Metadata } from "next";
import LaptopLoader from "./LaptopLoader";

export const metadata: Metadata = {
  title: "Laptop Comparison — Compare Laptops Side by Side",
  description: "Compare the latest MacBooks, Dell XPS, ASUS ROG, HP Spectre & more side by side. Full specs, prices and scores in India 2025.",
  alternates: { canonical: "https://techcompare.in/laptops" },
};

export default function LaptopsPage() {
  return <LaptopLoader />;
}
