export type ProductCategory = 
  | 'semua'
  | 'dokumen'
  | 'promosi'
  | 'banner'
  | 'merchandise'
  | 'desain';

export interface ProductItem {
  id: string;
  name: string;
  category: 'dokumen' | 'promosi' | 'banner' | 'merchandise' | 'desain';
  badge?: string;
  description: string;
  materials: string[];
  startingPrice: number;
  unit: string;
  turnaroundTime: string;
  minOrder: string;
  image: string;
  popularFor: string;
  finishingOptions: string[];
}

export interface MaterialOption {
  id: string;
  name: string;
  grammage?: string;
  description: string;
  multiplier: number;
}

export interface FinishingOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
}

export interface SpecialPackage {
  id: string;
  title: string;
  targetAudience: string;
  badge: string;
  originalPrice: number;
  discountedPrice: number;
  description: string;
  itemsIncluded: string[];
  turnaround: string;
  bonus: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  organization: string;
  category: 'Akademisi' | 'UMKM' | 'Instansi';
  content: string;
  projectResult: string;
  avatarText: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
