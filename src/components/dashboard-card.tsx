import { Link, type Href } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';

type Props = PropsWithChildren<{
  title: string;
  href: Href; // the tab that "See all" opens
  color: string; // the colour of the feature
  isLoading?: boolean;
  error?: string;
  onRetry?: () => void;
}>;

// The frame of every card on the Today tab: title, "See all", then the content.
// Each card shows its own loading and error, so one problem does not hide the other cards.
export function DashboardCard({ title, href, color, isLoading = false, error = '', onRetry, children }: Props) {
  const colors = useBrandColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Link href={href} asChild>
        <Pressable accessibilityRole="link" accessibilityLabel={`${title}, see all`} style={styles.header}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.small, { color: colors.muted }]}>See all ›</Text>
        </Pressable>
      </Link>

      {isLoading ? !error && <ActivityIndicator color={color} style={styles.loading} /> : children}

      {error !== '' && (
        <View style={styles.error}>
          <Text accessibilityRole="alert" style={[styles.errorText, { color: colors.error }]}>
            {error}
          </Text>
          {onRetry && (
            <Pressable accessibilityRole="button" onPress={onRetry} style={styles.retry}>
              <Text style={[styles.retryText, { color: colors.text }]}>Try again</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderWidth: 1,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  title: {
    flex: 1,
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  small: {
    fontSize: 14,
  },
  loading: {
    paddingVertical: 16,
  },
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 14,
  },
  retry: {
    minHeight: 44,
    justifyContent: 'center',
  },
  retryText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
