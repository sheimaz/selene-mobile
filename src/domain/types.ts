import type { Money } from './money';

/**
 * Shared attribute vocabulary for shop products AND wardrobe items, so the
 * stylist can match what she owns against what stores sell.
 */
export type Category = 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'shoes' | 'bags' | 'accessories';
export type Occasion = 'everyday' | 'work' | 'evening' | 'wedding' | 'eid' | 'travel';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type FashionAttributes = {
  category: Category;
  colors: string[];
  material?: string;
  styleTags: string[];
  occasions: Occasion[];
  seasons: Season[];
};

/**
 * Where a piece of product data came from. The UI must always show demo data
 * as demo, and never present unverified prices, stock or links as real.
 */
export type DataSource =
  | { kind: 'demo' }
  | { kind: 'partner-feed'; retailerId: string; fetchedAt: string }
  | { kind: 'manual'; enteredBy: string; enteredAt: string };

export type Retailer = {
  id: string;
  name: string;
  city?: string;
  website?: string;
};

export type Product = FashionAttributes & {
  id: string;
  name: string;
  retailer: Retailer;
  price: Money;
  originalPrice?: Money;
  /** Only sizes the retailer has confirmed; empty means unknown, not "none". */
  verifiedSizes: string[];
  productUrl?: string;
  imageUrl?: string;
  updatedAt: string;
  source: DataSource;
};

export type WardrobeItem = FashionAttributes & {
  id: string;
  name: string;
  brand?: string;
  imageUri?: string;
  favourite: boolean;
  wearCount: number;
  lastWornAt?: string;
  addedAt: string;
};

export type Outfit = {
  id: string;
  name: string;
  itemIds: string[];
  occasion?: Occasion;
  favourite: boolean;
};

export type WishlistEntry = {
  productId: string;
  addedAt: string;
  /** Price when saved, to show genuine drops. */
  priceAtSave: Money;
};
