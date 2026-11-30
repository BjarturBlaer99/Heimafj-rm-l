import { Image, StyleSheet } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';

/* Same logo assets as the website (public/brand/). The "-dark" files swap the
 * charcoal outline, pen and wordmark for light ink on the dark theme. */
const logo = { light: require('@/assets/images/brand-logo.png'), dark: require('@/assets/images/brand-logo-dark.png') };
const icon = { light: require('@/assets/images/brand-icon.png'), dark: require('@/assets/images/brand-icon-dark.png') };
const LOGO_RATIO = 666 / 202;

/* compact: the notebook icon alone (top bar). Otherwise the full logo with the
 * handwritten "Mín fjármál" wordmark. */
export function BrandMark({ compact = false, size = 36 }: { compact?: boolean; size?: number }) {
  const { isDark } = useAppTheme();
  const source = (compact ? icon : logo)[isDark ? 'dark' : 'light'];

  return (
    <Image
      accessibilityLabel="Mín fjármál"
      accessibilityRole="image"
      resizeMode="contain"
      source={source}
      style={[styles.image, { height: size, width: compact ? size : Math.round(size * LOGO_RATIO) }]}
    />
  );
}

const styles = StyleSheet.create({
  image: { flexShrink: 0 },
});
