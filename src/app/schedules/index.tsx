import { useMemo, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScheduleCard } from '@/components/schedule-card';
import { ScreenHeader } from '@/components/screen-header';
import { ScreenShell } from '@/components/screen-shell';
import { ThemedText } from '@/components/themed-text';
import { filterSchedules } from '@/data/schedule-directory';
import { constitutionSchedules } from '@/data/schedules';
import { useTheme } from '@/hooks/use-theme';
import { fontFamilies } from '@/theme';

export default function SchedulesScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const results = useMemo(() => filterSchedules(constitutionSchedules, query), [query]);
  const hasQuery = query.trim().length > 0;

  function clearSearch() {
    setQuery('');
  }

  return (
    <ScreenShell contentStyle={styles.content}>
      <ScreenHeader title="Schedules" back />
      <ThemedText themeColor="textSecondary" style={styles.subtitle}>
        Browse all twelve Schedules of the Constitution.
      </ThemedText>

      <View
        style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}
      >
        <ThemedText themeColor="textSecondary" style={styles.searchIcon}>
          {'\u2315'}
        </ThemedText>
        <TextInput
          accessibilityLabel="Search schedules by number, title or subject"
          autoCapitalize="none"
          autoCorrect={false}
          enterKeyHint="search"
          onChangeText={setQuery}
          onSubmitEditing={() => Keyboard.dismiss()}
          placeholder="Search by number, title or subject, e.g. Fifth or oaths"
          placeholderTextColor={theme.textSecondary}
          returnKeyType="search"
          style={[styles.input, { color: theme.text }]}
          value={query}
        />
        {query.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={clearSearch}
            style={styles.clearButton}
          >
            <ThemedText themeColor="textSecondary" style={styles.clearText}>
              {'\u00d7'}
            </ThemedText>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.summaryRow}>
        <ThemedText themeColor="textSecondary" style={styles.resultCount}>
          {results.length} {results.length === 1 ? 'schedule' : 'schedules'}
        </ThemedText>
        {hasQuery ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear schedule search"
            onPress={clearSearch}
            style={styles.clearSearch}
          >
            <ThemedText style={{ color: theme.accentText }}>Clear search</ThemedText>
          </Pressable>
        ) : null}
      </View>

      {results.length ? (
        <View style={styles.scheduleList}>
          {results.map((schedule) => (
            <ScheduleCard key={schedule.id} schedule={schedule} />
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyTitle}>No matching Schedules</ThemedText>
          <ThemedText themeColor="textSecondary">
            Try a Schedule number such as 5 or 12, an ordinal such as First, or a subject such as
            oaths, languages or Panchayats.
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear schedule search"
            onPress={clearSearch}
            style={[styles.emptyClear, { borderColor: theme.border }]}
          >
            <ThemedText style={{ color: theme.accentText }}>Clear search</ThemedText>
          </Pressable>
        </View>
      )}
    </ScreenShell>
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
  clearSearch: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 2,
  },
  resultCount: { fontSize: 13, lineHeight: 19 },
  scheduleList: { gap: 12 },
  emptyState: { alignItems: 'flex-start', gap: 8, paddingTop: 8 },
  emptyTitle: { fontSize: 19, lineHeight: 27, fontWeight: '700' },
  emptyClear: { minHeight: 44, justifyContent: 'center', borderBottomWidth: 1, marginTop: 2 },
});
