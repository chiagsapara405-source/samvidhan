import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

export type MenuSection = 'library' | 'more';

type AppShellValue = {
  /** True while the cold-launch opening experience covers the app. */
  openingVisible: boolean;
  /** True once home may start its entrance animation. */
  homeReady: boolean;
  menuSection: MenuSection | null;
  openMenu: (section?: MenuSection) => void;
  closeMenu: () => void;
  revealHome: () => void;
  finishOpening: () => void;
};

const AppShellContext = createContext<AppShellValue | null>(null);

// Module state lives for the JavaScript runtime. A cold launch mounts a new
// runtime and shows the opening; returning from the background does not remount.
let hasShownOpeningInRuntime = false;

export function AppShellProvider({ children }: PropsWithChildren) {
  const [openingVisible, setOpeningVisible] = useState(() => !hasShownOpeningInRuntime);
  const [homeReady, setHomeReady] = useState(() => hasShownOpeningInRuntime);
  const [menuSection, setMenuSection] = useState<MenuSection | null>(null);

  useEffect(() => {
    if (openingVisible) hasShownOpeningInRuntime = true;
  }, [openingVisible]);

  const revealHome = useCallback(() => setHomeReady(true), []);
  const finishOpening = useCallback(() => setOpeningVisible(false), []);
  const openMenu = useCallback((section: MenuSection = 'more') => setMenuSection(section), []);
  const closeMenu = useCallback(() => setMenuSection(null), []);

  const value = useMemo(
    () => ({
      openingVisible,
      homeReady,
      menuSection,
      openMenu,
      closeMenu,
      revealHome,
      finishOpening,
    }),
    [closeMenu, finishOpening, homeReady, menuSection, openMenu, openingVisible, revealHome],
  );

  return <AppShellContext.Provider value={value}>{children}</AppShellContext.Provider>;
}

export function useAppShell() {
  const shell = useContext(AppShellContext);
  if (!shell) {
    throw new Error('useAppShell must be used within AppShellProvider');
  }
  return shell;
}
