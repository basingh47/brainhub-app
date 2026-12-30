import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { Choice } from '@/features/day-count/choice';
import { DateField } from '@/features/day-count/date-field';
import { toText } from '@/features/day-count/dates';
import type { DayCount, DayCountInput } from '@/features/day-count/day-count-api';
import { EmojiField } from '@/features/day-count/emoji-field';

const TYPES = [
  { value: 'left', label: 'Days left' },
  { value: 'since', label: 'Days since' },
] as const;

const FORMATS = [
  { value: 'days', label: 'Days' },
  { value: 'weeks', label: 'Weeks' },
  { value: 'months', label: 'Months' },
  { value: 'years', label: 'Years' },
] as const;

type Props = {
  date: DayCount | null; // the date to edit, or null to add one
  error: string;
  onSave: (input: DayCountInput) => Promise<boolean>; // true when it was saved
  onClose: () => void;
};

// The sheet at the bottom to add or edit a date.
export function DayCountForm({ date, error, onSave, onClose }: Props) {
  const colors = useBrandColors();
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState<DayCountInput>({
    name: date?.name ?? '',
    emoji: date?.emoji ?? null,
    date: date?.date ?? toText(new Date()),
    type: date?.type ?? 'left',
    format: date?.format ?? 'days',
    repeats_yearly: date?.repeats_yearly ?? false,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const change = (changes: Partial<DayCountInput>) => setInput((current) => ({ ...current, ...changes }));
  const canSave = input.name.trim() !== '' && !isSaving;

  async function handleSave() {
    if (!canSave) return;
    setIsSaving(true);
    setHasFailed(false);
    const isSaved = await onSave({
      ...input,
      name: input.name.trim(),
      emoji: input.emoji?.trim() || null,
      repeats_yearly: input.type === 'left' && input.repeats_yearly, // "Days since" never repeats
    });
    if (isSaved) {
      onClose();
      return;
    }
    setHasFailed(true);
    setIsSaving(false);
  }

  const label = [styles.label, { color: colors.text }];

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        {/* Tap above the sheet to close it */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.backdrop }]}
        />

        <View style={[styles.sheet, { backgroundColor: colors.card }]}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[styles.content, { paddingBottom: 20 + insets.bottom }]}>
            <Text style={[styles.heading, { color: colors.title }]}>{date ? 'Edit date' : 'New date'}</Text>

            <Choice options={TYPES} value={input.type} onChange={(type) => change({ type })} />

            <View style={styles.field}>
              <Text style={label}>Name</Text>
              <TextInput
                accessibilityLabel="Name"
                placeholder="Goa trip"
                placeholderTextColor={colors.muted}
                value={input.name}
                onChangeText={(name) => change({ name })}
                returnKeyType="done"
                maxLength={255}
                style={[styles.input, { color: colors.text, borderColor: colors.border }]}
              />
            </View>

            <View style={styles.field}>
              <Text style={label}>Emoji</Text>
              <EmojiField value={input.emoji ?? ''} onChange={(emoji) => change({ emoji })} />
            </View>

            <View style={styles.field}>
              <Text style={label}>Date</Text>
              <DateField value={input.date} onChange={(value) => change({ date: value })} />
            </View>

            <View style={styles.field}>
              <Text style={label}>Show as</Text>
              <Choice options={FORMATS} value={input.format} onChange={(format) => change({ format })} />
            </View>

            {input.type === 'left' && (
              <View style={styles.repeat}>
                <View style={styles.repeatText}>
                  <Text style={label}>Repeat every year</Text>
                  <Text style={{ color: colors.muted }}>For birthdays and anniversaries</Text>
                </View>
                <Switch
                  accessibilityLabel="Repeat every year"
                  value={input.repeats_yearly}
                  onValueChange={(repeats_yearly) => change({ repeats_yearly })}
                  trackColor={{ true: colors.dayCount, false: colors.border }}
                  thumbColor={colors.onDanger}
                />
              </View>
            )}

            {hasFailed && error !== '' && (
              <Text accessibilityRole="alert" style={{ color: colors.error }}>
                {error}
              </Text>
            )}

            <View style={styles.buttons}>
              <Pressable accessibilityRole="button" onPress={onClose} style={styles.button}>
                <Text style={[styles.buttonText, { color: colors.muted }]}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                disabled={!canSave}
                onPress={handleSave}
                style={[styles.button, styles.save, { backgroundColor: colors.dayCount }, !canSave && styles.disabled]}>
                <Text style={[styles.buttonText, { color: colors.onDayCount }]}>{isSaving ? 'Saving…' : 'Save'}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    maxWidth: 600,
    maxHeight: '92%',
    alignSelf: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  content: {
    gap: 16,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
  },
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
  repeat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  repeatText: {
    flex: 1,
    gap: 2,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  save: {
    flex: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});
