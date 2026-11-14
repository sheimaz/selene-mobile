import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { categorySymbol } from '@/components/product-card';
import { AppText } from '@/components/ui/app-text';
import { Card, Chip, IconButton, Placeholder, Screen, SectionHeader } from '@/components/ui/primitives';
import { demoOutfits, demoWardrobe } from '@/data/demo';
import type { Category } from '@/domain/types';
import { useAppTheme } from '@/theme/theme-provider';
import { spacing } from '@/theme/tokens';

const filters: { label: string; value: Category | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Tops', value: 'tops' },
  { label: 'Bottoms', value: 'bottoms' },
  { label: 'Shoes', value: 'shoes' },
  { label: 'Bags', value: 'bags' },
];

export default function WardrobeScreen() {
  const { theme } = useAppTheme();
  const [category, setCategory] = useState<Category | 'all'>('all');
  const items = useMemo(
    () => (category === 'all' ? demoWardrobe : demoWardrobe.filter((i) => i.category === category)),
    [category],
  );

  return (
    <Screen
      title="Wardrobe"
      subtitle={`${demoWardrobe.length} items · demo`}
      right={<IconButton symbol="plus" label="Add clothing item" />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
        {filters.map((f) => (
          <Chip key={f.value} label={f.label} selected={category === f.value} onPress={() => setCategory(f.value)} />
        ))}
      </ScrollView>

      <View style={styles.grid}>
        {items.map((item) => (
          <View key={item.id} style={styles.cell} accessible accessibilityLabel={`${item.name}, worn ${item.wearCount} times`}>
            <View style={[styles.tile, { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radius.md }]}>
              <Placeholder symbol={categorySymbol[item.category]} size={32} />
            </View>
            <AppText variant="caption" weight="medium" numberOfLines={1}>{item.name}</AppText>
            <AppText variant="caption" tone="muted">
              {item.wearCount === 0 ? 'Never worn' : `Worn ${item.wearCount}×`}
            </AppText>
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Saved outfits" />
        {demoOutfits.map((o) => (
          <Card key={o.id} style={{ gap: spacing.xs }}>
            <AppText variant="title">{o.name}</AppText>
            <AppText variant="label" tone="muted">
              {demoWardrobe.filter((i) => o.itemIds.includes(i.id)).map((i) => i.name).join(' · ')}
            </AppText>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.lg, columnGap: spacing.md },
  cell: { width: '30.5%', gap: spacing.xs },
  tile: { aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
});
