import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardCard } from '@/components/dashboard-card';
import { ProgressBar } from '@/components/progress-bar';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import type { Box, HabitSheet } from '@/features/habits/habits-api';

type Props = {
  sheet: HabitSheet | null; // this week
  error: string;
  onToggle: (habitId: number, box: Box) => void;
  onRetry: () => void;
};

// "Today's habits" on the Today tab: the habits planned today. Tap one to change it: empty → ✓ → ✗ → empty.
export function HabitsCard({ sheet, error, onToggle, onRetry }: Props) {
  const colors = useBrandColors();

  const habits = (sheet?.habits ?? []).flatMap((habit) => {
    const box = habit.boxes.find((other) => other.date === sheet?.today);
    return box && ['done', 'open', 'missed'].includes(box.state) ? [{ id: habit.id, name: habit.name, box }] : [];
  });
  const doneCount = habits.filter((habit) => habit.box.state === 'done').length;
  const leftCount = habits.filter((habit) => habit.box.state === 'open').length; // a ✗ is an answer too

  return (
    <DashboardCard
      title="Today's habits"
      href="/habits"
      color={colors.habits}
      isLoading={!sheet}
      error={error}
      onRetry={onRetry}>
      {habits.length === 0 ? (
        <Text style={[styles.text, { color: colors.muted }]}>
          {sheet?.habits.length === 0 ? 'No habits yet.' : 'No habits planned today.'}
        </Text>
      ) : (
        <>
          <Text style={[styles.small, { color: colors.muted }]}>
            <Text style={[styles.left, { color: colors.habitsStrong }]}>{leftCount} left</Text> · {doneCount} done
          </Text>
          <View style={styles.progress}>
            <ProgressBar done={doneCount} total={habits.length} color={colors.habits} />
          </View>
          {doneCount === habits.length && <Text style={[styles.allDone, { color: colors.text }]}>All done for today 🎉</Text>}
        </>
      )}

      {habits.map(({ id, name, box }) => {
        const isDone = box.state === 'done';
        const isMissed = box.state === 'missed';
        return (
          <Pressable
            key={id}
            accessibilityRole="checkbox"
            accessibilityLabel={isMissed ? `${name}, not done` : name}
            accessibilityState={{ checked: isDone }}
            onPress={() => onToggle(id, box)}
            style={styles.row}>
            <View
              style={[
                styles.box,
                { borderColor: isDone ? colors.habitsStrong : colors.habits },
                isDone && { backgroundColor: colors.habitsStrong },
                isMissed && { borderColor: colors.missedBackground, backgroundColor: colors.missedBackground },
              ]}>
              {isDone && (
                <SymbolView
                  name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                  size={16}
                  tintColor={colors.onHabitsStrong}
                />
              )}
              {isMissed && (
                <SymbolView name={{ ios: 'xmark', android: 'close', web: 'close' }} size={16} tintColor={colors.missed} />
              )}
            </View>
            <Text
              numberOfLines={2}
              style={[styles.text, styles.name, { color: isDone ? colors.muted : colors.text }, isDone && styles.done]}>
              {name}
            </Text>
          </Pressable>
        );
      })}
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
  progress: {
    marginTop: 8,
    marginBottom: 4,
  },
  allDone: {
    marginTop: 12,
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    minHeight: 44,
  },
  box: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 7,
  },
  text: {
    fontSize: layout.itemText,
    lineHeight: 21,
  },
  name: {
    flex: 1,
  },
  done: {
    textDecorationLine: 'line-through',
  },
});
