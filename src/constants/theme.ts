/**
 * Compatibility entry point.
 *
 * The design system now lives in `src/theme`. This file re-exports the
 * existing names so current screens keep working without edits.
 */
export { BottomTabInset, Colors, Fonts, MaxContentWidth, Spacing } from '@/theme';

export type { ThemeColor, ThemeColors, ThemeMode, ThemeName } from '@/theme';
