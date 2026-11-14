import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SymbolView, type SFSymbol } from 'expo-symbols';

import { ProductCard } from '@/components/product-card';
import { AppText } from '@/components/ui/app-text';
import { Card, IconButton, Screen, SectionHeader } from '@/components/ui/primitives';
import { demoOutfits, demoProducts, demoWardrobe } from '@/data/demo';
import { useWishlist } from '@/state/wishlist-store';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

const quickActions: { label: string; symbol: SFSymbol; href: '/shop' | '/wardrobe' | '/wishlist' }[] = [
  { label: 'Search', symbol: 'magnifyingglass', href: '/shop' },
  { label: 'Add item', symbol: 'camera', href: '/wardrobe' },
  { label: 'Wishlist', symbol: 'heart', href: '/wishlist' },
  { label: 'Outfits', symbol: 'sparkles', href: '/wardrobe' },
];

export default function HomeScreen() {
  const { theme } = useAppTheme();
  const { isSaved, toggle } = useWishlist();
  const unworn = demoWardrobe.filter((i) => i.wearCount === 0).length;
  const outfit = demoOutfits[0];
  const outfitItems = outfit ? demoWardrobe.filter((i) => outfit.itemIds.includes(i.id)) : [];

  return (
    <Screen
      title="Sélène"
      subtitle={greeting()}
      right={<IconButton symbol="bell" label="Notifications" />}>
      {outfit ? (
        <Card style={{ backgroundColor: theme.colors.primary, gap: spacing.md }}>
          <AppText variant="caption" weight="semibold" tone="onPrimary">OUTFIT IDEA FROM YOUR WARDROBE</AppText>
          <AppText variant="heading" tone="onPrimary">{outfit.name}</AppText>
          <AppText variant="body" tone="onPrimary">{outfitItems.map((i) => i.name).join(' · ')}</AppText>
          <Pressable
            onPress={() => router.navigate('/wardrobe')}
            accessibilityRole="button"
            style={[styles.ctaButton, { backgroundColor: theme.colors.surface, borderRadius: theme.radius.pill }]}>
            <AppText variant="label" weight="semibold" tone="primary">See outfit</AppText>
          </Pressable>
        </Card>
      ) : null}

      <View style={styles.quickRow}>
        {quickActions.map((a) => (
          <Pressable
            key={a.label}
            onPress={() => router.navigate(a.href)}
            accessibilityRole="button"
            style={styles.quickAction}>
            <View style={[styles.quickIcon, { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md }, theme.shadow]}>
              <SymbolView name={a.symbol} size={22} tintColor={theme.colors.primary} />
            </View>
            <AppText variant="caption" weight="medium">{a.label}</AppText>
          </Pressable>
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="New in Tunisian boutiques" action="See all" onAction={() => router.navigate('/shop')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }} style={{ marginHorizontal: -spacing.xl }}>
          <View style={{ width: spacing.xl - spacing.md }} />
          {demoProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} width={150} saved={isSaved(p.id)} onToggleSave={() => toggle(p)} />
          ))}
          <View style={{ width: spacing.xl - spacing.md }} />
        </ScrollView>
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Your wardrobe" action="Open" onAction={() => router.navigate('/wardrobe')} />
        <View style={styles.statsGrid}>
          <Stat value={demoWardrobe.length} label="Items" />
          <Stat value={demoOutfits.length} label="Saved outfits" />
          <Stat value={unworn} label="Never worn" />
        </View>
      </View>
    </Screen>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <Card style={styles.stat}>
      <AppText variant="heading">{value}</AppText>
      <AppText variant="caption" tone="muted">{label}</AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  ctaButton: { alignSelf: 'flex-start', minHeight: HIT_TARGET, paddingHorizontal: spacing.xl, justifyContent: 'center' },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
  quickAction: { alignItems: 'center', gap: spacing.sm, minWidth: 64 },
  quickIcon: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  statsGrid: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1, gap: spacing.xxs, padding: spacing.md },
});
