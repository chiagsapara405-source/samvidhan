import '@/global.css';

import { Platform } from 'react-native';

import { motion } from './motion';
import {
  borderWidths,
  Colors,
  elevation,
  fontFamilies,
  iconSizes,
  layout,
  radii,
  spacing,
  typography,
  type ThemeColors,
  type ThemeMode,
} from './tokens';

export * from './brand';
export * from './motion';
export * from './tokens';

export type DesignTheme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  borderWidths: typeof borderWidths;
  typography: typeof typography;
  motion: typeof motion;
  elevation: (typeof elevation)[ThemeMode];
  layout: typeof layout;
  iconSizes: typeof iconSizes;
  fontFamilies: typeof fontFamilies;
};

export function getDesignTheme(mode: ThemeMode): DesignTheme {
  return {
    mode,
    colors: Colors[mode],
    spacing,
    radii,
    borderWidths,
    typography,
    motion,
    elevation: elevation[mode],
    layout,
    iconSizes,
    fontFamilies,
  };
}

export const lightTheme = getDesignTheme('light');
export const darkTheme = getDesignTheme('dark');

// Compatibility exports for earlier imports from '@/constants/theme'.
export const Fonts = {
  sans: fontFamilies.body,
  serif: fontFamilies.display,
  rounded: fontFamilies.bodyMedium,
  mono: fontFamilies.mono,
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = layout.contentMaxWidth;

export type ThemeColor = keyof ThemeColors;
export type ThemeName = ThemeMode;
