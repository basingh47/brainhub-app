import { useRef } from 'react';

import * as tasksApi from '@/features/tasks/tasks-api';
import type { Task } from '@/features/tasks/tasks-api';
import { useApiList } from '@/hooks/use-api-list';

// The task list and everything you can do with it. The screen only draws it.
export function useTasks() {
  const list = useApiList(tasksApi.getTasks, tasksApi.deleteTask);
  const savingIds = useRef(new Set<number>());

  // Newest first. Returns true when the task was saved.
  function addTask(title: string) {
    return list.save(
      (token) => tasksApi.addTask(title, token),
      (tasks, saved) => [saved, ...tasks.filter((task) => task.id !== saved.id)],
    );
  }

  // Shows the tick at once, and takes it back if saving fails
  async function toggleTask(task: Task) {
    if (savingIds.current.has(task.id)) return;
    savingIds.current.add(task.id);

    const is_done = !task.is_done;
    list.change((tasks) => replace(tasks, { ...task, is_done }));
    const isSaved = await list.save((token) => tasksApi.updateTask(task.id, { is_done }, token), replace);
    if (!isSaved) list.change((tasks) => replace(tasks, task));

    savingIds.current.delete(task.id);
  }

  // Returns true when the new title was saved
  function editTask(task: Task, title: string) {
    return list.save(
      (token) => tasksApi.updateTask(task.id, { title }, token),
      // Only the title: a tick may still be on its way to the server
      (tasks, saved) => tasks.map((item) => (item.id === saved.id ? { ...item, title: saved.title } : item)),
    );
  }

  return {
    tasks: list.items,
    error: list.error,
    canUndo: list.canUndo,
    load: list.load,
    addTask,
    toggleTask,
    editTask,
    deleteTask: (task: Task) => list.remove(task.id),
    undoDelete: list.undoDelete,
  };
}

function replace(tasks: Task[], next: Task) {
  return tasks.map((task) => (task.id === next.id ? next : task));
}
