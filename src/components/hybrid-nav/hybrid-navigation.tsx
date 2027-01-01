import { router, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { useAppShell } from '@/context/app-shell';
import { useDesignTheme } from '@/hooks/use-theme';
import { borderWidths, layout, spacing, typography } from '@/theme';

type Tab = {
  label: string;
  icon: 'home' | 'search' | 'menu';
  href?: string;
  opensMenu?: boolean;
};

const tabs: Tab[] = [
  { label: 'Home', icon: 'home', href: '/' },
  { label: 'Library', icon: 'menu', href: '/parts' },
  { label: 'Search', icon: 'search', href: '/search' },
  { label: 'More', icon: 'menu', opensMenu: true },
];

function useTopLevelPathname() {
  const pathname = usePathname();
  const topLevelRoutes = ['/', '/search', '/parts', '/articles', '/schedules', '/amendments'];
  return topLevelRoutes.includes(pathname) ? pathname : null;
}

/**
 * Bottom navigation: Home, Library, Search, More.
 * Library covers Parts, Articles, Schedules and Amendments destinations.
 * More opens the secondary menu managed by the app shell.
 */
export function HybridNavigation() {
  const topLevel = useTopLevelPathname();
  const { openMenu } = useAppShell();
  const { colors } = useDesignTheme();

  if (topLevel === null) return null;

  function isActive(tab: Tab) {
    if (tab.opensMenu) return false;
    if (tab.href === '/') return topLevel === '/';
    if (tab.href === '/search') return topLevel === '/search';
    return (
      topLevel === '/parts' ||
      topLevel === '/articles' ||
      topLevel === '/schedules' ||
      topLevel === '/amendments'
    );
  }

  function onPress(tab: Tab) {
    if (tab.opensMenu) {
      openMenu();
      return;
    }
    if (tab.href) router.push(tab.href);
  }

  return (
    <View style={[styles.bar, { backgroundColor: colors.surface }]}>
      {tabs.map((tab) => {
        const selected = isActive(tab);
        return (
          <Pressable
            key={tab.label}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected }}
            onPress={() => onPress(tab)}
            style={({ pressed }) => [styles.tab, { opacity: pressed ? 0.7 : 1 }]}
          >
            <View style={styles.tabRow}>
              <Icon
                name={tab.icon}
                size="md"
                color={selected ? 'accentText' : 'textSecondary'}
                label={tab.label}
              />
              <Text
                style={[
                  typography.navigation,
                  { color: selected ? colors.text : colors.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: layout.bottomNavHeight,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    borderTopWidth: borderWidths.hairline,
    borderTopColor: 'transparent',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: layout.minTouchTarget,
  },
  tabRow: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
});
