import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { ConstitutionalAmendment } from '@/types/constitution';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

export function AmendmentCard({ amendment }: { amendment: ConstitutionalAmendment }) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Amendment ${amendment.number}, ${amendment.title}`}
      onPress={() => router.push(`/amendments/${amendment.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.backgroundSelected,
          opacity: pressed ? 0.72 : 1,
        },
      ]}
    >
      <View style={styles.topLine}>
        <ThemedText style={[styles.eyebrow, { color: theme.accent }]}>
          AMENDMENT {amendment.number} · {amendment.year}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.arrow}>
          ›
        </ThemedText>
      </View>
      <ThemedText style={styles.title}>{amendment.title}</ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.summary}>
        {amendment.summary}
      </ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.provisions} numberOfLines={2}>
        {amendment.affectedProvisions.join(' · ')}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 16, padding: 17, gap: 7, minWidth: 0 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  eyebrow: { fontSize: 11, lineHeight: 16, letterSpacing: 1.2, fontWeight: '700' },
  arrow: { fontSize: 24, lineHeight: 26 },
  title: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  summary: { fontSize: 13, lineHeight: 19 },
  provisions: { fontSize: 12, lineHeight: 17 },
});
