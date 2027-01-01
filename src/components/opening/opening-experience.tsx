import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { BrandEmblem, BrandWordmark } from '@/components/brand/samvidhan-brand';
import { BodyText } from '@/components/ui/typography';
import { useAppShell } from '@/context/app-shell';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { useDesignTheme } from '@/hooks/use-theme';
import { brand, motion, resolveMotionDuration } from '@/theme';

const sequence = {
  background: 180,
  emblem: 260,
  wordmark: 200,
  divider: 200,
  tagline: 240,
  hold: 200,
  exit: 260,
};

type MotionValues = {
  backgroundOpacity: Animated.Value;
  emblemOpacity: Animated.Value;
  emblemScale: Animated.Value;
  wordmarkOpacity: Animated.Value;
  dividerProgress: Animated.Value;
  taglineOpacity: Animated.Value;
  exitOpacity: Animated.Value;
};

/**
 * Branded cold-launch opening: background fade, emblem reveal with a subtle
 * scale, wordmark reveal, copper divider reveal, tagline fade, then a smooth
 * transition into Home. Runs once per app runtime; reduced motion shows the
 * final frame without movement.
 */
export function OpeningExperience() {
  const { openingVisible, homeReady, finishOpening } = useAppShell();
  const reduceMotion = useReducedMotion();
  const { colors } = useDesignTheme();
  const [animationDone, setAnimationDone] = useState(false);

  const [motionValues] = useState<MotionValues>(() => ({
    backgroundOpacity: new Animated.Value(0),
    emblemOpacity: new Animated.Value(0),
    emblemScale: new Animated.Value(0.94),
    wordmarkOpacity: new Animated.Value(0),
    dividerProgress: new Animated.Value(0),
    taglineOpacity: new Animated.Value(0),
    exitOpacity: new Animated.Value(1),
  }));

  const {
    backgroundOpacity,
    emblemOpacity,
    emblemScale,
    wordmarkOpacity,
    dividerProgress,
    taglineOpacity,
  } = motionValues;

  useEffect(() => {
    if (!openingVisible) return;
    let active = true;

    const duration = (ms: number) => resolveMotionDuration(ms, reduceMotion);
    const fadeIn = (value: Animated.Value, ms: number) =>
      Animated.timing(value, {
        toValue: 1,
        duration: duration(ms),
        easing: motion.easing.enter,
        useNativeDriver: true,
      });

    const steps: Animated.CompositeAnimation[] = [
      fadeIn(backgroundOpacity, sequence.background),
      Animated.parallel([
        fadeIn(emblemOpacity, sequence.emblem),
        Animated.timing(emblemScale, {
          toValue: 1,
          duration: duration(sequence.emblem),
          easing: motion.easing.enter,
          useNativeDriver: true,
        }),
      ]),
      fadeIn(wordmarkOpacity, sequence.wordmark),
      Animated.timing(dividerProgress, {
        toValue: 1,
        duration: duration(sequence.divider),
        easing: motion.easing.enter,
        useNativeDriver: true,
      }),
      fadeIn(taglineOpacity, sequence.tagline),
      Animated.timing(motionValues.exitOpacity, {
        toValue: 1,
        duration: duration(sequence.hold),
        easing: motion.easing.linear,
        useNativeDriver: true,
      }),
    ];

    Animated.sequence(steps).start(({ finished }) => {
      if (active && finished) setAnimationDone(true);
    });

    return () => {
      active = false;
    };
  }, [
    backgroundOpacity,
    dividerProgress,
    emblemOpacity,
    emblemScale,
    motionValues,
    openingVisible,
    reduceMotion,
    taglineOpacity,
    wordmarkOpacity,
  ]);

  useEffect(() => {
    if (!animationDone || !homeReady || !openingVisible) return;
    Animated.timing(motionValues.exitOpacity, {
      toValue: 0,
      duration: resolveMotionDuration(sequence.exit, reduceMotion),
      easing: motion.easing.exit,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) finishOpening();
    });
  }, [animationDone, finishOpening, homeReady, motionValues, openingVisible, reduceMotion]);

  if (!openingVisible) return null;

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="auto"
      style={[StyleSheet.absoluteFill, styles.overlay, { opacity: motionValues.exitOpacity }]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          styles.background,
          { backgroundColor: colors.background, opacity: backgroundOpacity },
        ]}
      />
      <View style={styles.content}>
        <Animated.View
          style={{
            opacity: emblemOpacity,
            transform: [{ scale: emblemScale }],
          }}
        >
          <BrandEmblem size={64} />
        </Animated.View>

        <Animated.View style={{ opacity: wordmarkOpacity }}>
          <BrandWordmark height={22} />
        </Animated.View>

        <Animated.View
          style={[
            styles.divider,
            {
              backgroundColor: colors.accent,
              opacity: dividerProgress,
              transform: [{ scaleX: dividerProgress }],
            },
          ]}
        />

        <Animated.View style={{ opacity: taglineOpacity }}>
          <BodyText size="sm" tone="muted" style={styles.tagline}>
            {brand.tagline}
          </BodyText>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: { zIndex: 10 },
  background: { position: 'absolute' },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 32,
  },
  divider: {
    width: 56,
    height: 2,
    borderRadius: 1,
    marginTop: 2,
  },
  tagline: { textAlign: 'center' },
});
