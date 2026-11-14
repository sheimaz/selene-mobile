import type { OnlineCategory } from '@/api/search';

/** Stores you can limit a search to. Names only — the search finds their sites. */
export const STORES = [
  'Zara',
  'Bershka',
  'Pull&Bear',
  'Stradivarius',
  'Mango',
  'Kiabi',
  'LC Waikiki',
  'Chill&Lit',
  'Joliesse',
  'Drest',
] as const;

export const CATEGORY_LABELS: Record<OnlineCategory, string> = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  dresses: 'Dresses',
  outerwear: 'Jackets & coats',
  shoes: 'Shoes',
  bags: 'Bags',
  accessories: 'Accessories',
  other: 'Other',
};

/** Types offered before searching ("other" only appears on results). */
export const SEARCHABLE_CATEGORIES: OnlineCategory[] = [
  'tops',
  'bottoms',
  'dresses',
  'outerwear',
  'shoes',
  'bags',
  'accessories',
];

export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export const SHOE_SIZES = ['36', '37', '38', '39', '40', '41', '42'] as const;

export type SearchFilters = {
  stores: string[];
  categories: OnlineCategory[];
  sizes: string[];
};

export const NO_SEARCH_FILTERS: SearchFilters = { stores: [], categories: [], sizes: [] };

export function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function countFilters(f: SearchFilters): number {
  return f.stores.length + f.categories.length + f.sizes.length;
}

/** Turns filters into a search phrase, for browsing without typing anything. */
export function describeFilters(f: SearchFilters): string {
  const types = f.categories.length
    ? f.categories.map((c) => CATEGORY_LABELS[c].toLowerCase()).join(', ')
    : 'clothes, shoes and bags';
  const stores = f.stores.length ? ` from ${f.stores.join(', ')}` : ' from Tunisian stores';
  const sizes = f.sizes.length ? ` in size ${f.sizes.join(' or ')}` : '';
  return `Women's ${types}${stores}${sizes}`;
}
