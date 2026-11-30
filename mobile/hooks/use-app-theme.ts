import { type AppColors, palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors: AppColors = palette[isDark ? 'dark' : 'light'];

  return {
    colorScheme: isDark ? 'dark' : 'light',
    isDark,
    colors,
  } as const;
}
