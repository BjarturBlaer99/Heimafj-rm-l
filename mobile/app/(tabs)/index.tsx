import { router } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CashFlowChart } from '@/components/cash-flow-chart';
import { FadeInView } from '@/components/fade-in-view';
import { Screen } from '@/components/screen';
import { TransactionRow } from '@/components/transaction-row';
import { AppCard } from '@/components/ui/app-card';
import { InlineNotice } from '@/components/ui/finance-form';
import { HeaderAction } from '@/components/ui/header-action';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/ui/icons';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-view';
import { Radius } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useRefreshableData } from '@/hooks/use-refreshable-data';
import { fetchBills, fetchDashboard, fetchSavings, fetchTransactionMonth } from '@/lib/finance-data';
import { formatISK, monthKey, monthLabel } from '@/lib/format';
import { useAuth } from '@/providers/auth-provider';
import type { BillWithPayment, Transaction } from '@/types/finance';

/* Mirrors the website dashboard (components/dashboard-overview.tsx and
 * app/(app)/dashboard/dashboard.module.css) at phone width. */
async function loadDashboard(userId: string) {
  const month = monthKey();
  const [snapshot, bills, monthRows, savings] = await Promise.all([
    fetchDashboard(userId),
    fetchBills(userId, month).catch(() => null),
    fetchTransactionMonth(userId, month).catch(() => null),
    fetchSavings(userId).catch(() => null),
  ]);
  return { snapshot, bills, categories: monthRows ? topCategories(monthRows) : null, buckets: savings?.buckets ?? null };
}

function topCategories(rows: Transaction[]) {
  const totals = new Map<string, number>();
  for (const row of rows) {
    if (row.type !== 'expense') continue;
    const name = row.categories?.name ?? 'Óflokkað';
    totals.set(name, (totals.get(name) ?? 0) + row.amount);
  }
  return [...totals.entries()].map(([name, amount]) => ({ name, amount })).sort((a, b) => b.amount - a.amount).slice(0, 4);
}

export default function DashboardScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const userId = user!.id;
  const load = useCallback(() => loadDashboard(userId), [userId]);
  const { data, error, loading, refresh, refreshing, retry } = useRefreshableData(load);
  const snapshot = data?.snapshot;

  const fullName = snapshot?.profile?.full_name || (user?.user_metadata?.full_name as string | undefined);
  const firstName = fullName?.trim().split(/\s+/)[0];
  const month = snapshot?.monthKey ?? monthKey();

  return (
    <Screen title="Yfirlit" onRefresh={refresh} refreshing={refreshing}>
      <PageHeader
        eyebrow={['Yfirlit', monthLabel(month)]}
        title={`Góðan daginn${firstName ? `, ${firstName}` : ''}.`}
        description="Hér sérðu stöðuna í þessum mánuði."
        action={<HeaderAction label="Ný færsla" onPress={() => router.navigate({ pathname: '/transactions', params: { new: '1' } })} />}
      />

      {loading && !snapshot ? (
        <AppCard>
          <LoadingState label="Sæki stöðuna…" />
        </AppCard>
      ) : error && !snapshot ? (
        <AppCard>
          <ErrorState message={error} onRetry={retry} />
        </AppCard>
      ) : snapshot && data ? (
        <>
          {error ? <InlineNotice message={`${error} Dragðu niður til að endurhlaða.`} /> : null}

          <FadeInView>
            <View style={[styles.overview, { backgroundColor: colors.surface, borderColor: colors.hairline }]}>
              <Position income={snapshot.income} expenses={snapshot.expenses} balance={snapshot.balance} />
              <Bills bills={data.bills} month={month} />
            </View>
          </FadeInView>

          <FadeInView delay={70} style={styles.section}>
            <SectionHeader title="Nýlegar færslur" actionLabel="Allar færslur" onAction={() => router.navigate('/transactions')} />
            {snapshot.recentTransactions.length ? (
              <View style={styles.list}>
                {snapshot.recentTransactions.map((transaction, index) => (
                  <TransactionRow key={transaction.id} transaction={transaction} last={index === snapshot.recentTransactions.length - 1} />
                ))}
              </View>
            ) : (
              <EmptyState label="Engar færslur hafa verið skráðar enn." />
            )}
          </FadeInView>

          {data.categories ? (
            <FadeInView delay={110} style={[styles.section, styles.ruled, { borderTopColor: colors.hairline }]}>
              <SectionHeader title="Hvert fara peningarnir?" subtitle="Stærstu útgjaldaflokkar mánaðarins." actionLabel="Færslur" onAction={() => router.navigate('/transactions')} />
              {data.categories.length ? <Categories items={data.categories} /> : <EmptyState label="Útgjaldaflokkar birtast þegar þú skráir útgjöld." />}
            </FadeInView>
          ) : null}

          <FadeInView delay={140} style={[styles.section, styles.ruled, { borderTopColor: colors.hairline }]}>
            <SectionHeader title="Mánuður fyrir mánuð" subtitle="Tekjur og útgjöld síðustu sex mánaða." />
            <CashFlowChart data={snapshot.trend} />
          </FadeInView>

          <FadeInView delay={170} style={[styles.section, styles.ruled, { borderTopColor: colors.hairline }]}>
            <SectionHeader title="Sparnaðurinn þinn" actionLabel="Opna" onAction={() => router.navigate('/savings')} />
            <View>
              <Text style={[styles.savingsTotal, { color: colors.text }]}>{formatISK(snapshot.savings)}</Text>
              <Text style={[styles.muted, { color: colors.textSecondary }]}>Heildarsparnaður í skráðum flokkum.</Text>
            </View>
            {data.buckets?.length ? (
              <View>
                {data.buckets.map((bucket, index) => (
                  <View key={bucket.id} style={[styles.bucket, { borderTopColor: colors.hairline }, index === 0 && styles.firstBucket]}>
                    <Text style={[styles.bucketLabel, { color: colors.textSecondary }]}>{bucket.label}</Text>
                    <Text style={[styles.bucketValue, { color: colors.text }]}>{formatISK(bucket.amount)}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </FadeInView>
        </>
      ) : null}
    </Screen>
  );
}

function Position({ balance, expenses, income }: { income: number; expenses: number; balance: number }) {
  const { colors } = useAppTheme();
  const ratio = income > 0 ? expenses / income : expenses > 0 ? 1 : 0;
  const overspent = ratio > 1;

  return (
    <View style={styles.position}>
      <View style={styles.positionHeading}>
        <Text style={[styles.positionTitle, { color: colors.textSecondary }]}>Afkoma mánaðarins</Text>
        <Pressable accessibilityRole="link" accessibilityLabel="Opna færslur" hitSlop={8} onPress={() => router.navigate('/transactions')} style={styles.iconLink}>
          <ArrowUpRightIcon color={colors.textSecondary} size={20} />
        </Pressable>
      </View>
      <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.positionValue, { color: balance < 0 ? colors.negative : colors.text }]}>
        {formatISK(balance)}
      </Text>
      <Text style={[styles.positionDescription, { color: colors.textSecondary }]}>Tekjur að frádregnum skráðum útgjöldum.</Text>

      <View style={[styles.totals, { borderTopColor: colors.hairline }]}>
        <View style={styles.total}>
          <View style={styles.totalLabel}>
            <View style={[styles.dot, { backgroundColor: colors.positive }]} />
            <Text style={[styles.small, { color: colors.textSecondary }]}>Tekjur</Text>
          </View>
          <Text style={[styles.totalValue, { color: colors.text }]}>{formatISK(income)}</Text>
        </View>
        <View style={styles.total}>
          <View style={styles.totalLabel}>
            <View style={[styles.dot, { backgroundColor: colors.textSecondary }]} />
            <Text style={[styles.small, { color: colors.textSecondary }]}>Útgjöld</Text>
          </View>
          <Text style={[styles.totalValue, { color: colors.text }]}>{formatISK(expenses)}</Text>
        </View>
      </View>

      <View style={[styles.ratioTrack, { backgroundColor: colors.positiveTrack }]}>
        <View style={{ backgroundColor: overspent ? colors.negative : colors.textSecondary, height: '100%', width: `${Math.min(ratio, 1) * 100}%` }} />
      </View>
      <Text style={[styles.ratioText, { color: colors.textSecondary }]}>
        {income > 0 ? (
          <>
            <Text style={[styles.strong, { color: colors.text }]}>{Math.round(ratio * 100)}%</Text> tekna fara í skráð útgjöld.
          </>
        ) : (
          'Engar tekjur skráðar í mánuðinum.'
        )}
      </Text>
      <Text style={[styles.note, { color: colors.textSecondary }]}>Ógreiddir reikningar eru ekki dregnir frá þessari upphæð.</Text>
    </View>
  );
}

function Bills({ bills, month }: { bills: BillWithPayment[] | null; month: string }) {
  const { colors } = useAppTheme();
  const active = (bills ?? []).filter((bill) => bill.is_active);
  const unpaid = active.filter((bill) => !bill.payment).sort((a, b) => a.due_day - b.due_day);
  const total = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
  const today = new Date();
  const isCurrentMonth = month === monthKey(today);
  const shortMonth = monthLabel(month, 'short');

  return (
    <View style={[styles.bills, { backgroundColor: colors.tint, borderTopColor: colors.hairline }]}>
      <View style={styles.billsHeading}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Ógreiddir reikningar</Text>
        {unpaid.length ? (
          <View style={[styles.count, { borderColor: colors.borderStrong }]}>
            <Text style={[styles.countText, { color: colors.text }]}>{unpaid.length}</Text>
          </View>
        ) : null}
      </View>

      {bills === null ? (
        <Text style={[styles.billsEmptyText, { color: colors.textSecondary }]}>Ekki tókst að sækja reikningana.</Text>
      ) : unpaid.length ? (
        <>
          <Text style={[styles.billsTotal, { color: colors.text }]}>
            {formatISK(total)} <Text style={[styles.billsTotalSuffix, { color: colors.textSecondary }]}>alls í {monthLabel(month).split(' ')[0]}</Text>
          </Text>
          <View style={styles.billList}>
            {unpaid.slice(0, 4).map((bill, index) => {
              const overdue = isCurrentMonth && bill.due_day < today.getDate();
              return (
                <View key={bill.id} style={[styles.billRow, { borderBottomColor: index === Math.min(unpaid.length, 4) - 1 ? 'transparent' : colors.hairline }]}>
                  <View style={[styles.dueDate, { borderRightColor: colors.hairline }]}>
                    <Text style={[styles.dueDay, { color: colors.text }]}>{bill.due_day}</Text>
                    <Text style={[styles.dueMonth, { color: colors.textSecondary }]}>{shortMonth}</Text>
                  </View>
                  <View style={styles.billInfo}>
                    <Text style={[styles.billName, { color: colors.text }]}>{bill.name}</Text>
                    <Text style={[styles.billStatus, { color: overdue ? colors.negative : colors.textSecondary }]}>{overdue ? 'Gjalddagi liðinn' : 'Ógreitt'}</Text>
                    <Text style={[styles.billAmount, { color: colors.text }]}>{formatISK(bill.amount)}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </>
      ) : (
        <View style={styles.billsEmpty}>
          <Text style={[styles.billsEmptyTitle, { color: colors.text }]}>{active.length ? 'Allt greitt í mánuðinum.' : 'Engir reikningar skráðir.'}</Text>
          <Text style={[styles.billsEmptyText, { color: colors.textSecondary }]}>
            {active.length ? 'Allir skráðir reikningar mánaðarins eru greiddir.' : 'Bættu við reikningum til að fylgjast með gjalddögum.'}
          </Text>
        </View>
      )}

      <View style={styles.billsFooter}>
        <Text style={[styles.billsCount, { color: colors.textSecondary }]}>
          {active.length ? `${active.length - unpaid.length} af ${active.length} greiddir` : ''}
        </Text>
        <Pressable accessibilityRole="link" onPress={() => router.navigate('/bills')} style={({ pressed }) => [styles.textLink, pressed && styles.pressed]}>
          <Text style={[styles.textLinkLabel, { color: colors.primary }]}>Opna reikninga</Text>
          <ArrowRightIcon color={colors.primary} size={15} />
        </Pressable>
      </View>
    </View>
  );
}

function Categories({ items }: { items: { name: string; amount: number }[] }) {
  const { colors } = useAppTheme();
  const maximum = Math.max(1, ...items.map((item) => item.amount));
  return (
    <View style={styles.categories}>
      {items.map((item, index) => (
        <View key={item.name} style={styles.category}>
          <Text style={[styles.rank, { color: colors.textMuted }]}>{String(index + 1).padStart(2, '0')}</Text>
          <View style={styles.categoryContent}>
            <View style={styles.categoryRow}>
              <Text style={[styles.categoryName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.categoryAmount, { color: colors.text }]}>{formatISK(item.amount)}</Text>
            </View>
            <View style={[styles.categoryTrack, { backgroundColor: colors.track }]}>
              <View style={{ backgroundColor: colors.textSecondary, height: '100%', width: `${(item.amount / maximum) * 100}%` }} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.85 },
  overview: { borderRadius: Radius.panel, borderWidth: 1, overflow: 'hidden' },
  position: { paddingHorizontal: 18, paddingVertical: 20 },
  positionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  positionTitle: { fontSize: 13, fontWeight: '500' },
  iconLink: { alignItems: 'center', height: 44, justifyContent: 'center', marginRight: -12, width: 44 },
  positionValue: { fontSize: 35, fontVariant: ['tabular-nums'], fontWeight: '500', letterSpacing: -1.9, lineHeight: 42, marginTop: 6 },
  positionDescription: { fontSize: 13, lineHeight: 21, marginTop: 10 },
  totals: { borderTopWidth: 1, flexDirection: 'row', gap: 14, marginBottom: 23, marginTop: 22, paddingTop: 20 },
  total: { flex: 1, minWidth: 0 },
  totalLabel: { alignItems: 'center', flexDirection: 'row', gap: 7 },
  dot: { borderRadius: 3, height: 6, width: 6 },
  small: { fontSize: 13 },
  totalValue: { fontSize: 18, fontVariant: ['tabular-nums'], fontWeight: '500', letterSpacing: -0.5, marginTop: 7 },
  ratioTrack: { borderRadius: 2, height: 4, overflow: 'hidden' },
  ratioText: { fontSize: 12, lineHeight: 18, marginTop: 8 },
  strong: { fontWeight: '600' },
  note: { fontSize: 11, lineHeight: 16, marginTop: 14 },
  bills: { borderTopWidth: 1, paddingHorizontal: 18, paddingVertical: 22 },
  billsHeading: { alignItems: 'center', flexDirection: 'row', gap: 16, justifyContent: 'space-between' },
  sectionTitle: { fontSize: 16, fontWeight: '600', letterSpacing: -0.3 },
  count: { alignItems: 'center', borderRadius: 5, borderWidth: 1, height: 23, justifyContent: 'center', minWidth: 23, paddingHorizontal: 5 },
  countText: { fontSize: 12 },
  billsTotal: { fontSize: 16, fontVariant: ['tabular-nums'], fontWeight: '500', letterSpacing: -0.4, marginTop: 9 },
  billsTotalSuffix: { fontSize: 12, fontWeight: '400', letterSpacing: 0 },
  billList: { marginTop: 12 },
  billRow: { borderBottomWidth: 1, flexDirection: 'row', gap: 12, paddingVertical: 13 },
  dueDate: { alignItems: 'center', borderRightWidth: 1, justifyContent: 'center', paddingRight: 10, width: 40 },
  dueDay: { fontSize: 19, fontWeight: '500', letterSpacing: -0.8, lineHeight: 21 },
  dueMonth: { fontSize: 11, marginTop: 3 },
  billInfo: { flex: 1, minWidth: 0 },
  billName: { fontSize: 13, fontWeight: '500', lineHeight: 19 },
  billStatus: { fontSize: 11, marginTop: 3 },
  billAmount: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '600', marginTop: 3 },
  billsEmpty: { gap: 10, paddingVertical: 25 },
  billsEmptyTitle: { fontSize: 14, fontWeight: '500' },
  billsEmptyText: { fontSize: 13, lineHeight: 22 },
  billsFooter: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', paddingTop: 16 },
  billsCount: { fontSize: 11 },
  textLink: { alignItems: 'center', flexDirection: 'row', gap: 7, minHeight: 30 },
  textLinkLabel: { fontSize: 13, fontWeight: '500' },
  section: { gap: 14 },
  ruled: { borderTopWidth: 1, paddingTop: 28 },
  list: { marginTop: -6 },
  categories: { gap: 18, marginTop: 3 },
  category: { alignItems: 'flex-start', flexDirection: 'row', gap: 12 },
  rank: { fontSize: 11, paddingTop: 3 },
  categoryContent: { flex: 1, minWidth: 0 },
  categoryRow: { flexDirection: 'row', gap: 10, justifyContent: 'space-between' },
  categoryName: { flex: 1, fontSize: 13, lineHeight: 20 },
  categoryAmount: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '500', lineHeight: 20 },
  categoryTrack: { height: 3, marginTop: 9, overflow: 'hidden' },
  savingsTotal: { fontSize: 29, fontVariant: ['tabular-nums'], fontWeight: '500', letterSpacing: -1.2, lineHeight: 36 },
  muted: { fontSize: 13, lineHeight: 21, marginTop: 6 },
  bucket: { alignItems: 'center', borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  firstBucket: { marginTop: 4 },
  bucketLabel: { fontSize: 13 },
  bucketValue: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '600' },
});
