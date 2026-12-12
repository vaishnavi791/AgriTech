import { View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useAuthStore } from '@/store/authStore';

export default function SessionErrorScreen() {
  const { t } = useTranslation();
  const retrySession = useAuthStore((state) => state.retrySession);
  const logout = useAuthStore((state) => state.logout);
  const isBusy = useAuthStore((state) => state.isBusy);
  const errorMessage = useAuthStore((state) => state.errorMessage);

  const retry = async () => {
    await retrySession();
    router.replace('/');
  };

  const clearSession = async () => {
    const success = await logout();
    if (success) router.replace('/(auth)/login');
  };

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <ScreenHeading title={t('session.title')} subtitle={t('session.description')} />
        {errorMessage ? <Notice message={errorMessage} /> : null}
        <Notice message={t('session.configuration')} tone="info" />
        <View className="gap-3">
          <AppButton loading={isBusy} onPress={() => void retry()}>
            {t('session.retry')}
          </AppButton>
          <AppButton loading={isBusy} onPress={() => void clearSession()} variant="secondary">
            {t('session.logout')}
          </AppButton>
        </View>
      </View>
    </Screen>
  );
}
