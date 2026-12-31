import { toDate, toText } from '@/lib/dates';

// 1 = Monday to 7 = Sunday, like the API
export const DAYS = [
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
  { value: 7, label: 'Sun' },
];

// "Every day" or "Mon, Wed, Fri"
export function showDays(days: number[]) {
  if (days.length === DAYS.length) return 'Every day';
  return DAYS.filter((day) => days.includes(day.value))
    .map((day) => day.label)
    .join(', ');
}

// "21 – 27 Dec" or "28 Dec – 3 Jan"
export function showWeek(startsOn: string, endsOn: string) {
  const start = toDate(startsOn);
  const end = toDate(endsOn);
  const isSameMonth = start.getMonth() === end.getMonth();
  return `${isSameMonth ? start.getDate() : showDay(start)} – ${showDay(end)}`;
}

function showDay(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function addDays(text: string, days: number) {
  const date = toDate(text);
  date.setDate(date.getDate() + days);
  return toText(date);
}
