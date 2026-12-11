import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useAuthStore } from '@/features/auth/authStore';

export default function TabsLayout() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#65743A',
        tabBarInactiveTintColor: '#73786B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E8DD',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: t('tabs.dashboard') }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: t('tabs.profile') }}
      />
      <Tabs.Screen
        name="features/[feature]"
        options={{ href: null }}
      />
    </Tabs>
  );
}
