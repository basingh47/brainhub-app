import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SwipeToDelete } from '@/components/swipe-to-delete';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { showDays } from '@/features/habits/days';
import type { Habit } from '@/features/habits/habits-api';

type Props = { habit: Habit; onEdit: () => void; onDelete: () => void };

// One habit on Manage habits: tap to edit, swipe left to delete.
export function HabitRow({ habit, onEdit, onDelete }: Props) {
  const colors = useBrandColors();
  const swipedRef = useRef(false);

  return (
    <SwipeToDelete name={habit.name} onDelete={onDelete} swipedRef={swipedRef}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${habit.name}, ${showDays(habit.days)}`}
        // Screen readers cannot swipe the row, so they get delete as an action
        accessibilityActions={[{ name: 'delete', label: 'Delete' }]}
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === 'delete') onDelete();
        }}
        onPress={() => {
          if (!swipedRef.current) onEdit();
        }}
        style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.text}>
          <Text style={[styles.name, { color: colors.text }]}>{habit.name}</Text>
          <Text style={[styles.days, { color: colors.muted }]}>{showDays(habit.days)}</Text>
        </View>
        <Text style={[styles.arrow, { color: colors.muted }]}>›</Text>
      </Pressable>
    </SwipeToDelete>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 16,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  days: {
    fontSize: 14,
  },
  arrow: {
    fontSize: 18,
  },
});
