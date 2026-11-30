import { Pressable, StyleSheet, Text } from 'react-native';

import { PlusIcon } from '@/components/ui/icons';
import { Radius } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

/* Website dashboard .primaryAction: accent button with a plus, beside the page title. */
export function HeaderAction({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: colors.primary }, pressed && styles.pressed]}>
      <PlusIcon color={colors.onPrimary} size={17} />
      <Text style={[styles.label, { color: colors.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', borderRadius: Radius.mark, flexDirection: 'row', gap: 6, minHeight: 44, paddingHorizontal: 12 },
  label: { fontSize: 13, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
