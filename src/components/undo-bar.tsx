import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';

// "Task deleted · UNDO"
export function UndoBar({ text, onUndo }: { text: string; onUndo: () => void }) {
  const colors = useBrandColors();

  return (
    <View accessibilityLiveRegion="polite" style={[styles.bar, { backgroundColor: colors.text }]}>
      <Text style={[styles.text, { color: colors.background }]}>{text}</Text>
      <Pressable accessibilityRole="button" hitSlop={14} onPress={onUndo}>
        <Text style={[styles.button, { color: colors.background }]}>UNDO</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
  },
  text: {
    fontSize: 14,
  },
  button: {
    fontSize: 14,
    fontWeight: '700',
  },
});
