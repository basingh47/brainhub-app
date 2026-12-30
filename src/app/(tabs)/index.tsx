import { StyleSheet, Text } from 'react-native';

import { DashboardCard } from '@/components/dashboard-card';
import { Screen } from '@/components/screen';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { ComingUpCard } from '@/features/day-count/coming-up-card';
import { useDayCounts } from '@/features/day-count/use-day-counts';
import { TasksCard } from '@/features/tasks/tasks-card';
import { useTasks } from '@/features/tasks/use-tasks';

function greetingFor(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// The dashboard: a small part of each feature. "See all" on a card opens its tab.
export default function TodayScreen() {
  const colors = useBrandColors();
  const tasks = useTasks();
  const dayCounts = useDayCounts();

  const now = new Date();
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const nextDates = dayCounts.groups && [...dayCounts.groups.today, ...dayCounts.groups.comingUp];

  async function handleRefresh() {
    await Promise.all([tasks.load(), dayCounts.load()]);
  }

  return (
    <Screen title={greetingFor(now.getHours())} subtitle={today} onRefresh={handleRefresh}>
      <TasksCard tasks={tasks.tasks} error={tasks.error} onToggle={tasks.toggleTask} onRetry={tasks.load} />
      <ComingUpCard dates={nextDates} error={dayCounts.error} onRetry={dayCounts.load} />
      <DashboardCard title="Routine" href="/routine" color={colors.routine}>
        <Text style={[styles.text, { color: colors.muted }]}>Your habits for today will show here.</Text>
      </DashboardCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: layout.itemText,
  },
});
