import { router, Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { ScreenShell } from '@/components/screen-shell';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useReaderPreferences, type ReadingSize } from '@/context/reader-preferences';
import { scheduleContent } from '@/data/schedule-content';
import { getScheduleById, getSchedulePosition } from '@/data/schedules';
import { constitutionSource } from '@/data/sources';
import type { ConstitutionSchedule, ScheduleBlock } from '@/types/constitution';
import { ThemeOverrideProvider, useTheme } from '@/hooks/use-theme';

function ScheduleNotFound() {
  return (
    <ScreenShell>
      <ScreenHeader title="Schedule not found" back />
      <ThemedText themeColor="textSecondary">
        The requested constitutional Schedule could not be found.
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace('/schedules')}
        style={styles.actionButton}
      >
        <ThemedText style={styles.actionText}>Back to Schedules</ThemedText>
      </Pressable>
    </ScreenShell>
  );
}

export default function ScheduleScreen() {
  const { scheduleId } = useLocalSearchParams<{ scheduleId: string }>();
  const schedule = getScheduleById(scheduleId);
  const {
    theme: readerTheme,
    setTheme: setReaderTheme,
    textSize: readingSize,
    setTextSize,
  } = useReaderPreferences();

  if (!schedule) return <ScheduleNotFound />;

  return (
    <>
      <Stack.Screen
        options={{
          contentStyle: { backgroundColor: Colors[readerTheme].background },
        }}
      />
      <ThemeOverrideProvider value={readerTheme}>
        <ScheduleReader
          key={schedule.id}
          schedule={schedule}
          readerTheme={readerTheme}
          setReaderTheme={setReaderTheme}
          readingSize={readingSize}
          setReadingSize={setTextSize}
        />
      </ThemeOverrideProvider>
    </>
  );
}

function ScheduleReader({
  schedule,
  readerTheme,
  setReaderTheme,
  readingSize,
  setReadingSize,
}: {
  schedule: ConstitutionSchedule;
  readerTheme: 'dark' | 'light';
  setReaderTheme: (theme: 'dark' | 'light') => void;
  readingSize: ReadingSize;
  setReadingSize: (size: ReadingSize) => void;
}) {
  const theme = useTheme();
  const position = getSchedulePosition(schedule.id);
  const content = scheduleContent[schedule.id];
  const blocks = content?.blocks ?? [];
  const notes = content?.notes ?? [];
  const readingFontSize = readingSize === 'small' ? 16 : readingSize === 'large' ? 21 : 18;
  const readingLineHeight = Math.round(readingFontSize * 1.62);

  function adjustReadingSize(direction: -1 | 1) {
    const sizes: ReadingSize[] = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(readingSize);
    const nextIndex = Math.max(0, Math.min(sizes.length - 1, currentIndex + direction));
    setReadingSize(sizes[nextIndex]);
  }

  return (
    <ScreenShell contentStyle={styles.readerContent} showsVerticalScrollIndicator={false}>
      <StatusBar style={readerTheme === 'dark' ? 'light' : 'dark'} />
      <ScreenHeader title={schedule.name} back />

      <View style={styles.scheduleHeading}>
        <ThemedText themeColor="textSecondary" style={styles.eyebrow}>
          SCHEDULE {schedule.number}
        </ThemedText>
        <ThemedText style={styles.title}>{schedule.title}</ThemedText>
        <ThemedText themeColor="textSecondary">{schedule.articleReference}</ThemedText>
        <View style={[styles.rule, { backgroundColor: theme.backgroundSelected }]} />
      </View>

      <View
        style={[
          styles.controlPanel,
          { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
        ]}
      >
        <View style={styles.controlGroup}>
          <ThemedText themeColor="textSecondary" style={styles.controlLabel}>
            TEXT SIZE
          </ThemedText>
          <View style={styles.controlRow}>
            <ControlButton
              label={'A\u2212'}
              accessibilityLabel="Decrease text size"
              onPress={() => adjustReadingSize(-1)}
              disabled={readingSize === 'small'}
            />
            <ControlButton
              label="A"
              accessibilityLabel="Default text size"
              onPress={() => setReadingSize('medium')}
              selected={readingSize === 'medium'}
            />
            <ControlButton
              label="A+"
              accessibilityLabel="Increase text size"
              onPress={() => adjustReadingSize(1)}
              disabled={readingSize === 'large'}
            />
          </View>
        </View>
        <View style={styles.controlGroup}>
          <ThemedText themeColor="textSecondary" style={styles.controlLabel}>
            READING THEME
          </ThemedText>
          <View style={styles.controlRow}>
            {(['dark', 'light'] as const).map((mode) => (
              <ControlButton
                key={mode}
                label={mode === 'dark' ? 'Dark' : 'Light'}
                accessibilityLabel={`Use ${mode} reading theme`}
                selected={readerTheme === mode}
                onPress={() => setReaderTheme(mode)}
              />
            ))}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          OFFICIAL TEXT
        </ThemedText>
        <View
          style={[
            styles.textCard,
            { backgroundColor: theme.backgroundReading, borderColor: theme.backgroundSelected },
          ]}
        >
          {blocks.length ? (
            blocks.map((block, index) => (
              <ScheduleBlockView
                key={`${schedule.id}-block-${index}`}
                block={block}
                fontSize={readingFontSize}
                lineHeight={readingLineHeight}
              />
            ))
          ) : (
            <ThemedText themeColor="textSecondary" style={styles.unavailable}>
              Official text is unavailable in this offline edition. No text has been reconstructed.
            </ThemedText>
          )}
        </View>

        {notes.length ? (
          <View
            style={[
              styles.notesCard,
              { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
            ]}
          >
            <ThemedText themeColor="textSecondary" style={styles.notesTitle}>
              EDITION NOTES AND FOOTNOTES
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.notesDescription}>
              These notes reproduce footnotes and amendment annotations printed in the selected
              constitutional edition. They are separate from the Schedule text.
            </ThemedText>
            {notes.map((note, index) => (
              <ThemedText
                key={`${schedule.id}-note-${index}`}
                themeColor="textSecondary"
                style={styles.note}
              >
                {note}
              </ThemedText>
            ))}
          </View>
        ) : null}
      </View>

      <ThemedText themeColor="textSecondary" style={styles.progress}>
        SCHEDULE {position.index + 1} OF {position.total}
      </ThemedText>

      <View style={styles.navigation}>
        <ScheduleNavButton schedule={position.previous} direction="previous" />
        <ScheduleNavButton schedule={position.next} direction="next" />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to all Schedules"
        onPress={() => router.replace('/schedules')}
        style={({ pressed }) => [
          styles.backToDirectory,
          { borderColor: theme.backgroundSelected, opacity: pressed ? 0.72 : 1 },
        ]}
      >
        <ThemedText style={{ color: theme.accent }}>← Back to all Schedules</ThemedText>
      </Pressable>

      <View style={styles.sourceSection}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          SOURCE
        </ThemedText>
        <ThemedText>{constitutionSource.name}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          {constitutionSource.department}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          Edition: {constitutionSource.edition}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          Printed pages: {schedule.printedPages}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          Text status: {schedule.textStatus.toUpperCase()}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          This identifies the edition used for this Schedule. The text is reproduced from that
          official edition.
        </ThemedText>
      </View>
    </ScreenShell>
  );
}

function ScheduleBlockView({
  block,
  fontSize,
  lineHeight,
}: {
  block: ScheduleBlock;
  fontSize: number;
  lineHeight: number;
}) {
  const theme = useTheme();
  const textStyle = { fontSize, lineHeight };

  if (block.kind === 'heading') {
    return (
      <ThemedText style={[styles.blockHeading, { color: theme.text }]}>{block.text}</ThemedText>
    );
  }

  if (block.kind === 'quote') {
    return (
      <View style={[styles.quote, { borderLeftColor: theme.accent }]}>
        <ThemedText style={textStyle}>{block.text}</ThemedText>
      </View>
    );
  }

  if (block.kind === 'subparagraph') {
    return (
      <View style={{ marginLeft: Math.min(block.indent ?? 1, 3) * 14 }}>
        <ThemedText style={textStyle}>{block.text}</ThemedText>
      </View>
    );
  }

  return (
    <ThemedText style={[textStyle, block.kind === 'entry' ? styles.entry : null]}>
      {block.text}
    </ThemedText>
  );
}

function ControlButton({
  label,
  accessibilityLabel,
  onPress,
  selected = false,
  disabled = false,
}: {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
  selected?: boolean;
  disabled?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.controlButton,
        {
          backgroundColor: selected ? theme.backgroundSelected : theme.background,
          borderColor: theme.backgroundSelected,
          opacity: disabled ? 0.9 : 1,
        },
      ]}
    >
      <ThemedText themeColor={disabled ? 'textSecondary' : 'text'} style={styles.controlButtonText}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

function ScheduleNavButton({
  schedule,
  direction,
}: {
  schedule: ConstitutionSchedule | undefined;
  direction: 'previous' | 'next';
}) {
  const theme = useTheme();
  const isNext = direction === 'next';
  const label = isNext ? 'Next \u2192' : '\u2190 Previous';

  return (
    <Pressable
      accessibilityRole={schedule ? 'button' : undefined}
      accessibilityLabel={
        schedule ? `${label}: ${schedule.name}, ${schedule.title}` : `No ${direction} schedule`
      }
      accessibilityState={schedule ? undefined : { disabled: true }}
      disabled={!schedule}
      onPress={() =>
        schedule &&
        router.replace({
          pathname: '/schedules/[scheduleId]',
          params: { scheduleId: schedule.id },
        })
      }
      style={({ pressed }) => [
        styles.navButton,
        {
          borderColor: theme.backgroundSelected,
          backgroundColor: theme.backgroundElement,
          opacity: schedule && pressed ? 0.72 : 1,
        },
      ]}
    >
      <ThemedText themeColor="textSecondary" style={styles.navLabel}>
        {schedule ? label : isNext ? 'No next schedule' : 'No previous schedule'}
      </ThemedText>
      {schedule ? (
        <ThemedText style={styles.navTitle} numberOfLines={3} ellipsizeMode="tail">
          {schedule.name} {'\u00B7'} {schedule.title}
        </ThemedText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  readerContent: { gap: 18, paddingBottom: 60 },
  scheduleHeading: { gap: 10, minWidth: 0 },
  eyebrow: { fontSize: 12, lineHeight: 18, letterSpacing: 1.8, fontWeight: '700' },
  title: { fontFamily: 'serif', fontSize: 30, lineHeight: 38, fontWeight: '600' },
  rule: { height: 1, marginTop: 4 },
  controlPanel: { gap: 16, padding: 16, borderWidth: 1, borderRadius: 16 },
  controlGroup: { gap: 8 },
  controlLabel: { fontSize: 10, lineHeight: 14, letterSpacing: 1.3, fontWeight: '700' },
  controlRow: { flexDirection: 'row', gap: 8 },
  controlButton: {
    minWidth: 46,
    minHeight: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonText: { fontSize: 14, lineHeight: 20, fontWeight: '700' },
  section: { gap: 12, minWidth: 0 },
  sectionTitle: { fontSize: 12, lineHeight: 18, letterSpacing: 1.4, fontWeight: '700' },
  textCard: { borderWidth: 1, padding: 18, borderRadius: 16, gap: 12, minWidth: 0 },
  blockHeading: {
    fontFamily: 'serif',
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '600',
    marginTop: 12,
  },
  entry: { paddingLeft: 2 },
  quote: { borderLeftWidth: 2, paddingLeft: 12, paddingVertical: 2 },
  unavailable: { fontSize: 14, lineHeight: 22, fontStyle: 'italic' },
  notesCard: { gap: 9, padding: 15, borderWidth: 1, borderLeftWidth: 3, borderRadius: 14 },
  notesTitle: { fontSize: 10, lineHeight: 14, letterSpacing: 1.2, fontWeight: '700' },
  notesDescription: { fontSize: 12, lineHeight: 18, paddingBottom: 3 },
  note: { fontSize: 12, lineHeight: 18 },
  progress: { fontSize: 12, lineHeight: 18, letterSpacing: 1, fontWeight: '700' },
  navigation: { flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  navButton: {
    flex: 1,
    minWidth: 0,
    minHeight: 96,
    padding: 13,
    borderWidth: 1,
    borderRadius: 14,
    justifyContent: 'center',
    gap: 6,
  },
  navLabel: { fontSize: 13, lineHeight: 18, fontWeight: '700' },
  navTitle: { fontSize: 11, lineHeight: 15, fontWeight: '500' },
  backToDirectory: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
    borderBottomWidth: 1,
    paddingHorizontal: 2,
  },
  sourceSection: { gap: 7, paddingTop: 6 },
  sourceDetails: { fontSize: 12, lineHeight: 18 },
  actionButton: {
    alignSelf: 'flex-start',
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: Colors.dark.backgroundElement,
  },
  actionText: { color: Colors.dark.text, fontWeight: '700' },
});
