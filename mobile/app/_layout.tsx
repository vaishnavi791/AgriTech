import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import '@/theme/global.css';
import { LoadingView } from '@/components/LoadingView';
import { AppProviders } from '@/providers/AppProviders';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/features/auth/authStore';

function RootNavigator() {
  const { t } = useTranslation();
  const languageHydrated = useAppStore((state) => state.isHydrated);
  const authHydrated = useAuthStore((state) => state.isHydrated);
  const hydrateLanguage = useAppStore((state) => state.hydrateLanguage);
  const hydrateAuth = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    void Promise.all([hydrateLanguage(), hydrateAuth()]);
  }, [hydrateAuth, hydrateLanguage]);

  if (!languageHydrated || !authHydrated) {
    return <LoadingView label={t('common.loading')} />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
