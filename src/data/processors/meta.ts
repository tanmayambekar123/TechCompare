import type { Processor } from "./types";

export const processorSpecLabels: { key: keyof Processor; label: string }[] = [
  { key: "process", label: "Process Node" },
  { key: "cpuConfig", label: "CPU Cores" },
  { key: "maxClockSpeed", label: "Max Clock Speed" },
  { key: "gpuName", label: "GPU" },
  { key: "aiEngine", label: "AI Engine" },
  { key: "ramSupport", label: "RAM Support" },
  { key: "year", label: "Launch Year" },
];
