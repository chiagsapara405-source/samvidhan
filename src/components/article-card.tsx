import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Article } from '@/types/constitution';
import { ThemedText } from '@/components/themed-text';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, radii, spacing } from '@/theme';

export function ArticleCard({ article, partLabel }: { article: Article; partLabel?: string }) {
  const { colors, motion } = useDesignTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Article ${article.number}: ${article.title}`}
      onPress={() => router.push(`/article/${article.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? motion.opacity.pressed : 1,
        },
      ]}
    >
      <View style={styles.topLine}>
        <ThemedText style={[styles.number, { color: colors.accentText }]}>
          ARTICLE {article.number}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.arrow}>
          {'\u2192'}
        </ThemedText>
      </View>
      <View style={styles.titleRow}>
        <ThemedText style={styles.title}>{article.title}</ThemedText>
        {article.status !== 'active' ? (
          <ThemedText themeColor="textSecondary" style={styles.status}>
            {article.status.toUpperCase()}
          </ThemedText>
        ) : null}
      </View>
      <ThemedText themeColor="textSecondary" style={styles.footer}>
        {partLabel ? `${partLabel} \u00b7 ` : ''}
        {article.textVerification === 'verified'
          ? 'Official text verified'
          : 'Official text unavailable'}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: borderWidths.thin,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    minWidth: 0,
  },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  number: { fontSize: 12, lineHeight: 18, letterSpacing: 1.4, fontWeight: '700' },
  arrow: { fontSize: 18 },
  titleRow: { gap: 8 },
  title: { fontSize: 17, lineHeight: 25, fontWeight: '600' },
  status: { fontSize: 10, lineHeight: 14, letterSpacing: 1, fontWeight: '700' },
  footer: { fontSize: 13, lineHeight: 19, paddingTop: 2 },
});
