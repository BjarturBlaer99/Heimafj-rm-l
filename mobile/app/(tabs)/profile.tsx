import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AccountTools } from '@/components/account-tools';
import { useFeedback } from '@/providers/feedback-provider';
import { FadeInView } from '@/components/fade-in-view';
import { Screen } from '@/components/screen';
import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { FormField, FormSheet, InlineNotice } from '@/components/ui/finance-form';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { ErrorState, LoadingState } from '@/components/ui/state-view';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useFormAction } from '@/hooks/use-form-action';
import { useRefreshableData } from '@/hooks/use-refreshable-data';
import { authErrorMessage } from '@/lib/auth-errors';
import { saveProfile } from '@/lib/finance-actions';
import { fetchProfile } from '@/lib/finance-data';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';

/* The website's Stillingar page: one card per section with a section heading. */
export default function ProfileScreen() {
  const { colors, colorScheme } = useAppTheme();
  const { user } = useAuth();
  const userId = user!.id;
  const loadProfile = useCallback(() => fetchProfile(userId), [userId]);
  const { data, error, loading, refresh, refreshing, retry } = useRefreshableData(loadProfile);
  const fullName = data?.full_name?.trim() || 'Notandi';
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const action = useFormAction();
  const notify = useFeedback();

  async function save() {
    if (await action.run(async () => { await saveProfile(userId, name.trim()); })) {
      setEditing(false);
      notify('Nafnið þitt var uppfært.');
    }
  }

  async function signOut() {
    await action.run(async () => {
      const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
      if (signOutError) throw new Error(authErrorMessage(signOutError));
    });
  }

  return (
    <Screen title="Stillingar" onRefresh={refresh} refreshing={refreshing}>
      <PageHeader title="Stillingar" description="Prófíll, útlit og gögn." divider />

      {error ? <AppCard><ErrorState message={error} onRetry={retry} /></AppCard> : null}
      {loading && !data ? <AppCard><LoadingState /></AppCard> : null}

      <FadeInView>
        <AppCard style={styles.card}>
          <SectionHeader title="Prófíll" subtitle="Nafnið birtist í yfirlitinu þínu." />
          <View style={styles.profile}>
            <View style={[styles.avatar, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
              <Text style={[styles.avatarText, { color: colors.textSecondary }]}>{fullName[0].toUpperCase()}</Text>
            </View>
            <View style={styles.profileCopy}>
              <Text style={[styles.name, { color: colors.text }]}>{fullName}</Text>
              <Text numberOfLines={1} style={[styles.email, { color: colors.textSecondary }]}>{user?.email}</Text>
            </View>
          </View>
          <AppButton label="Breyta nafni" variant="secondary" disabled={loading || !data} onPress={() => { action.clearError(); setName(data?.full_name ?? ''); setEditing(true); }} />
        </AppCard>
      </FadeInView>

      <FadeInView delay={60}>
        <AppCard style={styles.card}>
          <SectionHeader title="Útlit og gjaldmiðill" />
          <SettingRow label="Útlit" value={colorScheme === 'dark' ? 'Dökkt (fylgir símanum)' : 'Ljóst (fylgir símanum)'} />
          <SettingRow label="Gjaldmiðill" value="Allar upphæðir eru í krónum" last />
        </AppCard>
      </FadeInView>

      <FadeInView delay={100}>
        <AppCard style={styles.card}>
          <SectionHeader title="Lykilorð og útskráning" subtitle="Þú þarft að skrá þig inn aftur næst." />
          <AppButton label="Skrá út" onPress={() => { action.clearError(); setConfirmSignOut(true); }} variant="secondary" />
        </AppCard>
      </FadeInView>

      <FadeInView delay={140}>
        <AccountTools />
      </FadeInView>

      <Text style={[styles.version, { color: colors.textMuted }]}>Mín fjármál · iPhone 1.0.0</Text>

      <FormSheet visible={editing} title="Breyta nafni" subtitle="Nafnið birtist í yfirlitinu þínu." onClose={() => setEditing(false)} busy={action.busy}>
        <FormField label="Fullt nafn" value={name} onChangeText={setName} textContentType="name" autoComplete="name" maxLength={100} editable={!action.busy} />
        {action.error ? <InlineNotice message={action.error} /> : null}
        <AppButton label="Vista nafn" loading={action.busy} onPress={() => void save()} />
      </FormSheet>
      <FormSheet visible={confirmSignOut} title="Skrá út?" subtitle="Þú þarft að skrá þig inn aftur til að sjá fjármálin á þessu tæki." onClose={() => setConfirmSignOut(false)} busy={action.busy}>
        {action.error ? <InlineNotice message={action.error} /> : null}
        <AppButton label="Já, skrá út" variant="danger" loading={action.busy} onPress={() => void signOut()} />
        <AppButton label="Hætta við" variant="secondary" disabled={action.busy} onPress={() => setConfirmSignOut(false)} />
      </FormSheet>
    </Screen>
  );
}

function SettingRow({ label, last = false, value }: { label: string; value: string; last?: boolean }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.settingRow, { borderBottomColor: last ? 'transparent' : colors.border }]}>
      <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
      <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 16 },
  profile: { alignItems: 'center', flexDirection: 'row', gap: 14 },
  avatar: { alignItems: 'center', borderRadius: 22, borderWidth: 1, height: 44, justifyContent: 'center', width: 44 },
  avatarText: { fontSize: 15, fontWeight: '600' },
  profileCopy: { flex: 1, gap: 2, minWidth: 0 },
  name: { fontSize: 14, fontWeight: '500' },
  email: { fontSize: 13 },
  settingRow: { borderBottomWidth: 1, gap: 3, paddingBottom: 12 },
  settingLabel: { fontSize: 13, fontWeight: '500' },
  settingValue: { fontSize: 13, lineHeight: 20 },
  version: { fontSize: 11, textAlign: 'center' },
});
