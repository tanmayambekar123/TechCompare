import type { Metadata } from "next";
import SmartphoneLoader from "./SmartphoneLoader";

export const metadata: Metadata = {
  title: "Smartphone Comparison — Compare Phones Side by Side",
  description: "Compare the latest iPhones, Samsung Galaxy, Google Pixel, OnePlus & more side by side. Full specs, prices, camera scores and features in India 2025.",
  alternates: { canonical: "https://techcompare.in/smartphones" },
};

export default function SmartphonesPage() {
  return <SmartphoneLoader />;
}
