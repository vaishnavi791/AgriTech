import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { isFeatureRoute } from '@/features/catalog';

export default function FeaturePlaceholderScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ feature?: string }>();
  const featureParam = params.feature;
  const feature =
    typeof featureParam === 'string' && isFeatureRoute(featureParam) ? featureParam : null;
  const title = feature ? t(`features.${feature}`) : t('common.appName');

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <ScreenHeading title={title} eyebrow={t('common.comingSoon')} />
        <Text className="mb-8 font-body text-base leading-6 text-muted">
          {t('features.placeholderDescription', { feature: title })}
        </Text>
        <AppButton onPress={() => router.replace('/(tabs)')} variant="secondary">
          {t('common.back')}
        </AppButton>
      </View>
    </Screen>
  );
}
