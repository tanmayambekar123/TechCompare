"use client";

import dynamic from "next/dynamic";
import ComparisonSkeleton from "@/components/ComparisonSkeleton";

const AICompareTool = dynamic(
  () => import("./AICompareTool"),
  { loading: () => <ComparisonSkeleton />, ssr: false }
);

export default function AILoader() {
  return <AICompareTool />;
}
