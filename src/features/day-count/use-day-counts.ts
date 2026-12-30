import {
  addDayCount,
  deleteDayCount,
  getDayCounts,
  updateDayCount,
  type DayCount,
  type DayCountInput,
} from '@/features/day-count/day-count-api';
import { useApiList } from '@/hooks/use-api-list';

// All my dates and everything you can do with them. The screen only draws them.
export function useDayCounts() {
  const list = useApiList(getDayCounts, deleteDayCount);

  // Without an id: add. With an id: edit. Returns true when it was saved.
  function saveDate(input: DayCountInput, id?: number) {
    return list.save(
      (token) => (id ? updateDayCount(id, input, token) : addDayCount(input, token)),
      (dates, saved) => [...dates.filter((date) => date.id !== saved.id), saved],
    );
  }

  return {
    groups: list.items && groupDates(list.items),
    error: list.error,
    canUndo: list.canUndo,
    load: list.load,
    saveDate,
    deleteDate: (date: DayCount) => list.remove(date.id),
    undoDelete: list.undoDelete,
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
