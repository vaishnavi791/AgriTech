import 'react-native-reanimated';
import '../global.css';
import '@/localization/i18n';

import { QueryClientProvider } from '@tanstack/react-query';
import { YesevaOne_400Regular } from '@expo-google-fonts/yeseva-one';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { queryClient } from '@/services/query/queryClient';
import { useAuthStore } from '@/store/authStore';
import { useSettingsStore } from '@/store/settingsStore';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ YesevaOne_400Regular });
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.allSettled([
      useSettingsStore.getState().hydrate(),
      useAuthStore.getState().restoreSession(),
    ]).then(() => {
      if (active) setAppReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (fontError) throw fontError;
  }, [fontError]);

  useEffect(() => {
    if (fontsLoaded && appReady) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, appReady]);

  if (!fontsLoaded || !appReady) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F8F9F4' } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="features/[feature]" />
        <Stack.Screen name="session-error" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </QueryClientProvider>
  );
}
