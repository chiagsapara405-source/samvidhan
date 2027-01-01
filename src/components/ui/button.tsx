import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, layout, radii, spacing } from '@/theme';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const heights: Record<ButtonSize, number> = {
  sm: layout.minTouchTarget,
  md: layout.controlHeight,
  lg: 52,
};

const horizontalPadding: Record<ButtonSize, number> = {
  sm: spacing.lg,
  md: spacing.xl,
  lg: spacing['2xl'],
};

/**
 * Primary and secondary button primitive.
 * Primary buttons use Midnight Navy on light and warm paper on dark.
 * All sizes keep a touch target of at least 44 px.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: ButtonProps) {
  const { colors, motion, typography } = useDesignTheme();
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        {
          minHeight: heights[size],
          paddingHorizontal: horizontalPadding[size],
          backgroundColor: isPrimary
            ? colors.actionPrimaryBackground
            : colors.actionSecondaryBackground,
          borderColor: isPrimary ? colors.actionPrimaryBackground : colors.controlBorder,
          opacity: disabled ? motion.opacity.disabled : pressed ? motion.opacity.pressed : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text
        style={[
          typography.button,
          styles.label,
          { color: isPrimary ? colors.actionPrimaryText : colors.actionSecondaryText },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export type FixedVariantButtonProps = Omit<ButtonProps, 'variant'>;

export function PrimaryButton(props: FixedVariantButtonProps) {
  return <Button {...props} variant="primary" />;
}

export function SecondaryButton(props: FixedVariantButtonProps) {
  return <Button {...props} variant="secondary" />;
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: borderWidths.thin,
    borderRadius: radii.md,
  },
  label: { textAlign: 'center' },
  icon: { alignItems: 'center', justifyContent: 'center' },
});
