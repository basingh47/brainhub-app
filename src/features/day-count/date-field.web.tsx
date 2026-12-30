import { useBrandColors } from '@/constants/brand';
import type { DateFieldProps } from '@/features/day-count/date-field';

// Only for developing in the browser: the Expo date picker does not exist on web
export function DateField({ value, onChange }: DateFieldProps) {
  const colors = useBrandColors();

  return (
    <input
      type="date"
      aria-label="Date"
      value={value}
      onChange={(event) => event.target.value && onChange(event.target.value)}
      style={{
        height: 48,
        padding: '0 16px',
        fontSize: 16,
        color: colors.text,
        background: 'transparent',
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
      }}
    />
  );
}
