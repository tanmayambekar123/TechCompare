"use client";

import dynamic from "next/dynamic";
import ComparisonSkeleton from "@/components/ComparisonSkeleton";

const EarphoneCompareTool = dynamic(
  () => import("./EarphoneCompareTool"),
  { loading: () => <ComparisonSkeleton />, ssr: false }
);

export default function EarphoneLoader() {
  return <EarphoneCompareTool />;
}
