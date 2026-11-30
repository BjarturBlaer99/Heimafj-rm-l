import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';

type MetricRowProps = {
  label: string;
  value: string;
  detail?: string;
  color?: string;
};

/* Website MetricCard at phone width (.metric-card in globals.css): label on the
 * left, value on the right, optional detail underneath, hairline below. */
export function MetricRow({ color, detail, label, value }: MetricRowProps) {
  const { colors } = useAppTheme();
  return (
    <View accessible accessibilityLabel={`${label}: ${value}${detail ? `. ${detail}` : ''}`} style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={styles.line}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.value, { color: color ?? colors.text }]}>{value}</Text>
      </View>
      {detail ? <Text style={[styles.detail, { color: colors.textSecondary }]}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { borderBottomWidth: 1, gap: 5, paddingHorizontal: 1, paddingVertical: 12 },
  line: { alignItems: 'center', flexDirection: 'row', gap: 12, justifyContent: 'space-between' },
  label: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 20 },
  value: { flexShrink: 0, fontSize: 20, fontVariant: ['tabular-nums'], fontWeight: '500', letterSpacing: -0.7, maxWidth: '60%', textAlign: 'right' },
  detail: { fontSize: 11, lineHeight: 16 },
});
