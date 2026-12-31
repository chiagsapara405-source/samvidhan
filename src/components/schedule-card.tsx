import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { ConstitutionSchedule } from '@/types/constitution';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

export function ScheduleCard({ schedule }: { schedule: ConstitutionSchedule }) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${schedule.name}: ${schedule.title}`}
      onPress={() => router.push(`/schedules/${schedule.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.backgroundSelected,
          opacity: pressed ? 0.72 : 1,
        },
      ]}
    >
      <ThemedText style={styles.eyebrow}>{schedule.name.toUpperCase()}</ThemedText>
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
  card: { borderWidth: 1, borderRadius: 18, padding: 20, gap: 12, minWidth: 0 },
  eyebrow: {
    color: '#A05A27',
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
