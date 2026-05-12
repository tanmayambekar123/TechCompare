import type { Phone } from "./types";
import { applePhones } from "./apple";
import { samsungPhones } from "./samsung";
import { googlePhones } from "./google";
import { oneplusPhones } from "./oneplus";
import { xiaomiPhones } from "./xiaomi";
import { othersPhones } from "./others";

export const phones: Phone[] = [
  ...applePhones,
  ...samsungPhones,
  ...googlePhones,
  ...oneplusPhones,
  ...xiaomiPhones,
  ...othersPhones,
];

export { applePhones } from "./apple";
export { samsungPhones } from "./samsung";
export { googlePhones } from "./google";
export { oneplusPhones } from "./oneplus";
export { xiaomiPhones } from "./xiaomi";
export { othersPhones } from "./others";
export * from "./types";
export * from "./meta";
