export type ProcessorCategory = "mobile" | "laptop" | "desktop" | "gpu-desktop" | "gpu-laptop";

export interface ProcessorBenchmarks {
  singleCore: number;  // relative score (raster / single-thread)
  multiCore: number;   // relative score (multi-thread / compute)
  gpu: number;         // relative gaming / render score
  aiOps?: number;      // TOPS
}

export interface Processor {
  id: string;
  name: string;
  brand: string;
  category: ProcessorCategory;
  generation: string;
  year: number;
  process: string;
  transistors?: string;
  cpuConfig: string;       // for GPUs: shader/CU count
  maxClockSpeed: string;   // for GPUs: boost clock
  gpuName: string;         // for CPUs: iGPU; for GPUs: architecture
  aiEngine: string;        // DLSS / FSR version for GPUs
  ramSupport: string;      // VRAM for GPUs
  tdp?: string;            // TDP / TGP
  vram?: string;           // dedicated VRAM (GPUs)
  usedIn: string[];
  benchmarks: ProcessorBenchmarks;
  overallScore: number;
  features: string[];
  color: string;
}
