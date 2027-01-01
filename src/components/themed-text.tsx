import { StyleSheet, Text, type TextProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { fontFamilies, typography } from '@/theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

type FontKind = 'Inter' | 'Lora';

function resolveFamily(kind: FontKind, weight: string | number | undefined) {
  const numericWeight = String(weight ?? '');
  if (kind === 'Lora') {
    if (numericWeight === '700' || numericWeight === 'bold') return fontFamilies.displayBold;
    if (numericWeight === '500') return fontFamilies.displayMedium;
    if (numericWeight === '400' || numericWeight === 'normal' || !numericWeight) {
      return fontFamilies.displayRegular;
    }
    return fontFamilies.display;
  }
  if (
    numericWeight === '700' ||
    numericWeight === '800' ||
    numericWeight === '900' ||
    numericWeight === 'bold'
  ) {
    return fontFamilies.bodyBold;
  }
  if (numericWeight === '600') return fontFamilies.bodySemiBold;
  if (numericWeight === '500') return fontFamilies.bodyMedium;
  return fontFamilies.body;
}

/**
 * Compatibility text component used by existing screens.
 * New code should prefer the typography primitives in `@/components/ui`.
 *
 * Legacy styles set `fontWeight` with the system font. With custom fonts each
 * weight is a separate family, so when `fontWeight` is present this component
 * maps it to the matching Inter or Lora family and removes `fontWeight` to avoid
 * Android fallback. Explicit families and typography tokens without a weight
 * keep their family unchanged.
 */
export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const flattened = StyleSheet.flatten(style) ?? {};
  const { fontWeight, ...styleRest } = flattened;
  const explicitFamily =
    typeof flattened.fontFamily === 'string' ? flattened.fontFamily : undefined;

  let family = explicitFamily;
  if (fontWeight !== undefined) {
    const isLora = explicitFamily
      ? explicitFamily === 'serif' || explicitFamily.startsWith('Lora')
      : type === 'title' || type === 'subtitle';
    const isInter = explicitFamily
      ? explicitFamily.startsWith('Inter')
      : type !== 'code' && type !== 'title' && type !== 'subtitle';
    if (isLora) family = resolveFamily('Lora', fontWeight);
    else if (isInter) family = resolveFamily('Inter', fontWeight);
  } else if (!explicitFamily && (type === 'title' || type === 'subtitle')) {
    family = fontFamilies.display;
  }

  const { fontFamily: _unusedFamily, ...styleWithoutFamily } = styleRest;

  return (
    <Text
      style={[
        { color: theme[themeColor ?? 'text'] },
        type === 'default' && styles.default,
        type === 'title' && styles.title,
        type === 'small' && styles.small,
        type === 'smallBold' && styles.smallBold,
        type === 'subtitle' && styles.subtitle,
        type === 'link' && styles.link,
        type === 'linkPrimary' && [styles.linkPrimary, { color: theme.accentText }],
        type === 'code' && styles.code,
        family ? [styleWithoutFamily, { fontFamily: family }] : styleWithoutFamily,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: { ...typography.bodySmall },
  smallBold: { ...typography.bodySmall, fontFamily: fontFamilies.bodySemiBold },
  default: { ...typography.body },
  title: { ...typography.display },
  subtitle: { ...typography.h2 },
  link: { ...typography.bodySmall },
  linkPrimary: { ...typography.bodySmall, fontFamily: fontFamilies.bodyMedium },
  code: { fontFamily: fontFamilies.mono, fontSize: 12, lineHeight: 18 },
});
