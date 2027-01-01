import { Link, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { UndoBar } from '@/components/undo-bar';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { HabitForm } from '@/features/habits/habit-form';
import { HabitRow } from '@/features/habits/habit-row';
import type { Habit } from '@/features/habits/habits-api';
import { useHabits } from '@/features/habits/use-habits';

// Add, edit, delete and order habits. "?add=1" opens the form at once.
export default function ManageHabitsScreen() {
  const colors = useBrandColors();
  const { add } = useLocalSearchParams<{ add?: string }>();
  const { habits, error, canUndo, load, saveHabit, moveHabit, deleteHabit, undoDelete } = useHabits();
  const [form, setForm] = useState<{ habit: Habit | null } | null>(add ? { habit: null } : null); // null = closed
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function handleRefresh() {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }

  return (
    <GestureHandlerRootView style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
        <ScrollView
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
          contentContainerStyle={styles.content}>
          <Link href="/habits" dismissTo asChild>
            <Pressable accessibilityRole="link" hitSlop={8} style={styles.back}>
              <Text style={[styles.backText, { color: colors.habitsStrong }]}>‹ Back to sheet</Text>
            </Pressable>
          </Link>

          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.title }]}>Manage habits</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add habit"
              onPress={() => setForm({ habit: null })}
              style={[styles.add, { backgroundColor: colors.habitsStrong }]}>
              <Text style={[styles.addText, { color: colors.onHabitsStrong }]}>+</Text>
            </Pressable>
          </View>

          {habits?.map((habit, index) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              onEdit={() => setForm({ habit })}
              onMoveUp={index > 0 ? () => moveHabit(habit, -1) : undefined}
              onMoveDown={index < habits.length - 1 ? () => moveHabit(habit, 1) : undefined}
              onDelete={() => deleteHabit(habit)}
            />
          ))}

          {habits && (
            <Text style={[styles.hint, { color: colors.muted }]}>
              {habits.length > 0 ? 'Tap to edit. Swipe left to delete. Use the arrows to change the order.' : 'No habits yet. Tap + to add one.'}
            </Text>
          )}

          {!habits && (
            <View style={styles.center}>
              {error ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={load}
                  style={[styles.retry, { backgroundColor: colors.habitsStrong }]}>
                  <Text style={[styles.retryText, { color: colors.onHabitsStrong }]}>Try again</Text>
                </Pressable>
              ) : (
                <ActivityIndicator size="large" color={colors.habits} />
              )}
            </View>
          )}
        </ScrollView>

        {canUndo && <UndoBar text="Habit deleted" onUndo={undoDelete} />}

        {error !== '' && (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
            {error}
          </Text>
        )}
      </SafeAreaView>

      {form && (
        <HabitForm
          habit={form.habit}
          otherNames={(habits ?? []).filter((habit) => habit.id !== form.habit?.id).map((habit) => habit.name)}
          error={error}
          onSave={(input) => saveHabit(input, form.habit?.id)}
          onClose={() => setForm(null)}
        />
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    gap: 8,
    padding: layout.side,
  },
  back: {
    alignSelf: 'flex-start',
    minHeight: 32,
  },
  backText: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: layout.title,
    fontWeight: '700',
  },
  add: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  addText: {
    fontSize: 24,
    lineHeight: 28,
  },
  hint: {
    marginTop: 8,
    fontSize: 14,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  retry: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  retryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
  },
});
