import { StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { addDays, DAYS } from '@/features/habits/days';
import { HabitBox } from '@/features/habits/habit-box';
import type { Box, HabitSheet } from '@/features/habits/habits-api';
import { toDate } from '@/lib/dates';

type Props = { sheet: HabitSheet; onToggle: (habitId: number, box: Box) => void };

// The card with the week: the days on top, then every habit with its seven boxes.
export function WeekTable({ sheet, onToggle }: Props) {
  const colors = useBrandColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.row}>
        {DAYS.map((day, index) => {
          const date = addDays(sheet.starts_on, index);
          const isToday = date === sheet.today;
          return (
            <View key={day.value} style={[styles.day, isToday && { backgroundColor: colors.habitsStrong }]}>
              <Text style={[styles.dayName, { color: isToday ? colors.onHabitsStrong : colors.muted }]}>
                {day.label}
              </Text>
              <Text style={[styles.dayNumber, { color: isToday ? colors.onHabitsStrong : colors.muted }]}>
                {toDate(date).getDate()}
              </Text>
            </View>
          );
        })}
      </View>

      {sheet.habits.map((habit) => (
        <View key={habit.id} style={[styles.habit, { borderColor: colors.border }]}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]}>{habit.name}</Text>
            <Text style={[styles.result, { color: colors.muted }]}>
              {habit.planned > 0 ? `${habit.done}/${habit.planned}` : '–'}
            </Text>
          </View>
          <View style={styles.row}>
            {habit.boxes.map((box) => (
              <HabitBox
                key={box.date}
                habitName={habit.name}
                box={box}
                isPast={box.date < sheet.today}
                onToggle={() => onToggle(habit.id, box)}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 3,
  },
  day: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
    borderRadius: 8,
  },
  dayName: {
    fontSize: 12,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '600',
  },
  habit: {
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
  },
  name: {
    flex: 1,
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  result: {
    fontSize: 14,
    fontWeight: '600',
  },
});
