import { Image } from 'expo-image';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { useSession } from '@/features/auth/session';
import { ApiError } from '@/lib/api';

export default function LoginScreen() {
  const colors = useBrandColors();
  const { logIn } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleLogin() {
    if (isSending) return;
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }

    setError('');
    setIsSending(true);
    try {
      await logIn(email.trim(), password); // the tabs then open by themselves (see _layout.tsx)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.');
    }
    setIsSending(false);
  }

  const inputStyle = [styles.input, { color: colors.text, borderColor: colors.border }];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Moves the form up when the keyboard opens */}
      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.brand}>
          <Image source={require('@/assets/images/brainhub-logo.png')} style={styles.logo} />
          <Text style={[styles.brandName, { color: colors.title }]}>BrainHub</Text>
        </View>

        <Text style={[styles.title, { color: colors.title }]}>Welcome back</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Log in to continue to your day.</Text>

        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <TextInput
          style={inputStyle}
          value={email}
          onChangeText={setEmail}
          accessibilityLabel="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />

        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
        <TextInput
          style={inputStyle}
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={handleLogin}
          accessibilityLabel="Password"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="current-password"
        />

        {error !== '' && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

        <Pressable
          accessibilityRole="button"
          onPress={handleLogin}
          disabled={isSending}
          style={({ pressed }) => [styles.button, (pressed || isSending) && styles.buttonPressed]}>
          <Text style={styles.buttonText}>{isSending ? 'Logging in…' : 'Log in'}</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 40,
  },
  logo: {
    width: 40,
    height: 40,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 20,
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  error: {
    fontSize: 14,
    marginTop: 12,
  },
  button: {
    height: 48,
    marginTop: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
