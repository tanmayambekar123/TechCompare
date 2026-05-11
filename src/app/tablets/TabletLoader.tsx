"use client";

import dynamic from "next/dynamic";
import ComparisonSkeleton from "@/components/ComparisonSkeleton";

const TabletCompareTool = dynamic(
  () => import("./TabletCompareTool"),
  { loading: () => <ComparisonSkeleton />, ssr: false }
);

export default function TabletLoader() {
  return <TabletCompareTool />;
}
