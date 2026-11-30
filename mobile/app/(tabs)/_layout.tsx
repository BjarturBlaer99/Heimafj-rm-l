import { Tabs } from 'expo-router';
import type { ComponentType } from 'react';
import { type ColorValue, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/components/haptic-tab';
import { DotsThreeCircleIcon, HouseIcon, InvoiceIcon, PiggyBankIcon, ReceiptIcon } from '@/components/ui/icons';
import { useAppTheme } from '@/hooks/use-app-theme';

type PhosphorIcon = ComponentType<{ color?: string; size?: number; weight?: 'regular' | 'fill' }>;

/* Web and Android tab bar (iPhone uses the native Liquid Glass bar in
 * _layout.ios.tsx). Matches the website's mobile nav (components/app-nav.tsx):
 * 21px Phosphor icon, filled when active, inside a 40x28 pill tinted accent/10. */
function TabIcon({ Icon, color, focused }: { Icon: PhosphorIcon; color: string; focused: boolean }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.pill, focused && { backgroundColor: colors.primarySoft }]}>
      <Icon color={color} size={21} weight={focused ? 'fill' : 'regular'} />
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const bottomGap = insets.bottom > 0 ? Math.max(insets.bottom - 14, 8) : 6;
  const icon = (Icon: PhosphorIcon) =>
    function renderIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
      return <TabIcon Icon={Icon} color={String(color)} focused={focused} />;
    };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarButton: HapticTab,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: styles.label,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          // Only part of the home-indicator inset is needed below the labels.
          height: 62 + bottomGap,
          paddingBottom: bottomGap,
          paddingTop: 6,
        },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Yfirlit', tabBarIcon: icon(HouseIcon) }} />
      <Tabs.Screen name="transactions" options={{ title: 'Færslur', tabBarIcon: icon(ReceiptIcon) }} />
      <Tabs.Screen name="bills" options={{ title: 'Reikningar', tabBarIcon: icon(InvoiceIcon) }} />
      <Tabs.Screen name="savings" options={{ title: 'Sparnaður', tabBarIcon: icon(PiggyBankIcon) }} />
      <Tabs.Screen name="profile" options={{ title: 'Meira', tabBarIcon: icon(DotsThreeCircleIcon) }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    borderRadius: 8,
    height: 28,
    justifyContent: 'center',
    width: 40,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
});
