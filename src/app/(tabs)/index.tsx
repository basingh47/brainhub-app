import { Screen } from '@/components/screen';
import { ComingUpCard } from '@/features/day-count/coming-up-card';
import { useDayCounts } from '@/features/day-count/use-day-counts';
import { HabitsCard } from '@/features/habits/habits-card';
import { useHabitSheet } from '@/features/habits/use-habit-sheet';
import { TasksCard } from '@/features/tasks/tasks-card';
import { useTasks } from '@/features/tasks/use-tasks';

function greetingFor(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// The dashboard: a small part of each feature. "See all" on a card opens its tab.
export default function TodayScreen() {
  const tasks = useTasks();
  const habits = useHabitSheet();
  const dayCounts = useDayCounts();

  const now = new Date();
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const nextDates = dayCounts.groups && [...dayCounts.groups.today, ...dayCounts.groups.comingUp];

  async function handleRefresh() {
    await Promise.all([tasks.load(), habits.load(), dayCounts.load()]);
  }

  return (
    <Screen title={greetingFor(now.getHours())} subtitle={today} onRefresh={handleRefresh}>
      <TasksCard tasks={tasks.tasks} error={tasks.error} onToggle={tasks.toggleTask} onRetry={tasks.load} />
      <HabitsCard sheet={habits.sheet} error={habits.error} onToggle={habits.toggle} onRetry={habits.load} />
      <ComingUpCard dates={nextDates} error={dayCounts.error} onRetry={dayCounts.load} />
    </Screen>
  );
}
