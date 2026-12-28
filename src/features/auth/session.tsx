import * as Device from 'expo-device';
import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';
import { Platform } from 'react-native';

import { api, ApiError } from '@/lib/api';
import { clearSession, loadSession, saveSession, type SavedSession, type User } from '@/features/auth/session-storage';

type Session = {
  isLoading: boolean; // true while the saved login is being read at startup
  user: User | null; // null = logged out
  token: string | null; // send it with every API call: api('/tasks', { token })
  logIn: (email: string, password: string) => Promise<void>; // throws ApiError
  logOut: () => Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<SavedSession | null>(null);

  // App start: use the saved login at once (also works offline), then check that the token is still valid.
  useEffect(() => {
    async function restore() {
      const saved = await loadSession();
      setSession(saved);
      setIsLoading(false);
      if (!saved) return;

      try {
        await api<User>('/user', { token: saved.token });
      } catch (error) {
        // Only 401 means the token is dead. No internet or a server error keeps you logged in.
        if (!(error instanceof ApiError && error.status === 401)) return;

        // Skip if the user logged out, or in again, while we were checking
        const current = await loadSession();
        if (current?.token !== saved.token) return;
        await clearSession();
        setSession(null);
      }
    }

    restore();
  }, []);

  async function logIn(email: string, password: string) {
    const newSession = await api<SavedSession>('/login', {
      method: 'POST',
      body: { email, password, device_name: Device.modelName ?? Platform.OS },
    });
    await saveSession(newSession);
    setSession(newSession);
  }

  async function logOut() {
    const token = session?.token;
    await clearSession();
    setSession(null);

    // Delete the token on the server too. Without internet this fails, but the phone is logged out anyway.
    if (token) {
      await api('/logout', { method: 'POST', token }).catch(() => {});
    }
  }

  return (
    <SessionContext.Provider
      value={{ isLoading, user: session?.user ?? null, token: session?.token ?? null, logIn, logOut }}>
      {children}
    </SessionContext.Provider>
  );
}

// Use this in any screen: const { user, token, logOut } = useSession();
export function useSession() {
  const session = use(SessionContext);
  if (!session) {
    throw new Error('useSession must be used inside <SessionProvider>');
  }
  return session;
}
