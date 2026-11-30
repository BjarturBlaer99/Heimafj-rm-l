import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthAlternative, AuthHeading, AuthLink } from '@/components/auth-heading';
import { FadeInView } from '@/components/fade-in-view';
import { AppButton } from '@/components/ui/app-button';
import { AuthField } from '@/components/ui/auth-field';
import { useAppTheme } from '@/hooks/use-app-theme';
import { authErrorMessage } from '@/lib/auth-errors';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/auth-provider';

export default function SignInScreen() {
  const { colors } = useAppTheme();
  const { configurationError, sessionError } = useAuth();
  const passwordRef = useRef<TextInputInstance>(null);
  const submitting = useRef(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function signIn() {
    if (submitting.current || configurationError || !email.trim() || !password) return;
    submitting.current = true;
    setLoading(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(), password,
      });
      if (error) throw error;
    } catch (error) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={12}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <FadeInView style={styles.form}>
            <AuthHeading title="Velkomin aftur" description="Skráðu þig inn til að skoða fjármálin þín." />

            {configurationError || errorMessage || sessionError ? (
              <View style={[styles.notice, { backgroundColor: colors.negativeSoft }]}>
                <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.noticeText, { color: colors.negative }]}>{configurationError || errorMessage || sessionError}</Text>
              </View>
            ) : null}

            <View style={styles.fields}>
              <AuthField
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                editable={!loading}
                inputMode="email"
                label="Netfang"
                onChangeText={setEmail}
                onSubmitEditing={() => passwordRef.current?.focus()}
                placeholder="nafn@netfang.is"
                returnKeyType="next"
                value={email}
              />
              <AuthField
                ref={passwordRef}
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
                label="Lykilorð"
                onChangeText={setPassword}
                onSubmitEditing={signIn}
                placeholder="Lykilorðið þitt"
                returnKeyType="go"
                secureTextEntry
                value={password}
              />
              <View style={styles.forgot}>
                <AuthLink align="end" disabled={loading} label="Gleymt lykilorð?" onPress={() => router.push('/forgot-password')} />
              </View>
            </View>

            <AppButton
              disabled={Boolean(configurationError) || !email.trim() || !password}
              label="Innskráning"
              loading={loading}
              onPress={signIn}
            />

            <AuthAlternative disabled={loading} prompt="Ekki með aðgang?" label="Stofna aðgang" onPress={() => router.push('/sign-up')} />
          </FadeInView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 32,
  },
  form: {
    alignSelf: 'center',
    gap: 28,
    maxWidth: 440,
    width: '100%',
  },
  notice: { borderRadius: 8, padding: 13 },
  noticeText: { fontSize: 13, fontWeight: '500', lineHeight: 19 },
  fields: { gap: 22 },
  forgot: { marginTop: -14 },
});
