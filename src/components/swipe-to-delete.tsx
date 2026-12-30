import { SymbolView } from 'expo-symbols';
import type { PropsWithChildren, RefObject } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import { useBrandColors } from '@/constants/brand';

type Props = PropsWithChildren<{
  name: string; // for screen readers: "Delete Buy milk"
  onDelete: () => void;
  // True from the start of a swipe until the row is closed again.
  // Check it before you react to a tap: the swipe, and the tap that closes the row, are not real taps.
  swipedRef: RefObject<boolean>;
}>;

// Swipe left to show a Delete button.
export function SwipeToDelete({ name, onDelete, swipedRef, children }: Props) {
  const colors = useBrandColors();

  return (
    <Swipeable
      friction={1.5}
      overshootRight={false}
      dragOffsetFromRight={-30} // the default (-10) also opened while scrolling up and down
      containerStyle={styles.container}
      onSwipeableOpenStartDrag={() => {
        swipedRef.current = true;
      }}
      onSwipeableClose={() => {
        swipedRef.current = false;
      }}
      renderRightActions={() => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${name}`}
          onPress={onDelete}
          style={[styles.delete, { backgroundColor: colors.danger }]}>
          <SymbolView name={{ ios: 'trash', android: 'delete', web: 'delete' }} size={18} tintColor={colors.onDanger} />
          <Text style={[styles.deleteText, { color: colors.onDanger }]}>Delete</Text>
        </Pressable>
      )}>
      {children}
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
  },
  delete: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    width: 104,
    // 1px smaller than the row, so no red shows around its corners
    marginVertical: 1,
    marginRight: 1,
    marginLeft: 8,
    borderRadius: 16,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
