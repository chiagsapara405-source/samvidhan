import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { PrimaryButton } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import {
  SectionHeading,
  EditorialHeading,
  BodyText,
  MetadataLabel,
} from '@/components/ui/typography';
import { Icon } from '@/components/ui/icon';
import { BrandLockup } from '@/components/brand/samvidhan-brand';
import { useAppShell } from '@/context/app-shell';
import { useReaderPreferences } from '@/context/reader-preferences';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { useDesignTheme } from '@/hooks/use-theme';
import { getArticleById, getPartById } from '@/data/constitution';
import { layout, motion, spacing, typography } from '@/theme';

type LibraryDestination = {
  key: string;
  label: string;
  description: string;
  icon: 'menu' | 'search' | 'bookmark' | 'check';
  href: string;
  count: string;
};

const libraryDestinations: LibraryDestination[] = [
  {
    key: 'articles',
    label: 'Articles',
    description: 'All 448 Articles across 25 Parts',
    icon: 'menu',
    href: '/articles',
    count: '448',
  },
  {
    key: 'parts',
    label: 'Parts',
    description: '25 Parts with titles and ranges',
    icon: 'bookmark',
    href: '/parts',
    count: '25',
  },
  {
    key: 'schedules',
    label: 'Schedules',
    description: 'All 12 Schedules of the Constitution',
    icon: 'check',
    href: '/schedules',
    count: '12',
  },
  {
    key: 'amendments',
    label: 'Amendments',
    description: '106 Amendment Acts from First to 106th',
    icon: 'menu',
    href: '/amendments',
    count: '106',
  },
];

export default function HomeScreen() {
  const { colors } = useDesignTheme();
  const { homeReady, openMenu } = useAppShell();
  const { bookmarkedArticleIds } = useReaderPreferences();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!homeReady || phase >= 5) return;
    if (reduceMotion) {
      setTimeout(() => setPhase(5), 0);
      return;
    }
    const timer = setTimeout(() => {
      setPhase((p) => Math.min(p + 1, 5));
    }, motion.stagger.base * phase);
    return () => clearTimeout(timer);
  }, [phase, homeReady, reduceMotion]);

  const curatedEntries = [
    {
      partId: 'part-3',
      articleNumber: '21',
      title: 'Protection of life and personal liberty',
    },
    {
      partId: 'part-3',
      articleNumber: '14',
      title: 'Equality before law',
    },
    {
      partId: 'part-3',
      articleNumber: '19',
      title: 'Protection of certain rights regarding freedom of speech, etc.',
    },
  ];

  const continueItems =
    bookmarkedArticleIds.length > 0
      ? (bookmarkedArticleIds
          .slice(0, 3)
          .map((id) => getArticleById(id))
          .filter(Boolean) as { id: string; number: string; title: string }[])
      : (curatedEntries
          .map((e) => {
            const part = getPartById(e.partId);
            const article = part?.articles.find((a) => a.number === e.articleNumber);
            return article
              ? { id: article.id, number: article.number, title: article.title }
              : null;
          })
          .filter(Boolean) as { id: string; number: string; title: string }[]);

  const visible = homeReady || reduceMotion;

  // Section visibility thresholds (staggered entrance):
  // header: phase > 0, hero: phase > 1, search: phase > 2,
  // destinations: phase > 3, destination cards: phase > 3 + index,
  // continue: phase > 4, continue cards: phase > 4 + index.
  const headerVisible = phase > 0;
  const heroVisible = phase > 1;
  const searchVisible = phase > 2;
  const destinationsVisible = phase > 3;
  const continueVisible = phase > 4;

  return (
    <Screen contentStyle={styles.content}>
      {visible && (
        <View style={styles.root}>
          {/* Header */}
          <Animated.View
            style={[
              styles.header,
              {
                opacity: headerVisible ? 1 : 0,
                transform: [{ translateY: headerVisible ? 0 : 12 }],
              },
            ]}
          >
            <View style={styles.headerRow}>
              <BrandLockup emblemSize={36} wordmarkHeight={16} />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open menu"
                onPress={() => openMenu()}
                style={({ pressed }) => [
                  styles.menuButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? motion.opacity.pressed : 1,
                  },
                ]}
              >
                <Icon name="menu" size="md" color="text" label="Menu" />
              </Pressable>
            </View>
            <BodyText size="sm" tone="muted">
              Constitution of India
            </BodyText>
          </Animated.View>

          {/* Hero */}
          <Animated.View
            style={[
              styles.hero,
              {
                opacity: heroVisible ? 1 : 0,
                transform: [{ translateY: heroVisible ? 0 : 12 }],
              },
            ]}
          >
            <EditorialHeading level="h2" style={styles.heroHeadline}>
              Understand the foundation of our Republic.
            </EditorialHeading>
            <BodyText size="md" tone="muted" style={styles.heroSupporting}>
              Explore the Articles, Parts, Schedules and Amendments that shape India&apos;s
              Constitution.
            </BodyText>
            <PrimaryButton
              label="Explore the Constitution"
              onPress={() => router.push('/parts')}
              size="lg"
              fullWidth
            />
          </Animated.View>

          {/* Search */}
          <Animated.View
            style={[
              styles.searchSection,
              {
                opacity: searchVisible ? 1 : 0,
                transform: [{ translateY: searchVisible ? 0 : 12 }],
              },
            ]}
          >
            <Pressable
              accessibilityRole="search"
              accessibilityLabel="Search the Constitution"
              onPress={() => router.push('/search')}
              style={({ pressed }) => [
                styles.searchButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? motion.opacity.pressed : 1,
                },
              ]}
            >
              <Icon name="search" size="md" color="textSecondary" />
              <Text
                style={[
                  typography.body,
                  { color: colors.textSecondary, flex: 1, textAlign: 'left' },
                ]}
              >
                Search Articles, Parts, Schedules, Amendments...
              </Text>
            </Pressable>
          </Animated.View>

          {/* Library Destinations */}
          <Animated.View
            style={[
              styles.destinationsSection,
              {
                opacity: destinationsVisible ? 1 : 0,
                transform: [{ translateY: destinationsVisible ? 0 : 12 }],
              },
            ]}
          >
            <SectionHeading
              eyebrow="Library"
              title="Constitutional Destinations"
              level="h3"
              description="Four ways to explore the Constitution"
            />
            <View style={styles.destinationsGrid}>
              {libraryDestinations.map((dest, destIndex) => {
                const show = phase > 3 + destIndex;
                return (
                  <Animated.View
                    key={dest.key}
                    style={[
                      styles.destinationCard,
                      { opacity: show ? 1 : 0, transform: [{ translateY: show ? 0 : 8 }] },
                    ]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={dest.label}
                      onPress={() => router.push(dest.href)}
                      style={({ pressed }) => [
                        styles.destinationPressable,
                        {
                          backgroundColor: colors.surface,
                          borderColor: colors.border,
                          opacity: pressed ? motion.opacity.pressed : 1,
                        },
                      ]}
                    >
                      <View style={styles.destinationIconWrapper}>
                        <Icon name={dest.icon} size="lg" color="accentText" />
                      </View>
                      <View style={styles.destinationInfo}>
                        <Text style={[typography.h3, { color: colors.text }]}>{dest.label}</Text>
                        <BodyText size="sm" tone="muted">
                          {dest.description}
                        </BodyText>
                      </View>
                      <View style={styles.destinationCount}>
                        <Text style={[typography.metadata, { color: colors.accentText }]}>
                          {dest.count}
                        </Text>
                        <BodyText size="sm" tone="muted">
                          items
                        </BodyText>
                      </View>
                    </Pressable>
                  </Animated.View>
                );
              })}
            </View>
          </Animated.View>

          {/* Continue Exploring */}
          {continueItems.length > 0 && (
            <Animated.View
              style={[
                styles.continueSection,
                {
                  opacity: continueVisible ? 1 : 0,
                  transform: [{ translateY: continueVisible ? 0 : 12 }],
                },
              ]}
            >
              <SectionHeading
                eyebrow="Continue"
                title="Exploring"
                level="h3"
                description={
                  bookmarkedArticleIds.length
                    ? 'Your bookmarked articles'
                    : 'Suggested starting points'
                }
              />
              <View style={styles.continueGrid}>
                {continueItems.map((article, itemIndex) => {
                  const show = phase > 4 + itemIndex;
                  return (
                    <Animated.View
                      key={article.id}
                      style={[
                        styles.continueCard,
                        { opacity: show ? 1 : 0, transform: [{ translateY: show ? 0 : 8 }] },
                      ]}
                    >
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Article ${article.number}: ${article.title}`}
                        onPress={() => router.push(`/article/${article.id}`)}
                        style={({ pressed }) => [
                          styles.continuePressable,
                          {
                            backgroundColor: colors.surface,
                            borderColor: colors.border,
                            opacity: pressed ? motion.opacity.pressed : 1,
                          },
                        ]}
                      >
                        <View style={styles.continueMeta}>
                          <MetadataLabel tone="accent">Article {article.number}</MetadataLabel>
                          <Text style={[typography.h3, { color: colors.text }]}>
                            {article.title}
                          </Text>
                        </View>
                        <Icon name="arrowRight" size="md" color="textSecondary" label="" />
                      </Pressable>
                    </Animated.View>
                  );
                })}
              </View>
            </Animated.View>
          )}
          <View style={{ height: layout.bottomNavHeight + spacing.md }} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing['2xl'], paddingBottom: 0 },
  root: { gap: spacing.sm },
  header: { gap: spacing.sm },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuButton: {
    minWidth: 44,
    minHeight: 44,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { gap: spacing.md },
  heroHeadline: { maxWidth: 560 },
  heroSupporting: { maxWidth: 560 },
  searchSection: {},
  searchButton: {
    minHeight: 56,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  destinationsSection: {},
  destinationsGrid: { gap: spacing.sm, width: '100%' },
  destinationCard: { width: '100%' },
  destinationPressable: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  destinationIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  destinationInfo: { flex: 1, gap: 2 },
  destinationCount: { alignItems: 'flex-end', gap: 1 },
  continueSection: {},
  continueGrid: { gap: spacing.sm },
  continueCard: { width: '100%' },
  continuePressable: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  continueMeta: { flex: 1, gap: 2 },
});
