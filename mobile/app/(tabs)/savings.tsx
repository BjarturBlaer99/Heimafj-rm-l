import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FadeInView } from '@/components/fade-in-view';
import { Screen } from '@/components/screen';
import { EditableSavingsBucket, savingsBucketDefaults, SavingsBucketEditor, SavingsGoalEditor } from '@/components/savings-manager';
import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { InlineNotice } from '@/components/ui/finance-form';
import { HeaderAction } from '@/components/ui/header-action';
import { CaretRightIcon } from '@/components/ui/icons';
import { MetricRow } from '@/components/ui/metric-card';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-view';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useRefreshableData } from '@/hooks/use-refreshable-data';
import { fetchSavings } from '@/lib/finance-data';
import { formatDate, formatISK } from '@/lib/format';
import { useAuth } from '@/providers/auth-provider';
import { SavingsPreferencesEditor } from '@/components/savings-preferences-editor';
import { defaultSavingsPreferences, savingsTotal } from '@/lib/savings-preferences';

export default function SavingsScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const userId = user!.id;
  const loadSavings = useCallback(() => fetchSavings(userId), [userId]);
  const { data, error, loading, refresh, refreshing, retry } = useRefreshableData(loadSavings);
  const [editingBucket, setEditingBucket] = useState<EditableSavingsBucket | null>(null);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [editingPreferences, setEditingPreferences] = useState(false);
  const preferences = data?.preferences ?? defaultSavingsPreferences();
  const total = savingsTotal(data?.buckets ?? []);
  const housing = savingsTotal(data?.buckets ?? [], preferences.housing);
  const goalBalance = savingsTotal(data?.buckets ?? [], preferences.goal);
  const editingGoal = data?.goals.find((goal) => goal.id === editingGoalId) ?? null;
  const buckets = preferences.order.map((type) => ({ ...savingsBucketDefaults.find((item) => item.bucket_type === type)!, amount: 0, ...data?.buckets.find((bucket) => bucket.bucket_type === type) }));

  return (
    <>
      <Screen title="Sparnaður" onRefresh={refresh} refreshing={refreshing}>
        <PageHeader
          title="Sparnaður"
          description="Sparnaðurinn og hvað vantar upp á markmiðið."
          divider
          action={<HeaderAction label="Nýtt markmið" onPress={() => setEditingGoalId('new')} />}
        />
        {error && data ? <InlineNotice message={error} /> : null}
        {loading && !data ? <AppCard><LoadingState /></AppCard> : error && !data ? <AppCard><ErrorState message={error} onRetry={retry} /></AppCard> : data ? (
          <>
            <FadeInView>
              <MetricRow label="Heildarsparnaður" value={formatISK(total)} detail={`${data.buckets.length} sparnaðarflokkar`} />
              <MetricRow label="Húsnæðissparnaður" value={formatISK(housing)} detail={buckets.filter((bucket) => preferences.housing.includes(bucket.bucket_type)).map((bucket) => bucket.label).join(' og ') || 'Engir flokkar valdir'} />
              <MetricRow label="Annar sparnaður" value={formatISK(total - housing)} detail="Sparnaður utan húsnæðisflokkanna" />
            </FadeInView>
            <FadeInView delay={70} style={styles.section}>
              <SectionHeader title="Sparnaðarflokkar" subtitle="Veldu flokk til að skrá framlag eða leiðrétta stöðuna." actionLabel="Skipting" onAction={() => setEditingPreferences(true)} />
              <View>
                {buckets.map((bucket, index) => (
                  <Pressable
                    key={bucket.bucket_type}
                    accessibilityRole="button"
                    accessibilityLabel={`${bucket.label}, ${formatISK(bucket.amount)}. Uppfæra stöðu.`}
                    onPress={() => setEditingBucket(bucket)}
                    style={({ pressed }) => [styles.bucketRow, { borderTopColor: colors.hairline }, index === 0 && styles.firstRow, pressed && { backgroundColor: colors.track }]}>
                    <Text style={[styles.bucketLabel, { color: colors.text }]}>{bucket.label}</Text>
                    <Text style={[styles.bucketValue, { color: colors.text }]}>{formatISK(bucket.amount)}</Text>
                    <CaretRightIcon color={colors.textMuted} size={14} />
                  </Pressable>
                ))}
              </View>
            </FadeInView>
            <FadeInView delay={140} style={[styles.section, styles.ruled, { borderTopColor: colors.hairline }]}>
              <SectionHeader title="Sparnaðarmarkmið" subtitle={`Viðmið: ${formatISK(goalBalance)} í völdum flokkum.`} />
              {data.goals.length ? (
                <View style={styles.goalList}>
                  {data.goals.map((goal) => {
                    const reached = goal.target_amount > 0 && goalBalance >= goal.target_amount;
                    const percent = goal.target_amount > 0 ? Math.floor(goalBalance / goal.target_amount * 100) : 0;
                    const progress = Math.min(100, Math.max(0, percent));
                    return (
                      <Pressable key={goal.id} accessibilityRole="button" onPress={() => setEditingGoalId(goal.id)} accessibilityLabel={`${goal.title}, ${formatISK(goalBalance)} af ${formatISK(goal.target_amount)}. Opna markmið.`} style={({ pressed }) => [styles.goal, pressed && styles.pressed]}>
                        <View style={styles.goalHeader}>
                          <Text style={[styles.goalTitle, { color: colors.text }]}>{goal.title}</Text>
                          <Text style={[styles.goalPercent, { color: colors.positive }]}>{reached ? 'Náð' : `${percent}%`}</Text>
                        </View>
                        <View style={[styles.track, { backgroundColor: colors.positiveTrack }]}>
                          <View style={[styles.progress, { backgroundColor: colors.positive, width: `${progress}%` }]} />
                        </View>
                        <Text style={[styles.goalMeta, { color: colors.textSecondary }]}>
                          {formatISK(goalBalance)} af {formatISK(goal.target_amount)}{goal.target_date ? ` · ${formatDate(goal.target_date)} ${goal.target_date.slice(0, 4)}` : ''}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ) : <EmptyState label="Settu þér fyrsta markmiðið og fylgstu með stöðunni hér." />}
              <AppButton label="Nýtt sparnaðarmarkmið" variant="secondary" onPress={() => setEditingGoalId('new')} />
            </FadeInView>
          </>
        ) : null}
      </Screen>
      {editingBucket ? <SavingsBucketEditor key={editingBucket.bucket_type} userId={userId} bucket={editingBucket} onClose={() => setEditingBucket(null)} onSaved={() => { setEditingBucket(null); void refresh(); }} /> : null}
      {editingGoalId && (editingGoalId === 'new' || editingGoal) ? <SavingsGoalEditor key={editingGoalId} userId={userId} goal={editingGoal} currentAmount={goalBalance} onClose={() => setEditingGoalId(null)} onChanged={() => { void refresh(); }} /> : null}
      {editingPreferences && data ? <SavingsPreferencesEditor userId={userId} preferences={data.preferences} buckets={buckets} onClose={() => setEditingPreferences(false)} /> : null}
    </>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  section: { gap: 12 },
  ruled: { borderTopWidth: 1, paddingTop: 28 },
  bucketRow: { alignItems: 'center', borderTopWidth: 1, flexDirection: 'row', gap: 12, paddingVertical: 13 },
  firstRow: { borderTopWidth: 0 },
  bucketLabel: { flex: 1, fontSize: 13, lineHeight: 20 },
  bucketValue: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '600' },
  goalList: { gap: 24 },
  goal: { gap: 10 },
  goalHeader: { alignItems: 'flex-start', flexDirection: 'row', gap: 14, justifyContent: 'space-between' },
  goalTitle: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 20 },
  goalPercent: { fontSize: 12, lineHeight: 20 },
  track: { borderRadius: 3, height: 5, overflow: 'hidden' },
  progress: { height: '100%' },
  goalMeta: { fontSize: 12, lineHeight: 18 },
});
