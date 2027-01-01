import { useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { UndoBar } from '@/components/undo-bar';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import type { DayCount } from '@/features/day-count/day-count-api';
import { DayCountCard } from '@/features/day-count/day-count-card';
import { DayCountForm } from '@/features/day-count/day-count-form';
import { useDayCounts } from '@/features/day-count/use-day-counts';

// How it works: docs/how-it-works/day-count/README.md
export default function DayCountScreen() {
  const colors = useBrandColors();
  const { groups, error, canUndo, load, saveDate, deleteDate, undoDelete } = useDayCounts();
  const [form, setForm] = useState<{ date: DayCount | null } | null>(null); // null = closed, date null = add
  const [showPassed, setShowPassed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' });
  const isEmpty = groups !== null && Object.values(groups).every((dates) => dates.length === 0);

  async function handleRefresh() {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }

  const cards = (dates: DayCount[]) =>
    dates.map((date) => (
      <DayCountCard key={date.id} date={date} onEdit={() => setForm({ date })} onDelete={() => deleteDate(date)} />
    ));

  const heading = (text: string) => <Text style={[styles.heading, { color: colors.title }]}>{text}</Text>;

  return (
    <GestureHandlerRootView style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
        <ScrollView
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
          contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={{ color: colors.muted }}>{today}</Text>
              <Text style={[styles.title, { color: colors.title }]}>Day count</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add date"
              onPress={() => setForm({ date: null })}
              style={[styles.add, { backgroundColor: colors.dayCount }]}>
              <Text style={[styles.addText, { color: colors.onDayCount }]}>+</Text>
            </Pressable>
          </View>

          {groups ? (
            <>
              {cards(groups.today)}

              {groups.comingUp.length > 0 && heading('Coming up')}
              {cards(groups.comingUp)}

              {groups.since.length > 0 && heading('Days since')}
              {cards(groups.since)}

              {groups.passed.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: showPassed }}
                  onPress={() => setShowPassed(!showPassed)}
                  style={styles.passed}>
                  <Text style={[styles.passedText, { color: colors.muted }]}>
                    {showPassed ? '▾' : '▸'} Passed ({groups.passed.length})
                  </Text>
                </Pressable>
              )}
              {showPassed && cards(groups.passed)}

              {isEmpty && (
                <View style={styles.center}>
                  <Text style={styles.emptyEmoji}>⏳</Text>
                  <Text style={[styles.heading, { color: colors.title }]}>No dates yet</Text>
                  <Text style={[styles.emptyText, { color: colors.muted }]}>
                    Tap + to add a birthday, a trip{'\n'}or something you started.
                  </Text>
                </View>
              )}
            </>
          ) : (
            <View style={styles.center}>
              {error ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={load}
                  style={[styles.retry, { backgroundColor: colors.dayCount }]}>
                  <Text style={[styles.retryText, { color: colors.onDayCount }]}>Try again</Text>
                </Pressable>
              ) : (
                <ActivityIndicator size="large" color={colors.dayCount} />
              )}
            </View>
          )}
        </ScrollView>

        {canUndo && <UndoBar text="Date deleted" onUndo={undoDelete} />}

        {error !== '' && (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
            {error}
          </Text>
        )}
      </SafeAreaView>

      {form && (
        <DayCountForm
          date={form.date}
          error={error}
          onSave={(input) => saveDate(input, form.date?.id)}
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
  heading: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '700',
  },
  passed: {
    marginTop: 8,
    paddingVertical: 8,
  },
  passedText: {
    fontSize: 14,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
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
