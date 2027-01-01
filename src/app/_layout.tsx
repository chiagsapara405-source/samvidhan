import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  Lora_400Regular,
  Lora_500Medium,
  Lora_600SemiBold,
  Lora_700Bold,
} from '@expo-google-fonts/lora';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { ReaderPreferencesProvider } from '@/context/reader-preferences';
import { AppearanceProvider } from '@/context/appearance';
import { AppShellProvider, useAppShell } from '@/context/app-shell';
import { HybridNavigation } from '@/components/hybrid-nav/hybrid-navigation';
import { SecondaryMenu } from '@/components/hybrid-nav/secondary-menu';
import { OpeningExperience } from '@/components/opening/opening-experience';
import { useColorScheme } from '@/hooks/use-color-scheme';

if (Platform.OS !== 'web') {
  SplashScreen.preventAutoHideAsync().catch(() => {
    // The splash screen may already be hidden during fast reloads.
  });
}

function RevealHome() {
  const { revealHome } = useAppShell();
  useEffect(() => {
    revealHome();
  }, [revealHome]);
  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const mode = colorScheme === 'dark' ? 'dark' : 'light';
  const palette = Colors[mode];
  const baseNavigationTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseNavigationTheme,
    colors: {
      ...baseNavigationTheme.colors,
      primary: palette.accent,
      background: palette.background,
      card: palette.surface,
      text: palette.text,
      border: palette.border,
      notification: palette.accent,
    },
  };

  const [fontsLoaded, fontError] = useFonts({
    Lora_400Regular,
    Lora_500Medium,
    Lora_600SemiBold,
    Lora_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {
        // Safe to ignore when the splash screen is not visible (for example on web).
      });
    }
  }, [fontError, fontsLoaded]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppearanceProvider>
      <AppShellProvider>
        <SafeAreaProvider>
          <ReaderPreferencesProvider>
            <ThemeProvider value={navigationTheme}>
              <RevealHome />
              <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
              <Stack
                screenOptions={{
                  headerShown: false,
                  animation: 'slide_from_right',
                  contentStyle: {
                    backgroundColor: palette.background,
                  },
                }}
              >
                <Stack.Screen name="index" />
                <Stack.Screen name="search" />
                <Stack.Screen name="parts/index" />
                <Stack.Screen name="articles/index" />
                <Stack.Screen name="schedules/index" />
                <Stack.Screen name="schedules/[scheduleId]" />
                <Stack.Screen name="amendments/index" />
                <Stack.Screen name="amendments/[amendmentId]" />
                <Stack.Screen name="parts/[partId]" />
                <Stack.Screen name="article/[articleId]" />
              </Stack>
              <HybridNavigation />
              <SecondaryMenu />
              <OpeningExperience />
            </ThemeProvider>
          </ReaderPreferencesProvider>
        </SafeAreaProvider>
      </AppShellProvider>
    </AppearanceProvider>
  );
}
