import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardCard } from '@/components/dashboard-card';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import type { Task } from '@/features/tasks/tasks-api';

type Props = { tasks: Task[] | null; error: string; onToggle: (task: Task) => void; onRetry: () => void };

// "Today's tasks" on the Today tab: the first 3 open tasks. Tap the box to tick, tap the title to open Tasks.
export function TasksCard({ tasks, error, onToggle, onRetry }: Props) {
  const colors = useBrandColors();

  const total = tasks?.length ?? 0;
  const open = tasks?.filter((task) => !task.is_done) ?? [];
  const doneCount = total - open.length;

  return (
    <DashboardCard
      title="Today's tasks"
      href="/tasks"
      color={colors.task}
      isLoading={!tasks}
      error={error}
      onRetry={onRetry}>
      {total === 0 ? (
        <Text style={[styles.text, { color: colors.muted }]}>Nothing to do yet.</Text>
      ) : (
        <>
          <Text style={[styles.small, { color: colors.muted }]}>
            <Text style={[styles.left, { color: colors.task }]}>{open.length} left</Text> · {doneCount} done
          </Text>
          <View style={[styles.track, { backgroundColor: colors.border }]}>
            <View style={[styles.bar, { backgroundColor: colors.task, width: `${(doneCount / total) * 100}%` }]} />
          </View>
          {open.length === 0 && <Text style={[styles.allDone, { color: colors.text }]}>All done for today 🎉</Text>}
        </>
      )}

      {open.slice(0, 3).map((task) => (
        <View key={task.id} style={styles.row}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel={task.title}
            accessibilityState={{ checked: false }}
            onPress={() => onToggle(task)}
            style={styles.tick}>
            <View style={[styles.box, { borderColor: colors.task }]} />
          </Pressable>
          <Link href="/tasks" asChild>
            <Pressable style={styles.titleArea}>
              <Text numberOfLines={2} style={[styles.text, { color: colors.text }]}>
                {task.title}
              </Text>
            </Pressable>
          </Link>
        </View>
      ))}
    </DashboardCard>
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
  },
  left: {
    fontWeight: '600',
  },
  track: {
    height: 6,
    marginTop: 8,
    marginBottom: 4,
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: {
    height: 6,
    borderRadius: 3,
  },
  allDone: {
    marginTop: 12,
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    minHeight: 44,
  },
  // Bigger than the box, so it is easy to hit
  tick: {
    width: 44,
    justifyContent: 'center',
  },
  box: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderRadius: 7,
  },
  titleArea: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 6,
  },
  text: {
    fontSize: layout.itemText,
    lineHeight: 21,
  },
});
