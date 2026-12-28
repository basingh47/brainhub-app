import { Tabs } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

import { useBrandColors } from '@/constants/brand';

// iPhone uses Apple's icon names, Android and web use Google's
function tabIcon(name: SymbolViewProps['name']) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <SymbolView name={name} size={24} tintColor={color} />;
  };
}

const todayIcon = tabIcon({ ios: 'house', android: 'home', web: 'home' });
const tasksIcon = tabIcon({ ios: 'checklist', android: 'checklist', web: 'checklist' });
const routineIcon = tabIcon({ ios: 'repeat', android: 'repeat', web: 'repeat' });
const countdownIcon = tabIcon({ ios: 'hourglass', android: 'hourglass_empty', web: 'hourglass_empty' });
const profileIcon = tabIcon({ ios: 'person', android: 'person', web: 'person' });

// The bar at the bottom. Each "name" is a file in this folder.
export default function TabsLayout() {
  const colors = useBrandColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.task,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Today', tabBarIcon: todayIcon }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tasks', tabBarIcon: tasksIcon }} />
      <Tabs.Screen name="routine" options={{ title: 'Routine', tabBarIcon: routineIcon }} />
      <Tabs.Screen name="countdown" options={{ title: 'Countdown', tabBarIcon: countdownIcon }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: profileIcon }} />
    </Tabs>
  );
}
