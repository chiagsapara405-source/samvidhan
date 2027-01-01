import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { ScreenShell } from '@/components/screen-shell';
import { ThemedText } from '@/components/themed-text';
import { getAmendmentById, getAmendmentPosition } from '@/data/amendments';
import { useTheme } from '@/hooks/use-theme';
import type { AmendmentVerification, ConstitutionalAmendment } from '@/types/constitution';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const verificationLabels: Record<AmendmentVerification, string> = {
  verified: 'Verified',
  partial: 'Partially verified',
  unverified: 'Unverified',
};

const verificationDescriptions: Record<AmendmentVerification, string> = {
  verified: 'All dates shown are supported by an accessible official Act or Gazette notification.',
  partial: 'Some dates are supported by official records; others are not verified in this edition.',
  unverified:
    'The dates shown are not supported by an accessible official Act or Gazette notification in this edition.',
};

function formatDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  return `${day} ${monthNames[month - 1]} ${year}`;
}

function AmendmentNotFound() {
  return (
    <ScreenShell>
      <ScreenHeader title="Amendment not found" back />
      <ThemedText themeColor="textSecondary">
        The requested constitutional amendment could not be found.
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace('/amendments')}
        style={styles.actionButton}
      >
        <ThemedText style={styles.actionText}>Back to Amendments</ThemedText>
      </Pressable>
    </ScreenShell>
  );
}

export default function AmendmentScreen() {
  const { amendmentId } = useLocalSearchParams<{ amendmentId: string }>();
  const amendment = getAmendmentById(amendmentId);

  if (!amendment) return <AmendmentNotFound />;

  return <AmendmentDetail key={amendment.id} amendment={amendment} />;
}

function AmendmentDetail({ amendment }: { amendment: ConstitutionalAmendment }) {
  const theme = useTheme();
  const position = getAmendmentPosition(amendment.id);

  return (
    <ScreenShell contentStyle={styles.content}>
      <ScreenHeader title={`Amendment ${amendment.number}`} back />

      <View style={styles.heading}>
        <ThemedText themeColor="textSecondary" style={styles.eyebrow}>
          CONSTITUTIONAL AMENDMENT
        </ThemedText>
        <ThemedText style={styles.title}>{amendment.title}</ThemedText>
        <ThemedText themeColor="textSecondary">
          Amendment {amendment.number} · {amendment.year}
        </ThemedText>
        <View style={[styles.rule, { backgroundColor: theme.backgroundSelected }]} />
      </View>

      <View
        style={[
          styles.summaryCard,
          { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
        ]}
      >
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          SUMMARY
        </ThemedText>
        <ThemedText style={styles.summary}>{amendment.summary}</ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          DETAILED EXPLANATION
        </ThemedText>
        <ThemedText>{amendment.details}</ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          IMPORTANT CHANGES
        </ThemedText>
        {amendment.keyChanges.map((change, index) => (
          <View key={`${amendment.id}-change-${index}`} style={styles.bulletRow}>
            <ThemedText style={[styles.bullet, { color: theme.accent }]}>•</ThemedText>
            <ThemedText style={styles.bulletText}>{change}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          AFFECTED ARTICLES, PARTS AND SCHEDULES
        </ThemedText>
        {amendment.affectedProvisions.map((provision, index) => (
          <View
            key={`${amendment.id}-provision-${index}`}
            style={[
              styles.provision,
              { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
            ]}
          >
            <ThemedText style={styles.provisionText}>{provision}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          DATES
        </ThemedText>
        <View
          style={[
            styles.datesCard,
            { backgroundColor: theme.backgroundElement, borderColor: theme.backgroundSelected },
          ]}
        >
          <View style={styles.dateRow}>
            <ThemedText themeColor="textSecondary" style={styles.dateLabel}>
              PRESIDENTIAL ASSENT
            </ThemedText>
            <ThemedText>
              {amendment.assentDate && !amendment.assentDateUnverified
                ? formatDate(amendment.assentDate)
                : 'Not verified in this edition'}
            </ThemedText>
            {amendment.assentDate && amendment.assentDateUnverified ? (
              <ThemedText themeColor="textSecondary" style={styles.note}>
                The public record gives {formatDate(amendment.assentDate)}. This date was not
                verified from an official Act or Gazette copy for this edition.
              </ThemedText>
            ) : null}
          </View>
          <View style={styles.dateRow}>
            <ThemedText themeColor="textSecondary" style={styles.dateLabel}>
              COMMENCEMENT
            </ThemedText>
            {amendment.commencementStages?.length ? (
              amendment.commencementStages.map((stage) => (
                <ThemedText key={`${stage.date}-${stage.provisions}`}>
                  {formatDate(stage.date)} — {stage.provisions}
                </ThemedText>
              ))
            ) : (
              <ThemedText>
                {amendment.commencementDate && !amendment.commencementDateUnverified
                  ? formatDate(amendment.commencementDate)
                  : 'Not verified in this edition'}
              </ThemedText>
            )}
            {amendment.commencementDate &&
            amendment.commencementDateUnverified &&
            !amendment.commencementStages?.length ? (
              <ThemedText themeColor="textSecondary" style={styles.note}>
                The public record gives {formatDate(amendment.commencementDate)}. This date was not
                verified from an official Act or Gazette notification for this edition.
              </ThemedText>
            ) : null}
          </View>
          {amendment.commencementNote ? (
            <ThemedText themeColor="textSecondary" style={styles.note}>
              {amendment.commencementNote}
            </ThemedText>
          ) : null}
          {!amendment.commencementDate && !amendment.commencementNote ? (
            <ThemedText themeColor="textSecondary" style={styles.note}>
              The exact commencement date is not verified in this offline edition. The Act may leave
              the date to a notification by the Central Government.
            </ThemedText>
          ) : null}
          <View style={styles.dateRow}>
            <ThemedText themeColor="textSecondary" style={styles.dateLabel}>
              VERIFICATION
            </ThemedText>
            <ThemedText>{verificationLabels[amendment.verification]}</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.note}>
              {verificationDescriptions[amendment.verification]}
            </ThemedText>
          </View>
        </View>
      </View>

      <ThemedText themeColor="textSecondary" style={styles.progress}>
        AMENDMENT {position.index + 1} OF {position.total}
      </ThemedText>

      <View style={styles.navigation}>
        <AmendmentNavButton amendment={position.previous} direction="previous" />
        <AmendmentNavButton amendment={position.next} direction="next" />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to all amendments"
        onPress={() => router.replace('/amendments')}
        style={({ pressed }) => [
          styles.backToDirectory,
          { borderColor: theme.backgroundSelected, opacity: pressed ? 0.72 : 1 },
        ]}
      >
        <ThemedText style={{ color: theme.accent }}>← Back to all amendments</ThemedText>
      </Pressable>

      <View style={styles.sourceSection}>
        <ThemedText themeColor="textSecondary" style={styles.sectionTitle}>
          SOURCE
        </ThemedText>
        <ThemedText>{amendment.title}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          Government of India, Ministry of Law and Justice, Legislative Department.
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          Source: {amendment.source}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.sourceDetails}>
          This directory is an informational reference about amendment Acts. It is separate from the
          consolidated constitutional text in this app.
        </ThemedText>
      </View>
    </ScreenShell>
  );
}

function AmendmentNavButton({
  amendment,
  direction,
}: {
  amendment: ConstitutionalAmendment | undefined;
  direction: 'previous' | 'next';
}) {
  const theme = useTheme();
  const isNext = direction === 'next';
  const label = isNext ? 'Next \u2192' : '\u2190 Previous';

  return (
    <Pressable
      accessibilityRole={amendment ? 'button' : undefined}
      accessibilityLabel={
        amendment
          ? `${label}: Amendment ${amendment.number}, ${amendment.title}`
          : `No ${direction} amendment`
      }
      accessibilityState={amendment ? undefined : { disabled: true }}
      disabled={!amendment}
      onPress={() =>
        amendment &&
        router.replace({
          pathname: '/amendments/[amendmentId]',
          params: { amendmentId: amendment.id },
        })
      }
      style={({ pressed }) => [
        styles.navButton,
        {
          borderColor: theme.backgroundSelected,
          backgroundColor: theme.backgroundElement,
          opacity: amendment && pressed ? 0.72 : 1,
        },
      ]}
    >
      <ThemedText themeColor="textSecondary" style={styles.navLabel}>
        {amendment ? label : isNext ? 'No next amendment' : 'No previous amendment'}
      </ThemedText>
      {amendment ? (
        <ThemedText style={styles.navTitle} numberOfLines={3} ellipsizeMode="tail">
          Amendment {amendment.number} {'\u00B7'} {amendment.title}
        </ThemedText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18, paddingBottom: 60 },
  heading: { gap: 9, minWidth: 0 },
  eyebrow: { fontSize: 12, lineHeight: 18, letterSpacing: 1.8, fontWeight: '700' },
  title: { fontFamily: 'serif', fontSize: 28, lineHeight: 36, fontWeight: '600' },
  rule: { height: 1, marginTop: 4 },
  section: { gap: 10, minWidth: 0 },
  sectionTitle: { fontSize: 12, lineHeight: 18, letterSpacing: 1.4, fontWeight: '700' },
  summaryCard: { gap: 8, padding: 16, borderWidth: 1, borderRadius: 16 },
  summary: { fontSize: 17, lineHeight: 25, fontWeight: '600' },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, minWidth: 0 },
  bullet: { fontSize: 17, lineHeight: 24, fontWeight: '700' },
  bulletText: { flex: 1, minWidth: 0 },
  provision: { borderWidth: 1, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 13 },
  provisionText: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  datesCard: { gap: 10, padding: 16, borderWidth: 1, borderRadius: 16 },
  dateRow: { gap: 3 },
  dateLabel: { fontSize: 10, lineHeight: 14, letterSpacing: 1.2, fontWeight: '700' },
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
    backgroundColor: '#212225',
  },
  actionText: { color: '#F6F3ED', fontWeight: '700' },
});
