import { Image } from 'expo-image';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Same brand colours as the website (brainhub-web/resources/css/app.css)
const brand = {
  ink: '#1E1B4B',
  task: '#4F46E5',
  health: '#E11D48',
  money: '#059669',
};

// The three areas of BrainHub, shown as coloured dots under the title
const features = [
  { label: 'Daily routine', color: brand.task },
  { label: 'Health', color: brand.health },
  { label: 'Finance', color: brand.money },
];

export default function HomeScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: isDark ? '#020617' : '#F8FAFC' }]}>
      <Image source={require('@/assets/images/brainhub-logo.png')} style={styles.logo} />

      <Text style={styles.title}>
        <Text style={{ color: isDark ? '#CBD5E1' : '#334155' }}>Brain</Text>
        <Text style={[styles.bold, { color: isDark ? '#FFFFFF' : brand.ink }]}>Hub</Text>
      </Text>

      <Text style={styles.comingSoon}>Coming soon</Text>

      <View style={styles.features}>
        {features.map((feature) => (
          <View key={feature.label} style={styles.feature}>
            <View style={[styles.dot, { backgroundColor: feature.color }]} />
            <Text style={{ color: isDark ? '#94A3B8' : '#475569' }}>{feature.label}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    paddingHorizontal: 24,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 48,
  },
  bold: {
    fontWeight: '700',
  },
  comingSoon: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 5,
    textTransform: 'uppercase',
    color: '#64748B',
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
