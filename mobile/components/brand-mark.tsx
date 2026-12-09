import { Image, StyleSheet } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';

/* Same logo assets as the website (public/brand/). The "-dark" files turn the
 * deep plum into pale blush and the mauve into a lighter mauve for the dark theme. */
const logo = { light: require('@/assets/images/brand-logo.png'), dark: require('@/assets/images/brand-logo-dark.png') };
const icon = { light: require('@/assets/images/brand-icon.png'), dark: require('@/assets/images/brand-icon-dark.png') };
const LOGO_RATIO = 1140 / 240;

/* compact: the Auravit mark alone (top bar). Otherwise the full logo with the
 * "Auravit" wordmark; size is the rendered height. */
export function BrandMark({ compact = false, size = 28 }: { compact?: boolean; size?: number }) {
  const { isDark } = useAppTheme();
  const source = (compact ? icon : logo)[isDark ? 'dark' : 'light'];

  return (
    <Image
      accessibilityLabel="Auravit"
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
