import { useColorScheme } from '@/hooks/use-color-scheme';

// Same colours as the website (brainhub-web/resources/css/app.css)
const light = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  title: '#1E1B4B',
  text: '#0F172A',
  muted: '#475569',
  border: '#CBD5E1',
  error: '#DC2626',
  task: '#4F46E5',
  habits: '#059669',
  habitsStrong: '#047857', // buttons, ticks and text: white on "habits" is hard to read
  onHabitsStrong: '#FFFFFF',
  missed: '#BE123C',
  missedBackground: '#FFE4E6',
  dayCount: '#F59E0B',
  onDayCount: '#1E1B4B', // text on dayCount
  dayCountNumber: '#1E1B4B',
  danger: '#E11D48',
  onDanger: '#FFFFFF', // text on danger
  backdrop: 'rgba(15, 23, 42, 0.5)', // behind a window
};

const dark: typeof light = {
  background: '#0F172A',
  card: '#1E293B',
  title: '#FFFFFF',
  text: '#F1F5F9',
  muted: '#94A3B8',
  border: '#334155',
  error: '#F87171',
  task: '#818CF8',
  habits: '#34D399',
  habitsStrong: '#34D399',
  onHabitsStrong: '#0F172A',
  missed: '#FDA4AF',
  missedBackground: '#4C1D2F',
  dayCount: '#F59E0B',
  onDayCount: '#1E1B4B',
  dayCountNumber: '#FBBF24',
  danger: '#E11D48',
  onDanger: '#FFFFFF',
  backdrop: 'rgba(0, 0, 0, 0.6)',
};

export function useBrandColors() {
  return useColorScheme() === 'dark' ? dark : light;
}
