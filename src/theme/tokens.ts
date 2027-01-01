import { Platform, StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

export type ThemeMode = 'light' | 'dark';

/**
 * Light palette — Premium Editorial Library.
 *
 * The locked brand values are:
 * - Background: #F4F0E7 (warm paper)
 * - Primary / Midnight Navy: #172333
 * - Accent / Burnished Copper: #B66A45
 * - Border / Soft Stone: #DCD3C3
 * - Primary text: #252A30
 *
 * `accent` is the locked brand copper. Use `accentText` for copper text and
 * icons on light surfaces, because #B66A45 does not meet 4.5:1 contrast there.
 * `controlBorder` meets 3:1 against both background and surface for inputs.
 *
 * Keys named `backgroundElement`, `backgroundReading` and `backgroundSelected`
 * are compatibility aliases for the original theme API. New code should use
 * `surface`, `surfaceReading` and `surfaceSelected`.
 */
const lightColors = {
  // Brand
  primary: '#172333',
  accent: '#B66A45',
  accentText: '#8A4B2D',
  accentSoft: '#EFE0D5',

  // Surfaces
  background: '#F4F0E7',
  surface: '#FBF8F2',
  surfaceReading: '#FCFAF5',
  surfaceSelected: '#E9E2D5',
  surfaceMuted: '#EFE9DE',

  // Lines
  border: '#DCD3C3',
  borderStrong: '#B8AB96',
  controlBorder: '#8D806B',
  focusRing: '#B66A45',

  // Text
  text: '#252A30',
  textSecondary: '#5A6068',
  textOnPrimary: '#FBF8F2',

  // Actions
  actionPrimaryBackground: '#172333',
  actionPrimaryText: '#FBF8F2',
  actionSecondaryBackground: '#FBF8F2',
  actionSecondaryText: '#252A30',

  // Overlays
  scrim: 'rgba(17, 22, 31, 0.56)',

  // Compatibility aliases (original app theme keys)
  backgroundElement: '#FBF8F2',
  backgroundReading: '#FCFAF5',
  backgroundSelected: '#E9E2D5',
} as const;

export type ThemeColors = { [K in keyof typeof lightColors]: string };

/**
 * Dark palette — deep navy/charcoal with warm-white text and muted copper.
 * This is a separate design, not an inversion of the light palette.
 */
export const darkColors: ThemeColors = {
  // Brand
  primary: '#172333',
  accent: '#C68B66',
  accentText: '#D9A27F',
  accentSoft: '#2A211B',

  // Surfaces
  background: '#10151D',
  surface: '#181F2A',
  surfaceReading: '#1A212C',
  surfaceSelected: '#243040',
  surfaceMuted: '#141B24',

  // Lines
  border: '#2D3644',
  borderStrong: '#3D4A5C',
  controlBorder: '#69768A',
  focusRing: '#D9A27F',

  // Text
  text: '#F1ECE2',
  textSecondary: '#B7B3AA',
  textOnPrimary: '#172333',

  // Actions
  actionPrimaryBackground: '#E8E1D3',
  actionPrimaryText: '#172333',
  actionSecondaryBackground: '#1D2531',
  actionSecondaryText: '#F1ECE2',

  // Overlays
  scrim: 'rgba(4, 7, 11, 0.72)',

  // Compatibility aliases (original app theme keys)
  backgroundElement: '#181F2A',
  backgroundReading: '#1A212C',
  backgroundSelected: '#243040',
};

export const Colors = {
  light: lightColors as ThemeColors,
  dark: darkColors,
} as const;

export const lightColorValues = lightColors;

/**
 * Font families loaded in `src/app/_layout.tsx` with `expo-font`.
 * Do not pair these with `fontWeight`: each weight is its own loaded family,
 * and combining a custom family with fontWeight can fall back on Android.
 */
export const fontFamilies = {
  display: 'Lora_600SemiBold',
  displayRegular: 'Lora_400Regular',
  displayMedium: 'Lora_500Medium',
  displayBold: 'Lora_700Bold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  mono: Platform.select({
    ios: 'ui-monospace',
    android: 'monospace',
    web: 'var(--font-mono)',
    default: 'monospace',
  }),
} as const;

/**
 * Editorial type scale.
 * - Headings: Lora (display)
 * - Body, buttons and navigation: Inter
 * - Metadata: Inter Medium
 */
export const typography = {
  display: {
    fontFamily: fontFamilies.display,
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.6,
  },
  h1: {
    fontFamily: fontFamilies.display,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.3,
  },
  h2: {
    fontFamily: fontFamilies.display,
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.2,
  },
  h3: {
    fontFamily: fontFamilies.display,
    fontSize: 21,
    lineHeight: 29,
  },
  bodyLarge: {
    fontFamily: fontFamilies.body,
    fontSize: 18,
    lineHeight: 29,
  },
  body: {
    fontFamily: fontFamilies.body,
    fontSize: 16,
    lineHeight: 26,
  },
  bodySmall: {
    fontFamily: fontFamilies.body,
    fontSize: 14,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 16,
    lineHeight: 26,
  },
  button: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  navigation: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
  },
  metadata: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
  },
  metadataSmall: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.4,
  },
  eyebrow: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 1.6,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;

/** Reader text sizes. Kept here so future readers use one scale. */
export const readingSizes = {
  small: { fontSize: 16, lineHeight: 26 },
  medium: { fontSize: 18, lineHeight: 29 },
  large: { fontSize: 21, lineHeight: 34 },
} as const satisfies Record<string, TextStyle>;

export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export type SpacingToken = keyof typeof spacing;

/** Restrained corner radius scale. Avoid pill shapes except for chips and avatars. */
export const radii = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radii;

export const borderWidths = {
  none: 0,
  hairline: StyleSheet.hairlineWidth,
  thin: 1,
  accent: 2,
  strong: 3,
} as const;

export type ElevationLevel = 'none' | 'sm' | 'md';

/**
 * Elevation is deliberately subtle. Prefer a border over a shadow on Android.
 * Dark surfaces rely mostly on tone and borders, not shadow.
 */
export const elevation: Record<ThemeMode, Record<ElevationLevel, ViewStyle>> = {
  light: {
    none: {},
    sm: {
      shadowColor: lightColors.primary,
      shadowOpacity: 0.06,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
    },
    md: {
      shadowColor: lightColors.primary,
      shadowOpacity: 0.1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 6 },
      elevation: 3,
    },
  },
  dark: {
    none: {},
    sm: {
      shadowColor: '#000000',
      shadowOpacity: 0.24,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
    },
    md: {
      shadowColor: '#000000',
      shadowOpacity: 0.32,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 6 },
      elevation: 3,
    },
  },
};

export const layout = {
  contentMaxWidth: 720,
  screenPaddingHorizontal: spacing['2xl'],
  screenPaddingTop: spacing.xl,
  screenPaddingBottom: 36,
  screenGap: spacing['2xl'],
  minTouchTarget: 44,
  controlHeight: 48,
  /** Reserved for the Hybrid navigation bottom bar planned for Stage B. */
  bottomNavHeight: 64,
  bottomNavContentInset: 96,
} as const;

export const iconSizes = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

export type IconSizeToken = keyof typeof iconSizes;
