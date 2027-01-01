import { SymbolView } from 'expo-symbols';
import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SwipeToDelete } from '@/components/swipe-to-delete';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { showDays } from '@/features/habits/days';
import type { Habit } from '@/features/habits/habits-api';

type Props = {
  habit: Habit;
  onEdit: () => void;
  onMoveUp?: () => void; // not there = already at the top
  onMoveDown?: () => void;
  onDelete: () => void;
};

// One habit on Manage habits: tap to edit, arrows to move, swipe left to delete.
export function HabitRow({ habit, onEdit, onMoveUp, onMoveDown, onDelete }: Props) {
  const colors = useBrandColors();
  const swipedRef = useRef(false);

  const arrow = (icon: 'up' | 'down', onMove?: () => void) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Move ${icon}: ${habit.name}`}
      accessibilityState={{ disabled: !onMove }}
      disabled={!onMove}
      onPress={() => {
        if (!swipedRef.current) onMove?.();
      }}
      style={[styles.arrow, { backgroundColor: colors.background }, !onMove && styles.disabled]}>
      <SymbolView
        name={
          icon === 'up'
            ? { ios: 'arrow.up', android: 'arrow_upward', web: 'arrow_upward' }
            : { ios: 'arrow.down', android: 'arrow_downward', web: 'arrow_downward' }
        }
        size={18}
        tintColor={colors.text}
      />
    </Pressable>
  );

  return (
    <SwipeToDelete name={habit.name} onDelete={onDelete} swipedRef={swipedRef}>
      <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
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
          style={styles.text}>
          <Text style={[styles.name, { color: colors.text }]}>{habit.name}</Text>
          <Text style={[styles.days, { color: colors.muted }]}>{showDays(habit.days)}</Text>
        </Pressable>
        {arrow('up', onMoveUp)}
        {arrow('down', onMoveDown)}
      </View>
    </SwipeToDelete>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 64,
    paddingRight: 10,
    borderWidth: 1,
    borderRadius: 16,
  },
  text: {
    flex: 1,
    alignSelf: 'stretch', // the whole height can be tapped
    justifyContent: 'center',
    gap: 2,
    paddingLeft: 16,
    paddingVertical: 10,
  },
  name: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  days: {
    fontSize: 14,
  },
  arrow: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  disabled: {
    opacity: 0.35,
  },
});
