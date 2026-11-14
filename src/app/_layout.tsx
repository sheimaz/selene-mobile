import { DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold } from '@expo-google-fonts/dm-sans';
import { PlayfairDisplay_600SemiBold } from '@expo-google-fonts/playfair-display';
import { useFonts } from 'expo-font';
import { NativeTabs } from 'expo-router/native-tabs';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { WishlistProvider } from '@/state/wishlist-store';
import { AppThemeProvider, useAppTheme } from '@/theme/theme-provider';

SplashScreen.preventAutoHideAsync();

function Tabs() {
  const { theme } = useAppTheme();
  const { colors, fonts } = theme;

  return (
    <>
      <StatusBar style="dark" />
      <NativeTabs
        backgroundColor={colors.tabBar}
        tintColor={colors.primary}
        labelStyle={{
          default: { color: colors.textMuted, fontFamily: fonts.bodyMedium },
          selected: { color: colors.primary, fontFamily: fonts.bodySemiBold },
        }}>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="shop">
          <NativeTabs.Trigger.Label>Shop</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'bag', selected: 'bag.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="wardrobe">
          <NativeTabs.Trigger.Label>Wardrobe</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'cabinet', selected: 'cabinet.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="wishlist">
          <NativeTabs.Trigger.Label>Wishlist</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'heart', selected: 'heart.fill' }} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="profile">
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} />
        </NativeTabs.Trigger>
      </NativeTabs>
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlayfairDisplay_600SemiBold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <AppThemeProvider>
      <WishlistProvider>
        <Tabs />
      </WishlistProvider>
    </AppThemeProvider>
  );
}
