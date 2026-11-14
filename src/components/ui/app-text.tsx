import { Text, type TextProps } from 'react-native';

import { useAppTheme } from '@/theme/theme-provider';
import { typeScale } from '@/theme/tokens';

type Variant = 'display' | 'heading' | 'title' | 'body' | 'label' | 'caption';
type Tone = 'default' | 'muted' | 'primary' | 'onPrimary' | 'success' | 'danger';
type Weight = 'regular' | 'medium' | 'semibold';

export type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  weight?: Weight;
};

export function AppText({ variant = 'body', tone = 'default', weight, style, ...rest }: AppTextProps) {
  const { theme } = useAppTheme();
  const { colors, fonts } = theme;

  const toneColor = {
    default: colors.text,
    muted: colors.textMuted,
    primary: colors.primary,
    onPrimary: colors.onPrimary,
    success: colors.success,
    danger: colors.danger,
  }[tone];

  const isDisplay = variant === 'display' || variant === 'heading';
  const resolvedWeight = weight ?? (variant === 'title' ? 'semibold' : 'regular');
  const fontFamily = isDisplay
    ? fonts.display
    : { regular: fonts.body, medium: fonts.bodyMedium, semibold: fonts.bodySemiBold }[resolvedWeight];

  return (
    <Text
      style={[
        typeScale[variant],
        { color: toneColor, fontFamily },
        isDisplay && { letterSpacing: theme.displayLetterSpacing },
        style,
      ]}
      {...rest}
    />
  );
}
