import { toDate } from '@/lib/dates';

// Fri, 5 Feb 2027
export function showDate(text: string) {
  return toDate(text).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// 1 day, 2 days
export function plural(unit: string, number: number) {
  return number === 1 ? unit : `${unit}s`;
}
