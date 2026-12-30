import { useState, type PropsWithChildren } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';

type Props = PropsWithChildren<{ title: string; subtitle?: string; onRefresh?: () => Promise<void> }>;

// The frame of every tab: background, title, then the content. With onRefresh you can pull it down.
export function Screen({ title, subtitle, onRefresh, children }: Props) {
  const colors = useBrandColors();
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function handleRefresh() {
    setIsRefreshing(true);
    await onRefresh?.();
    setIsRefreshing(false);
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        refreshControl={onRefresh && <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
        contentContainerStyle={styles.content}>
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
