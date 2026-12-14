import { useCallback, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { router, useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import {
  analyzeDiseaseImage,
  getDiseaseRequestError,
  type CapturedImageFormat,
} from '@/features/disease/diseaseService';
import { useDiseaseDetectionStore } from '@/features/disease/diseaseStore';
import { colors } from '@/theme/tokens';

export function DiseaseCameraScreen() {
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraFacing, setCameraFacing] = useState<CameraType>('back');
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraInstance, setCameraInstance] = useState(0);
  const [cameraFailed, setCameraFailed] = useState(false);
  const [permissionBusy, setPermissionBusy] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<{
    uri: string;
    format: CapturedImageFormat;
  } | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const analyzeInFlight = useRef(false);
  const analysisRunId = useRef(0);
  const screenIsFocused = useRef(false);
  const resetResult = useDiseaseDetectionStore((state) => state.reset);
  const setResult = useDiseaseDetectionStore((state) => state.setResult);
  const mutation = useMutation({ mutationFn: analyzeDiseaseImage, retry: false });

  const resetScreen = useCallback(() => {
    analysisRunId.current += 1;
    analyzeInFlight.current = false;
    setCapturedPhoto(null);
    setCameraReady(false);
    setCameraFailed(false);
    setCaptureError(null);
    mutation.reset();
    resetResult();
  }, [mutation.reset, resetResult]);

  useFocusEffect(
    useCallback(() => {
      screenIsFocused.current = true;
      resetScreen();
      return () => {
        screenIsFocused.current = false;
      };
    }, [resetScreen]),
  );

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  }, []);

  const handleRequestPermission = useCallback(async () => {
    setPermissionBusy(true);
    setPermissionError(null);
    try {
      const response = await requestPermission();
      if (!response.granted) setPermissionError(t('disease.permissionDenied'));
    } catch {
      setPermissionError(t('disease.permissionRequestError'));
    } finally {
      setPermissionBusy(false);
    }
  }, [requestPermission, t]);

  const handleOpenSettings = useCallback(async () => {
    try {
      await Linking.openSettings();
    } catch {
      setPermissionError(t('disease.settingsError'));
    }
  }, [t]);

  const handleCapture = useCallback(async () => {
    const camera = cameraRef.current;
    if (!camera || !cameraReady || isCapturing) return;

    setIsCapturing(true);
    setCaptureError(null);
    try {
      const picture = await camera.takePictureAsync({ quality: 0.85 });
      if (!picture?.uri?.trim()) {
        setCaptureError(t('disease.captureError'));
        return;
      }
      setCapturedPhoto({
        uri: picture.uri,
        format: picture.format === 'png' ? 'png' : 'jpg',
      });
    } catch {
      setCaptureError(t('disease.captureError'));
    } finally {
      setIsCapturing(false);
    }
  }, [cameraReady, isCapturing, t]);

  const handleAnalyze = useCallback(async () => {
    if (!capturedPhoto || analyzeInFlight.current || mutation.isPending) return;

    analyzeInFlight.current = true;
    const requestId = ++analysisRunId.current;
    setCaptureError(null);
    try {
      const extension = capturedPhoto.format;
      const prediction = await mutation.mutateAsync({
        uri: capturedPhoto.uri,
        fileName: `leaf-${Date.now()}.${extension}`,
        format: extension,
      });
      if (requestId !== analysisRunId.current || !screenIsFocused.current) return;
      setResult({ imageUri: capturedPhoto.uri, prediction });
      router.push('/disease/result');
    } catch (error) {
      if (requestId === analysisRunId.current && screenIsFocused.current) {
        setCaptureError(getDiseaseRequestError(error));
      }
    } finally {
      if (requestId === analysisRunId.current) {
        analyzeInFlight.current = false;
      }
    }
  }, [capturedPhoto, mutation.isPending, mutation.mutateAsync, setResult]);

  if (!permission) {
    return (
      <SafeAreaView className="flex-1 bg-canvas">
        <View className="flex-1 items-center justify-center px-6">
          <ActivityIndicator color={colors.primary} />
          <Text className="mt-4 font-body text-base text-muted">{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 bg-canvas">
        <View className="flex-1 justify-center px-5">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('common.back')}
            className="mb-8 min-h-12 self-start justify-center px-2"
            onPress={handleBack}>
            <Text className="font-body text-base font-semibold text-olive-dark">
              ‹ {t('common.back')}
            </Text>
          </Pressable>
          <Text className="mb-3 font-heading text-3xl leading-10 text-ink">
            {t('disease.permissionTitle')}
          </Text>
          <Text className="mb-6 font-body text-base leading-6 text-muted">
            {t('disease.permissionDescription')}
          </Text>
          {permissionError ? <Notice message={permissionError} /> : null}
          <AppButton loading={permissionBusy} onPress={handleRequestPermission}>
            {t('disease.requestPermission')}
          </AppButton>
          {!permission.canAskAgain ? (
            <View className="mt-3">
              <AppButton onPress={handleOpenSettings} variant="secondary">
                {t('disease.openSettings')}
              </AppButton>
            </View>
          ) : null}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-ink">
      {capturedPhoto ? (
        <View className="flex-1 bg-canvas px-5 py-4">
          <View className="mb-4 flex-row items-center">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('common.back')}
              className="mr-3 min-h-12 min-w-12 items-center justify-center rounded-full bg-white"
              onPress={handleBack}>
              <Text className="font-body text-sm font-semibold text-olive-dark">
                {t('common.back')}
              </Text>
            </Pressable>
            <Text className="font-heading text-xl text-ink">{t('disease.previewTitle')}</Text>
          </View>
          <View className="mb-4 min-h-0 flex-1 overflow-hidden rounded-2xl bg-ink">
            <Image
              accessibilityLabel={t('disease.imageDescription')}
              className="h-full w-full"
              resizeMode="contain"
              source={{ uri: capturedPhoto.uri }}
            />
          </View>
          {captureError ? <Notice message={captureError} /> : null}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <AppButton
                disabled={mutation.isPending}
                onPress={() => {
                  setCaptureError(null);
                  setCapturedPhoto(null);
                  setCameraReady(false);
                }}
                variant="secondary">
                {t('disease.retake')}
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
          {mutation.isPending ? (
            <Text className="mt-3 text-center font-body text-sm text-muted">
              {t('disease.analyzing')}
            </Text>
          ) : null}
        </View>
      ) : (
        <View className="flex-1">
          <CameraView
            key={cameraInstance}
            ref={cameraRef}
            facing={cameraFacing}
            mode="picture"
            onCameraReady={() => {
              setCameraReady(true);
              setCameraFailed(false);
            }}
            onMountError={() => {
              setCameraReady(false);
              setCameraFailed(true);
            }}
            style={StyleSheet.absoluteFill}
          />
          <View className="flex-1 justify-between px-5 py-4">
            <View className="flex-row items-center justify-between">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('common.back')}
                className="min-h-12 min-w-12 justify-center rounded-full px-3"
                onPress={handleBack}
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <Text className="font-body text-sm font-semibold text-white">
                  ‹ {t('common.back')}
                </Text>
              </Pressable>
              <Text className="font-heading text-lg text-white">{t('disease.cameraTitle')}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('disease.flipCamera')}
                className="min-h-12 min-w-12 items-center justify-center rounded-full px-3"
                disabled={cameraFailed}
                onPress={() => {
                  setCameraReady(false);
                  setCameraFacing((current) => (current === 'back' ? 'front' : 'back'));
                }}
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <Text className="font-body text-sm font-semibold text-white">
                  {t('disease.flipCamera')}
                </Text>
              </Pressable>
            </View>

            <View className="items-center gap-4">
              <Text className="rounded-xl px-4 py-2 text-center font-body text-base font-semibold text-white"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                {t('disease.instruction')}
              </Text>
              <View
                pointerEvents="none"
                style={{
                  width: '82%',
                  aspectRatio: 0.78,
                  maxHeight: 350,
                  borderColor: 'rgba(255,255,255,0.9)',
                  borderWidth: 2,
                  borderRadius: 28,
                }}
              />
              {cameraFailed ? (
                <View className="w-full">
                  <Notice message={t('disease.cameraInitError')} />
                  <AppButton
                    onPress={() => {
                      setCameraFailed(false);
                      setCameraReady(false);
                      setCameraInstance((current) => current + 1);
                    }}>
                    {t('disease.retryCamera')}
                  </AppButton>
                </View>
              ) : null}
              {captureError ? <Notice message={captureError} /> : null}
            </View>

            <View className="items-center gap-3">
              {!cameraReady && !cameraFailed ? (
                <View className="flex-row items-center gap-2">
                  <ActivityIndicator color={colors.white} />
                  <Text className="font-body text-sm text-white">
                    {t('disease.cameraStarting')}
                  </Text>
                </View>
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('disease.capture')}
                accessibilityState={{ disabled: !cameraReady || isCapturing, busy: isCapturing }}
                className="h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-white"
                disabled={!cameraReady || isCapturing || cameraFailed}
                onPress={handleCapture}>
                {isCapturing ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <View className="h-[58px] w-[58px] rounded-full bg-white" />
                )}
              </Pressable>
              <Text className="font-body text-sm font-semibold text-white">
                {t('disease.capture')}
              </Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
