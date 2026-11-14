import * as WebBrowser from 'expo-web-browser';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import type { OnlineResult } from '@/api/search';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

import { AppText } from './ui/app-text';

function formatPrice(price: OnlineResult['price']): string {
  if (!price) return 'Price not shown';
  const symbol = price.currency === 'TND' ? 'DT' : price.currency;
  const amount = Number.isInteger(price.amount) ? String(price.amount) : price.amount.toFixed(3).replace('.', ',');
  return `${amount} ${symbol}`;
}

/** Domain for display; regex because React Native's URL polyfill is incomplete. */
function hostOf(url: string): string {
  const match = /^https?:\/\/([^/?#]+)/i.exec(url);
  return match ? match[1].replace(/^www\./i, '') : url;
}

export function OnlineResultCard({ result }: { result: OnlineResult }) {
  const { theme } = useAppTheme();
  const priceLabel = formatPrice(result.price);

  return (
    <Pressable
      onPress={() => WebBrowser.openBrowserAsync(result.url, { controlsColor: theme.colors.primary })}
      accessibilityRole="link"
      accessibilityLabel={`${result.name}, ${result.store}, ${priceLabel}. Opens the store page.`}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, opacity: pressed ? 0.85 : 1 },
        theme.shadow,
      ]}>
      <View style={{ flex: 1, gap: spacing.xxs }}>
        <AppText variant="label" weight="semibold" numberOfLines={2}>{result.name}</AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>
          {result.store} · {hostOf(result.url)}
        </AppText>
        <AppText variant="label" weight="semibold" tone={result.price ? 'primary' : 'muted'}>
          {priceLabel}
        </AppText>
        {result.note ? <AppText variant="caption" tone="muted">{result.note}</AppText> : null}
      </View>
      <SymbolView name="arrow.up.right.square" size={20} tintColor={theme.colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, minHeight: HIT_TARGET },
});
