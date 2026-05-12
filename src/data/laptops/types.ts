export interface LaptopScores {
  display: number;
  performance: number;
  battery: number;
  portability: number;
  value: number;
}

export interface Laptop {
  id: string;
  brand: string;
  model: string;
  price: number;
  image: string;
  display: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  battery: string;
  weight: string;
  os: string;
  ports: string;
  features: string[];
  scores: LaptopScores;
  bestFor: string;
  launchDate: string;
  buyLinks: { name: string; url: string }[];
}
