import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BillEditor } from '@/components/bill-editor';
import { FadeInView } from '@/components/fade-in-view';
import { Screen } from '@/components/screen';
import { AppCard } from '@/components/ui/app-card';
import { InlineNotice, MonthPicker } from '@/components/ui/finance-form';
import { HeaderAction } from '@/components/ui/header-action';
import { CaretRightIcon } from '@/components/ui/icons';
import { MetricRow } from '@/components/ui/metric-card';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-view';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useRefreshableData } from '@/hooks/use-refreshable-data';
import { fetchBills } from '@/lib/finance-data';
import { formatDate, formatISK, monthKey, monthLabel } from '@/lib/format';
import { useAuth } from '@/providers/auth-provider';
import { BillWithPayment } from '@/types/finance';

export default function BillsScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const userId = user!.id;
  const [selectedMonth, setSelectedMonth] = useState(monthKey);
  const [editing, setEditing] = useState<BillWithPayment | 'new' | null>(null);
  const loadBills = useCallback(() => fetchBills(userId, selectedMonth), [selectedMonth, userId]);
  const { data, error, loading, refresh, refreshing, retry } = useRefreshableData(loadBills);
  const activeBills = (data ?? []).filter((bill) => bill.is_active).sort((a, b) => Number(Boolean(a.payment)) - Number(Boolean(b.payment)) || a.due_day - b.due_day);
  const inactiveBills = (data ?? []).filter((bill) => !bill.is_active);
  const paidBills = activeBills.filter((bill) => bill.payment);
  const unpaidBills = activeBills.filter((bill) => !bill.payment);
  const paid = (data ?? []).reduce((sum, bill) => sum + (bill.payment?.amount ?? 0), 0);
  const unpaid = unpaidBills.reduce((sum, bill) => sum + bill.amount, 0);
  const today = new Date();
  const isCurrentMonth = selectedMonth === monthKey(today);

  function billRow(bill: BillWithPayment, index: number, list: BillWithPayment[]) {
    const overdue = !bill.payment && bill.is_active && isCurrentMonth && bill.due_day < today.getDate();
    const status = bill.payment ? `Greitt ${formatDate(bill.payment.paid_at.slice(0, 10))}` : !bill.is_active ? 'Óvirkur' : overdue ? 'Gjalddagi liðinn' : 'Ógreitt';
    return (
      <Pressable
        key={bill.id}
        accessibilityRole="button"
        accessibilityLabel={`${bill.name}, ${formatISK(bill.amount)}, ${status}. Opna reikning.`}
        onPress={() => setEditing(bill)}
        style={({ pressed }) => [styles.billRow, { borderBottomColor: index === list.length - 1 ? 'transparent' : colors.hairline }, pressed && { backgroundColor: colors.track }]}>
        <View style={[styles.dueDate, { borderRightColor: colors.hairline }]}>
          <Text style={[styles.dueDay, { color: colors.text }]}>{bill.due_day}</Text>
          <Text style={[styles.dueMonth, { color: colors.textSecondary }]}>{monthLabel(selectedMonth, 'short')}</Text>
        </View>
        <View style={styles.billInfo}>
          <Text style={[styles.billName, { color: colors.text }]}>{bill.name}</Text>
          <Text style={[styles.billStatus, { color: bill.payment ? colors.positive : overdue ? colors.negative : colors.textSecondary }]}>{status}</Text>
        </View>
        <Text style={[styles.billAmount, { color: colors.text }]}>{formatISK(bill.amount)}</Text>
        <CaretRightIcon color={colors.textMuted} size={14} />
      </Pressable>
    );
  }

  return (
    <>
      <Screen title="Reikningar" onRefresh={refresh} refreshing={refreshing}>
        <PageHeader
          title="Reikningar"
          description="Reikningar mánaðarins og hvað er greitt."
          divider
          action={<HeaderAction label="Nýr reikningur" onPress={() => setEditing('new')} />}
        />
        <MonthPicker value={selectedMonth} onChange={setSelectedMonth} />
        <FadeInView>
          <MetricRow label="Ógreitt" value={formatISK(unpaid)} detail={`Ógreiddir reikningar: ${unpaidBills.length}`} />
          <MetricRow label="Greitt" value={formatISK(paid)} detail={`Greiddir reikningar: ${paidBills.length}`} />
          <MetricRow label="Reikningar greiddir" value={`${paidBills.length} af ${activeBills.length}`} detail="Af virkum reikningum mánaðarins" />
        </FadeInView>
        {error && data ? <InlineNotice message={error} /> : null}
        {loading && !data ? <AppCard><LoadingState /></AppCard> : error && !data ? (
          <AppCard><ErrorState message={error} onRetry={retry} /></AppCard>
        ) : data?.length ? (
          <FadeInView delay={80} style={styles.sections}>
            <View style={styles.section}>
              <SectionHeader title="Reikningar mánaðarins" subtitle="Ógreitt fyrst, eftir gjalddaga." />
              <View>{activeBills.map(billRow)}</View>
            </View>
            {inactiveBills.length ? (
              <View style={[styles.section, styles.ruled, { borderTopColor: colors.hairline }]}>
                <SectionHeader title="Óvirkir reikningar" subtitle="Ekki teknir með í áætlun eða eftirstöðvum." />
                <View>{inactiveBills.map(billRow)}</View>
              </View>
            ) : null}
          </FadeInView>
        ) : <EmptyState label="Engir reikningar í þessum mánuði. Bættu við reikningi eða afritaðu úr fyrri mánuði." />}
      </Screen>
      {editing ? <BillEditor key={editing === 'new' ? `${selectedMonth}-new` : editing.id} userId={userId} month={selectedMonth} bill={editing === 'new' ? null : editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); void refresh(); }} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  sections: { gap: 28 },
  section: { gap: 10 },
  ruled: { borderTopWidth: 1, paddingTop: 28 },
  billRow: { alignItems: 'center', borderBottomWidth: 1, flexDirection: 'row', gap: 12, paddingVertical: 13 },
  dueDate: { alignItems: 'center', borderRightWidth: 1, justifyContent: 'center', paddingRight: 10, width: 42 },
  dueDay: { fontSize: 19, fontWeight: '500', letterSpacing: -0.8, lineHeight: 21 },
  dueMonth: { fontSize: 11, marginTop: 3 },
  billInfo: { flex: 1, minWidth: 0 },
  billName: { fontSize: 13, fontWeight: '500', lineHeight: 19 },
  billStatus: { fontSize: 11, marginTop: 3 },
  billAmount: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '600' },
});
