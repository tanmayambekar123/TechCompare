import type { Laptop } from "./types";
import { appleLaptops } from "./apple";
import { gamingLaptops } from "./gaming";
import { businessLaptops } from "./business";
import { budgetLaptops } from "./budget";

export const laptops: Laptop[] = [
  ...appleLaptops,
  ...gamingLaptops,
  ...businessLaptops,
  ...budgetLaptops,
];

export { appleLaptops } from "./apple";
export { gamingLaptops } from "./gaming";
export { businessLaptops } from "./business";
export { budgetLaptops } from "./budget";
export * from "./types";
export * from "./meta";
