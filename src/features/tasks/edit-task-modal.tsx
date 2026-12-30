import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import type { Task } from '@/features/tasks/tasks-api';

type Props = {
  task: Task;
  error: string;
  onSave: (title: string) => Promise<boolean>; // true when it was saved
  onClose: () => void;
};

// A small window to change the title of one task.
export function EditTaskModal({ task, error, onSave, onClose }: Props) {
  const colors = useBrandColors();
  const [title, setTitle] = useState(task.title);
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const newTitle = title.trim();
  const canSave = newTitle !== '' && !isSaving;

  async function handleSave() {
    if (!canSave) return;
    if (newTitle === task.title) {
      onClose(); // nothing changed
      return;
    }
    setIsSaving(true);
    setHasFailed(false);
    if (await onSave(newTitle)) {
      onClose();
      return;
    }
    setHasFailed(true);
    setIsSaving(false);
  }

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        {/* Tap outside the window to close it */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.backdrop }]}
        />

        <View style={[styles.window, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.heading, { color: colors.title }]}>Edit task</Text>

          <TextInput
            accessibilityLabel="Task title"
            autoFocus
            value={title}
            onChangeText={setTitle}
            onSubmitEditing={handleSave}
            submitBehavior="submit" // keeps the keyboard open if saving fails
            returnKeyType="done"
            maxLength={255}
            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
          />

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
              style={[styles.button, { backgroundColor: colors.task }, !canSave && styles.disabled]}>
              <Text style={[styles.buttonText, { color: colors.card }]}>{isSaving ? 'Saving…' : 'Save'}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  window: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    gap: 16,
    padding: 20,
    borderWidth: 1,
    borderRadius: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
  },
  input: {
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});
