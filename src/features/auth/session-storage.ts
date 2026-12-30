import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export type User = { id: number; name: string; email: string };
export type SavedSession = { token: string; user: User };

const KEY = 'session';

// Phone: encrypted storage. Web (only used while developing): localStorage, SecureStore has no web version.
export async function loadSession(): Promise<SavedSession | null> {
  try {
    const json = Platform.OS === 'web' ? localStorage.getItem(KEY) : await SecureStore.getItemAsync(KEY);
    return json ? JSON.parse(json) : null;
  } catch {
    return null; // unreadable: log in again
  }
}

export async function saveSession(session: SavedSession) {
  const json = JSON.stringify(session);
  if (Platform.OS === 'web') {
    localStorage.setItem(KEY, json);
  } else {
    await SecureStore.setItemAsync(KEY, json);
  }
}

export async function clearSession() {
  if (Platform.OS === 'web') {
    localStorage.removeItem(KEY);
  } else {
    await SecureStore.deleteItemAsync(KEY);
  }
}
