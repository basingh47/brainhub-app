import { Link } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { useHabitSheet } from '@/features/habits/use-habit-sheet';
import { WeekBar } from '@/features/habits/week-bar';
import { WeekTable } from '@/features/habits/week-table';

// The sheet: only for ticking and looking. How it works: docs/how-it-works/habits/README.md
export default function HabitsScreen() {
  const colors = useBrandColors();
  const { sheet, error, isChangingWeek, load, goToWeek, toggle } = useHabitSheet();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });
  const isEmpty = sheet?.habits.length === 0;
  // On Monday, the Sunday of last week can still be changed
  const canChange = sheet?.habits.some((habit) => habit.boxes.some((box) => box.can_change));

  async function handleRefresh() {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }

  const button = [styles.button, { backgroundColor: colors.habitsStrong }];
  const buttonText = [styles.buttonText, { color: colors.onHabitsStrong }];

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
        contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.small, { color: colors.muted }]}>{today}</Text>
            <Text style={[styles.title, { color: colors.title }]}>Habits</Text>
          </View>
          <Link href="/habits/manage" asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Manage habits"
              style={StyleSheet.flatten([
                styles.manage,
                { backgroundColor: colors.card, borderColor: colors.border },
              ])}>
              <Text style={[styles.manageText, { color: colors.text }]}>Manage</Text>
            </Pressable>
          </Link>
        </View>

        {!sheet && (
          <View style={styles.center}>
            {error ? (
              <Pressable accessibilityRole="button" onPress={load} style={button}>
                <Text style={buttonText}>Try again</Text>
              </Pressable>
            ) : (
              <ActivityIndicator size="large" color={colors.habits} />
            )}
          </View>
        )}

        {sheet && (!isEmpty || sheet.has_older_week || !sheet.is_current) && (
          <WeekBar sheet={sheet} isChanging={isChangingWeek} onGoToWeek={goToWeek} />
        )}

        {sheet && !sheet.is_current && (
          <Text style={[styles.small, { color: colors.muted }]}>
            🔒 This week is over. {canChange ? 'Only Sunday can still be changed, until tonight.' : 'You can only look at it.'}
          </Text>
        )}
        {sheet?.all_done_today && (
          <Text style={[styles.allDone, { color: colors.text }]}>All done for today 🎉</Text>
        )}

        {sheet && !isEmpty && (
          <View style={isChangingWeek && styles.changing}>
            <WeekTable sheet={sheet} onToggle={toggle} />
          </View>
        )}

        {sheet?.is_current && !isEmpty && (
          <Text style={[styles.small, { color: colors.muted }]}>
            ✓ done   ✗ not done   – not planned{'\n'}Tap today or yesterday to change it. Older days are locked.
          </Text>
        )}

        {sheet && isEmpty && !sheet.is_current && (
          <Text style={[styles.emptyText, { color: colors.muted }]}>No habits in this week.</Text>
        )}

        {sheet && !sheet.is_current && (
          <Pressable accessibilityRole="button" onPress={() => goToWeek(null)} style={styles.thisWeek}>
            <Text style={[styles.buttonText, { color: colors.habitsStrong }]}>Go to this week</Text>
          </Pressable>
        )}

        {sheet?.is_current && isEmpty && (
          <View style={styles.center}>
            <Text style={styles.emptyEmoji}>🌱</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No habits yet</Text>
            <Text style={[styles.emptyText, { color: colors.muted }]}>
              Add the things you want to do{'\n'}every week, then tick them here.
            </Text>
            <Link href="/habits/manage?add=1" asChild>
              <Pressable accessibilityRole="link" style={StyleSheet.flatten(button)}>
                <Text style={buttonText}>Add {sheet.has_older_week ? 'a' : 'your first'} habit</Text>
              </Pressable>
            </Link>
          </View>
        )}
      </ScrollView>

      {error !== '' && (
        <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
          {error}
        </Text>
      )}
    </SafeAreaView>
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
    gap: 12,
    padding: layout.side,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  small: {
    fontSize: 14,
  },
  title: {
    fontSize: layout.title,
    fontWeight: '700',
  },
  manage: {
    height: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  manageText: {
    fontSize: 14,
    fontWeight: '600',
  },
  allDone: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  changing: {
    opacity: 0.5,
  },
  thisWeek: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    marginTop: 8,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
  },
});
