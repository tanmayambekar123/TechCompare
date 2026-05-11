"use client";

import dynamic from "next/dynamic";
import ComparisonSkeleton from "@/components/ComparisonSkeleton";

const SmartphoneCompareTool = dynamic(
  () => import("./SmartphoneCompareTool"),
  { loading: () => <ComparisonSkeleton />, ssr: false }
);

export default function SmartphoneLoader() {
  return <SmartphoneCompareTool />;
}
