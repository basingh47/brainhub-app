import { useCallback, useRef, useState } from 'react';

import { useSession } from '@/features/auth/session';
import {
  getHabitSheet,
  tickHabit,
  untickHabit,
  type Box,
  type BoxState,
  type HabitSheet,
} from '@/features/habits/habits-api';
import { waitForDelete } from '@/features/habits/use-habits';
import { useApiError } from '@/hooks/use-api-error';
import { useRefreshOnOpen } from '@/hooks/use-refresh-on-open';
import { ApiError } from '@/lib/api';

const doNothing = () => {};

// The sheet of one week, and ticking. Starts with this week.
export function useHabitSheet() {
  const { token: savedToken } = useSession();
  const token = savedToken ?? undefined;
  const { error, setError, handleError } = useApiError();

  const [sheet, setSheet] = useState<HabitSheet | null>(null); // null = not loaded yet
  const [isChangingWeek, setIsChangingWeek] = useState(false);
  const week = useRef<string | null>(null); // the week on the screen, null = this week
  const lastRequest = useRef(0); // only the newest answer is used
  const saving = useRef(new Set<string>()); // ticks on their way to the server

  const loadWeek = useCallback(
    async (newWeek: string | null) => {
      const request = ++lastRequest.current;
      const isOutdated = () => request !== lastRequest.current;
      try {
        await waitForDelete();
        const newSheet = await getHabitSheet(newWeek, token);
        if (isOutdated()) return;
        week.current = newSheet.is_current ? null : newSheet.starts_on;
        setSheet(newSheet);
        setError('');
      } catch (e) {
        if (!isOutdated()) handleError(e);
      } finally {
        if (!isOutdated()) setIsChangingWeek(false);
      }
    },
    [token, setError, handleError],
  );

  const load = useCallback(() => loadWeek(week.current), [loadWeek]);

  useRefreshOnOpen(load, doNothing);

  // Any date in that week, or null for this week
  function goToWeek(date: string | null) {
    setIsChangingWeek(true);
    loadWeek(date);
  }

  // Shows the change at once, and takes it back if saving fails.
  // Then loads the sheet again, so every number comes from Laravel.
  async function toggle(habitId: number, box: Box) {
    const key = `${habitId}/${box.date}`;
    if (!sheet || isChangingWeek || saving.current.has(key)) return;
    saving.current.add(key);
    lastRequest.current++; // an answer that is on its way does not know this tick yet
    setError('');

    const isDone = box.state === 'done';
    const newState = isDone ? (box.date === sheet.today ? 'open' : 'missed') : 'done';
    setSheet((current) => current && withBox(current, habitId, box.date, newState));

    let failure: unknown = null;
    try {
      await (isDone ? untickHabit : tickHabit)(habitId, box.date, token);
    } catch (e) {
      failure = e;
      setSheet((current) => current && withBox(current, habitId, box.date, box.state));
    }
    saving.current.delete(key);

    // Without internet a new sheet cannot come either
    const isOffline = failure instanceof ApiError && failure.status === 0;
    if (saving.current.size === 0 && !isOffline) await load();
    if (failure) handleError(failure);
  }

  return { sheet, error, isChangingWeek, load, goToWeek, toggle };
}

// The same sheet with one box changed, and the "done" numbers with it
function withBox(sheet: HabitSheet, habitId: number, date: string, state: BoxState): HabitSheet {
  const change = state === 'done' ? 1 : -1;
  return {
    ...sheet,
    done: sheet.done + change,
    habits: sheet.habits.map((habit) =>
      habit.id === habitId
        ? {
            ...habit,
            done: habit.done + change,
            boxes: habit.boxes.map((box) => (box.date === date ? { date, state } : box)),
          }
        : habit,
    ),
  };
}
