import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ScreenContainer } from '@/components/ScreenContainer';
import { FEATURE_IDS, type FeatureId } from '@/constants/features';

export default function FeaturePlaceholderScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ feature?: string }>();
  const feature = params.feature;
  const validFeature =
    feature && FEATURE_IDS.includes(feature as FeatureId)
      ? (feature as FeatureId)
      : null;

  if (!validFeature) {
    return (
      <ScreenContainer>
        <Text className="text-base text-agri-muted">{t('common.error')}</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View className="flex-1 justify-center gap-6">
        <View className="gap-2">
          <Text className="text-3xl font-bold text-agri-text">
            {t(`features.${validFeature}.title`)}
          </Text>
          <Text className="text-base text-agri-muted">
            {t(`features.${validFeature}.description`)}
          </Text>
        </View>

        <Card>
          <Text className="text-base leading-6 text-agri-text">
            {t('common.unavailable')}
          </Text>
        </Card>

        <Button
          label={t('common.back')}
          variant="secondary"
          onPress={() => router.back()}
        />
      </View>
    </ScreenContainer>
  );
}
