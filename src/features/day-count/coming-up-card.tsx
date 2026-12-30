import { StyleSheet, Text, View } from 'react-native';

import { DashboardCard } from '@/components/dashboard-card';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { plural } from '@/features/day-count/dates';
import type { DayCount } from '@/features/day-count/day-count-api';

// dates: today and later, nearest first. null = not loaded yet
type Props = { dates: DayCount[] | null; error: string; onRetry: () => void };

// "Coming up" on the Today tab: the next 3 dates, only to read.
export function ComingUpCard({ dates, error, onRetry }: Props) {
  const colors = useBrandColors();

  return (
    <DashboardCard
      title="Coming up"
      href="/day-count"
      color={colors.dayCount}
      isLoading={!dates}
      error={error}
      onRetry={onRetry}>
      {dates?.length === 0 && <Text style={[styles.text, { color: colors.muted }]}>No dates coming up.</Text>}

      {dates?.slice(0, 3).map((date) => (
        <View key={date.id} style={styles.row}>
          <Text style={styles.emoji}>{date.emoji ?? '📅'}</Text>
          <Text numberOfLines={2} style={[styles.text, styles.name, { color: colors.text }]}>
            {date.name}
          </Text>
          <Text style={[styles.text, styles.count, { color: colors.dayCountNumber }]}>
            {date.days === 0 ? 'Today 🎉' : shortCount(date.count_parts)}
          </Text>
        </View>
      ))}
    </DashboardCard>
  );
}

// Like on the Day count tab: "12 days", or short units when there are more numbers: "1m 6d"
function shortCount(countParts: DayCount['count_parts']) {
  const parts = Object.entries(countParts);
  if (parts.length === 1) return `${parts[0][1]} ${plural(...parts[0])}`;
  return parts.map(([unit, number]) => `${number}${unit[0]}`).join(' ');
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 44,
  },
  emoji: {
    fontSize: 20,
  },
  text: {
    fontSize: layout.itemText,
    lineHeight: 21,
  },
  name: {
    flex: 1,
  },
  count: {
    fontWeight: '700',
  },
});
