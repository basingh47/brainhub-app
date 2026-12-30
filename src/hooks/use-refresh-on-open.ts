import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { AppState } from 'react-native';

// Calls onOpen when the tab or the app opens, and onLeave when you leave it.
// Wrap both functions in useCallback, otherwise this runs after every render.
export function useRefreshOnOpen(onOpen: () => void, onLeave: () => void) {
  useFocusEffect(
    useCallback(() => {
      onOpen();
      const subscription = AppState.addEventListener('change', (state) => {
        if (state === 'active') onOpen();
        if (state === 'background') onLeave();
      });
      return () => {
        subscription.remove();
        onLeave();
      };
    }, [onOpen, onLeave]),
  );
}
