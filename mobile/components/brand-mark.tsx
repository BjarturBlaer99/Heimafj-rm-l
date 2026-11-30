import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Radius } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

/* Same mark as the website's components/brand-mark.tsx: a navy rounded square
 * with a stroked white "M". */
export function BrandMark({ compact = false, size = 32 }: { compact?: boolean; size?: number }) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.row} accessibilityLabel="Mín fjármál">
      <View style={[styles.mark, { backgroundColor: colors.brand, height: size, width: size }]}>
        <Svg width={size * 0.625} height={size * 0.625} viewBox="0 0 24 24" fill="none">
          <Path
            d="M4 18V6h3l5 8 5-8h3v12M12 14v4"
            stroke="#FFFFFF"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      {!compact && <Text style={[styles.name, { color: colors.text }]}>Mín fjármál</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  mark: {
    alignItems: 'center',
    borderRadius: Radius.mark,
    justifyContent: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});
