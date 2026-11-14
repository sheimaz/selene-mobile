import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  CATEGORY_LABELS,
  CLOTHING_SIZES,
  countFilters,
  NO_SEARCH_FILTERS,
  SEARCHABLE_CATEGORIES,
  SHOE_SIZES,
  STORES,
  toggle,
  type SearchFilters,
} from '@/data/catalog';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

import { AppText } from './ui/app-text';
import { Card, Chip } from './ui/primitives';

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="caption" tone="muted" weight="semibold">{title}</AppText>
      <View style={styles.wrap}>{children}</View>
    </View>
  );
}

/** Filters chosen before searching: the search only looks at these stores, types and sizes. */
export function SearchFilterPanel({ value, onChange, onApply }: {
  value: SearchFilters;
  onChange: (next: SearchFilters) => void;
  /** Browse with just the filters (no typed search). */
  onApply: () => void;
}) {
  const { theme } = useAppTheme();
  const [open, setOpen] = useState(false);
  const count = countFilters(value);

  return (
    <Card style={{ gap: spacing.md, padding: spacing.md }}>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.header}>
        <SymbolView name="line.3.horizontal.decrease.circle" size={20} tintColor={theme.colors.primary} />
        <AppText variant="label" weight="semibold" style={{ flex: 1 }}>
          {count === 0 ? 'Filters: all stores, types and sizes' : `Filters (${count})`}
        </AppText>
        <SymbolView name={open ? 'chevron.up' : 'chevron.down'} size={14} tintColor={theme.colors.textMuted} />
      </Pressable>

      {!open && count > 0 ? (
        <View style={styles.actions}>
          <AppText variant="caption" tone="muted" numberOfLines={2} style={{ flex: 1 }}>
            {[...value.stores, ...value.categories.map((c) => CATEGORY_LABELS[c]), ...value.sizes].join(' · ')}
          </AppText>
          <Pressable
            onPress={onApply}
            accessibilityRole="button"
            style={[styles.apply, { backgroundColor: theme.colors.primary, borderRadius: theme.radius.pill }]}>
            <AppText variant="label" weight="semibold" tone="onPrimary">Show products</AppText>
          </Pressable>
        </View>
      ) : null}

      {open ? (
        <View style={{ gap: spacing.lg }}>
          <Group title="Stores">
            {STORES.map((s) => (
              <Chip key={s} label={s} selected={value.stores.includes(s)}
                onPress={() => onChange({ ...value, stores: toggle(value.stores, s) })} />
            ))}
          </Group>
          <Group title="Types">
            {SEARCHABLE_CATEGORIES.map((c) => (
              <Chip key={c} label={CATEGORY_LABELS[c]} selected={value.categories.includes(c)}
                onPress={() => onChange({ ...value, categories: toggle(value.categories, c) })} />
            ))}
          </Group>
          <Group title="Clothing sizes">
            {CLOTHING_SIZES.map((s) => (
              <Chip key={s} label={s} selected={value.sizes.includes(s)}
                onPress={() => onChange({ ...value, sizes: toggle(value.sizes, s) })} />
            ))}
          </Group>
          <Group title="Shoe sizes">
            {SHOE_SIZES.map((s) => (
              <Chip key={s} label={s} selected={value.sizes.includes(s)}
                onPress={() => onChange({ ...value, sizes: toggle(value.sizes, s) })} />
            ))}
          </Group>
          {count > 0 ? (
            <View style={styles.actions}>
              <Pressable onPress={() => onChange(NO_SEARCH_FILTERS)} accessibilityRole="button" style={styles.clear}>
                <AppText variant="label" weight="semibold" tone="primary">Clear filters</AppText>
              </Pressable>
              <Pressable
                onPress={() => {
                  setOpen(false);
                  onApply();
                }}
                accessibilityRole="button"
                style={[styles.apply, { backgroundColor: theme.colors.primary, borderRadius: theme.radius.pill }]}>
                <AppText variant="label" weight="semibold" tone="onPrimary">Show products</AppText>
              </Pressable>
            </View>
          ) : null}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: HIT_TARGET },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  clear: { minHeight: HIT_TARGET, justifyContent: 'center' },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  apply: { minHeight: HIT_TARGET, paddingHorizontal: spacing.xl, justifyContent: 'center' },
});
