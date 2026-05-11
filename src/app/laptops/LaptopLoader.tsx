"use client";

import dynamic from "next/dynamic";
import ComparisonSkeleton from "@/components/ComparisonSkeleton";

const LaptopCompareTool = dynamic(
  () => import("./LaptopCompareTool"),
  { loading: () => <ComparisonSkeleton />, ssr: false }
);

export default function LaptopLoader() {
  return <LaptopCompareTool />;
}
