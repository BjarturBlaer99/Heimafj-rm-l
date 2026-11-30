import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '@/components/brand-mark';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useAuth } from '@/providers/auth-provider';

/* Website WorkspaceTopbar on phones: brand mark, current page name and the
 * round account initial that opens settings, above a hairline. */
export function TopBar({ title }: { title: string }) {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const initial = (user?.email?.trim().charAt(0) || 'M').toUpperCase();

  return (
    <View style={[styles.bar, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
      <View style={styles.left}>
        <Pressable accessibilityRole="link" accessibilityLabel="Fara á yfirlit" hitSlop={6} onPress={() => router.navigate('/')}>
          <BrandMark compact />
        </Pressable>
        <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>{title}</Text>
      </View>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel="Stillingar"
        onPress={() => router.navigate('/profile')}
        style={({ pressed }) => [
          styles.avatar,
          { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
          pressed && { borderColor: colors.primary },
        ]}>
        <Text style={[styles.avatarText, { color: colors.textSecondary }]}>{initial}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
    minHeight: 64,
    paddingHorizontal: 16,
  },
  left: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    minWidth: 0,
  },
  title: {
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.9,
  },
  avatar: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
