import { useCallback, useRef, useState } from 'react';

import { useSession } from '@/features/auth/session';
import {
  addDayCount,
  deleteDayCount,
  getDayCounts,
  updateDayCount,
  type DayCount,
  type DayCountInput,
} from '@/features/day-count/day-count-api';
import { useRefreshOnOpen } from '@/hooks/use-refresh-on-open';
import { useUndoDelete } from '@/hooks/use-undo-delete';
import { ApiError } from '@/lib/api';

// All my dates and everything you can do with them. The screen only draws them.
export function useDayCounts() {
  const { token: savedToken, logOut } = useSession();
  const token = savedToken ?? undefined;

  const [dates, setDates] = useState<DayCount[] | null>(null); // null = not loaded yet
  const [error, setError] = useState('');
  const changes = useRef(0); // goes up on every saved change, so load() can spot an outdated list

  const handleError = useCallback(
    (e: unknown) => {
      // The token no longer works: back to the login screen
      if (e instanceof ApiError && e.status === 401) {
        logOut();
        return;
      }
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.');
    },
    [logOut],
  );

  const load = useCallback(async () => {
    try {
      let before: number;
      let list: DayCount[];
      do {
        before = changes.current;
        list = await getDayCounts(token);
      } while (before !== changes.current); // something was saved meanwhile: ask again
      setDates(list);
      setError('');
    } catch (e) {
      handleError(e);
    }
  }, [token, handleError]);

  const send = useCallback((id: number) => deleteDayCount(id, token), [token]);
  const { hiddenIds, canUndo, deleteLater, undoDelete, sendDelete } = useUndoDelete(send, handleError);

  useRefreshOnOpen(load, sendDelete);

  // Without an id: add. With an id: edit. Returns true when it was saved.
  async function saveDate(input: DayCountInput, id?: number) {
    setError('');
    try {
      const saved = id ? await updateDayCount(id, input, token) : await addDayCount(input, token);
      changes.current++;
      setDates((list) => list && [...list.filter((date) => date.id !== saved.id), saved]);
      if (!dates) load(); // the first load failed or is still running: get the full list
      return true;
    } catch (e) {
      handleError(e);
      return false;
    }
  }

  function deleteDate(date: DayCount) {
    setError('');
    deleteLater(date.id);
  }

  return {
    groups: dates && groupDates(dates.filter((date) => !hiddenIds.includes(date.id))),
    error,
    canUndo,
    load,
    saveDate,
    deleteDate,
    undoDelete,
  };
}

// The API does not sort. Same groups and order as the website.
function groupDates(dates: DayCount[]) {
  const nearestFirst = [...dates].sort((a, b) => Math.abs(a.days) - Math.abs(b.days));
  const left = nearestFirst.filter((date) => date.type === 'left');

  return {
    today: left.filter((date) => date.days === 0),
    comingUp: left.filter((date) => date.days > 0),
    since: nearestFirst.filter((date) => date.type === 'since'),
    passed: left.filter((date) => date.days < 0),
  };
}
