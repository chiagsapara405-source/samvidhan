import { Image } from 'expo-image';
import type { PropsWithChildren } from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useDesignTheme } from '@/hooks/use-theme';

import emblemLight from '../../../assets/images/brand/samvidhan-emblem-light-3x.png';
import emblemDark from '../../../assets/images/brand/samvidhan-emblem-dark-3x.png';
import emblemMono from '../../../assets/images/brand/samvidhan-emblem-mono-3x.png';
import wordmarkLight from '../../../assets/images/brand/samvidhan-wordmark-light-3x.png';
import wordmarkDark from '../../../assets/images/brand/samvidhan-wordmark-dark-3x.png';
import wordmarkMono from '../../../assets/images/brand/samvidhan-wordmark-mono-3x.png';

/** Width divided by height of the exported wordmark artwork, including clear space. */
export const WORDMARK_ASPECT_RATIO = 8.765;

type BrandTone = 'auto' | 'mono';

function artworkForMode(mode: 'light' | 'dark', tone: BrandTone) {
  if (tone === 'mono') return 'mono';
  return mode;
}

/** Original Samvidhan emblem: a flame of learning above an open book in a fine-line seal. */
export function BrandEmblem({
  size = 40,
  tone = 'auto',
  accessibilityLabel,
}: {
  size?: number;
  tone?: BrandTone;
  accessibilityLabel?: string;
}) {
  const { mode } = useDesignTheme();
  const variant = artworkForMode(mode, tone);
  const source = variant === 'dark' ? emblemDark : variant === 'mono' ? emblemMono : emblemLight;

  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      contentFit="contain"
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    />
  );
}

/** Custom SAMVIDHAN wordmark artwork. Decorative when it sits beside the emblem. */
export function BrandWordmark({
  height = 20,
  tone = 'auto',
  accessibilityLabel,
}: {
  height?: number;
  tone?: BrandTone;
  accessibilityLabel?: string;
}) {
  const { mode } = useDesignTheme();
  const variant = artworkForMode(mode, tone);
  const source =
    variant === 'dark' ? wordmarkDark : variant === 'mono' ? wordmarkMono : wordmarkLight;

  return (
    <Image
      source={source}
      style={{ width: Math.round(height * WORDMARK_ASPECT_RATIO), height }}
      contentFit="contain"
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    />
  );
}

/** Horizontal brand lockup used in the home header. */
export function BrandLockup({
  emblemSize = 38,
  wordmarkHeight = 18,
  subtitle = 'Constitution of India',
}: {
  emblemSize?: number;
  wordmarkHeight?: number;
  subtitle?: string;
}) {
  const { colors, typography } = useDesignTheme();

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Samvidhan. ${subtitle}.`}
      style={styles.lockup}
    >
      <BrandEmblem size={emblemSize} />
      <View style={styles.lockupText}>
        <BrandWordmark height={wordmarkHeight} />
        <Text style={[typography.metadataSmall, { color: colors.textSecondary }]}>{subtitle}</Text>
      </View>
    </View>
  );
}

export function BrandLockupText({
  children,
  style,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle | TextStyle> }>) {
  return <View style={[styles.lockupText, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  lockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minWidth: 0,
    flexShrink: 1,
  },
  lockupText: {
    gap: 3,
    minWidth: 0,
    flexShrink: 1,
  },
});
