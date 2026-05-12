import type { Processor } from "./types";
import { mobileProcessors } from "./mobile";
import { laptopProcessors } from "./laptop";
import { desktopProcessors } from "./desktop";
import { desktopGPUs } from "./gpu-desktop";
import { laptopGPUs } from "./gpu-laptop";

export const processors: Processor[] = [
  ...mobileProcessors,
  ...laptopProcessors,
  ...desktopProcessors,
  ...desktopGPUs,
  ...laptopGPUs,
];

export { mobileProcessors } from "./mobile";
export { laptopProcessors } from "./laptop";
export { desktopProcessors } from "./desktop";
export { desktopGPUs } from "./gpu-desktop";
export { laptopGPUs } from "./gpu-laptop";
export * from "./types";
export * from "./meta";
