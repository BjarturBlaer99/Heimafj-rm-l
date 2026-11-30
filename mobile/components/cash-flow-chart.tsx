import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';
import { formatISK, monthLabel } from '@/lib/format';
import type { MonthlyTrendPoint } from '@/types/finance';

const PLOT_HEIGHT = 176;

/* Same axis rules as the website's components/dashboard-cashflow.tsx. */
function axisStep(maximum: number) {
  if (maximum <= 0) return 250;
  const roughStep = maximum / 4;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const step = [1, 2, 2.5, 5, 10].find((value) => value * magnitude >= roughStep) ?? 10;
  return Math.max(1, step * magnitude);
}

function compactNumber(value: number) {
  const [integer, decimal] = value.toFixed(1).split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decimal && decimal !== '0' ? `${grouped},${decimal}` : grouped;
}

function tickLabel(value: number) {
  if (value >= 1_000_000) return `${compactNumber(value / 1_000_000)} m. kr.`;
  if (value >= 1_000) return `${compactNumber(value / 1_000)} þ. kr.`;
  return formatISK(value);
}

/* Website month labels keep the abbreviation dot: "jún.", "jún. 2026". */
function shortMonth(key: string) {
  return monthLabel(key, 'short');
}

function monthTitle(key: string) {
  return `${shortMonth(key)} ${key.slice(0, 4)}`;
}

export function CashFlowChart({ data }: { data: MonthlyTrendPoint[] }) {
  const { colors } = useAppTheme();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  if (!data.length) return null;

  const selected = data.find((point) => point.key === selectedKey) ?? data[data.length - 1];
  const step = axisStep(Math.max(0, ...data.flatMap((point) => [point.income, point.expense])));
  const ceiling = step * 4;
  const ticks = Array.from({ length: 5 }, (_, index) => ceiling - index * step);
  const difference = selected.income - selected.expense;

  return (
    <View>
      <View style={styles.legend}>
        <Legend color={colors.positive} label="Tekjur" />
        <Legend color={colors.barExpense} label="Útgjöld" />
      </View>

      <View style={styles.chart}>
        <View style={styles.axis}>
          {ticks.map((tick, index) => (
            <Text key={tick} style={[styles.tick, { color: colors.textSecondary, top: (index * PLOT_HEIGHT) / 4 - 6 }]}>
              {tickLabel(tick)}
            </Text>
          ))}
        </View>
        <View style={styles.plot}>
          <View pointerEvents="none" style={styles.grid}>
            {ticks.map((tick, index) => (
              <View key={tick} style={[styles.gridLine, { borderTopColor: colors.track, top: (index * PLOT_HEIGHT) / 4 }]} />
            ))}
          </View>
          <View style={styles.months}>
            {data.map((point) => {
              const active = point.key === selected.key;
              return (
                <Pressable
                  key={point.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={`${monthTitle(point.key)}: tekjur ${formatISK(point.income)}, útgjöld ${formatISK(point.expense)}`}
                  onPress={() => setSelectedKey(point.key)}
                  style={styles.month}>
                  <View style={[styles.bars, { opacity: active ? 1 : 0.7 }]}>
                    <View style={[styles.bar, { backgroundColor: colors.positive, height: (point.income / ceiling) * PLOT_HEIGHT }]} />
                    <View style={[styles.bar, { backgroundColor: colors.barExpense, height: (point.expense / ceiling) * PLOT_HEIGHT }]} />
                  </View>
                  <View style={[styles.monthName, { borderBottomColor: active ? colors.text : 'transparent' }]}>
                    <Text
                      numberOfLines={1}
                      style={[styles.monthText, { color: active ? colors.text : colors.textSecondary, fontWeight: active ? '600' : '500' }]}>
                      {shortMonth(point.key)}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      <View style={[styles.details, { borderTopColor: colors.border }]}>
        <Text style={[styles.selectedMonth, { color: colors.textSecondary }]}>{monthTitle(selected.key)}</Text>
        <View style={styles.values}>
          <Value label="Tekjur" value={formatISK(selected.income)} color={colors.positive} />
          <Value label="Útgjöld" value={formatISK(selected.expense)} color={colors.text} />
          <Value label="Mismunur" value={formatISK(difference)} color={difference < 0 ? colors.negative : colors.text} />
        </View>
      </View>
    </View>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.legendItem}>
      <View style={[styles.key, { backgroundColor: color }]} />
      <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

function Value({ color, label, value }: { color: string; label: string; value: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.value}>
      <Text style={[styles.valueLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.valueText, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', gap: 16, marginBottom: 18 },
  legendItem: { alignItems: 'center', flexDirection: 'row', gap: 7 },
  key: { borderRadius: 2, height: 8, width: 8 },
  legendLabel: { fontSize: 12 },
  chart: { flexDirection: 'row', gap: 8 },
  axis: { height: PLOT_HEIGHT, width: 54 },
  tick: { fontSize: 11, lineHeight: 12, position: 'absolute', right: 0 },
  plot: { flex: 1, minWidth: 0 },
  grid: { height: PLOT_HEIGHT, left: 0, position: 'absolute', right: 0, top: 0 },
  gridLine: { borderTopWidth: 1, left: 0, position: 'absolute', right: 0 },
  months: { flexDirection: 'row', gap: 4 },
  month: { flex: 1, minWidth: 0, paddingHorizontal: 3 },
  bars: { alignItems: 'flex-end', flexDirection: 'row', gap: 4, height: PLOT_HEIGHT, justifyContent: 'center' },
  bar: { borderTopLeftRadius: 3, borderTopRightRadius: 3, maxWidth: 18, width: '28%' },
  monthName: { alignItems: 'center', borderBottomWidth: 2, height: 44, justifyContent: 'center' },
  monthText: { fontSize: 12 },
  details: { borderTopWidth: 1, marginTop: 18, paddingTop: 16 },
  selectedMonth: { fontSize: 12, marginBottom: 12 },
  values: { flexDirection: 'row', gap: 12 },
  value: { flex: 1, minWidth: 0 },
  valueLabel: { fontSize: 12, marginBottom: 5 },
  valueText: { fontSize: 15, fontVariant: ['tabular-nums'], fontWeight: '600', lineHeight: 22 },
});
