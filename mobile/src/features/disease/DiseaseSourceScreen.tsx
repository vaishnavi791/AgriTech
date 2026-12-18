import { useCallback, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { router, useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import {
  getDiseaseImageFormat,
  type DiseaseImageUpload,
} from '@/features/disease/diseaseService';
import { useDiseaseDetectionStore } from '@/features/disease/diseaseStore';
import { colors } from '@/theme/tokens';

export function DiseaseSourceScreen() {
  const { t } = useTranslation();
  const [permissionBusy, setPermissionBusy] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [canOpenSettings, setCanOpenSettings] = useState(false);
  const reset = useDiseaseDetectionStore((state) => state.reset);
  const setSelectedImage = useDiseaseDetectionStore((state) => state.setSelectedImage);

  useFocusEffect(
    useCallback(() => {
      reset();
    }, [reset]),
  );

  const handleUpload = useCallback(async () => {
    setPermissionBusy(true);
    setPermissionError(null);
    setCanOpenSettings(false);

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setPermissionError(t('disease.mediaPermissionDenied'));
        setCanOpenSettings(!permission.canAskAgain);
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        allowsMultipleSelection: false,
        quality: 0.85,
      });
      if (result.canceled) return;

      const asset = result.assets?.[0];
      const format = getDiseaseImageFormat(asset?.mimeType, asset?.fileName);
      if (!asset?.uri || !format) {
        setPermissionError(t('disease.unsupportedImage'));
        return;
      }

      const image: DiseaseImageUpload = {
        uri: asset.uri,
        fileName: `leaf-${Date.now()}.${format}`,
        format,
      };
      setSelectedImage(image);
      router.push('/disease/preview');
    } catch {
      setPermissionError(t('disease.pickerError'));
    } finally {
      setPermissionBusy(false);
    }
  }, [setSelectedImage, t]);

  const handleOpenSettings = useCallback(async () => {
    try {
      await Linking.openSettings();
    } catch {
      setPermissionError(t('disease.settingsError'));
    }
  }, [t]);

  return (
    <Screen>
      <ScreenHeading
        eyebrow={t('features.disease')}
        title={t('disease.sourceTitle')}
        subtitle={t('disease.sourceSubtitle')}
      />

      {permissionError ? <Notice message={permissionError} /> : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('disease.uploadOptionTitle')}
        className="mb-4 rounded-2xl border border-line bg-white p-5 active:opacity-80"
        disabled={permissionBusy}
        onPress={handleUpload}>
        <View className="mb-2 flex-row items-center gap-3">
          <Text className="flex-1 font-heading text-xl leading-7 text-ink">
            {t('disease.uploadOptionTitle')}
          </Text>
          {permissionBusy ? <ActivityIndicator color={colors.primary} /> : null}
        </View>
        <Text className="font-body text-sm leading-5 text-muted">
          {t('disease.uploadOptionDescription')}
        </Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('disease.cameraOptionTitle')}
        className="mb-6 rounded-2xl border border-olive-primary bg-olive-light p-5 active:opacity-80"
        onPress={() => router.push('/disease/camera')}>
        <Text className="mb-2 font-heading text-xl leading-7 text-olive-dark">
          {t('disease.cameraOptionTitle')}
        </Text>
        <Text className="font-body text-sm leading-5 text-olive-dark">
          {t('disease.cameraOptionDescription')}
        </Text>
      </Pressable>

      {canOpenSettings ? (
        <AppButton onPress={handleOpenSettings} variant="secondary">
          {t('disease.openSettings')}
        </AppButton>
      ) : null}
    </Screen>
  );
}
