import { NativeTabs } from 'expo-router/native-tabs';

import { useAppTheme } from '@/hooks/use-app-theme';

/* iPhone: the system tab bar. On iOS 26 it is drawn with Liquid Glass and sized
 * to the home-indicator area by iOS itself, so no background or padding is set
 * here. Web and Android use the custom bar in _layout.tsx.
 *
 * The icons are the website's Phosphor icons as 26pt template images
 * (assets/images/tabs, @2x/@3x), about the size of Instagram's tab icons. The
 * system draws SF Symbols at a fixed smaller size that cannot be changed here.
 * 'template' lets iOS tint them with tintColor and the default grey. */
const tabIcons = {
  home: { default: require('@/assets/images/tabs/house.png'), selected: require('@/assets/images/tabs/house-fill.png') },
  transactions: { default: require('@/assets/images/tabs/receipt.png'), selected: require('@/assets/images/tabs/receipt-fill.png') },
  bills: { default: require('@/assets/images/tabs/invoice.png'), selected: require('@/assets/images/tabs/invoice-fill.png') },
  savings: { default: require('@/assets/images/tabs/piggy-bank.png'), selected: require('@/assets/images/tabs/piggy-bank-fill.png') },
  more: {
    default: require('@/assets/images/tabs/dots-three-circle.png'),
    selected: require('@/assets/images/tabs/dots-three-circle-fill.png'),
  },
};

export default function TabLayout() {
  const { colors } = useAppTheme();

  return (
    <NativeTabs
      tintColor={colors.primary}
      minimizeBehavior="onScrollDown"
      labelStyle={{ default: { fontSize: 10, fontWeight: '500' }, selected: { fontSize: 10, fontWeight: '600' } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon src={tabIcons.home} renderingMode="template" />
        <NativeTabs.Trigger.Label>Yfirlit</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="transactions">
        <NativeTabs.Trigger.Icon src={tabIcons.transactions} renderingMode="template" />
        <NativeTabs.Trigger.Label>Færslur</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="bills">
        <NativeTabs.Trigger.Icon src={tabIcons.bills} renderingMode="template" />
        <NativeTabs.Trigger.Label>Reikningar</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="savings">
        <NativeTabs.Trigger.Icon src={tabIcons.savings} renderingMode="template" />
        <NativeTabs.Trigger.Label>Sparnaður</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Icon src={tabIcons.more} renderingMode="template" />
        <NativeTabs.Trigger.Label>Meira</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
