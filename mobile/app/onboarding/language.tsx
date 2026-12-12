import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { type LanguageCode } from '@/localization/i18n';
import { useSettingsStore } from '@/store/settingsStore';

export default function LanguageSelectionScreen() {
  const { t } = useTranslation();
  const displayLanguage = useSettingsStore((state) => state.displayLanguage);
  const previewLanguage = useSettingsStore((state) => state.previewLanguage);
  const selectLanguage = useSettingsStore((state) => state.selectLanguage);
  const settingsError = useSettingsStore((state) => state.error);
  const [localError, setLocalError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const choices: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: t('common.english') },
    { code: 'hi', label: t('common.hindi') },
  ];

  const continueToWelcome = async () => {
    setSaving(true);
    setLocalError(null);
    try {
      await selectLanguage(displayLanguage);
      router.replace('/onboarding/welcome');
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : t('errors.generic'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <ScreenHeading
          title={t('onboarding.languageTitle')}
          subtitle={t('onboarding.languageSubtitle')}
        />
        {settingsError || localError ? (
          <Notice message={localError ?? settingsError ?? t('errors.generic')} />
        ) : null}
        <View className="mb-8 gap-3">
          {choices.map((choice) => {
            const selected = displayLanguage === choice.code;
            return (
              <Pressable
                key={choice.code}
                accessibilityRole="radio"
                accessibilityLabel={t('accessibility.selectLanguage', { language: choice.label })}
                accessibilityState={{ checked: selected }}
                className={`min-h-[64px] flex-row items-center justify-between rounded-2xl border px-5 py-4 ${
                  selected ? 'border-olive-primary bg-olive-light' : 'border-line bg-white'
                }`}
                onPress={() => {
                  setLocalError(null);
                  void previewLanguage(choice.code).catch((error: unknown) => {
                    setLocalError(error instanceof Error ? error.message : t('errors.generic'));
                  });
                }}>
                <Text className="font-body text-lg font-semibold text-ink">{choice.label}</Text>
                <View
                  className={`h-5 w-5 items-center justify-center rounded-full border-2 ${
                    selected ? 'border-olive-primary' : 'border-line'
                  }`}>
                  {selected ? (
                    <View className="h-2.5 w-2.5 rounded-full bg-olive-primary" />
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>
        <AppButton loading={saving} onPress={() => void continueToWelcome()}>
          {t('common.continue')}
        </AppButton>
      </View>
      <Text className="pt-8 text-center font-body text-sm font-semibold text-olive-primary">
        {t('common.appName')}
      </Text>
    </Screen>
  );
}
