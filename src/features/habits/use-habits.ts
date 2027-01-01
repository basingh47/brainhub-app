import { useRef, useState } from 'react';

import * as habitsApi from '@/features/habits/habits-api';
import type { Habit, HabitInput } from '@/features/habits/habits-api';
import { useApiList } from '@/hooks/use-api-list';
import { ApiError } from '@/lib/api';

// The deletes and new orders on their way to the server.
// The sheet waits for them, so it does not show a deleted habit or the old order.
let lastSaves: Promise<unknown> = Promise.resolve();

export function waitForSaves() {
  return lastSaves;
}

function track<T>(saving: Promise<T>) {
  const settled = saving.catch(() => {}); // the error is handled by useApiList
  lastSaves = Promise.all([lastSaves, settled]);
  return saving;
}

function deleteHabit(id: number, token?: string) {
  return track(habitsApi.deleteHabit(id, token));
}

// My active habits, to add, edit, delete and order them. For ticking: use-habit-sheet.ts
export function useHabits() {
  const list = useApiList(habitsApi.getHabits, deleteHabit);
  const [newOrder, setNewOrder] = useState<number[] | null>(null); // shown while it is being saved
  const lastOrder = useRef<number[]>([]);
  const isSendingOrder = useRef(false);

  const habits = list.items && newOrder ? inOrder(list.items, newOrder) : list.items;

  // Without an id: add. With an id: edit. Returns true when it was saved.
  async function saveHabit(input: HabitInput, id?: number) {
    await list.sendDelete(); // the name of a habit you just deleted can be used again
    return list.save(
      (token) => (id ? habitsApi.updateHabit(id, input, token) : habitsApi.addHabit(input, token)),
      (items, saved) =>
        id
          ? items.map((habit) => (habit.id === id ? saved : habit)) // keeps its place, also with a new id
          : [...items.filter((habit) => habit.id !== saved.id), saved],
    );
  }

  // -1 = one place up, 1 = one place down. Shows at once.
  function moveHabit(habit: Habit, step: -1 | 1) {
    const ids = (habits ?? []).map((other) => other.id);
    const from = ids.indexOf(habit.id);
    const to = from + step;
    if (from < 0 || to < 0 || to >= ids.length) return;
    [ids[from], ids[to]] = [ids[to], ids[from]];

    setNewOrder(ids);
    lastOrder.current = ids;
    if (!isSendingOrder.current) track(sendOrder());
  }

  // One request at a time. After quick taps, only the newest order is sent next.
  async function sendOrder() {
    isSendingOrder.current = true;
    await list.sendDelete(); // Laravel wants exactly the active habits
    let ids: number[];
    let isSaved: boolean;
    do {
      ids = lastOrder.current;
      isSaved = await saveOrder(ids);
    } while (isSaved && ids !== lastOrder.current);
    isSendingOrder.current = false;
    setNewOrder(null);
  }

  function saveOrder(ids: number[]) {
    return list.save(
      async (token) => {
        try {
          await habitsApi.saveHabitOrder(ids, token);
        } catch (e) {
          // 422 = the habits were changed on the website: get the new list, then show the error
          if (e instanceof ApiError && e.status === 422) await list.load();
          throw e;
        }
      },
      (items) => inOrder(items, ids),
    );
  }

  return {
    habits,
    error: list.error,
    canUndo: list.canUndo,
    load: list.load,
    saveHabit,
    moveHabit,
    deleteHabit: (habit: Habit) => list.remove(habit.id),
    undoDelete: list.undoDelete,
  };
}

// A habit that is not in ids goes to the bottom
function inOrder(habits: Habit[], ids: number[]) {
  const place = (habit: Habit) => (ids.includes(habit.id) ? ids.indexOf(habit.id) : ids.length);
  return [...habits].sort((a, b) => place(a) - place(b));
}
