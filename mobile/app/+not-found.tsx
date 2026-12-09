import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/brand-mark';
import { AppButton } from '@/components/ui/app-button';
import { Fonts } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useAuth } from '@/providers/auth-provider';

/* Replaces Expo Router's English "Unmatched Route" developer screen with the
 * same message as the website's app/not-found.tsx. Signed-in users go back to
 * the overview; everyone else goes to sign-in (the auth group has no index). */
export default function NotFoundScreen() {
  const { colors } = useAppTheme();
  const { session } = useAuth();
  const signedIn = Boolean(session);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <BrandMark size={32} />
        <View>
          <Text style={[styles.code, { color: colors.textSecondary }]}>404</Text>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Síðan fannst ekki</Text>
          <Text style={[styles.body, { color: colors.textSecondary }]}>Slóðin gæti verið röng eða síðan verið fjarlægð.</Text>
        </View>
        <AppButton
          label={signedIn ? 'Fara á yfirlit' : 'Fara í innskráningu'}
          onPress={() => router.replace(signedIn ? '/(tabs)' : '/sign-in')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { alignSelf: 'center', flex: 1, gap: 32, justifyContent: 'center', maxWidth: 440, padding: 24, width: '100%' },
  code: { fontSize: 12, fontWeight: '600', letterSpacing: 1.4 },
  title: { fontFamily: Fonts?.serif, fontSize: 34, fontWeight: '400', letterSpacing: -1.2, lineHeight: 39, marginTop: 10 },
  body: { fontSize: 14, lineHeight: 24, marginTop: 14 },
});
