import { SymbolView } from 'expo-symbols';
import { useState, type PropsWithChildren, type RefObject } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useBrandColors } from '@/constants/brand';

const OPEN = -112; // how far the row moves left: the Delete button and the space next to it
const NEVER = 10000; // further than a finger can move

type Props = PropsWithChildren<{
  name: string; // for screen readers: "Delete Buy milk"
  onDelete: () => void;
  // True from the start of a swipe until the row is closed again.
  // Check it before you react to a tap: the swipe is not a real tap.
  swipedRef: RefObject<boolean>;
}>;

// Swipe left to show a Delete button. Swipe right or tap the row to close it.
// We do not use the library's Swipeable: it cannot stop when the finger moves up or down,
// so it opened Delete and blocked the list while scrolling.
export function SwipeToDelete({ name, onDelete, swipedRef, children }: Props) {
  const colors = useBrandColors();
  const [isOpen, setIsOpen] = useState(false);
  const x = useSharedValue(0); // where the row is now
  const startX = useSharedValue(0); // where it was when the swipe started

  function handleStart() {
    swipedRef.current = true;
  }

  function handleSettled(opened: boolean) {
    swipedRef.current = opened;
    setIsOpen(opened);
  }

  function moveTo(opened: boolean) {
    'worklet';
    x.set(
      withTiming(opened ? OPEN : 0, { duration: 180 }, (finished) => {
        if (finished) scheduleOnRN(handleSettled, opened);
      }),
    );
  }

  const pan = usePanGesture({
    // The first direction decides. 20 to the left starts the swipe.
    // 12 up or down, or 10 to the right, comes first: it is a scroll, and the swipe gives up.
    // Only an open row can be swiped to the right, to close it.
    activeOffsetX: [-20, isOpen ? 10 : NEVER],
    failOffsetX: isOpen ? NEVER : 10,
    failOffsetY: [-12, 12],
    onActivate: () => {
      'worklet';
      startX.set(x.get());
      scheduleOnRN(handleStart);
    },
    onUpdate: (event) => {
      'worklet';
      x.set(Math.min(0, Math.max(OPEN, startX.get() + event.translationX)));
    },
    onDeactivate: () => {
      'worklet';
      // Only the distance counts, not the speed, so a fast flick cannot open it
      moveTo(x.get() < OPEN / 2);
    },
  });

  const rowStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));

  return (
    <GestureDetector gesture={pan} touchAction="pan-y">
      <View style={styles.container}>
        <Pressable
          aria-hidden={!isOpen}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${name}`}
          onPress={onDelete}
          style={[styles.delete, { backgroundColor: colors.danger }]}>
          <SymbolView name={{ ios: 'trash', android: 'delete', web: 'delete' }} size={18} tintColor={colors.onDanger} />
          <Text style={[styles.deleteText, { color: colors.onDanger }]}>Delete</Text>
        </Pressable>

        <Animated.View style={rowStyle}>
          {children}
          {/* Lies over an open row, so a tap closes it */}
          {isOpen && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={() => moveTo(false)}
              style={StyleSheet.absoluteFill}
            />
          )}
        </Animated.View>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  // Behind the row. 1px smaller, so no red shows around its corners
  delete: {
    position: 'absolute',
    top: 1,
    right: 1,
    bottom: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    width: 103,
    borderRadius: 16,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
