import type { ReactNode } from 'react';
import {
  Text,
  View,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';
import { spacing, type ThemeColor } from '@/theme';

export type EditorialHeadingLevel = 'display' | 'h1' | 'h2' | 'h3';

export type EditorialHeadingProps = TextProps & {
  children?: ReactNode;
  level?: EditorialHeadingLevel;
  color?: ThemeColor;
};

/** Lora editorial heading. Defaults to level `h1` and the header accessibility role. */
export function EditorialHeading({
  children,
  level = 'h1',
  color = 'text',
  style,
  accessibilityRole = 'header',
  ...rest
}: EditorialHeadingProps) {
  const { colors, typography } = useDesignTheme();

  return (
    <Text
      accessibilityRole={accessibilityRole}
      style={[typography[level], { color: colors[color] }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export type BodyTextProps = TextProps & {
  children?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'accent';
};

/** Inter body text. Use `muted` for supporting copy and `accent` for copper emphasis. */
export function BodyText({
  children,
  size = 'md',
  tone = 'default',
  style,
  ...rest
}: BodyTextProps) {
  const { colors, typography } = useDesignTheme();
  const typeStyle =
    size === 'sm' ? typography.bodySmall : size === 'lg' ? typography.bodyLarge : typography.body;
  const color =
    tone === 'muted' ? colors.textSecondary : tone === 'accent' ? colors.accentText : colors.text;

  return (
    <Text style={[typeStyle, { color }, style]} {...rest}>
      {children}
    </Text>
  );
}

export type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  level?: 'h2' | 'h3';
  style?: StyleProp<ViewStyle>;
};

/** Section heading: optional metadata eyebrow, Lora title and muted description. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  level = 'h2',
  style,
}: SectionHeadingProps) {
  return (
    <View style={[{ gap: spacing.sm }, style]}>
      {eyebrow ? <MetadataLabel>{eyebrow}</MetadataLabel> : null}
      <EditorialHeading level={level}>{title}</EditorialHeading>
      {description ? (
        <BodyText size="sm" tone="muted">
          {description}
        </BodyText>
      ) : null}
    </View>
  );
}

export type MetadataLabelProps = TextProps & {
  children?: ReactNode;
  size?: 'sm' | 'md';
  tone?: 'muted' | 'default' | 'accent';
  uppercase?: boolean;
};

/** Inter Medium metadata label, used for eyebrows, counters and control labels. */
export function MetadataLabel({
  children,
  size = 'md',
  tone = 'muted',
  uppercase = true,
  style,
  ...rest
}: MetadataLabelProps) {
  const { colors, typography } = useDesignTheme();
  const typeStyle = size === 'sm' ? typography.metadataSmall : typography.metadata;
  const color =
    tone === 'accent' ? colors.accentText : tone === 'default' ? colors.text : colors.textSecondary;

  return (
    <Text
      style={[
        typeStyle,
        {
          color,
          textTransform: uppercase ? 'uppercase' : 'none',
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export type { TextStyle };
