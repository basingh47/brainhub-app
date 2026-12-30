import { SymbolView } from 'expo-symbols';
import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SwipeToDelete } from '@/components/swipe-to-delete';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import type { Task } from '@/features/tasks/tasks-api';

type Props = { task: Task; onToggle: () => void; onEdit: () => void; onDelete: () => void };

// One task: tap the box to tick, tap the title to edit, swipe left to delete.
export function TaskRow({ task, onToggle, onEdit, onDelete }: Props) {
  const colors = useBrandColors();

  const swipedRef = useRef(false);

  return (
    <SwipeToDelete name={task.title} onDelete={onDelete} swipedRef={swipedRef}>
      <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={task.title}
          accessibilityState={{ checked: task.is_done }}
          onPress={() => {
            if (!swipedRef.current) onToggle();
          }}
          style={styles.tick}>
          <View style={[styles.box, { borderColor: colors.task }, task.is_done && styles.boxDone]}>
            {task.is_done && (
              <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} size={16} tintColor="#FFFFFF" />
            )}
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Edit ${task.title}`}
          // Screen readers cannot swipe the row, so they get delete as an action
          accessibilityActions={[{ name: 'delete', label: 'Delete' }]}
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === 'delete') onDelete();
          }}
          onPress={() => {
            if (!swipedRef.current) onEdit();
          }}
          style={styles.titleArea}>
          <Text style={[styles.title, { color: colors.text }, task.is_done && [styles.titleDone, { color: colors.muted }]]}>
            {task.title}
          </Text>
        </Pressable>
      </View>
    </SwipeToDelete>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 16,
  },
  // Bigger than the box, so it is easy to hit
  tick: {
    width: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleArea: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 12,
    paddingRight: 16,
  },
  box: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxDone: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  title: {
    fontSize: layout.itemText,
    lineHeight: 21,
  },
  titleDone: {
    textDecorationLine: 'line-through',
  },
});
