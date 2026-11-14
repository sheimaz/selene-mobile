import { ScrollView, View } from 'react-native';

import type { OnlineCategory, OnlineResult } from '@/api/search';
import { CATEGORY_LABELS, CLOTHING_SIZES, SHOE_SIZES, toggle } from '@/data/catalog';
import { spacing } from '@/theme/tokens';

import { AppText } from './ui/app-text';
import { Chip } from './ui/primitives';

export type SortOrder = 'relevance' | 'price-asc' | 'price-desc';

/** Filters on search results. Empty list = no filter; several = any of them. */
export type ResultFilterState = {
  stores: string[];
  categories: OnlineCategory[];
  sizes: string[];
  sort: SortOrder;
};

export const initialFilters: ResultFilterState = { stores: [], categories: [], sizes: [], sort: 'relevance' };

const sortLabels: Record<SortOrder, string> = {
  relevance: 'Best match',
  'price-asc': 'Price ↑',
  'price-desc': 'Price ↓',
};

const SIZE_ORDER: string[] = [...CLOTHING_SIZES, ...SHOE_SIZES];

const normSize = (s: string) => s.trim().toUpperCase();

/**
 * Applies filters and sorting. With a size filter on, products whose page lists
 * no sizes are hidden (we don't know if they come in that size).
 */
export function applyFilters(results: OnlineResult[], f: ResultFilterState): OnlineResult[] {
  const wantedSizes = f.sizes.map(normSize);
  const filtered = results.filter(
    (r) =>
      (f.stores.length === 0 || f.stores.includes(r.store)) &&
      (f.categories.length === 0 || f.categories.includes(r.category)) &&
      (wantedSizes.length === 0 || r.sizes.some((s) => wantedSizes.includes(normSize(s)))),
  );
  if (f.sort === 'relevance') return filtered;
  const dir = f.sort === 'price-asc' ? 1 : -1;
  return [...filtered].sort((a, b) => {
    if (!a.price) return b.price ? 1 : 0;
    if (!b.price) return -1;
    return (a.price.amount - b.price.amount) * dir;
  });
}

function countBy<T extends string>(values: T[]): [T, number][] {
  const counts = new Map<T, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="caption" tone="muted" weight="medium">{label}</AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
        {children}
      </ScrollView>
    </View>
  );
}

export function ResultFilters({ results, value, onChange }: {
  results: OnlineResult[];
  value: ResultFilterState;
  onChange: (next: ResultFilterState) => void;
}) {
  const stores = countBy(results.map((r) => r.store));
  const categories = countBy(results.map((r) => r.category));
  const sizes = countBy(results.flatMap((r) => [...new Set(r.sizes.map(normSize))])).sort(
    (a, b) => (SIZE_ORDER.indexOf(a[0]) + 1 || 99) - (SIZE_ORDER.indexOf(b[0]) + 1 || 99),
  );
  const hasPrices = results.some((r) => r.price);

  return (
    <View style={{ gap: spacing.md }}>
      {stores.length > 1 ? (
        <FilterRow label="Store">
          <Chip label="All" selected={value.stores.length === 0} onPress={() => onChange({ ...value, stores: [] })} />
          {stores.map(([store, n]) => (
            <Chip key={store} label={`${store} (${n})`} selected={value.stores.includes(store)}
              onPress={() => onChange({ ...value, stores: toggle(value.stores, store) })} />
          ))}
        </FilterRow>
      ) : null}

      {categories.length > 1 ? (
        <FilterRow label="Type">
          <Chip label="All" selected={value.categories.length === 0} onPress={() => onChange({ ...value, categories: [] })} />
          {categories.map(([cat, n]) => (
            <Chip key={cat} label={`${CATEGORY_LABELS[cat]} (${n})`} selected={value.categories.includes(cat)}
              onPress={() => onChange({ ...value, categories: toggle(value.categories, cat) })} />
          ))}
        </FilterRow>
      ) : null}

      {sizes.length > 0 ? (
        <FilterRow label="Size (where the store lists it)">
          <Chip label="All" selected={value.sizes.length === 0} onPress={() => onChange({ ...value, sizes: [] })} />
          {sizes.map(([size, n]) => (
            <Chip key={size} label={`${size} (${n})`} selected={value.sizes.includes(size)}
              onPress={() => onChange({ ...value, sizes: toggle(value.sizes, size) })} />
          ))}
        </FilterRow>
      ) : null}

      {hasPrices ? (
        <FilterRow label="Sort">
          {(Object.keys(sortLabels) as SortOrder[]).map((s) => (
            <Chip key={s} label={sortLabels[s]} selected={value.sort === s} onPress={() => onChange({ ...value, sort: s })} />
          ))}
        </FilterRow>
      ) : null}
    </View>
  );
}
