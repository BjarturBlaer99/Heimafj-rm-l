import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ArrowRightIcon } from '@/components/ui/icons';
import { Type } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
};

/* Website dashboard .sectionHeading: 16px semibold title, accent text link with →. */
export function SectionHeader({ actionLabel, onAction, subtitle, title }: SectionHeaderProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text accessibilityRole="header" style={[Type.sectionTitle, styles.title, { color: colors.text }]}>{title}</Text>
        {actionLabel && onAction ? (
          <Pressable
            accessibilityRole="link"
            onPress={onAction}
            hitSlop={10}
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
            <Text style={[styles.actionText, { color: colors.primary }]}>{actionLabel}</Text>
            <ArrowRightIcon color={colors.primary} size={15} />
          </Pressable>
        ) : null}
      </View>
      {subtitle ? <Text style={[Type.small, { color: colors.textSecondary }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 7,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
    minHeight: 30,
  },
  title: {
    flex: 1,
  },
  action: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.6,
  },
});
