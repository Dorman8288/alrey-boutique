import { Injectable } from '@angular/core';
import { Collection, Product } from '../models/product.model';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const PRODUCTS: Product[] = [
  {
    slug: 'elegant-black-evening-dress',
    name: 'Elegant Black Evening Dress',
    category: 'dresses',
    price: 287,
    colors: ['Black', 'Wine', 'Midnight'],
    sizes: SIZES,
    fabric: 'Premium Satin Crepe',
    description:
      'A timeless silhouette in flowing satin crepe, this floor-length gown features a sculpted bodice with delicate draping and a gentle train. Perfect for galas, weddings and formal evenings.',
    details: ['Satin crepe with soft sheen', 'Concealed back zip', 'Side slit for ease of movement', 'Fully lined'],
    badge: 'bestseller',
    imagePrimary: `/assets/products/elegant-black-evening-dress-front.svg`,
    imageSecondary: `/assets/products/elegant-black-evening-dress-back.svg`,
  },
  {
    slug: 'powder-blue-belted-blazer-set',
    name: 'Powder Blue Belted Blazer Set',
    category: 'two-piece',
    price: 387,
    colors: ['Powder Blue', 'Ivory'],
    sizes: SIZES,
    fabric: 'Italian Crepe',
    description:
      'A polished two-piece set featuring a structured belted blazer and matching wide-leg trouser. Italian crepe keeps its shape while remaining comfortable all day.',
    details: ['Italian stretch crepe', 'Notch lapel', 'Side pockets', 'Dry clean only'],
    badge: 'new',
    imagePrimary: `/assets/products/powder-blue-belted-blazer-set-front.svg`,
    imageSecondary: `/assets/products/powder-blue-belted-blazer-set-back.svg`,
  },
  {
    slug: 'luxe-radiance-metallic-gown',
    name: 'Luxe Radiance Metallic Gown',
    category: 'gowns',
    price: 243,
    compareAtPrice: 298,
    colors: ['Champagne', 'Silver', 'Rose Gold'],
    sizes: SIZES,
    fabric: 'Metallic Jersey',
    description:
      'Liquid metallic sheen meets effortless elegance. This bias-cut gown skims the body and catches the light with every step — a statement for special occasions.',
    details: ['Bias-cut metallic jersey', 'V-neckline', 'Side slit', 'Stretch fit'],
    badge: 'sale',
    imagePrimary: `/assets/products/luxe-radiance-metallic-gown-front.svg`,
    imageSecondary: `/assets/products/luxe-radiance-metallic-gown-back.svg`,
  },
  {
    slug: 'ivory-silk-column-dress',
    name: 'Ivory Silk Column Dress',
    category: 'dresses',
    price: 312,
    colors: ['Ivory', 'Soft White'],
    sizes: SIZES,
    fabric: 'Silk Charmeuse',
    description:
      'A clean column silhouette in lustrous silk charmeuse. Minimalist lines and a plunging neckline make it a refined choice for dinners and ceremonies.',
    details: ['100% silk charmeuse', 'Plunging V-neck', 'Side zipper', 'Midi length'],
    imagePrimary: `/assets/products/ivory-silk-column-dress-front.svg`,
    imageSecondary: `/assets/products/ivory-silk-column-dress-back.svg`,
  },
  {
    slug: 'emerald-velvet-wrap-gown',
    name: 'Emerald Velvet Wrap Gown',
    category: 'gowns',
    price: 328,
    colors: ['Emerald', 'Forest', 'Burgundy'],
    sizes: SIZES,
    fabric: 'Velvet',
    description:
      'Rich velvet wraps you in depth and warmth. A flattering wrap bodice and flowing skirt create a silhouette that moves beautifully.',
    details: ['Stretch velvet', 'Self-tie wrap', 'Fitted sleeves', 'Floor length'],
    badge: 'new',
    imagePrimary: `/assets/products/emerald-velvet-wrap-gown-front.svg`,
    imageSecondary: `/assets/products/emerald-velvet-wrap-gown-back.svg`,
  },
  {
    slug: 'rose-quartz-floral-midi',
    name: 'Rose Quartz Floral Midi',
    category: 'dresses',
    price: 198,
    colors: ['Rose', 'Blush'],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Viscose Crepe',
    description:
      'A delicate floral print on flowing viscose crepe. The smocked bodice and tiered skirt bring a romantic, feminine feel to daytime and evening alike.',
    details: ['Smocked bodice', 'Tiered skirt', 'Adjustable straps', 'Lined'],
    imagePrimary: `/assets/products/rose-quartz-floral-midi-front.svg`,
    imageSecondary: `/assets/products/rose-quartz-floral-midi-back.svg`,
  },
  {
    slug: 'noir-satin-cami-dress',
    name: 'Noir Satin Cami Dress',
    category: 'dresses',
    price: 219,
    colors: ['Black', 'Espresso'],
    sizes: SIZES,
    fabric: 'Satin',
    description:
      'Sleek satin on a bias cut with thin straps and a cowl neckline. Effortlessly dressed up or down, this is the wardrobe workhorse.',
    details: ['Bias-cut satin', 'Cowl neckline', 'Thin adjustable straps', 'Knee length'],
    imagePrimary: `/assets/products/noir-satin-cami-dress-front.svg`,
    imageSecondary: `/assets/products/noir-satin-cami-dress-back.svg`,
  },
  {
    slug: 'golden-hour-two-piece',
    name: 'Golden Hour Two-Piece',
    category: 'two-piece',
    price: 275,
    colors: ['Gold', 'Bronze'],
    sizes: SIZES,
    fabric: 'Lurex Knit',
    description:
      'A shimmering knit set with a cropped top and high-waist wide-leg pant. The lurex thread catches light for an understated glow.',
    details: ['Lurex knit', 'Ribbed trims', 'Elastic back waist', 'Machine wash cold'],
    badge: 'bestseller',
    imagePrimary: `/assets/products/golden-hour-two-piece-front.svg`,
    imageSecondary: `/assets/products/golden-hour-two-piece-back.svg`,
  },
  {
    slug: 'scarlet-off-shoulder-gown',
    name: 'Scarlet Off-Shoulder Gown',
    category: 'gowns',
    price: 356,
    colors: ['Scarlet', 'Ruby'],
    sizes: SIZES,
    fabric: 'Organza',
    description:
      'A dramatic organza gown with an off-shoulder neckline and voluminous skirt. Made to turn heads at every entrance.',
    details: ['Layered organza', 'Off-shoulder bodice', 'Full skirt', 'Corset back'],
    imagePrimary: `/assets/products/scarlet-off-shoulder-gown-front.svg`,
    imageSecondary: `/assets/products/scarlet-off-shoulder-gown-back.svg`,
  },
  {
    slug: 'midnight-sequin-top',
    name: 'Midnight Sequin Top',
    category: 'tops',
    price: 145,
    colors: ['Midnight', 'Black'],
    sizes: SIZES,
    fabric: 'Sequin Mesh',
    description:
      'A sleeveless sequin top with delicate mesh panels and a relaxed fit. Pair with tailored trousers or a satin skirt.',
    details: ['Sequin mesh', 'Relaxed fit', 'Mesh back panel', 'Pull-on style'],
    badge: 'new',
    imagePrimary: `/assets/products/midnight-sequin-top-front.svg`,
    imageSecondary: `/assets/products/midnight-sequin-top-back.svg`,
  },
  {
    slug: 'champagne-wrap-blouse',
    name: 'Champagne Wrap Blouse',
    category: 'tops',
    price: 118,
    colors: ['Champagne', 'Nude', 'White'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Silk Blend',
    description:
      'An elegant wrap blouse in champagne silk blend with a soft drape and side tie. Transitions from office to evening effortlessly.',
    details: ['Silk-viscose blend', 'Side tie closure', 'Long sleeves', 'Blouse length'],
    imagePrimary: `/assets/products/champagne-wrap-blouse-front.svg`,
    imageSecondary: `/assets/products/champagne-wrap-blouse-back.svg`,
  },
  {
    slug: 'bordeaux-tailored-blazer',
    name: 'Bordeaux Tailored Blazer',
    category: 'outerwear',
    price: 265,
    colors: ['Bordeaux', 'Black', 'Camel'],
    sizes: SIZES,
    fabric: 'Wool Blend',
    description:
      'A sharply tailored blazer in bordeaux wool blend with a single button and notch lapel. Structured yet comfortable — an instant upgrade to any outfit.',
    details: ['Wool-poly blend', 'Single-button closure', 'Notch lapel', 'Two flap pockets'],
    imagePrimary: `/assets/products/bordeaux-tailored-blazer-front.svg`,
    imageSecondary: `/assets/products/bordeaux-tailored-blazer-back.svg`,
  },
];

const COLLECTIONS: Collection[] = [
  {
    slug: 'evening-gowns',
    name: 'Evening Gowns',
    tagline: 'Show-stopping silhouettes for unforgettable nights',
    category: 'gowns',
    image: `/assets/collections/evening-gowns.svg`,
  },
  {
    slug: 'cocktail-dresses',
    name: 'Cocktail Dresses',
    tagline: 'Elegant styles for every celebration',
    category: 'dresses',
    image: `/assets/collections/cocktail-dresses.svg`,
  },
  {
    slug: 'two-piece-sets',
    name: 'Two-Piece Sets',
    tagline: 'Polished pairs that work as hard as you do',
    category: 'two-piece',
    image: `/assets/collections/two-piece-sets.svg`,
  },
];

@Injectable({ providedIn: 'root' })
export class ProductsService {
  getAll(): Product[] {
    return PRODUCTS;
  }

  getBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((p) => p.slug === slug);
  }

  getByCategory(category: string): Product[] {
    if (!category || category === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }

  getFeatured(limit = 8): Product[] {
    return PRODUCTS.slice(0, limit);
  }

  getNewArrivals(limit = 4): Product[] {
    return PRODUCTS.filter((p) => p.badge === 'new').slice(0, limit);
  }

  getCollections(): Collection[] {
    return COLLECTIONS;
  }
}
