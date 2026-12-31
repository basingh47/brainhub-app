import { api } from '@/lib/api';

export type HabitInput = { name: string; days: number[] }; // days: 1 = Monday to 7 = Sunday
export type Habit = HabitInput & { id: number };

// open = today and not done yet, off = not planned
export type BoxState = 'done' | 'open' | 'missed' | 'future' | 'off';
export type Box = { date: string; state: BoxState }; // date: 2026-12-28

export type SheetHabit = {
  id: number;
  name: string;
  done: number;
  planned: number; // until today
  boxes: Box[]; // Monday to Sunday
};

// One week. Laravel does all the counting.
export type HabitSheet = {
  starts_on: string;
  ends_on: string;
  today: string;
  is_current: boolean;
  has_older_week: boolean;
  done: number;
  planned: number;
  all_done_today: boolean;
  habits: SheetHabit[];
};

// week: any date in it, or null for this week
export async function getHabitSheet(week: string | null, token?: string) {
  return (await api<{ data: HabitSheet }>(`/habits/sheet${week ? `?week=${week}` : ''}`, { token })).data;
}

export async function getHabits(token?: string) {
  return (await api<{ data: Habit[] }>('/habits', { token })).data;
}

export async function addHabit(body: HabitInput, token?: string) {
  return (await api<{ data: Habit }>('/habits', { method: 'POST', body, token })).data;
}

// The answer can have a new id: Laravel keeps the old habit for the old weeks
export async function updateHabit(id: number, body: HabitInput, token?: string) {
  return (await api<{ data: Habit }>(`/habits/${id}`, { method: 'PATCH', body, token })).data;
}

export async function deleteHabit(id: number, token?: string) {
  await api(`/habits/${id}`, { method: 'DELETE', token });
}

export async function tickHabit(id: number, date: string, token?: string) {
  await api(`/habits/${id}/ticks/${date}`, { method: 'PUT', token });
}

export async function untickHabit(id: number, date: string, token?: string) {
  await api(`/habits/${id}/ticks/${date}`, { method: 'DELETE', token });
}
