export type Category = 'dresses' | 'two-piece' | 'tops' | 'outerwear' | 'gowns';

export interface Product {
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  colors: string[];
  sizes: string[];
  fabric: string;
  description: string;
  details: string[];
  badge?: 'new' | 'sale' | 'bestseller';
  imagePrimary: string;
  imageSecondary: string;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  image: string;
}
