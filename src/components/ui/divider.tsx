import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths } from '@/theme';

export type DividerProps = {
  tone?: 'default' | 'strong' | 'accent';
  vertical?: boolean;
  /** Extra space along the divider, in px. */
  inset?: number;
  style?: StyleProp<ViewStyle>;
};

/** Hairline divider. Purely decorative; hidden from screen readers. */
export function Divider({ tone = 'default', vertical = false, inset = 0, style }: DividerProps) {
  const { colors } = useDesignTheme();
  const color =
    tone === 'accent' ? colors.accent : tone === 'strong' ? colors.borderStrong : colors.border;

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        vertical
          ? { width: borderWidths.hairline, alignSelf: 'stretch', marginVertical: inset }
          : { height: borderWidths.hairline, alignSelf: 'stretch', marginHorizontal: inset },
        { backgroundColor: color },
        style,
      ]}
    />
  );
}
