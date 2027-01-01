import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import type { Box } from '@/features/habits/habits-api';
import { toDate } from '@/lib/dates';

const STATE_NAMES = { done: 'done', open: 'not done yet', missed: 'not done', future: 'still to come', off: 'not planned' };

type Props = { habitName: string; box: Box; isPast: boolean; onToggle: () => void };

// One day of one habit. Laravel decides which boxes can be tapped: today and yesterday.
export function HabitBox({ habitName, box, isPast, onToggle }: Props) {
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
    <View style={[styles.box, look[state], isPast && !box.can_change && styles.locked]}>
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

  if (!box.can_change) {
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
  // A day that is over
  locked: {
    opacity: 0.65,
  },
});
