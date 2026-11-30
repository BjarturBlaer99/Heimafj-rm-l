import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Type } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

type PageHeaderProps = {
  title: string;
  eyebrow?: string[];
  description?: string;
  action?: ReactNode;
  divider?: boolean;
};

/* Website PageHeader / dashboard header: optional uppercase eyebrow with "/"
 * separators, Georgia title, muted description, optional action on the right. */
export function PageHeader({ action, description, divider = false, eyebrow, title }: PageHeaderProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.header, divider && { borderBottomColor: colors.border, borderBottomWidth: 1, paddingBottom: 24 }]}>
      <View style={styles.row}>
        <View style={styles.copy}>
          {eyebrow?.length ? (
            <View style={styles.eyebrow}>
              {eyebrow.map((part, index) => (
                <View key={`${index}-${part}`} style={styles.eyebrowPart}>
                  {index > 0 ? <Text style={[Type.eyebrow, { color: colors.textMuted }]}>/</Text> : null}
                  <Text style={[Type.eyebrow, { color: colors.textSecondary }]}>{part}</Text>
                </View>
              ))}
            </View>
          ) : null}
          <Text accessibilityRole="header" style={[Type.pageTitle, { color: colors.text }, eyebrow?.length ? styles.titleAfterEyebrow : null]}>
            {title}
          </Text>
        </View>
        {action ? <View style={styles.action}>{action}</View> : null}
      </View>
      {description ? <Text style={[styles.description, { color: colors.textSecondary }]}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 8,
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'space-between',
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  eyebrow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  eyebrowPart: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  titleAfterEyebrow: {
    marginTop: 10,
  },
  action: {
    flexShrink: 0,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
  },
});
