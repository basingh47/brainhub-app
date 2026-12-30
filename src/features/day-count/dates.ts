// The API uses text like "2027-02-05". new Date("2027-02-05") would read that as UTC,
// which can be another day here, so we build the date from its parts.
export function toDate(text: string) {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function toText(date: Date) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Fri, 5 Feb 2027
export function showDate(text: string) {
  return toDate(text).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// 1 day, 2 days
export function plural(unit: string, number: number) {
  return number === 1 ? unit : `${unit}s`;
}
