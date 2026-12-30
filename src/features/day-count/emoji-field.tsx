import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';

const EMOJIS = ['🎂', '✈️', '💍', '🎆', '🎓'];

// Tap one, tap it again to remove it, or type your own in the last box
export function EmojiField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const colors = useBrandColors();
  const isOwn = value !== '' && !EMOJIS.includes(value);

  return (
    <View style={styles.row}>
      {EMOJIS.map((emoji) => {
        const isChosen = emoji === value;
        return (
          <Pressable
            key={emoji}
            accessibilityRole="button"
            accessibilityLabel={`Emoji ${emoji}`}
            accessibilityState={{ selected: isChosen }}
            onPress={() => onChange(isChosen ? '' : emoji)}
            style={[
              styles.box,
              { backgroundColor: colors.background, borderColor: isChosen ? colors.dayCount : colors.background },
            ]}>
            <Text style={styles.emoji}>{emoji}</Text>
          </Pressable>
        );
      })}
      <TextInput
        accessibilityLabel="Your own emoji"
        placeholder="•••"
        placeholderTextColor={colors.muted}
        value={isOwn ? value : ''}
        onChangeText={onChange}
        maxLength={32}
        style={[
          styles.box,
          styles.own,
          { color: colors.text, backgroundColor: colors.background, borderColor: isOwn ? colors.dayCount : colors.border },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  box: {
    flex: 1,
    minWidth: 0,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 12,
  },
  emoji: {
    fontSize: 22,
  },
  own: {
    padding: 0,
    fontSize: 20,
    textAlign: 'center',
  },
});
