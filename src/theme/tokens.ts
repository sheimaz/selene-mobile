/**
 * Design tokens. Every screen and component reads colours, type, spacing,
 * radii and shadows from here — never hard-coded values — so switching theme
 * changes the look without touching functionality.
 *
 * All text/background colour pairs below are checked for WCAG AA (≥ 4.5:1).
 */

export type ThemeName = 'coquette' | 'minimalist';

export type ColorTokens = {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  text: string;
  textMuted: string;
  /** Brand colour safe for text and filled buttons (white text on top). */
  primary: string;
  onPrimary: string;
  /** Soft tint for chips, selected states and placeholders. */
  accentSoft: string;
  onAccentSoft: string;
  /** Decorative only (icons, illustration) — never for text. */
  decorative: string;
  success: string;
  danger: string;
  tabBar: string;
};

export type FontTokens = {
  display: string;
  body: string;
  bodyMedium: string;
  bodySemiBold: string;
};

export type Theme = {
  name: ThemeName;
  label: string;
  colors: ColorTokens;
  fonts: FontTokens;
  radius: { sm: number; md: number; lg: number; pill: number };
  /** Display headings: coquette uses a serif, minimalist a tracked sans. */
  displayLetterSpacing: number;
  shadow: {
    shadowColor: string;
    shadowOpacity: number;
    shadowRadius: number;
    shadowOffset: { width: number; height: number };
    elevation: number;
  };
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const typeScale = {
  caption: { fontSize: 12, lineHeight: 16 },
  label: { fontSize: 13, lineHeight: 18 },
  body: { fontSize: 15, lineHeight: 22 },
  title: { fontSize: 17, lineHeight: 24 },
  heading: { fontSize: 24, lineHeight: 30 },
  display: { fontSize: 30, lineHeight: 36 },
} as const;

/** Minimum touch target (Apple HIG). */
export const HIT_TARGET = 44;

const sansFonts = {
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodySemiBold: 'DMSans_600SemiBold',
};

export const themes: Record<ThemeName, Theme> = {
  coquette: {
    name: 'coquette',
    label: 'Pink Coquette',
    colors: {
      background: '#FFF6F8',
      surface: '#FFFFFF',
      surfaceMuted: '#FCE8EE',
      border: '#F3D6DF',
      text: '#3A2230',
      textMuted: '#735A68',
      primary: '#B03A64',
      onPrimary: '#FFFFFF',
      accentSoft: '#FBE0E8',
      onAccentSoft: '#B03A64',
      decorative: '#E8899F',
      success: '#2E7D5B',
      danger: '#B3261E',
      tabBar: '#FFFFFF',
    },
    fonts: { display: 'PlayfairDisplay_600SemiBold', ...sansFonts },
    radius: { sm: 10, md: 16, lg: 24, pill: 999 },
    displayLetterSpacing: 0,
    shadow: {
      shadowColor: '#B03A64',
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
  },
  minimalist: {
    name: 'minimalist',
    label: 'Minimalist',
    colors: {
      background: '#FAF8F5',
      surface: '#FFFFFF',
      surfaceMuted: '#F1ECE5',
      border: '#E6DFD5',
      text: '#1F1C19',
      textMuted: '#6B645C',
      primary: '#1F1C19',
      onPrimary: '#FFFFFF',
      accentSoft: '#F1ECE5',
      onAccentSoft: '#1F1C19',
      decorative: '#C9B8A3',
      success: '#2E6B4F',
      danger: '#A3261E',
      tabBar: '#FFFFFF',
    },
    fonts: { display: 'DMSans_500Medium', ...sansFonts },
    radius: { sm: 6, md: 10, lg: 14, pill: 999 },
    displayLetterSpacing: -0.5,
    shadow: {
      shadowColor: '#000000',
      shadowOpacity: 0.04,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
    },
  },
};

export const DEFAULT_THEME: ThemeName = 'coquette';
