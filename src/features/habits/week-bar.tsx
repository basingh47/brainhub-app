import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import { useBrandColors } from '@/constants/brand';
import { addDays, showWeek } from '@/features/habits/days';
import type { HabitSheet } from '@/features/habits/habits-api';

type Props = { sheet: HabitSheet; isChanging: boolean; onGoToWeek: (date: string) => void };

// ‹ 28 Dec – 3 Jan ›   7 of 10 done
export function WeekBar({ sheet, isChanging, onGoToWeek }: Props) {
  const colors = useBrandColors();

  const arrow = (text: string, label: string, isPossible: boolean, days: number) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={!isPossible || isChanging}
      onPress={() => onGoToWeek(addDays(sheet.starts_on, days))}
      style={[
        styles.arrow,
        { backgroundColor: colors.card, borderColor: colors.border },
        !isPossible && styles.disabled,
      ]}>
      <Text style={[styles.arrowText, { color: colors.text }]}>{text}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {arrow('‹', 'Week before', sheet.has_older_week, -7)}
        <Text style={[styles.week, { color: colors.text }]}>{showWeek(sheet.starts_on, sheet.ends_on)}</Text>
        {arrow('›', 'Next week', !sheet.is_current, 7)}
        <Text style={[styles.count, { color: colors.muted }]}>
          <Text style={[styles.numbers, { color: colors.habitsStrong }]}>
            {sheet.done} of {sheet.planned}
          </Text>{' '}
          done
        </Text>
      </View>
      <ProgressBar done={sheet.done} total={sheet.planned} color={colors.habits} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrow: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
  },
  arrowText: {
    fontSize: 20,
    lineHeight: 24,
  },
  disabled: {
    opacity: 0.4,
  },
  week: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  count: {
    flex: 1,
    fontSize: 14,
    textAlign: 'right',
  },
  numbers: {
    fontWeight: '600',
  },
});
