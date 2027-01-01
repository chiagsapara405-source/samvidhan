import { createContext, useContext, type PropsWithChildren } from 'react';

import { useResolvedAppearanceMode } from '@/context/appearance';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { darkTheme, lightTheme, type DesignTheme, type ThemeColors, type ThemeMode } from '@/theme';

const ThemeOverrideContext = createContext<ThemeMode | undefined>(undefined);

export function ThemeOverrideProvider({
  value,
  children,
}: PropsWithChildren<{ value: ThemeMode }>) {
  return <ThemeOverrideContext.Provider value={value}>{children}</ThemeOverrideContext.Provider>;
}

/** Resolves the active appearance, including the reader theme override. */
export function useThemeMode(): ThemeMode {
  const scheme = useColorScheme();
  const appearanceMode = useResolvedAppearanceMode();
  const override = useContext(ThemeOverrideContext);
  return override ?? appearanceMode ?? (scheme === 'dark' ? 'dark' : 'light');
}

/** Returns the full design theme: colours, typography, spacing, radii, motion and elevation. */
export function useDesignTheme(): DesignTheme {
  return useThemeMode() === 'dark' ? darkTheme : lightTheme;
}

/** Returns the colour palette for the active appearance. */
export function useTheme(): ThemeColors {
  return useDesignTheme().colors;
}
