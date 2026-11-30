import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthAlternative, AuthHeading, AuthLink } from '@/components/auth-heading';
import { FadeInView } from '@/components/fade-in-view';
import { AppButton } from '@/components/ui/app-button';
import { AuthField } from '@/components/ui/auth-field';
import { useAppTheme } from '@/hooks/use-app-theme';
import { authErrorMessage } from '@/lib/auth-errors';
import { authRedirectUrl } from '@/lib/auth-links';
import { isStrongPassword, PASSWORD_REQUIREMENTS } from '@/lib/auth-password';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';
import { openPublicLink } from '@/lib/public-links';

export default function SignUpScreen() {
  const { colors } = useAppTheme();
  const { configurationError } = useAuth();
  const submitting = useRef(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const valid = fullName.trim().length >= 2 && email.trim() && isStrongPassword(password) && password === confirmation;

  async function signUp() {
    if (!valid || configurationError || submitting.current || confirmationSent) return;
    submitting.current = true;
    setLoading(true);
    setErrorMessage(null);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(), password,
        options: { data: { full_name: fullName.trim() }, emailRedirectTo: authRedirectUrl('auth-callback') },
      });
      if (error) throw error;
      if (!data.session) {
        setConfirmationSent(true);
      }
    } catch (error) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <FadeInView style={styles.form}>
            <AuthHeading title="Stofna aðgang" description="Sláðu inn nafnið þitt og netfang og veldu lykilorð." />
            {configurationError || errorMessage ? (
              <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.validation, { color: colors.negative }]}>{configurationError || errorMessage}</Text>
            ) : null}
            {confirmationSent ? (
              <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.subtitle, { color: colors.positive }]}>
                Athugaðu tölvupóstinn þinn. Opnaðu staðfestingarhlekkinn í þessum síma til að fara aftur í appið.
              </Text>
            ) : null}
            <View style={styles.fields}>
              <AuthField autoComplete="name" editable={!loading} label="Nafn" maxLength={80} onChangeText={setFullName} placeholder="Fullt nafn" value={fullName} />
              <AuthField
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                editable={!loading}
                maxLength={120}
                inputMode="email"
                label="Netfang"
                onChangeText={setEmail}
                placeholder="nafn@netfang.is"
                value={email}
              />
              <AuthField
                autoComplete="new-password"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
                maxLength={100}
                label="Lykilorð"
                onChangeText={setPassword}
                placeholder="Að minnsta kosti 10 stafir"
                secureTextEntry
                value={password}
              />
              <Text style={[styles.validation, { color: colors.textSecondary }]}>{PASSWORD_REQUIREMENTS}</Text>
              <AuthField
                autoComplete="new-password"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
                maxLength={100}
                label="Staðfesta lykilorð"
                onChangeText={setConfirmation}
                onSubmitEditing={signUp}
                placeholder="Sláðu lykilorðið aftur inn"
                secureTextEntry
                returnKeyType="go"
                value={confirmation}
              />
              {confirmation && password !== confirmation ? (
                <Text style={[styles.validation, { color: colors.negative }]}>Lykilorðin passa ekki saman.</Text>
              ) : null}
            </View>
            <AppButton disabled={!valid || Boolean(configurationError) || confirmationSent} label="Stofna aðgang" loading={loading} onPress={signUp} />
            <AuthLink label="Hvernig farið er með gögnin: persónuverndarstefna" onPress={() => { void openPublicLink('privacy').catch((error) => setErrorMessage(error.message)); }} />
            <AuthAlternative disabled={loading} prompt="Þegar með aðgang?" label="Innskráning" onPress={() => router.replace('/sign-in')} />
          </FadeInView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 22, paddingVertical: 28 },
  form: { alignSelf: 'center', gap: 24, maxWidth: 440, width: '100%' },
  subtitle: { fontSize: 14, lineHeight: 22 },
  fields: { gap: 20 },
  validation: { fontSize: 12, lineHeight: 20, marginTop: -8 },
});
