import { useCallback, useRef, useState } from 'react';

import { useSession } from '@/features/auth/session';
import { useRefreshOnOpen } from '@/hooks/use-refresh-on-open';
import { useUndoDelete } from '@/hooks/use-undo-delete';
import { api, ApiError } from '@/lib/api';

export type Task = { id: number; title: string; is_done: boolean; created_at: string };

// The task list and everything you can do with it. The screen only draws it.
export function useTasks() {
  const { token: savedToken, logOut } = useSession();
  const token = savedToken ?? undefined;

  const [tasks, setTasks] = useState<Task[] | null>(null); // null = not loaded yet
  const [error, setError] = useState('');

  const savingIds = useRef(new Set<number>());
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
      let list: Task[];
      do {
        before = changes.current;
        list = (await api<{ data: Task[] }>('/tasks', { token })).data;
      } while (before !== changes.current); // something was saved meanwhile: ask again
      setTasks(list);
      setError('');
    } catch (e) {
      handleError(e);
    }
  }, [token, handleError]);

  const send = useCallback((id: number) => api<void>(`/tasks/${id}`, { method: 'DELETE', token }), [token]);
  const { hiddenIds, canUndo, deleteLater, undoDelete, sendDelete } = useUndoDelete(send, handleError);

  // Tasks may have changed on the website. Leaving ends the UNDO time.
  useRefreshOnOpen(load, sendDelete);

  // Returns true when the task was saved
  async function addTask(title: string) {
    setError('');
    try {
      const { data } = await api<{ data: Task }>('/tasks', { method: 'POST', body: { title }, token });
      changes.current++;
      setTasks((list) => list && [data, ...list.filter((task) => task.id !== data.id)]);
      if (!tasks) load(); // the first load failed or is still running: get the full list
      return true;
    } catch (e) {
      handleError(e);
      return false;
    }
  }

  // Shows the tick at once, and takes it back if saving fails
  async function toggleTask(task: Task) {
    if (savingIds.current.has(task.id)) return;
    savingIds.current.add(task.id);

    const replace = (next: Task) =>
      setTasks((list) => list && list.map((item) => (item.id === next.id ? next : item)));

    setError('');
    replace({ ...task, is_done: !task.is_done });
    try {
      const body = { is_done: !task.is_done };
      const { data } = await api<{ data: Task }>(`/tasks/${task.id}`, { method: 'PATCH', body, token });
      changes.current++;
      replace(data);
    } catch (e) {
      replace(task);
      handleError(e);
    }
    savingIds.current.delete(task.id);
  }

  // Returns true when the new title was saved
  async function editTask(task: Task, title: string) {
    setError('');
    try {
      const { data } = await api<{ data: Task }>(`/tasks/${task.id}`, { method: 'PATCH', body: { title }, token });
      changes.current++;
      // Only the title: a tick may still be on its way to the server
      setTasks((list) => list && list.map((item) => (item.id === data.id ? { ...item, title: data.title } : item)));
      return true;
    } catch (e) {
      handleError(e);
      return false;
    }
  }

  function deleteTask(task: Task) {
    setError('');
    deleteLater(task.id);
  }

  return {
    tasks: tasks && tasks.filter((task) => !hiddenIds.includes(task.id)),
    error,
    canUndo,
    load,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    undoDelete,
  };
}
