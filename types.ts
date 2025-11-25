export enum Region {
  CHINA = '中国',
  CENTRAL_ASIA = '中亚',
  WEST_ASIA = '西亚',
  EUROPE = '欧洲'
}

export interface Product {
  name: string;
  icon: string; // Emoji or simple icon representation
  description: string;
}

export interface LocationNode {
  id: string;
  name: string;
  x: number; // SVG coordinate X
  y: number; // SVG coordinate Y
  region: Region;
  description: string;
  products: Product[];
  landmarks: string[];
}

export interface AIInsight {
  summary: string;
  funFact: string;
}