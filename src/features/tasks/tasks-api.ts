import { api } from '@/lib/api';

export type Task = { id: number; title: string; is_done: boolean; created_at: string };

// Open tasks, and tasks completed today. Newest first.
export async function getTasks(token?: string) {
  return (await api<{ data: Task[] }>('/tasks', { token })).data;
}

export async function addTask(title: string, token?: string) {
  return (await api<{ data: Task }>('/tasks', { method: 'POST', body: { title }, token })).data;
}

// Send only what changed: the title, is_done or both
export async function updateTask(id: number, body: Partial<Pick<Task, 'title' | 'is_done'>>, token?: string) {
  return (await api<{ data: Task }>(`/tasks/${id}`, { method: 'PATCH', body, token })).data;
}

export async function deleteTask(id: number, token?: string) {
  await api(`/tasks/${id}`, { method: 'DELETE', token });
}
