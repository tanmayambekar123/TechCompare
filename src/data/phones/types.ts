export interface PhoneScores {
  display: number;
  camera: number;
  battery: number;
  performance: number;
  value: number;
}

export interface Phone {
  id: string;
  brand: string;
  model: string;
  price: number;
  image: string;
  display: string;
  chipset: string;
  ram: string;
  storage: string;
  battery: string;
  mainCamera: string;
  frontCamera: string;
  os: string;
  weight: string;
  charging: string;
  network: string;
  bluetooth: string;
  nfc: boolean;
  waterResistance: string;
  features: string[];
  scores: PhoneScores;
  bestFor: string;
  launchDate: string;
  buyLinks: { name: string; url: string }[];
}
