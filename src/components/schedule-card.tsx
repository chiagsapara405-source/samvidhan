import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { ConstitutionSchedule } from '@/types/constitution';
import { ThemedText } from '@/components/themed-text';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, radii, spacing } from '@/theme';

export function ScheduleCard({ schedule }: { schedule: ConstitutionSchedule }) {
  const { colors, motion } = useDesignTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${schedule.name}: ${schedule.title}`}
      onPress={() => router.push(`/schedules/${schedule.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? motion.opacity.pressed : 1,
        },
      ]}
    >
      <ThemedText style={[styles.eyebrow, { color: colors.accentText }]}>
        {schedule.name.toUpperCase()}
      </ThemedText>
      <View style={styles.row}>
        <View style={styles.copy}>
          <ThemedText style={styles.title}>{schedule.title}</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.description}>
            {schedule.description}
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.meta}>
            Official text · printed pages {schedule.printedPages}
          </ThemedText>
        </View>
        <ThemedText themeColor="textSecondary" style={styles.arrow}>
          ›
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: borderWidths.thin,
    borderRadius: radii.lg,
    padding: spacing.xl,
    gap: spacing.md,
    minWidth: 0,
  },
  eyebrow: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minWidth: 0 },
  copy: { flex: 1, minWidth: 0, gap: 6 },
  title: { fontSize: 18, lineHeight: 25, fontWeight: '700' },
  description: { fontSize: 13, lineHeight: 19 },
  meta: { fontSize: 12, lineHeight: 17 },
  arrow: { fontSize: 30 },
});
