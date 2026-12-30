import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { useBrandColors } from '@/constants/brand';
import { layout } from '@/constants/layout';

function greetingFor(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// The dashboard. Each card opens its tab, and gets real data when its feature is built.
export default function TodayScreen() {
  const colors = useBrandColors();
  const now = new Date();
  const today = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  const cards = [
    { href: '/tasks', title: "Today's tasks", text: 'See, add and tick off your tasks.', color: colors.task },
    { href: '/routine', title: 'Routine', text: 'Your habits for today will show here.', color: colors.routine },
    { href: '/day-count', title: 'Day count', text: 'See the days left, and the days since.', color: colors.dayCount },
  ] as const;

  return (
    <Screen title={greetingFor(now.getHours())} subtitle={today}>
      {cards.map((card) => (
        <Link key={card.href} href={card.href} asChild>
          <Pressable style={StyleSheet.flatten([styles.card, { backgroundColor: colors.card, borderColor: colors.border }])}>
            <View style={styles.cardHeader}>
              <View style={[styles.dot, { backgroundColor: card.color }]} />
              <Text style={[styles.cardTitle, { color: colors.text }]}>{card.title}</Text>
            </View>
            <Text style={[styles.cardText, { color: colors.muted }]}>{card.text}</Text>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  cardTitle: {
    fontSize: layout.itemText,
    fontWeight: '600',
  },
  cardText: {
    fontSize: layout.itemText,
  },
});
