import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { categorySymbol } from '@/components/product-card';
import { AppText } from '@/components/ui/app-text';
import { Card, DemoBadge, Placeholder, Screen } from '@/components/ui/primitives';
import { demoProducts } from '@/data/demo';
import { discountPercent, formatMoney } from '@/domain/money';
import { useWishlist } from '@/state/wishlist-store';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

export default function WishlistScreen() {
  const { theme } = useAppTheme();
  const { entries, toggle } = useWishlist();

  const saved = entries
    .map((entry) => ({ entry, product: demoProducts.find((p) => p.id === entry.productId) }))
    .filter((x): x is { entry: typeof x.entry; product: NonNullable<typeof x.product> } => !!x.product);

  // A drop only counts against the price she saved it at — never an invented "was" price.
  const drops = saved.filter(({ entry, product }) => discountPercent(product.price, entry.priceAtSave) !== null);

  return (
    <Screen title="Wishlist" subtitle={`${saved.length} saved`}>
      {drops.length > 0 ? (
        <Card style={[styles.banner, { backgroundColor: theme.colors.accentSoft }]}>
          <SymbolView name="arrow.down.circle.fill" size={24} tintColor={theme.colors.primary} />
          <AppText variant="label" weight="semibold" style={{ flex: 1, color: theme.colors.onAccentSoft }}>
            {drops.length === 1 ? '1 price drop' : `${drops.length} price drops`} since you saved
          </AppText>
        </Card>
      ) : null}

      {saved.length === 0 ? (
        <View style={styles.empty}>
          <Placeholder symbol="heart" size={48} />
          <AppText variant="title">Nothing saved yet</AppText>
          <AppText variant="body" tone="muted" style={{ textAlign: 'center' }}>
            Tap the heart on any product to keep track of it here.
          </AppText>
          <Pressable
            onPress={() => router.navigate('/shop')}
            accessibilityRole="button"
            style={[styles.primaryButton, { backgroundColor: theme.colors.primary, borderRadius: theme.radius.pill }]}>
            <AppText variant="label" weight="semibold" tone="onPrimary">Browse the shop</AppText>
          </Pressable>
        </View>
      ) : (
        <View style={{ gap: spacing.md }}>
          {saved.map(({ entry, product }) => {
            const drop = discountPercent(product.price, entry.priceAtSave);
            return (
              <Card key={product.id} style={styles.row}>
                <View style={[styles.thumb, { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radius.md }]}>
                  <Placeholder symbol={categorySymbol[product.category]} size={28} />
                </View>
                <View style={{ flex: 1, gap: spacing.xxs }}>
                  {product.source.kind === 'demo' ? <DemoBadge /> : null}
                  <AppText variant="label" weight="medium" numberOfLines={1}>{product.name}</AppText>
                  <AppText variant="caption" tone="muted">{product.retailer.name}</AppText>
                  <View style={styles.priceRow}>
                    <AppText variant="label" weight="semibold" tone="primary">{formatMoney(product.price)}</AppText>
                    {drop ? (
                      <AppText variant="caption" weight="semibold" tone="success">
                        −{drop}% from {formatMoney(entry.priceAtSave)}
                      </AppText>
                    ) : null}
                  </View>
                </View>
                <Pressable
                  onPress={() => toggle(product)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${product.name} from wishlist`}
                  style={styles.remove}>
                  <SymbolView name="heart.fill" size={20} tintColor={theme.colors.primary} />
                </Pressable>
              </Card>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  thumb: { width: 72, height: 88, alignItems: 'center', justifyContent: 'center' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm, flexWrap: 'wrap' },
  remove: { width: HIT_TARGET, height: HIT_TARGET, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl },
  primaryButton: { minHeight: HIT_TARGET, paddingHorizontal: spacing.xl, justifyContent: 'center' },
});
