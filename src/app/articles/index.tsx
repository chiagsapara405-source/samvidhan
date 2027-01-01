import { useMemo, useState } from 'react';
import { Keyboard, Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ArticleCard } from '@/components/article-card';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenShell } from '@/components/screen-shell';
import { ThemedText } from '@/components/themed-text';
import { filterArticles } from '@/data/article-directory';
import { constitutionParts, getPartById } from '@/data/constitution';
import { useTheme } from '@/hooks/use-theme';
import { fontFamilies, layout } from '@/theme';

export default function ArticlesScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [partId, setPartId] = useState<string | undefined>();
  const [partPickerOpen, setPartPickerOpen] = useState(false);

  const results = useMemo(
    () => filterArticles(constitutionParts, query, { partId }),
    [partId, query],
  );
  const selectedPart = getPartById(partId);
  const hasFilters = query.trim().length > 0 || Boolean(partId);

  function clearFilters() {
    setQuery('');
    setPartId(undefined);
  }

  return (
    <ScreenShell contentStyle={styles.content}>
      <ScreenHeader title="Articles" back />
      <ThemedText themeColor="textSecondary" style={styles.subtitle}>
        Browse every Article of the Constitution.
      </ThemedText>

      <View
        style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}
      >
        <ThemedText themeColor="textSecondary" style={styles.searchIcon}>
          {'\u2315'}
        </ThemedText>
        <TextInput
          accessibilityLabel="Search articles by number or title"
          autoCapitalize="none"
          autoCorrect={false}
          enterKeyHint="search"
          onChangeText={setQuery}
          onSubmitEditing={() => Keyboard.dismiss()}
          placeholder="Search by number or title, e.g. 21A"
          placeholderTextColor={theme.textSecondary}
          returnKeyType="search"
          style={[styles.input, { color: theme.text }]}
          value={query}
        />
        {query.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setQuery('')}
            style={styles.clearButton}
          >
            <ThemedText themeColor="textSecondary" style={styles.clearText}>
              {'\u00d7'}
            </ThemedText>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.filterSection}>
        <ThemedText themeColor="textSecondary" style={styles.filterLabel}>
          FILTER BY PART
        </ThemedText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Filter by Part: ${selectedPart ? `${selectedPart.number}, ${selectedPart.title}` : 'All Parts'}`}
          accessibilityHint="Opens the Part filter"
          onPress={() => setPartPickerOpen(true)}
          style={({ pressed }) => [
            styles.partFilter,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              opacity: pressed ? 0.75 : 1,
            },
          ]}
        >
          <ThemedText style={styles.partFilterText}>
            {selectedPart ? `${selectedPart.number} · ${selectedPart.title}` : 'All Parts'}
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.chevron}>
            {'\u2304'}
          </ThemedText>
        </Pressable>
      </View>

      <View style={styles.summaryRow}>
        <ThemedText themeColor="textSecondary" style={styles.resultCount}>
          {results.length} {results.length === 1 ? 'article' : 'articles'}
        </ThemedText>
        {hasFilters ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear all filters"
            onPress={clearFilters}
            style={styles.clearFilters}
          >
            <ThemedText style={{ color: theme.accentText }}>Clear filters</ThemedText>
          </Pressable>
        ) : null}
      </View>

      {results.length ? (
        <View style={styles.articleList}>
          {results.map(({ article, part }) => (
            <ArticleCard key={article.id} article={article} partLabel={part.number} />
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyTitle}>No matching articles</ThemedText>
          <ThemedText themeColor="textSecondary">
            Try an exact article number such as 21, 21A or 371-I, or search by title. You can also
            choose another Part.
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear all filters"
            onPress={clearFilters}
            style={[styles.emptyClear, { borderColor: theme.border }]}
          >
            <ThemedText style={{ color: theme.accentText }}>Clear filters</ThemedText>
          </Pressable>
        </View>
      )}

      <Modal
        animationType="fade"
        onRequestClose={() => setPartPickerOpen(false)}
        transparent
        visible={partPickerOpen}
      >
        <Pressable
          style={[styles.modalScrim, { backgroundColor: theme.scrim }]}
          onPress={() => setPartPickerOpen(false)}
        >
          <Pressable
            accessibilityViewIsModal
            onPress={(event) => event.stopPropagation()}
            style={[
              styles.modalPanel,
              { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 },
            ]}
          >
            <ThemedText style={styles.modalTitle}>Choose a Part</ThemedText>
            <ScrollView style={styles.modalList} showsVerticalScrollIndicator={false}>
              <PartOption
                label="All Parts"
                selected={!partId}
                onPress={() => {
                  setPartId(undefined);
                  setPartPickerOpen(false);
                }}
              />
              {constitutionParts.map((part) => (
                <PartOption
                  key={part.id}
                  label={`${part.number} · ${part.title}`}
                  selected={partId === part.id}
                  onPress={() => {
                    setPartId(part.id);
                    setPartPickerOpen(false);
                  }}
                />
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </ScreenShell>
  );
}

function PartOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.partOption, { borderColor: theme.border }]}
    >
      <ThemedText style={{ color: selected ? theme.accentText : theme.text }}>{label}</ThemedText>
      {selected ? <ThemedText style={{ color: theme.accentText }}>{'\u2713'}</ThemedText> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 15 },
  subtitle: { marginTop: -9 },
  searchBox: {
    minHeight: 56,
    borderWidth: 1,
    borderRadius: 16,
    paddingLeft: 15,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchIcon: { fontSize: 25, lineHeight: 30 },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 52,
    paddingVertical: 10,
    fontSize: 16,
    fontFamily: fontFamilies.body,
  },
  clearButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  clearText: { fontSize: 28, lineHeight: 32 },
  filterSection: { gap: 8 },
  filterLabel: { fontSize: 10, lineHeight: 14, letterSpacing: 1.2, fontWeight: '700' },
  partFilter: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  partFilterText: { flex: 1, fontSize: 14, fontWeight: '600' },
  chevron: { fontSize: 22, lineHeight: 24 },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 2,
  },
  resultCount: { fontSize: 13, lineHeight: 19 },
  clearFilters: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  articleList: { gap: 12 },
  emptyState: { alignItems: 'flex-start', gap: 8, paddingTop: 8 },
  emptyTitle: { fontSize: 19, lineHeight: 27, fontWeight: '700' },
  emptyClear: { minHeight: 44, justifyContent: 'center', borderBottomWidth: 1, marginTop: 2 },
  modalScrim: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  modalPanel: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '80%',
    alignSelf: 'center',
    borderRadius: 20,
    padding: 18,
    gap: 8,
  },
  modalTitle: {
    fontFamily: fontFamilies.display,
    fontSize: 22,
    lineHeight: 29,
    paddingBottom: 4,
  },
  modalList: { flexGrow: 0 },
  partOption: {
    minHeight: 48,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
});
