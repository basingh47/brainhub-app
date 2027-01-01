import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { FormSheet } from '@/components/form-sheet';
import { useBrandColors } from '@/constants/brand';
import { DAYS } from '@/features/habits/days';
import type { Habit, HabitInput } from '@/features/habits/habits-api';

type Props = {
  habit: Habit | null; // the habit to edit, or null to add one
  otherNames: string[]; // names that are already used
  error: string;
  onSave: (input: HabitInput) => Promise<boolean>; // true when it was saved
  onClose: () => void;
};

// The sheet at the bottom to add or edit a habit.
export function HabitForm({ habit, otherNames, error, onSave, onClose }: Props) {
  const colors = useBrandColors();
  const [name, setName] = useState(habit?.name ?? '');
  const [days, setDays] = useState(habit?.days ?? DAYS.map((day) => day.value)); // most habits are daily
  const [isNameUsed, setIsNameUsed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  function toggleDay(day: number) {
    setDays((current) =>
      current.includes(day) ? current.filter((other) => other !== day) : [...current, day].sort((a, b) => a - b),
    );
  }

  async function handleSave() {
    if (isSaving) return;
    const newName = name.trim();
    // "gym" and "Gym" are the same. Laravel checks this too
    if (otherNames.some((other) => other.toLowerCase() === newName.toLowerCase())) {
      setIsNameUsed(true);
      return;
    }
    setIsSaving(true);
    setHasFailed(false);
    if (await onSave({ name: newName, days })) {
      onClose();
      return;
    }
    setHasFailed(true);
    setIsSaving(false);
  }

  const label = [styles.label, { color: colors.text }];
  const fieldError = (text: string) => (
    <Text accessibilityRole="alert" style={{ color: colors.error }}>
      {text}
    </Text>
  );

  return (
    <FormSheet
      title={habit ? 'Edit habit' : 'New habit'}
      color={colors.habitsStrong}
      onColor={colors.onHabitsStrong}
      error={hasFailed ? error : ''}
      canSave={name.trim() !== '' && days.length > 0}
      isSaving={isSaving}
      onSave={handleSave}
      onClose={onClose}>
      <View style={styles.field}>
        <Text style={label}>Name</Text>
        <TextInput
          accessibilityLabel="Name"
          placeholder="Morning walk"
          placeholderTextColor={colors.muted}
          value={name}
          onChangeText={(text) => {
            setName(text);
            setIsNameUsed(false);
          }}
          returnKeyType="done"
          maxLength={255}
          style={[styles.input, { color: colors.text, borderColor: colors.border }]}
        />
        {isNameUsed && fieldError('You already have a habit with this name.')}
      </View>

      <View style={styles.field}>
        <Text style={label}>Days</Text>
        <View style={styles.days}>
          {DAYS.map((day) => {
            const isOn = days.includes(day.value);
            return (
              <Pressable
                key={day.value}
                accessibilityRole="checkbox"
                accessibilityLabel={day.label}
                accessibilityState={{ checked: isOn }}
                onPress={() => toggleDay(day.value)}
                style={[
                  styles.day,
                  { borderColor: isOn ? colors.habitsStrong : colors.border },
                  isOn && { backgroundColor: colors.habitsStrong },
                ]}>
                <Text style={[styles.dayText, { color: isOn ? colors.onHabitsStrong : colors.text }]}>{day.label}</Text>
              </Pressable>
            );
          })}
        </View>
        {days.length === 0 && fieldError('Choose at least one day.')}
      </View>

      {habit && (
        <Text style={[styles.hint, { color: colors.muted }]}>
          New days count from today. Days that are over stay the same.
        </Text>
      )}
    </FormSheet>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  days: {
    flexDirection: 'row',
    gap: 3,
  },
  day: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '600',
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
  },
});
