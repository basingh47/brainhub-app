import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';
import { useSession } from '@/features/auth/session';

export default function ProfileScreen() {
  const colors = useBrandColors();
  const { user, logOut } = useSession();

  return (
    <Screen title="Profile">
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.muted }]}>Name</Text>
        <Text style={[styles.value, { color: colors.text }]}>{user?.name}</Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.muted }]}>Email</Text>
        <Text style={[styles.value, { color: colors.text }]}>{user?.email}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={logOut}
        style={({ pressed }) => [styles.button, { borderColor: colors.border }, pressed && styles.pressed]}>
        <Text style={[styles.buttonText, { color: colors.error }]}>Log out</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 4,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  button: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
