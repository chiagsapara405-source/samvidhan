import { router } from 'expo-router';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Divider } from '@/components/ui/divider';
import { useAppShell } from '@/context/app-shell';
import { useAppearance, type AppearancePreference } from '@/context/appearance';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, layout, radii, spacing, typography } from '@/theme';

const destinations = [
  { label: 'Articles', href: '/articles' },
  { label: 'Parts', href: '/parts' },
  { label: 'Schedules', href: '/schedules' },
  { label: 'Amendments', href: '/amendments' },
] as const;

const appearanceOptions: { value: AppearancePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Secondary menu: library destinations plus appearance settings. */
export function SecondaryMenu() {
  const { menuSection, closeMenu } = useAppShell();
  const { preference, resolvedMode, setPreference } = useAppearance();
  const { colors } = useDesignTheme();

  if (menuSection === null) return null;

  function choose(preference: AppearancePreference) {
    setPreference(preference);
    closeMenu();
  }

  return (
    <Modal transparent visible animationType="fade" onRequestClose={closeMenu}>
      <Pressable style={[styles.scrim, { backgroundColor: colors.scrim }]} onPress={closeMenu}>
        <Pressable
          accessibilityViewIsModal
          onPress={(event) => event.stopPropagation()}
          style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <Text style={[typography.h3, { color: colors.text }]}>More</Text>

          {destinations.map((destination) => (
            <Pressable
              key={destination.label}
              accessibilityRole="button"
              accessibilityLabel={`Open ${destination.label}`}
              onPress={() => {
                closeMenu();
                router.push(destination.href);
              }}
              style={({ pressed }) => [
                styles.menuItem,
                { borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.menuLabel, { color: colors.text }]}>{destination.label}</Text>
              <Text style={[styles.menuArrow, { color: colors.textSecondary }]}>›</Text>
            </Pressable>
          ))}

          <Divider />

          <Text style={[typography.metadata, { color: colors.textSecondary }]}>APPEARANCE</Text>
          <View style={styles.appearanceRow}>
            {appearanceOptions.map((option) => {
              const selected =
                preference === option.value ||
                (option.value === 'system' && preference === 'system');
              return (
                <Pressable
                  key={option.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Appearance: ${option.label}`}
                  onPress={() => choose(option.value)}
                  style={({ pressed }) => [
                    styles.appearanceOption,
                    {
                      borderColor: selected ? colors.accentText : colors.border,
                      backgroundColor: selected ? colors.accentSoft : 'transparent',
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                >
                  <Text style={styles.appearanceOptionText}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={[typography.metadataSmall, { color: colors.textSecondary }]}>
            Current: {resolvedMode}
          </Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.xl,
  },
  panel: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    borderWidth: borderWidths.thin,
    borderRadius: radii.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  menuItem: {
    minHeight: layout.minTouchTarget,
    borderBottomWidth: borderWidths.hairline,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuLabel: { fontSize: 16, lineHeight: 24 },
  menuArrow: { fontSize: 20, lineHeight: 24 },
  appearanceRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  appearanceOption: {
    minHeight: 44,
    borderWidth: borderWidths.thin,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appearanceOptionText: { fontSize: 14, lineHeight: 20 },
});
