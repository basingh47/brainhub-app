import * as habitsApi from '@/features/habits/habits-api';
import type { Habit, HabitInput } from '@/features/habits/habits-api';
import { useApiList } from '@/hooks/use-api-list';

// The last delete that was sent. The sheet waits for it, so it does not show a habit you just deleted.
let lastDelete: Promise<unknown> = Promise.resolve();

export function waitForDelete() {
  return lastDelete;
}

function deleteHabit(id: number, token?: string) {
  const sending = habitsApi.deleteHabit(id, token);
  lastDelete = sending.catch(() => {}); // the error is handled by useApiList
  return sending;
}

// My active habits, to add, edit and delete them. For ticking: use-habit-sheet.ts
export function useHabits() {
  const list = useApiList(habitsApi.getHabits, deleteHabit);

  // Without an id: add. With an id: edit. Returns true when it was saved.
  async function saveHabit(input: HabitInput, id?: number) {
    await list.sendDelete(); // the name of a habit you just deleted can be used again
    return list.save(
      (token) => (id ? habitsApi.updateHabit(id, input, token) : habitsApi.addHabit(input, token)),
      // Take out the old id too: an edit can give a new one
      (habits, saved) => [...habits.filter((habit) => habit.id !== id && habit.id !== saved.id), saved].sort(byName),
    );
  }

  return {
    habits: list.items,
    error: list.error,
    canUndo: list.canUndo,
    load: list.load,
    saveHabit,
    deleteHabit: (habit: Habit) => list.remove(habit.id),
    undoDelete: list.undoDelete,
  };
}

// Same order as the API
function byName(a: Habit, b: Habit) {
  return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
}
