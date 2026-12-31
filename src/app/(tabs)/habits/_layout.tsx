import { Stack } from 'expo-router';

// The sheet is always below Manage habits, so "back" goes to it
export const unstable_settings = {
  anchor: 'index',
};

// Two screens in one tab: the sheet (index) and Manage habits.
export default function HabitsLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
