import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ArticleCard } from '@/components/article-card';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenShell } from '@/components/screen-shell';
import { PrimaryButton } from '@/components/ui/button';
import { ThemedText } from '@/components/themed-text';
import { findArticleByNumber, getPartById } from '@/data/constitution';
import { useTheme } from '@/hooks/use-theme';
import { fontFamilies } from '@/theme';

function ContentNotFound() {
  return (
    <ScreenShell>
      <ScreenHeader title="Content not found" back />
      <ThemedText themeColor="textSecondary">
        The requested constitutional content could not be found.
      </ThemedText>
      <PrimaryButton label="Go Home" onPress={() => router.replace('/')} />
    </ScreenShell>
  );
}

export default function PartScreen() {
  const { partId } = useLocalSearchParams<{ partId: string }>();
  const part = getPartById(partId);
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const matchedArticle = useMemo(
    () => (part && query.trim() ? findArticleByNumber(query, part.id) : undefined),
    [part, query],
  );

  if (!part) return <ContentNotFound />;

  return (
    <ScreenShell>
      <ScreenHeader title={part.number} back />
      <ThemedText style={styles.title}>{part.title}</ThemedText>
      <ThemedText themeColor="textSecondary">{part.articleRange}</ThemedText>
      <View style={styles.jumpSection}>
        <ThemedText style={styles.jumpLabel}>Jump to Article</ThemedText>
        <TextInput
          accessibilityLabel="Jump to Article"
          value={query}
          onChangeText={setQuery}
          placeholder="Enter article number, e.g. 3"
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="characters"
          style={[
            styles.input,
            {
              color: theme.text,
              backgroundColor: theme.surface,
              borderColor: theme.controlBorder,
            },
          ]}
        />
        {query.trim() ? (
          matchedArticle ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push(`/article/${matchedArticle.id}`)}
              style={[styles.result, { borderColor: theme.border }]}
            >
              <ThemedText>Article {matchedArticle.number}</ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.resultTitle}>
                {matchedArticle.title}
              </ThemedText>
              <ThemedText style={[styles.resultArrow, { color: theme.accentText }]}>
                Open →
              </ThemedText>
            </Pressable>
          ) : (
            <ThemedText themeColor="textSecondary">
              No article found in {part.number}. Try an article number such as 21A.
            </ThemedText>
          )
        ) : null}
      </View>
      <View style={styles.articleList}>
        {part.articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fontFamilies.display, fontSize: 31, lineHeight: 39 },
  jumpSection: { gap: 10 },
  jumpLabel: { fontSize: 15, fontWeight: '700' },
  input: {
    minHeight: 50,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    fontFamily: fontFamilies.body,
  },
  result: { borderWidth: 1, borderRadius: 8, padding: 15, gap: 6 },
  resultTitle: { lineHeight: 22 },
  resultArrow: { fontSize: 13, fontWeight: '700', paddingTop: 3 },
  articleList: { gap: 12 },
});
