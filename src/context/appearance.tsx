import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ThemeMode } from '@/theme';

export type AppearancePreference = 'system' | 'light' | 'dark';

type AppearanceValue = {
  preference: AppearancePreference;
  resolvedMode: ThemeMode;
  setPreference: (preference: AppearancePreference) => void;
};

const AppearanceContext = createContext<AppearanceValue | null>(null);

/**
 * Holds the session appearance preference. `system` is the default, so the app
 * follows the device setting unless the user chooses light or dark in the menu.
 */
export function AppearanceProvider({ children }: PropsWithChildren) {
  const scheme = useColorScheme();
  const [preference, setPreference] = useState<AppearancePreference>('system');
  const systemMode: ThemeMode = scheme === 'dark' ? 'dark' : 'light';
  const resolvedMode: ThemeMode = preference === 'system' ? systemMode : preference;

  const value = useMemo(
    () => ({ preference, resolvedMode, setPreference }),
    [preference, resolvedMode],
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  const appearance = useContext(AppearanceContext);
  if (!appearance) {
    throw new Error('useAppearance must be used within AppearanceProvider');
  }
  return appearance;
}

/** Optional read for hooks that also support a local theme override. */
export function useResolvedAppearanceMode(): ThemeMode | undefined {
  return useContext(AppearanceContext)?.resolvedMode;
}
