import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';

type Props = PropsWithChildren<{ title: string; subtitle?: string }>;

// The frame of every tab: background, title, then the content.
export function Screen({ title, subtitle, children }: Props) {
  const colors = useBrandColors();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.title }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    padding: layout.side,
    gap: 16,
  },
  title: {
    fontSize: layout.title,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    marginTop: -8,
  },
});
