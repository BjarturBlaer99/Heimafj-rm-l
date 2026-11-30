import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { WarningCircleIcon } from '@/components/ui/icons';
import { useAppTheme } from '@/hooks/use-app-theme';

export function LoadingState({ label = 'Sæki gögn…' }: { label?: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.state}>
      <ActivityIndicator color={colors.primary} size="small" />
      <Text style={[styles.body, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.state}>
      <WarningCircleIcon color={colors.negative} size={24} />
      <Text style={[styles.title, { color: colors.text }]}>Ekki tókst að sækja gögn</Text>
      <Text style={[styles.body, { color: colors.textSecondary }]}>{message}</Text>
      <Pressable accessibilityRole="button" onPress={onRetry} style={({ pressed }) => pressed && styles.pressed}>
        <Text style={[styles.retry, { color: colors.primary }]}>Reyna aftur</Text>
      </Pressable>
    </View>
  );
}

/* Website EmptyState: dashed line/15 border on a muted/25 background. */
export function EmptyState({ label }: { label: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.empty, { backgroundColor: colors.surfaceMuted, borderColor: colors.borderStrong }]}>
      <Text style={[styles.body, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  state: {
    alignItems: 'center',
    gap: 9,
    justifyContent: 'center',
    minHeight: 160,
    padding: 24,
  },
  empty: {
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 1,
    marginVertical: 14,
    padding: 20,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  body: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  retry: {
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 4,
  },
  pressed: {
    opacity: 0.55,
  },
});
