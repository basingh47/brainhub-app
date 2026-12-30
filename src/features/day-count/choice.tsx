import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';

type Props<T extends string> = {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

// A row of buttons where one is chosen, like [Days left | Days since]
export function Choice<T extends string>({ options, value, onChange }: Props<T>) {
  const colors = useBrandColors();

  return (
    <View accessibilityRole="radiogroup" style={[styles.row, { backgroundColor: colors.background }]}>
      {options.map((option) => {
        const isChosen = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isChosen }}
            onPress={() => onChange(option.value)}
            style={[styles.option, isChosen && { backgroundColor: colors.dayCount }]}>
            <Text style={[styles.text, { color: isChosen ? colors.onDayCount : colors.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    borderRadius: 12,
  },
  option: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
