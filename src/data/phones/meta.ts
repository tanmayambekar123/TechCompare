import type { Phone } from "./types";


export const specLabels: { key: keyof Phone; label: string }[] = [
  { key: "price", label: "Price (INR)" },
  { key: "display", label: "Display" },
  { key: "chipset", label: "Chipset" },
  { key: "ram", label: "RAM" },
  { key: "storage", label: "Storage" },
  { key: "battery", label: "Battery" },
  { key: "mainCamera", label: "Main Camera" },
  { key: "frontCamera", label: "Front Camera" },
  { key: "os", label: "Operating System" },
  { key: "weight", label: "Weight" },
  { key: "charging", label: "Charging" },
  { key: "network", label: "Network" },
  { key: "bluetooth", label: "Bluetooth" },
  { key: "nfc", label: "NFC" },
  { key: "waterResistance", label: "Water Resistance" },
  { key: "launchDate", label: "Launch Date" },
];

export const specGroups = [
  { label: "Overview", keys: ["price", "launchDate", "os", "weight"] as (keyof Phone)[] },
  { label: "Display", keys: ["display"] as (keyof Phone)[] },
  { label: "Performance", keys: ["chipset", "ram", "storage"] as (keyof Phone)[] },
  { label: "Camera", keys: ["mainCamera", "frontCamera"] as (keyof Phone)[] },
  { label: "Battery & Charging", keys: ["battery", "charging"] as (keyof Phone)[] },
  { label: "Connectivity", keys: ["network", "bluetooth", "nfc", "waterResistance"] as (keyof Phone)[] },
];

export const popularComparisons = [
  { slug: "iphone-16-pro-vs-samsung-galaxy-s25-ultra", ids: ["iphone-16-pro", "samsung-galaxy-s25-ultra"], label: "iPhone 16 Pro vs Galaxy S25 Ultra" },
  { slug: "iphone-16-vs-google-pixel-9", ids: ["iphone-16", "google-pixel-9"], label: "iPhone 16 vs Google Pixel 9" },
  { slug: "oneplus-13-vs-xiaomi-15-pro", ids: ["oneplus-13", "xiaomi-15-pro"], label: "OnePlus 13 vs Xiaomi 15 Pro" },
  { slug: "samsung-galaxy-s25-vs-google-pixel-9", ids: ["samsung-galaxy-s25", "google-pixel-9"], label: "Galaxy S25 vs Pixel 9" },
  { slug: "nothing-phone-3-vs-oneplus-13", ids: ["nothing-phone-3", "oneplus-13"], label: "Nothing Phone 3 vs OnePlus 13" },
  { slug: "realme-gt-7-pro-vs-iqoo-13", ids: ["realme-gt-7-pro", "iqoo-13"], label: "Realme GT 7 Pro vs iQOO 13" },
];

// Chipset ranking — higher index = more powerful
const chipsetRank: Record<string, number> = {
  "Apple A18 Pro (3nm)": 100, "Apple A18 (3nm)": 97, "Apple A17 Pro (3nm)": 94,
  "Apple A16 Bionic (4nm)": 90, "Apple A15 Bionic (5nm)": 86,
  "Snapdragon 8 Elite (3nm)": 99, "Snapdragon 8 Gen 3 (4nm)": 95,
  "Snapdragon 8 Gen 2 (4nm)": 91, "Snapdragon 8s Gen 4 (4nm)": 88,
  "Google Tensor G4 (4nm)": 85, "Google Tensor G3 (4nm)": 81,
  "Dimensity 8300 Ultra (4nm)": 84, "Snapdragon 7+ Gen 3 (4nm)": 80,
  "Snapdragon 7 Gen 3 (4nm)": 76, "Dimensity 7200 Ultra (4nm)": 72,
  "Dimensity 7200 Pro (4nm)": 70, "Dimensity 7050 (6nm)": 66,
  "Dimensity 7025 (6nm)": 62, "Snapdragon 7s Gen 2 (4nm)": 61,
  "Snapdragon 695 (6nm)": 58, "Dimensity 6300 (6nm)": 50,
  "Snapdragon 4 Gen 2 (4nm)": 48, "Exynos 1480 (4nm)": 75,
  "Exynos 1380 (5nm)": 68, "Exynos 1280 (5nm)": 60,
};

export function getWinnerIndex(key: keyof Phone, phoneList: (Phone | null)[]): number | null {
  const filled = phoneList.filter(Boolean) as Phone[];
  if (filled.length < 2) return null;

  if (key === "price") {
    const min = Math.min(...filled.map((p) => p.price));
    const idx = phoneList.findIndex((p) => p?.price === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "battery") {
    const vals = filled.map((p) => parseInt(p.battery));
    const max = Math.max(...vals);
    const idx = phoneList.findIndex((p) => p && parseInt(p.battery) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "ram") {
    const parse = (r: string) => Math.max(...r.split("/").map((x) => parseInt(x)));
    const vals = filled.map((p) => parse(p.ram));
    const max = Math.max(...vals);
    const idx = phoneList.findIndex((p) => p && parse(p.ram) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "weight") {
    const vals = filled.map((p) => parseInt(p.weight));
    const min = Math.min(...vals);
    const idx = phoneList.findIndex((p) => p && parseInt(p.weight) === min);
    return idx >= 0 ? idx : null;
  }
  if (key === "charging") {
    const vals = filled.map((p) => parseInt(p.charging));
    const max = Math.max(...vals);
    const idx = phoneList.findIndex((p) => p && parseInt(p.charging) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "chipset") {
    const vals = filled.map((p) => chipsetRank[p.chipset] ?? 0);
    const max = Math.max(...vals);
    if (max === 0) return null;
    const idx = phoneList.findIndex((p) => p && (chipsetRank[p.chipset] ?? 0) === max);
    return idx >= 0 ? idx : null;
  }
  if (key === "mainCamera") {
    // rank by score.camera
    const vals = filled.map((p) => p.scores.camera);
    const max = Math.max(...vals);
    const idx = phoneList.findIndex((p) => p && p.scores.camera === max);
    return idx >= 0 ? idx : null;
  }
  return null;
}
