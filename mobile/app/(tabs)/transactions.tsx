import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '@/components/top-bar';
import { TransactionEditor } from '@/components/transaction-editor';
import { TransactionRow } from '@/components/transaction-row';
import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { FormField, InlineNotice, MonthPicker, SegmentedControl } from '@/components/ui/finance-form';
import { HeaderAction } from '@/components/ui/header-action';
import { MetricRow } from '@/components/ui/metric-card';
import { PageHeader } from '@/components/ui/page-header';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-view';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useRefreshableData } from '@/hooks/use-refreshable-data';
import { fetchTransactionMonth, selectTransactionPage } from '@/lib/finance-data';
import { formatISK, monthKey } from '@/lib/format';
import { useAuth } from '@/providers/auth-provider';
import type { Transaction, TransactionType } from '@/types/finance';

type Filter = 'all' | TransactionType;

export default function TransactionsScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const userId = user!.id;
  const params = useLocalSearchParams<{ new?: string }>();
  const [filter, setFilter] = useState<Filter>('all');
  const [month, setMonth] = useState(monthKey);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(50);
  const [editor, setEditor] = useState<Transaction | 'new' | null>(null);
  useEffect(() => { const timer = setTimeout(() => { setQuery(search.trim()); setLimit(50); }, 300); return () => clearTimeout(timer); }, [search]);
  // The dashboard's "Ný færsla" button links here with ?new=1 to open the editor.
  const openedFromDashboard = params.new === '1';
  const currentEditor = editor ?? (openedFromDashboard ? 'new' : null);
  const closeEditor = () => { setEditor(null); if (openedFromDashboard) router.setParams({ new: undefined }); };
  const loadTransactions = useCallback(() => fetchTransactionMonth(userId, month), [userId, month]);
  const { data: rows, error, loading, refresh, refreshing, retry } = useRefreshableData(loadTransactions);
  const data = useMemo(() => rows ? selectTransactionPage(rows, { type: filter, search: query, limit }) : null, [rows, filter, query, limit]);
  const items = data?.items ?? [];

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <TopBar title="Færslur" />
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={items}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl colors={[colors.primary]} onRefresh={refresh} refreshing={refreshing} tintColor={colors.primary} />}
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Breyta færslu: ${item.note || item.categories?.name || 'Óflokkað'}, ${formatISK(item.amount)}`}
            onPress={() => setEditor(item)}
            style={({ pressed }) => pressed && { backgroundColor: colors.track }}>
            <TransactionRow transaction={item} last={index === items.length - 1} />
          </Pressable>
        )}
        ListHeaderComponent={
          <View style={styles.headerContent}>
            <PageHeader
              title="Færslur"
              description="Allar tekjur og útgjöld."
              divider
              action={<HeaderAction label="Ný færsla" onPress={() => setEditor('new')} />}
            />
            <MonthPicker value={month} onChange={(next) => { setMonth(next); setLimit(50); }} />
            <View>
              <MetricRow label="Tekjur mánaðarins" value={data ? formatISK(data.income) : '—'} color={colors.positive} />
              <MetricRow label="Útgjöld mánaðarins" value={data ? formatISK(data.expenses) : '—'} color={colors.text} />
            </View>
            <FormField label="Leita í færslum" placeholder="Lýsing eða flokkur" value={search} onChangeText={setSearch} clearButtonMode="while-editing" autoCorrect={false} returnKeyType="search" />
            <SegmentedControl
              value={filter}
              onChange={(next) => { setFilter(next as Filter); setLimit(50); }}
              options={[{ value: 'all', label: 'Allar' }, { value: 'income', label: 'Tekjur' }, { value: 'expense', label: 'Útgjöld' }]}
            />
            {error && data ? <InlineNotice message={`${error} Dragðu niður til að reyna aftur.`} /> : null}
            {items.length ? <Text style={[styles.caption, { color: colors.textSecondary }]}>Færslur: {items.length} · Ýttu á færslu til að breyta</Text> : null}
          </View>
        }
        ListEmptyComponent={loading ? <AppCard><LoadingState /></AppCard> : error ? <AppCard><ErrorState message={error} onRetry={retry} /></AppCard> : <EmptyState label={query ? 'Engar færslur fundust. Prófaðu annað leitarorð.' : 'Engar færslur passa við valinn mánuð og tegund.'} />}
        ListFooterComponent={data?.hasMore ? <View style={styles.loadMore}><AppButton label="Sýna fleiri færslur" variant="secondary" loading={loading} onPress={() => setLimit((value) => value + 50)} /></View> : undefined}
        showsVerticalScrollIndicator={false}
      />
      {currentEditor ? <TransactionEditor transaction={currentEditor === 'new' ? undefined : currentEditor} userId={userId} onClose={closeEditor} onSaved={(_message, savedMonth) => { closeEditor(); if (savedMonth) { setMonth(savedMonth); setFilter('all'); setSearch(''); setQuery(''); setLimit(50); } }} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { alignSelf: 'center', maxWidth: 720, paddingBottom: 32, paddingHorizontal: 16, paddingTop: 20, width: '100%' },
  headerContent: { gap: 20, marginBottom: 8 },
  caption: { fontSize: 12, lineHeight: 18 },
  loadMore: { marginTop: 18 },
});
