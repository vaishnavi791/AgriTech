import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useSettingsStore } from '@/store/settingsStore';

export default function WelcomeScreen() {
  const { t } = useTranslation();
  const completeWelcome = useSettingsStore((state) => state.completeWelcome);
  const settingsError = useSettingsStore((state) => state.error);
  const [localError, setLocalError] = useState<string | null>(null);

  const continueToLogin = async () => {
    try {
      await completeWelcome();
      router.replace('/(auth)/login');
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : t('errors.generic'));
    }
  };

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <View className="mb-8 h-2 w-16 rounded-full bg-olive-primary" />
        <ScreenHeading
          eyebrow={t('onboarding.welcomeEyebrow')}
          title={t('onboarding.welcomeTitle')}
          subtitle={t('onboarding.welcomeDescription')}
        />
        {settingsError || localError ? (
          <Notice message={localError ?? settingsError ?? t('errors.generic')} />
        ) : null}
        <AppButton onPress={() => void continueToLogin()}>{t('onboarding.getStarted')}</AppButton>
        <Text className="mt-6 text-center font-body text-sm text-muted">{t('common.appName')}</Text>
      </View>
    </Screen>
  );
}
