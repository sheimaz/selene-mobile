/**
 * DEMO DATA ONLY. Boutique names are fictional and prices are placeholders.
 * Every product carries `source: { kind: 'demo' }` and the UI labels it.
 * Replace with partner feeds via the retailer integration layer.
 */
import { money } from '@/domain/money';
import type { Outfit, Product, Retailer, WardrobeItem, WishlistEntry } from '@/domain/types';

const now = '2026-11-13T09:00:00Z';

const retailers: Record<string, Retailer> = {
  a: { id: 'demo-a', name: 'Demo Boutique A', city: 'Tunis' },
  b: { id: 'demo-b', name: 'Demo Boutique B', city: 'Sousse' },
  c: { id: 'demo-c', name: 'Demo Boutique C', city: 'Sfax' },
};

export const demoProducts: Product[] = [
  {
    id: 'p1', name: 'Satin midi skirt', retailer: retailers.a,
    price: money(89), verifiedSizes: ['S', 'M'], updatedAt: now, source: { kind: 'demo' },
    category: 'bottoms', colors: ['champagne'], material: 'satin', styleTags: ['feminine'],
    occasions: ['evening', 'wedding'], seasons: ['autumn', 'spring'],
  },
  {
    id: 'p2', name: 'Structured blazer', retailer: retailers.b,
    price: money(145), verifiedSizes: [], updatedAt: now, source: { kind: 'demo' },
    category: 'outerwear', colors: ['black'], styleTags: ['tailored'],
    occasions: ['work', 'evening'], seasons: ['autumn', 'winter'],
  },
  {
    id: 'p3', name: 'Knit cardigan', retailer: retailers.c,
    price: money(89), originalPrice: money(119), verifiedSizes: ['M', 'L'], updatedAt: now,
    source: { kind: 'demo' },
    category: 'tops', colors: ['cream'], material: 'wool blend', styleTags: ['cosy'],
    occasions: ['everyday'], seasons: ['autumn', 'winter'],
  },
  {
    id: 'p4', name: 'Wide-leg trousers', retailer: retailers.a,
    price: money(165), verifiedSizes: ['38', '40'], updatedAt: now, source: { kind: 'demo' },
    category: 'bottoms', colors: ['beige'], styleTags: ['minimal'],
    occasions: ['work', 'everyday'], seasons: ['spring', 'autumn'],
  },
  {
    id: 'p5', name: 'Leather crossbody bag', retailer: retailers.b,
    price: money(69), originalPrice: money(79), verifiedSizes: [], updatedAt: now,
    source: { kind: 'demo' },
    category: 'bags', colors: ['black'], material: 'leather', styleTags: ['classic'],
    occasions: ['everyday', 'work'], seasons: ['spring', 'summer', 'autumn', 'winter'],
  },
  {
    id: 'p6', name: 'White sneakers', retailer: retailers.c,
    price: money(199), verifiedSizes: ['39', '40', '41'], updatedAt: now, source: { kind: 'demo' },
    category: 'shoes', colors: ['white'], styleTags: ['casual'],
    occasions: ['everyday', 'travel'], seasons: ['spring', 'summer', 'autumn'],
  },
];

export const demoWardrobe: WardrobeItem[] = [
  { id: 'w1', name: 'White blouse', category: 'tops', colors: ['white'], styleTags: ['classic'], occasions: ['work', 'everyday'], seasons: ['spring', 'summer', 'autumn'], favourite: true, wearCount: 14, addedAt: now },
  { id: 'w2', name: 'Black jeans', category: 'bottoms', colors: ['black'], styleTags: ['casual'], occasions: ['everyday'], seasons: ['autumn', 'winter', 'spring'], favourite: false, wearCount: 22, addedAt: now },
  { id: 'w3', name: 'Beige heels', category: 'shoes', colors: ['beige'], styleTags: ['feminine'], occasions: ['work', 'evening'], seasons: ['spring', 'summer', 'autumn'], favourite: true, wearCount: 6, addedAt: now },
  { id: 'w4', name: 'Denim skirt', category: 'bottoms', colors: ['blue'], styleTags: ['casual'], occasions: ['everyday'], seasons: ['spring', 'summer'], favourite: false, wearCount: 3, addedAt: now },
  { id: 'w5', name: 'Pink knit cardigan', category: 'tops', colors: ['pink'], styleTags: ['cosy'], occasions: ['everyday'], seasons: ['autumn', 'winter'], favourite: false, wearCount: 0, addedAt: now },
  { id: 'w6', name: 'Black tote bag', category: 'bags', colors: ['black'], styleTags: ['classic'], occasions: ['work', 'everyday'], seasons: ['spring', 'summer', 'autumn', 'winter'], favourite: false, wearCount: 18, addedAt: now },
];

export const demoOutfits: Outfit[] = [
  { id: 'o1', name: 'Easy office', itemIds: ['w1', 'w2', 'w3', 'w6'], occasion: 'work', favourite: true },
];

export const demoWishlist: WishlistEntry[] = [
  { productId: 'p3', addedAt: now, priceAtSave: money(119) },
  { productId: 'p5', addedAt: now, priceAtSave: money(79) },
  { productId: 'p4', addedAt: now, priceAtSave: money(165) },
];
