import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ScreenContainer } from '@/components/ScreenContainer';

export default function OnboardingScreen() {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <View className="flex-1 justify-center gap-8">
        <View className="gap-3">
          <Text className="text-4xl font-bold text-olive-700">
            {t('onboarding.title')}
          </Text>
          <Text className="text-xl font-semibold text-agri-text">
            {t('onboarding.subtitle')}
          </Text>
          <Text className="text-base leading-6 text-agri-muted">
            {t('onboarding.description')}
          </Text>
        </View>

        <Card>
          <View className="gap-4">
            <Button
              label={t('onboarding.login')}
              onPress={() => router.push('/(auth)/login')}
            />
            <Button
              label={t('onboarding.register')}
              variant="secondary"
              onPress={() => router.push('/(auth)/register')}
            />
          </View>
        </Card>
      </View>
    </ScreenContainer>
  );
}
