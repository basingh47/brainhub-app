import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SwipeToDelete } from '@/components/swipe-to-delete';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { showDate } from '@/features/day-count/dates';
import type { DayCount } from '@/features/day-count/day-count-api';

type Props = { date: DayCount; onEdit: () => void; onDelete: () => void };

// One date: tap to edit, swipe left to delete. A date that is today is big and amber.
export function DayCountCard({ date, onEdit, onDelete }: Props) {
  const colors = useBrandColors();
  const swipedRef = useRef(false);

  const isToday = date.type === 'left' && date.days === 0;
  const isPassed = date.days < 0;
  const parts = Object.entries(date.count_parts); // [['month', 1], ['day', 6]]
  const count = parts.map(([unit, number]) => `${number} ${plural(unit, number)}`).join(' ');

  return (
    <SwipeToDelete name={date.name} onDelete={onDelete} swipedRef={swipedRef}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${date.name}, ${isToday ? 'today' : count + (isPassed ? ' ago' : '')}`}
        // Screen readers cannot swipe the card, so they get delete as an action
        accessibilityActions={[{ name: 'delete', label: 'Delete' }]}
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === 'delete') onDelete();
        }}
        onPress={() => {
          if (!swipedRef.current) onEdit();
        }}
        style={[
          styles.card,
          isToday
            ? { backgroundColor: colors.dayCount, borderColor: colors.dayCount }
            : { backgroundColor: colors.card, borderColor: colors.border },
        ]}>
        {isToday ? (
          <View style={styles.text}>
            <Text style={[styles.small, { color: colors.onDayCount }]}>Today 🎉</Text>
            <Text style={[styles.todayName, { color: colors.onDayCount }]}>
              {date.emoji} {date.name}
            </Text>
            {date.repeats_yearly && <Text style={[styles.small, { color: colors.onDayCount }]}>🔁 every year</Text>}
          </View>
        ) : (
          <>
            <Text style={styles.emoji}>{date.emoji ?? '📅'}</Text>
            <View style={styles.text}>
              <Text style={[styles.name, { color: isPassed ? colors.muted : colors.text }]}>{date.name}</Text>
              <Text style={[styles.small, { color: colors.muted }]}>
                {showDate(date.next_date)}
                {date.repeats_yearly && ' · 🔁'}
              </Text>
            </View>
            {isPassed ? (
              <Text style={[styles.small, styles.passed, { color: colors.muted }]}>{count} ago</Text>
            ) : parts.length === 1 ? (
              // One number: the full word below it
              <View style={styles.single}>
                <Text style={[styles.number, { color: colors.dayCountNumber }]}>{parts[0][1]}</Text>
                <Text style={[styles.unit, { color: colors.muted }]}>{plural(...parts[0])}</Text>
              </View>
            ) : (
              // More numbers: short units, like 1y 4m 13d, so they stay close together
              <Text style={[styles.number, { color: colors.dayCountNumber }]}>
                {parts.map(([unit, number], index) => (
                  <Text key={unit}>
                    {index > 0 && ' '}
                    {number}
                    <Text style={[styles.shortUnit, { color: colors.muted }]}>{unit[0]}</Text>
                  </Text>
                ))}
              </Text>
            )}
          </>
        )}
      </Pressable>
    </SwipeToDelete>
  );
}

function plural(unit: string, number: number) {
  return number === 1 ? unit : `${unit}s`;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 80,
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
  },
  emoji: {
    fontSize: 28,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  todayName: {
    fontSize: 24,
    fontWeight: '700',
  },
  small: {
    fontSize: 14,
  },
  passed: {
    maxWidth: '40%',
    textAlign: 'right',
  },
  single: {
    alignItems: 'center',
  },
  number: {
    fontSize: 26,
    fontWeight: '700',
  },
  unit: {
    fontSize: 12,
  },
  shortUnit: {
    fontSize: 16,
    fontWeight: '600',
  },
});
