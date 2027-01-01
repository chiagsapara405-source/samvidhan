import type { ComponentRef, PropsWithChildren, ReactNode, Ref } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useDesignTheme } from '@/hooks/use-theme';
import { layout, spacing } from '@/theme';

export type ScreenProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
  /** Set to false for fixed layouts such as forms or future tab roots. */
  scroll?: boolean;
  scrollViewRef?: Ref<ComponentRef<typeof ScrollView>>;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  scrollEventThrottle?: number;
  showsVerticalScrollIndicator?: boolean;
  overlay?: ReactNode;
}>;

/**
 * Screen/container primitive. Provides the app background, safe area,
 * centered editorial measure and consistent page padding.
 */
export function Screen({
  children,
  contentStyle,
  scroll = true,
  scrollViewRef,
  onScroll,
  scrollEventThrottle,
  showsVerticalScrollIndicator,
  overlay,
}: ScreenProps) {
  const { colors } = useDesignTheme();

  const content = <View style={[styles.content, contentStyle]}>{children}</View>;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          onScroll={onScroll}
          scrollEventThrottle={scrollEventThrottle}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        <View style={styles.scrollContent}>{content}</View>
      )}
      {overlay}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1, alignItems: 'center' },
  content: {
    width: '100%',
    maxWidth: layout.contentMaxWidth,
    paddingHorizontal: layout.screenPaddingHorizontal,
    paddingTop: layout.screenPaddingTop,
    paddingBottom: layout.screenPaddingBottom,
    gap: spacing['2xl'],
  },
});
