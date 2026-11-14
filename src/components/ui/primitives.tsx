import { SymbolView, type SFSymbol } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

import { AppText } from './app-text';

/** Scrollable screen with theme background and a large title. */
export function Screen({ title, subtitle, right, children }: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  const { theme } = useAppTheme();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={styles.screenContent} contentInsetAdjustmentBehavior="automatic">
        <View style={styles.header}>
          <View style={{ flex: 1, gap: spacing.xxs }}>
            {subtitle ? <AppText variant="label" tone="muted">{subtitle}</AppText> : null}
            <AppText variant="display" accessibilityRole="header">{title}</AppText>
          </View>
          {right}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Card({ style, ...rest }: ViewProps) {
  const { theme } = useAppTheme();
  return (
    <View
      style={[
        { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, padding: spacing.lg },
        theme.shadow,
        style,
      ]}
      {...rest}
    />
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <AppText variant="title" accessibilityRole="header">{title}</AppText>
      {action && onAction ? (
        <Pressable onPress={onAction} hitSlop={12} accessibilityRole="button">
          <AppText variant="label" tone="primary" weight="semibold">{action}</AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  const { theme } = useAppTheme();
  const { colors } = theme;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          borderRadius: theme.radius.pill,
          backgroundColor: selected ? colors.primary : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}>
      <AppText variant="label" weight="medium" tone={selected ? 'onPrimary' : 'default'}>{label}</AppText>
    </Pressable>
  );
}

export function IconButton({ symbol, label, onPress, filled }: {
  symbol: SFSymbol;
  label: string;
  onPress?: () => void;
  filled?: boolean;
}) {
  const { theme } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.iconButton,
        { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, opacity: pressed ? 0.7 : 1 },
        theme.shadow,
      ]}>
      <SymbolView name={symbol} size={20} tintColor={filled ? theme.colors.primary : theme.colors.text} />
    </Pressable>
  );
}

/** Always shown on demo content so it is never mistaken for verified data. */
export function DemoBadge() {
  const { theme } = useAppTheme();
  return (
    <View
      style={[styles.demoBadge, { backgroundColor: theme.colors.accentSoft, borderRadius: theme.radius.sm }]}
      accessibilityLabel="Demo data, not a real product">
      <AppText variant="caption" weight="semibold" style={{ color: theme.colors.onAccentSoft }}>DEMO</AppText>
    </View>
  );
}

export function Placeholder({ symbol, size = 40 }: { symbol: SFSymbol; size?: number }) {
  const { theme } = useAppTheme();
  return <SymbolView name={symbol} size={size} tintColor={theme.colors.decorative} />;
}

const styles = StyleSheet.create({
  screenContent: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  chip: { minHeight: HIT_TARGET, paddingHorizontal: spacing.lg, justifyContent: 'center', borderWidth: 1 },
  iconButton: { width: HIT_TARGET, height: HIT_TARGET, alignItems: 'center', justifyContent: 'center' },
  demoBadge: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, alignSelf: 'flex-start' },
});
