import { DarkTheme, DefaultTheme, SplashScreen, Stack, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';

import { SessionProvider, useSession } from '@/features/auth/session';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Keep the splash screen until we know if someone is logged in (no flash of the login screen)
SplashScreen.preventAutoHideAsync();

// The frame around every page: light/dark theme + the login session.
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SessionProvider>
        <RootNavigator />
      </SessionProvider>
    </ThemeProvider>
  );
}

// Logged out: only the login screen. Logged in: only the tabs.
function RootNavigator() {
  const { isLoading, user } = useSession();
  const isLoggedIn = user !== null;

  useEffect(() => {
    if (!isLoading) SplashScreen.hide();
  }, [isLoading]);

  if (isLoading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}
