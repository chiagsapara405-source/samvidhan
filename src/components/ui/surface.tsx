import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';
import {
  borderWidths,
  radii,
  spacing,
  type ElevationLevel,
  type RadiusToken,
  type SpacingToken,
  type ThemeColor,
} from '@/theme';

export type SurfaceTone = 'default' | 'reading' | 'selected' | 'accent';
export type SurfaceElevation = ElevationLevel;

export type SurfaceProps = PropsWithChildren<{
  tone?: SurfaceTone;
  padding?: SpacingToken;
  elevation?: SurfaceElevation;
  bordered?: boolean;
  radius?: RadiusToken;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}>;

const toneColors: Record<SurfaceTone, ThemeColor> = {
  default: 'surface',
  reading: 'surfaceReading',
  selected: 'surfaceSelected',
  accent: 'accentSoft',
};

/**
 * Surface/Card primitive. Uses a subtle border by default; shadow is optional.
 * When `onPress` is provided it becomes an accessible button with restrained
 * press feedback (opacity only, so reduced motion is unaffected).
 */
export function Surface({
  children,
  tone = 'default',
  padding = 'xl',
  elevation = 'none',
  bordered = true,
  radius = 'lg',
  onPress,
  accessibilityLabel,
  accessibilityHint,
  style,
}: SurfaceProps) {
  const { colors, motion, elevation: elevationTokens } = useDesignTheme();

  const baseStyle = {
    backgroundColor: colors[toneColors[tone]],
    borderRadius: radii[radius],
    padding: spacing[padding],
    borderWidth: bordered ? borderWidths.thin : borderWidths.none,
    borderColor: tone === 'accent' ? colors.accent : colors.border,
  } satisfies ViewStyle;

  const elevationStyle = elevation === 'none' ? undefined : elevationTokens[elevation];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        onPress={onPress}
        style={({ pressed }) => [
          styles.surface,
          baseStyle,
          elevationStyle,
          { opacity: pressed ? motion.opacity.pressed : 1 },
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[styles.surface, baseStyle, elevationStyle, style]}>{children}</View>;
}

/** Card is an alias of Surface for card-like content. */
export function Card(props: SurfaceProps) {
  return <Surface {...props} />;
}

const styles = StyleSheet.create({
  surface: { minWidth: 0 },
});
