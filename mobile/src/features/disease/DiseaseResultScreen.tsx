import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useDiseaseDetectionStore } from '@/features/disease/diseaseStore';
import { formatConfidence, formatDiseaseLabel } from '@/features/disease/presentation';

export function DiseaseResultScreen() {
  const { t, i18n } = useTranslation();
  const result = useDiseaseDetectionStore((state) => state.result);
  const reset = useDiseaseDetectionStore((state) => state.reset);

  const scanAnotherLeaf = () => {
    reset();
    router.replace('/disease');
  };

  if (!result) {
    return (
      <Screen>
        <View className="flex-1 justify-center">
          <ScreenHeading title={t('disease.noResultTitle')} />
          <Text className="mb-8 font-body text-base leading-6 text-muted">
            {t('disease.noResultDescription')}
          </Text>
          <AppButton onPress={scanAnotherLeaf}>{t('disease.scanAnother')}</AppButton>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScreenHeading eyebrow={t('disease.resultEyebrow')} title={t('disease.resultTitle')} />
      <Image
        accessibilityLabel={t('disease.imageDescription')}
        className="mb-5 h-64 w-full rounded-2xl bg-olive-light"
        resizeMode="cover"
        source={{ uri: result.imageUri }}
      />
      <View className="mb-6 rounded-2xl border border-line bg-white p-5">
        <Text className="mb-2 font-body text-sm font-semibold text-olive-primary">
          {t('disease.predictedDisease')}
        </Text>
        <Text className="mb-3 font-heading text-2xl leading-8 text-ink">
          {formatDiseaseLabel(result.prediction.prediction)}
        </Text>
        <Text className="mb-3 font-body text-base font-semibold text-olive-dark">
          {t('disease.confidenceLabel', {
            value: formatConfidence(result.prediction.confidence, i18n.language),
          })}
        </Text>
        <Text className="font-body text-sm leading-5 text-muted">
          {t('disease.confidenceDisclaimer')}
        </Text>
      </View>
      <AppButton onPress={scanAnotherLeaf}>{t('disease.scanAnother')}</AppButton>
    </Screen>
  );
}
