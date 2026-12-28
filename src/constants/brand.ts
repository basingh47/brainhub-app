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
  routine: '#059669',
  countdown: '#E11D48',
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
  routine: '#34D399',
  countdown: '#FB7185',
};

export function useBrandColors() {
  return useColorScheme() === 'dark' ? dark : light;
}
