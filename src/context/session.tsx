import { createContext, use, useState, type PropsWithChildren } from 'react';

type Session = {
  email: string | null; // null = logged out
  logIn: (email: string) => void;
  logOut: () => void;
};

const SessionContext = createContext<Session | null>(null);

// FAKE login: any email works, and it is forgotten when the app closes.
// Later: logIn calls POST /api/login and saves the token with expo-secure-store.
export function SessionProvider({ children }: PropsWithChildren) {
  const [email, setEmail] = useState<string | null>(null);

  return (
    <SessionContext.Provider value={{ email, logIn: setEmail, logOut: () => setEmail(null) }}>
      {children}
    </SessionContext.Provider>
  );
}

// Use this in any screen: const { email, logIn, logOut } = useSession();
export function useSession() {
  const session = use(SessionContext);
  if (!session) {
    throw new Error('useSession must be used inside <SessionProvider>');
  }
  return session;
}
