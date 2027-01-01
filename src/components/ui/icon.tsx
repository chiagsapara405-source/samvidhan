import { Text, type StyleProp, type TextStyle } from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';
import { fontFamilies, iconSizes, type IconSizeToken, type ThemeColor } from '@/theme';

/**
 * Single glyph set for the current stage. These glyphs are already used across
 * the app and are available without an icon dependency. Keep the name stable
 * if a vector icon set replaces these glyphs later.
 */
export const iconGlyphs = {
  back: '‹',
  forward: '›',
  arrowRight: '→',
  arrowLeft: '←',
  arrowUpRight: '↗',
  arrowUp: '↑',
  chevronDown: '⌄',
  search: '⌕',
  close: '×',
  check: '✓',
  bookmark: '☆',
  bookmarkFilled: '★',
  share: '↗',
  menu: '≡',
  home: '⌂',
} as const;

export type IconName = keyof typeof iconGlyphs;

export type IconProps = {
  name: IconName;
  size?: IconSizeToken;
  color?: ThemeColor;
  /** Provide a label only when the icon carries meaning without nearby text. */
  label?: string;
  style?: StyleProp<TextStyle>;
};

/**
 * Minimal icon primitive. Icons use the Inter Medium family and a single
 * size scale. Decorative icons are hidden from accessibility by default.
 */
export function Icon({ name, size = 'md', color = 'textSecondary', label, style }: IconProps) {
  const { colors } = useDesignTheme();
  const fontSize = iconSizes[size];

  return (
    <Text
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
      accessibilityElementsHidden={!label}
      style={[
        {
          fontFamily: fontFamilies.bodyMedium,
          fontSize,
          lineHeight: Math.round(fontSize * 1.2),
          color: colors[color],
        },
        style,
      ]}
    >
      {iconGlyphs[name]}
    </Text>
  );
}
