import { SymbolView } from 'expo-symbols';
import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import { useBrandColors } from '@/constants/brand';
import type { Task } from '@/features/tasks/use-tasks';

type Props = { task: Task; onToggle: () => void; onEdit: () => void; onDelete: () => void };

// One task: tap the box to tick, tap the title to edit, swipe left to delete.
export function TaskRow({ task, onToggle, onEdit, onDelete }: Props) {
  const colors = useBrandColors();

  // True from the start of a swipe until the row is closed again.
  // The swipe itself, and the tap that closes the row, must not tick or edit the task.
  const isSwiped = useRef(false);

  return (
    <Swipeable
      friction={1.5}
      overshootRight={false}
      containerStyle={styles.container}
      onSwipeableOpenStartDrag={() => {
        isSwiped.current = true;
      }}
      onSwipeableClose={() => {
        isSwiped.current = false;
      }}
      renderRightActions={() => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${task.title}`}
          onPress={onDelete}
          style={styles.delete}>
          <SymbolView name={{ ios: 'trash', android: 'delete', web: 'delete' }} size={18} tintColor="#FFFFFF" />
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      )}>
      <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={task.title}
          accessibilityState={{ checked: task.is_done }}
          onPress={() => {
            if (!isSwiped.current) onToggle();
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
            if (!isSwiped.current) onEdit();
          }}
          style={styles.titleArea}>
          <Text style={[styles.title, { color: colors.text }, task.is_done && [styles.titleDone, { color: colors.muted }]]}>
            {task.title}
          </Text>
        </Pressable>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    minHeight: 58,
    borderWidth: 1,
    borderRadius: 16,
  },
  // Bigger than the box, so it is easy to hit
  tick: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleArea: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 14,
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
    fontSize: 16,
    lineHeight: 22,
  },
  titleDone: {
    textDecorationLine: 'line-through',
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
    backgroundColor: '#E11D48',
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
