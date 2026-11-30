import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { FormField, FormSheet, InlineNotice } from '@/components/ui/finance-form';
import { SectionHeader } from '@/components/ui/section-header';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useFormAction } from '@/hooks/use-form-action';
import { deletionRequestedAt, exportAccountData, setDeletionRequest } from '@/lib/account-data';
import { authErrorMessage } from '@/lib/auth-errors';
import { authRedirectUrl } from '@/lib/auth-links';
import { openPublicLink } from '@/lib/public-links';
import { shareAccountExport } from '@/lib/share-export';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';
import { useFeedback } from '@/providers/feedback-provider';

/* The website's "Gögn og aðstoð" settings section (components/account-data-controls.tsx). */
export function AccountTools() {
  const { user } = useAuth();
  const { colors } = useAppTheme();
  const action = useFormAction();
  const notify = useFeedback();
  const [deleting, setDeleting] = useState(false);
  const [confirmation, setConfirmation] = useState('');
  const requestedAt = deletionRequestedAt(user?.user_metadata?.account_deletion_request);
  return <View style={styles.cards}>
    <AppCard style={styles.card}>
      <SectionHeader title="Sækja gögnin mín" subtitle="JSON-skrá með færslum, flokkum, áætlunum, reikningum, sparnaði og aðgangsupplýsingum." />
      {action.error && !deleting ? <InlineNotice message={action.error} /> : null}
      {action.busy && !deleting ? <ActivityIndicator accessibilityLabel="Vinn úr beiðni" color={colors.primary} /> : null}
      <AppButton label="Sækja gögnin mín" variant="secondary" disabled={action.busy} onPress={() => void action.run(async () => { const data = await exportAccountData(user!.id); await shareAccountExport(data); })} />
    </AppCard>

    <AppCard style={styles.card}>
      <SectionHeader title="Leiðbeiningar og aðstoð" subtitle="Innflutningur, flokkun og reikningar." />
      <AppButton label="Leiðbeiningar" variant="secondary" disabled={action.busy} onPress={() => void action.run(() => openPublicLink('help'))} />
      <AppButton label="Persónuvernd" variant="secondary" disabled={action.busy} onPress={() => void action.run(() => openPublicLink('privacy'))} />
      <AppButton label="Hafa samband" variant="secondary" disabled={action.busy} onPress={() => void action.run(() => openPublicLink('support'))} />
      <AppButton label="Endurstilla lykilorð" variant="secondary" disabled={action.busy} onPress={() => void action.run(async () => {
        if (!user?.email) throw new Error('Netfang aðgangsins fannst ekki.');
        const { error } = await supabase.auth.resetPasswordForEmail(user.email, { redirectTo: authRedirectUrl('reset-password') });
        if (error) throw new Error(authErrorMessage(error));
        notify('Endurstillingarpóstur var sendur. Opnaðu nýjasta tengilinn á þessum síma.');
      })} />
    </AppCard>

    <AppCard style={styles.card}>
      <SectionHeader title="Eyða aðgangi" subtitle="Öll gögnin þín hverfa úr kerfinu. Sæktu afrit fyrst." />
      {requestedAt ? <>
        <Text style={[styles.body, { color: colors.textSecondary }]}>Beiðni skráð {new Date(requestedAt).toLocaleDateString('is-IS')}. Bíður afgreiðslu. Þangað til geturðu hætt við hér.</Text>
        <AppButton label="Afturkalla eyðingarbeiðni" variant="secondary" disabled={action.busy} onPress={async () => { if (await action.run(() => setDeletionRequest(user!.id, null))) notify('Eyðingarbeiðnin var afturkölluð.'); }} />
      </> : <>
        <Text style={[styles.body, { color: colors.textSecondary }]}>Stjórnandi afgreiðir beiðnina. Þangað til geturðu hætt við hér.</Text>
        <AppButton label="Óska eftir eyðingu aðgangs" variant="secondary" disabled={action.busy} onPress={() => { action.clearError(); setConfirmation(''); setDeleting(true); }} />
      </>}
    </AppCard>

    <FormSheet visible={deleting} title="Eyða aðgangi" subtitle="Gögnunum er ekki eytt strax. Þú getur hætt við meðan beiðnin bíður." onClose={() => setDeleting(false)} busy={action.busy}>
      <FormField label="Skrifaðu EYÐA til að staðfesta" value={confirmation} onChangeText={setConfirmation} autoCapitalize="characters" autoCorrect={false} editable={!action.busy} />
      {action.error ? <InlineNotice message={action.error} /> : null}
      <AppButton label="Skrá eyðingarbeiðni" variant="danger" loading={action.busy} onPress={async () => { if (await action.run(() => setDeletionRequest(user!.id, confirmation))) { setDeleting(false); notify('Eyðingarbeiðnin var skráð. Aðganginum hefur ekki verið eytt enn.'); } }} />
    </FormSheet>
  </View>;
}

const styles = StyleSheet.create({
  cards: { gap: 24 },
  card: { gap: 12 },
  body: { fontSize: 13, lineHeight: 20 },
});
