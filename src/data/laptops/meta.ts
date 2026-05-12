import type { Laptop } from "./types";

export const laptopSpecLabels: { key: keyof Laptop; label: string }[] = [
  { key: "price", label: "Price (INR)" },
  { key: "display", label: "Display" },
  { key: "cpu", label: "Processor" },
  { key: "gpu", label: "Graphics" },
  { key: "ram", label: "RAM" },
  { key: "storage", label: "Storage" },
  { key: "battery", label: "Battery" },
  { key: "weight", label: "Weight" },
  { key: "os", label: "Operating System" },
  { key: "ports", label: "Ports" },
  { key: "launchDate", label: "Launch Date" },
];

export const laptopSpecGroups = [
  { label: "Overview", keys: ["price", "launchDate", "os", "weight"] as (keyof Laptop)[] },
  { label: "Display", keys: ["display"] as (keyof Laptop)[] },
  { label: "Performance", keys: ["cpu", "gpu", "ram", "storage"] as (keyof Laptop)[] },
  { label: "Battery", keys: ["battery"] as (keyof Laptop)[] },
  { label: "Connectivity", keys: ["ports"] as (keyof Laptop)[] },
];

export const popularLaptopComparisons = [
  { slug: "macbook-air-m3-vs-dell-xps-15", ids: ["macbook-air-m3", "dell-xps-15"], label: "MacBook Air M3 vs Dell XPS 15" },
  { slug: "macbook-pro-14-m4-vs-asus-rog-zephyrus-g14", ids: ["macbook-pro-14-m4", "asus-rog-zephyrus-g14"], label: "MacBook Pro M4 vs ROG Zephyrus G14" },
  { slug: "hp-spectre-x360-vs-lenovo-thinkpad-x1-carbon", ids: ["hp-spectre-x360", "lenovo-thinkpad-x1-carbon"], label: "HP Spectre x360 vs ThinkPad X1 Carbon" },
  { slug: "acer-swift-14-ai-vs-microsoft-surface-pro-11", ids: ["acer-swift-14-ai", "microsoft-surface-pro-11"], label: "Acer Swift 14 AI vs Surface Pro 11" },
];

export function getLaptopWinnerIndex(key: keyof Laptop, laptopList: (Laptop | null)[]): number | null {
  const filled = laptopList.filter(Boolean) as Laptop[];
  if (filled.length < 2) return null;
  if (key === "price") {
    const min = Math.min(...filled.map((l) => l.price));
    const idx = laptopList.findIndex((l) => l?.price === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "weight") {
    const parse = (w: string) => parseFloat(w);
    const vals = filled.map((l) => parse(l.weight));
    const min = Math.min(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.weight) === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "battery") {
    const parse = (b: string) => parseInt(b);
    const vals = filled.map((l) => parse(l.battery));
    const max = Math.max(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.battery) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "ram") {
    const parse = (r: string) => Math.max(...r.split("/").map((x) => parseInt(x)));
    const vals = filled.map((l) => parse(l.ram));
    const max = Math.max(...vals);
    const idx = laptopList.findIndex((l) => l && parse(l.ram) === max);
    return idx >= 0 ? idx : null;
  }
  return null;
}
