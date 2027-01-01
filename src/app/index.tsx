import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { ThemedText } from '@/components/themed-text';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, radii, spacing, typography } from '@/theme';

const sections: { title: string; available: boolean; href?: Href }[] = [
  { title: 'Parts', available: true, href: '/parts' },
  { title: 'Search', available: true, href: '/search' },
  { title: 'Articles', available: true, href: '/articles' },
  { title: 'Schedules', available: true, href: '/schedules' },
  { title: 'Amendments', available: true, href: '/amendments' },
];

export default function HomeScreen() {
  const { colors, motion } = useDesignTheme();

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.brand}>
        <ThemedText style={styles.wordmark}>Samvidhan</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.kicker}>
          CONSTITUTION OF INDIA
        </ThemedText>
      </View>

      <ThemedText themeColor="textSecondary" style={styles.intro}>
        Explore the Constitution of India, part by part and article by article.
      </ThemedText>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Read the Constitution of India. Explore Parts and Articles."
        onPress={() => router.push('/parts')}
        style={({ pressed }) => [
          styles.feature,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: pressed ? motion.opacity.pressed : 1,
          },
        ]}
      >
        <ThemedText style={[styles.featureLabel, { color: colors.accentText }]}>
          THE CONSTITUTION OF INDIA
        </ThemedText>
        <ThemedText style={[styles.featureTitle, { color: colors.text }]}>
          A closer look at the foundations of the Republic.
        </ThemedText>
        <View style={styles.featureFooter}>
          <ThemedText style={[styles.featureAction, { color: colors.text }]}>
            Read the Constitution
          </ThemedText>
          <ThemedText style={[styles.featureArrow, { color: colors.text }]}>↗</ThemedText>
        </View>
        <ThemedText style={[styles.featureHint, { color: colors.textSecondary }]}>
          Explore Parts and Articles
        </ThemedText>
      </Pressable>

      <View style={styles.sectionHeading}>
        <ThemedText style={styles.sectionTitle}>Explore Constitution</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sectionNote}>
          A reference, one section at a time
        </ThemedText>
      </View>

      <View style={styles.grid}>
        {sections.map((section, index) => (
          <Pressable
            key={section.title}
            accessibilityRole={section.available ? 'button' : undefined}
            accessibilityLabel={
              section.available
                ? section.title === 'Search'
                  ? 'Search the Constitution'
                  : section.title === 'Articles'
                    ? 'Browse all Articles'
                    : section.title === 'Schedules'
                      ? 'Browse all Schedules'
                      : section.title === 'Amendments'
                        ? 'Browse all Amendments'
                        : 'Explore Parts'
                : `${section.title}, coming soon`
            }
            accessibilityState={section.available ? undefined : { disabled: true }}
            disabled={!section.available}
            onPress={() => {
              if (section.href) router.push(section.href);
            }}
            style={({ pressed }) => [
              styles.sectionCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: !section.available
                  ? motion.opacity.disabled
                  : pressed
                    ? motion.opacity.pressed
                    : 1,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.sectionNumber,
                { color: index === 0 ? colors.accentText : colors.textSecondary },
              ]}
            >
              0{index + 1}
            </ThemedText>
            <ThemedText style={styles.cardTitle}>{section.title}</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.cardMeta}>
              {section.available ? 'Explore now  →' : 'Coming soon'}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <ThemedText themeColor="textSecondary" style={styles.disclaimer}>
        Independent educational/reference application. Not affiliated with the Government of India.
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 36, gap: 26 },
  brand: { gap: 6 },
  wordmark: {
    ...typography.display,
  },
  kicker: { fontSize: 11, lineHeight: 16, letterSpacing: 2, fontWeight: '600' },
  intro: { fontSize: 17, lineHeight: 26, maxWidth: 440 },
  feature: {
    borderWidth: borderWidths.thin,
    borderRadius: radii.xl,
    padding: spacing['2xl'],
    gap: 15,
  },
  featureLabel: {
    fontSize: 10,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  featureTitle: {
    ...typography.h2,
    maxWidth: 450,
  },
  featureFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  featureAction: { fontSize: 15, lineHeight: 22, fontWeight: '700' },
  featureArrow: { fontSize: 21 },
  featureHint: { fontSize: 13, lineHeight: 19 },
  sectionHeading: { gap: 4 },
  sectionTitle: { ...typography.h3 },
  sectionNote: { fontSize: 13, lineHeight: 19 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  sectionCard: {
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: 125,
    borderWidth: borderWidths.thin,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: 7,
  },
  sectionNumber: { fontSize: 11, lineHeight: 16, letterSpacing: 1.2, fontWeight: '700' },
  cardTitle: { fontSize: 16, lineHeight: 21, fontWeight: '700' },
  cardMeta: { fontSize: 12, lineHeight: 17 },
  disclaimer: { fontSize: 12, lineHeight: 18, paddingTop: 4 },
});
