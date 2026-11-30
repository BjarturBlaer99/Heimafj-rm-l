import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';
import { formatDate, formatISK } from '@/lib/format';
import type { Transaction } from '@/types/finance';

/* Website dashboard .transaction row (phone layout): name and category on the
 * left, date beneath, amount on the right, hairline between rows. */
export function TransactionRow({ transaction, last = false }: { transaction: Transaction; last?: boolean }) {
  const { colors } = useAppTheme();
  const isIncome = transaction.type === 'income';
  const name = transaction.note || transaction.categories?.name || (isIncome ? 'Tekjur' : 'Útgjöld');

  return (
    <View
      accessible
      accessibilityLabel={`${name}, ${isIncome ? '' : 'mínus '}${formatISK(transaction.amount)}, ${formatDate(transaction.date)}`}
      style={[styles.row, { borderBottomColor: last ? 'transparent' : colors.hairline }]}>
      <View style={styles.copy}>
        <Text numberOfLines={2} style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>{transaction.categories?.name ?? 'Óflokkað'}</Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>{formatDate(transaction.date)}</Text>
      </View>
      <Text style={[styles.amount, { color: isIncome ? colors.positive : colors.text }]}>
        {isIncome ? '+' : '−'}{formatISK(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 13,
  },
  copy: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 20,
  },
  meta: {
    fontSize: 12,
    lineHeight: 17,
  },
  amount: {
    fontSize: 13,
    fontVariant: ['tabular-nums'],
    fontWeight: '500',
    letterSpacing: -0.1,
  },
});
