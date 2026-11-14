import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView, type SFSymbol } from 'expo-symbols';

import { AppText } from '@/components/ui/app-text';
import { Card, Screen, SectionHeader } from '@/components/ui/primitives';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing, themes, type ThemeName } from '@/theme/tokens';

const settings: { label: string; hint: string; symbol: SFSymbol }[] = [
  { label: 'Style preferences', hint: 'Colours, fits, occasions', symbol: 'paintpalette' },
  { label: 'Sizes', hint: 'For size-confirmed suggestions', symbol: 'ruler' },
  { label: 'Budget', hint: 'In Tunisian dinars', symbol: 'banknote' },
  { label: 'Notifications', hint: 'Price drops and outfit ideas', symbol: 'bell' },
  { label: 'Privacy', hint: 'Your photos stay yours', symbol: 'lock' },
];

export default function ProfileScreen() {
  const { theme, setTheme } = useAppTheme();

  return (
    <Screen title="Profile">
      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Theme" />
        <View style={styles.themeRow}>
          {(Object.keys(themes) as ThemeName[]).map((name) => {
            const t = themes[name];
            const selected = theme.name === name;
            return (
              <Pressable
                key={name}
                onPress={() => setTheme(name)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`${t.label} theme`}
                style={[
                  styles.themeOption,
                  {
                    backgroundColor: t.colors.background,
                    borderRadius: theme.radius.lg,
                    borderColor: selected ? theme.colors.primary : theme.colors.border,
                    borderWidth: selected ? 2 : 1,
                  },
                ]}>
                <View style={styles.swatches}>
                  {[t.colors.primary, t.colors.decorative, t.colors.surfaceMuted].map((c) => (
                    <View key={c} style={[styles.swatch, { backgroundColor: c, borderColor: t.colors.border }]} />
                  ))}
                </View>
                <AppText variant="label" weight="semibold" style={{ color: t.colors.text, fontFamily: t.fonts.display }}>
                  {t.label}
                </AppText>
                {selected ? <SymbolView name="checkmark.circle.fill" size={20} tintColor={theme.colors.primary} /> : null}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Settings" />
        <Card style={{ padding: 0 }}>
          {settings.map((s, i) => (
            <Pressable
              key={s.label}
              accessibilityRole="button"
              style={[
                styles.settingRow,
                i < settings.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.border },
              ]}>
              <SymbolView name={s.symbol} size={20} tintColor={theme.colors.primary} />
              <View style={{ flex: 1 }}>
                <AppText variant="label" weight="medium">{s.label}</AppText>
                <AppText variant="caption" tone="muted">{s.hint}</AppText>
              </View>
              <SymbolView name="chevron.right" size={14} tintColor={theme.colors.textMuted} />
            </Pressable>
          ))}
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  themeRow: { flexDirection: 'row', gap: spacing.md },
  themeOption: { flex: 1, padding: spacing.lg, gap: spacing.sm, minHeight: 120 },
  swatches: { flexDirection: 'row', gap: spacing.xs },
  swatch: { width: 22, height: 22, borderRadius: 11, borderWidth: 1 },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, minHeight: HIT_TARGET + 16 },
});
