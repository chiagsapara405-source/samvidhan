import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { EditorialHeading } from '@/components/ui/typography';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, layout, radii, spacing } from '@/theme';

export function ScreenHeader({ title, back = false }: { title: string; back?: boolean }) {
  const { colors, motion } = useDesignTheme();

  return (
    <View style={styles.header}>
      {back ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? motion.opacity.pressed : 1,
            },
          ]}
        >
          <Icon name="back" size="lg" color="text" />
        </Pressable>
      ) : null}
      <EditorialHeading level="h3" numberOfLines={2} style={styles.title}>
        {title}
      </EditorialHeading>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: layout.controlHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backButton: {
    minWidth: layout.minTouchTarget,
    minHeight: layout.minTouchTarget,
    borderWidth: borderWidths.thin,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, minWidth: 0 },
});
