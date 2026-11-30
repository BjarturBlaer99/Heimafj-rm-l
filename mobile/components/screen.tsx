import { PropsWithChildren, ReactNode } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '@/components/top-bar';
import { useAppTheme } from '@/hooks/use-app-theme';

type ScreenProps = PropsWithChildren<{
  title?: string;
  onRefresh?: () => void;
  refreshing?: boolean;
  footer?: ReactNode;
}>;

/* Website .workspace-content on phones: paper background, 20px top / 16px side
 * padding, under the sticky top bar. */
export function Screen({ children, footer, onRefresh, refreshing = false, title }: ScreenProps) {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safeArea, { backgroundColor: colors.background }]}>
      {title ? <TopBar title={title} /> : null}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          ) : undefined
        }
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      {footer ? <View>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    gap: 24,
    maxWidth: 720,
    paddingBottom: 32,
    paddingHorizontal: 16,
    paddingTop: 20,
    width: '100%',
  },
});
