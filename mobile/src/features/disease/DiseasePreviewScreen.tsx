import { useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import {
  analyzeDiseaseImage,
  getDiseaseRequestError,
} from '@/features/disease/diseaseService';
import { useDiseaseDetectionStore } from '@/features/disease/diseaseStore';

export function DiseasePreviewScreen() {
  const { t } = useTranslation();
  const selectedImage = useDiseaseDetectionStore((state) => state.selectedImage);
  const setResult = useDiseaseDetectionStore((state) => state.setResult);
  const resetResult = useDiseaseDetectionStore((state) => state.resetResult);
  const reset = useDiseaseDetectionStore((state) => state.reset);
  const mutation = useMutation({ mutationFn: analyzeDiseaseImage, retry: false });
  const analyzeInFlight = useRef(false);
  const analysisRunId = useRef(0);
  const screenIsFocused = useRef(false);

  useFocusEffect(
    useCallback(() => {
      screenIsFocused.current = true;
      mutation.reset();
      resetResult();
      return () => {
        screenIsFocused.current = false;
        analyzeInFlight.current = false;
      };
    }, [mutation.reset, resetResult]),
  );

  const handleAnalyze = useCallback(async () => {
    if (!selectedImage || analyzeInFlight.current || mutation.isPending) return;

    analyzeInFlight.current = true;
    const requestId = ++analysisRunId.current;
    try {
      const prediction = await mutation.mutateAsync(selectedImage);
      if (requestId !== analysisRunId.current || !screenIsFocused.current) return;
      setResult({ imageUri: selectedImage.uri, prediction });
      router.push('/disease/result');
    } catch {
      // Mutation state is rendered below as the localized request error.
    } finally {
      if (requestId === analysisRunId.current) {
        analyzeInFlight.current = false;
      }
    }
  }, [mutation.isPending, mutation.mutateAsync, selectedImage, setResult]);

  const handleChooseAnother = useCallback(() => {
    analysisRunId.current += 1;
    reset();
    router.replace('/disease');
  }, [reset]);

  if (!selectedImage) {
    return (
      <Screen>
        <View className="flex-1 justify-center">
          <ScreenHeading title={t('disease.noImageTitle')} />
          <Text className="mb-8 font-body text-base leading-6 text-muted">
            {t('disease.noImageDescription')}
          </Text>
          <AppButton onPress={handleChooseAnother}>{t('disease.chooseAnother')}</AppButton>
        </View>
      </Screen>
    );
  }

  const errorMessage =
    mutation.error instanceof Error ? getDiseaseRequestError(mutation.error) : null;

  return (
    <Screen scroll={false}>
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="font-heading text-xl text-ink">{t('disease.previewTitle')}</Text>
        <AppButton onPress={handleChooseAnother} variant="link">
          {t('disease.chooseAnother')}
        </AppButton>
      </View>
      <View className="mb-4 min-h-0 flex-1 overflow-hidden rounded-2xl bg-ink">
        <Image
          accessibilityLabel={t('disease.imageDescription')}
          className="h-full w-full"
          resizeMode="contain"
          source={{ uri: selectedImage.uri }}
        />
      </View>
      {errorMessage ? <Notice message={errorMessage} /> : null}
      <View className="flex-row gap-3">
        <View className="flex-1">
          <AppButton
            disabled={mutation.isPending}
            onPress={handleChooseAnother}
            variant="secondary">
            {t('disease.chooseAnother')}
          </AppButton>
        </View>
        <View className="flex-1">
          <AppButton
            loading={mutation.isPending}
            onPress={handleAnalyze}
            accessibilityLabel={t('disease.analyze')}>
            {mutation.isPending ? t('disease.analyzing') : t('disease.analyze')}
          </AppButton>
        </View>
      </View>
    </Screen>
  );
}
