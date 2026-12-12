import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { router } from 'expo-router';

import { useAuthStore } from '@/store/authStore';
import { useSettingsStore } from '@/store/settingsStore';
import { colors } from '@/theme/tokens';

export default function IndexRoute() {
  const language = useSettingsStore((state) => state.language);
  const welcomeComplete = useSettingsStore((state) => state.welcomeComplete);
  const authStatus = useAuthStore((state) => state.status);

  useEffect(() => {
    if (!language) {
      router.replace('/onboarding/language');
      return;
    }
    if (!welcomeComplete) {
      router.replace('/onboarding/welcome');
      return;
    }
    if (authStatus === 'checking') return;
    if (authStatus === 'error') {
      router.replace('/session-error');
      return;
    }
    router.replace(authStatus === 'authenticated' ? '/(tabs)' : '/(auth)/login');
  }, [language, welcomeComplete, authStatus]);

  return (
    <View className="flex-1 items-center justify-center bg-canvas">
      <ActivityIndicator color={colors.primary} size="large" />
    </View>
  );
}
