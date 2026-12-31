import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';

type Props = PropsWithChildren<{
  title: string;
  color: string; // of the Save button
  onColor: string; // text on that colour
  error: string; // shown above the buttons
  canSave: boolean;
  isSaving: boolean;
  onSave: () => void;
  onClose: () => void;
}>;

// The sheet at the bottom with a form: title, fields, Cancel and Save.
export function FormSheet({ title, color, onColor, error, canSave, isSaving, onSave, onClose, children }: Props) {
  const colors = useBrandColors();
  const insets = useSafeAreaInsets();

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
            <Text style={[styles.heading, { color: colors.title }]}>{title}</Text>

            {children}

            {error !== '' && (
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
                disabled={!canSave || isSaving}
                onPress={onSave}
                style={[
                  styles.button,
                  styles.save,
                  { backgroundColor: color },
                  (!canSave || isSaving) && styles.disabled,
                ]}>
                <Text style={[styles.buttonText, { color: onColor }]}>{isSaving ? 'Saving…' : 'Save'}</Text>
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
    maxWidth: layout.maxWidth,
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
