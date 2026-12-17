import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { SessionProvider, useSession } from '@/context/session';
import { useColorScheme } from '@/hooks/use-color-scheme';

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
  const isLoggedIn = useSession().email !== null;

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
