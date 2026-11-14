import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView, type SFSymbol } from 'expo-symbols';

import { discountPercent, formatMoney } from '@/domain/money';
import type { Category, Product } from '@/domain/types';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

import { AppText } from './ui/app-text';
import { DemoBadge, Placeholder } from './ui/primitives';

export const categorySymbol: Record<Category, SFSymbol> = {
  tops: 'tshirt',
  bottoms: 'figure.stand.dress',
  dresses: 'figure.stand.dress',
  outerwear: 'jacket',
  shoes: 'shoeprints.fill',
  bags: 'bag',
  accessories: 'sparkles',
};

type Props = {
  product: Product;
  saved: boolean;
  onToggleSave: () => void;
  onPress?: () => void;
  width?: number;
};

export function ProductCard({ product, saved, onToggleSave, onPress, width }: Props) {
  const { theme } = useAppTheme();
  const discount = discountPercent(product.price, product.originalPrice);
  const priceLabel = formatMoney(product.price);

  return (
    <View style={[styles.wrap, width ? { width } : { flex: 1 }]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ${product.retailer.name}, ${priceLabel}`}
        style={({ pressed }) => [
          styles.image,
          { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radius.md, opacity: pressed ? 0.9 : 1 },
        ]}>
        <Placeholder symbol={categorySymbol[product.category]} />
        {product.source.kind === 'demo' ? (
          <View style={styles.badge}><DemoBadge /></View>
        ) : null}
      </Pressable>
      <Pressable
        onPress={onToggleSave}
        accessibilityRole="button"
        accessibilityLabel={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        accessibilityState={{ selected: saved }}
        style={[styles.heart, { backgroundColor: theme.colors.surface, borderRadius: theme.radius.pill }]}>
        <SymbolView name={saved ? 'heart.fill' : 'heart'} size={18} tintColor={theme.colors.primary} />
      </Pressable>

      <View style={styles.meta}>
        <AppText variant="label" weight="medium" numberOfLines={1}>{product.name}</AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>{product.retailer.name}</AppText>
        <View style={styles.priceRow}>
          <AppText variant="label" weight="semibold" tone="primary">{priceLabel}</AppText>
          {discount && product.originalPrice ? (
            <>
              <AppText variant="caption" tone="muted" style={styles.strike}>{formatMoney(product.originalPrice)}</AppText>
              <AppText variant="caption" weight="semibold" tone="success">−{discount}%</AppText>
            </>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  image: { aspectRatio: 3 / 4, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: spacing.sm, left: spacing.sm },
  heart: {
    position: 'absolute', top: spacing.xs, right: spacing.xs,
    width: HIT_TARGET, height: HIT_TARGET, alignItems: 'center', justifyContent: 'center',
  },
  meta: { gap: spacing.xxs, paddingHorizontal: spacing.xxs },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs, flexWrap: 'wrap' },
  strike: { textDecorationLine: 'line-through' },
});
