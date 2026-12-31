import { StyleSheet, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';

// A thin line that fills up: done / total
export function ProgressBar({ done, total, color }: { done: number; total: number; color: string }) {
  const colors = useBrandColors();

  return (
    <View style={[styles.track, { backgroundColor: colors.border }]}>
      <View style={[styles.bar, { backgroundColor: color, width: `${total > 0 ? (done / total) * 100 : 0}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: {
    height: 6,
    borderRadius: 3,
  },
});
