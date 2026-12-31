import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import type { Box } from '@/features/habits/habits-api';
import { toDate } from '@/lib/dates';

const STATE_NAMES = { done: 'done', open: 'not done yet', missed: 'missed', future: 'still to come', off: 'not planned' };

type Props = { habitName: string; box: Box; isLocked: boolean; onToggle: () => void };

// One day of one habit. Only done, open and missed can be tapped, and only in this week.
export function HabitBox({ habitName, box, isLocked, onToggle }: Props) {
  const colors = useBrandColors();
  const { state } = box;

  const day = toDate(box.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const label = `${habitName}, ${day}: ${STATE_NAMES[state]}`;

  const look = {
    done: { backgroundColor: colors.habitsStrong },
    open: { borderWidth: 2, borderColor: colors.habits },
    missed: { backgroundColor: colors.missedBackground },
    future: { borderWidth: 1.5, borderColor: colors.border, borderStyle: 'dashed' },
    off: {},
  } as const;

  const content = (
    <View style={[styles.box, look[state], isLocked && styles.locked]}>
      {state === 'done' && (
        <SymbolView
          name={{ ios: 'checkmark', android: 'check', web: 'check' }}
          size={20}
          tintColor={colors.onHabitsStrong}
        />
      )}
      {state === 'missed' && (
        <SymbolView name={{ ios: 'xmark', android: 'close', web: 'close' }} size={20} tintColor={colors.missed} />
      )}
      {state === 'off' && <Text style={{ color: colors.muted }}>–</Text>}
    </View>
  );

  if (isLocked || state === 'future' || state === 'off') {
    return (
      <View accessible accessibilityLabel={label} style={styles.cell}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: state === 'done' }}
      hitSlop={{ top: 4, bottom: 4 }}
      onPress={onToggle}
      style={styles.cell}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
  },
  box: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  // An old week is only to look at
  locked: {
    opacity: 0.65,
  },
});
