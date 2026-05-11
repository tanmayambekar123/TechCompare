import type { Metadata } from "next";
import EarphoneLoader from "./EarphoneLoader";

export const metadata: Metadata = {
  title: "Earphones Comparison — AirPods vs Galaxy Buds vs Sony WF",
  description: "Compare AirPods Pro 2 vs Samsung Galaxy Buds 3 Pro vs Sony WF-1000XM5 vs Nothing Ear 2 and more. ANC, battery, sound quality scores in India 2025.",
  alternates: { canonical: "https://techcompare.in/earphones" },
};

export default function EarphonesPage() {
  return <EarphoneLoader />;
}
