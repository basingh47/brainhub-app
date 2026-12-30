import { api } from '@/lib/api';

export type DayCountType = 'left' | 'since';
export type DayCountFormat = 'days' | 'weeks' | 'months' | 'years';

// What we send. The API needs all fields, also when only one changed.
export type DayCountInput = {
  name: string;
  emoji: string | null;
  date: string; // 2027-02-05
  type: DayCountType;
  format: DayCountFormat;
  repeats_yearly: boolean;
};

// What we get back. Laravel does the counting.
export type DayCount = DayCountInput & {
  id: number;
  next_date: string; // the date we count to, for yearly dates the next time it comes
  days: number; // less than 0 = passed
  count_parts: Record<string, number>; // { month: 1, day: 6 }
};

export async function getDayCounts(token?: string) {
  return (await api<{ data: DayCount[] }>('/day-counts', { token })).data;
}

export async function addDayCount(body: DayCountInput, token?: string) {
  return (await api<{ data: DayCount }>('/day-counts', { method: 'POST', body, token })).data;
}

export async function updateDayCount(id: number, body: DayCountInput, token?: string) {
  return (await api<{ data: DayCount }>(`/day-counts/${id}`, { method: 'PATCH', body, token })).data;
}

export async function deleteDayCount(id: number, token?: string) {
  await api(`/day-counts/${id}`, { method: 'DELETE', token });
}
