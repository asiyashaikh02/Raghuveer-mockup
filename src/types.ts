export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  category: 'mithai' | 'cakes' | 'dry-fruits' | 'hampers' | 'snacks';
  tags?: string[];
}

export interface HamperOption {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}
