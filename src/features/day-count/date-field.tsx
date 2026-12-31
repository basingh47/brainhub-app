import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import { showDate } from '@/features/day-count/dates';
import { toDate, toText } from '@/lib/dates';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type DateFieldProps = { value: string; onChange: (value: string) => void };

// The phone's own date picker. Android opens it as a window, iPhone shows it in the form.
export function DateField({ value, onChange }: DateFieldProps) {
  const colors = useBrandColors();
  const themeVariant = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [isOpen, setIsOpen] = useState(false);

  const picker = (
    <DateTimePicker
      mode="date"
      presentation="dialog"
      display={Platform.OS === 'ios' ? 'compact' : 'default'}
      value={toDate(value)}
      onValueChange={(_event, date) => {
        setIsOpen(false);
        onChange(toText(date));
      }}
      onDismiss={() => setIsOpen(false)}
      accentColor={colors.dayCount}
      themeVariant={themeVariant}
    />
  );

  if (Platform.OS === 'ios') return <View style={styles.ios}>{picker}</View>;

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Date, ${showDate(value)}`}
        onPress={() => setIsOpen(true)}
        style={[styles.field, { borderColor: colors.border }]}>
        <Text style={[styles.text, { color: colors.text }]}>{showDate(value)}</Text>
        <Text>📅</Text>
      </Pressable>
      {isOpen && picker}
    </>
  );
}

const styles = StyleSheet.create({
  ios: {
    alignItems: 'flex-start',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  text: {
    fontSize: 16,
  },
});
