import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { type LanguageCode } from '@/localization/i18n';
import { useAuthStore } from '@/store/authStore';
import { useSettingsStore } from '@/store/settingsStore';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isBusy = useAuthStore((state) => state.isBusy);
  const authError = useAuthStore((state) => state.errorMessage);
  const language = useSettingsStore((state) => state.displayLanguage);
  const selectLanguage = useSettingsStore((state) => state.selectLanguage);
  const [settingsError, setSettingsError] = useState<string | null>(null);

  const languages: { code: LanguageCode; title: string }[] = [
    { code: 'en', title: t('common.english') },
    { code: 'hi', title: t('common.hindi') },
  ];

  const changeLanguage = async (value: LanguageCode) => {
    setSettingsError(null);
    try {
      await selectLanguage(value);
    } catch (error) {
      setSettingsError(error instanceof Error ? error.message : t('errors.generic'));
    }
  };

  const signOut = async () => {
    const success = await logout();
    if (success) router.replace('/(auth)/login');
  };

  return (
    <Screen>
      <ScreenHeading title={t('profile.title')} />
      <View className="mb-7 rounded-2xl border border-line bg-white p-5">
        <Text className="mb-3 font-body text-xs font-bold uppercase tracking-widest text-muted">
          {t('profile.account')}
        </Text>
        <Text className="font-body text-lg font-semibold text-ink">
          {user?.full_name || t('common.appName')}
        </Text>
        <Text className="mt-1 font-body text-base text-muted">{user?.email}</Text>
      </View>

      <View className="mb-7 gap-3">
        <View>
          <Text className="font-body text-lg font-semibold text-ink">
            {t('profile.languageTitle')}
          </Text>
          <Text className="mt-1 font-body text-sm leading-5 text-muted">
            {t('profile.languageSubtitle')}
          </Text>
        </View>
        {languages.map((item) => {
          const selected = language === item.code;
          return (
            <Pressable
              key={item.code}
              accessibilityRole="radio"
              accessibilityLabel={t('accessibility.changeLanguage', { language: item.title })}
              accessibilityState={{ checked: selected }}
              className={`min-h-[52px] flex-row items-center justify-between rounded-xl border px-4 ${
                selected ? 'border-olive-primary bg-olive-light' : 'border-line bg-white'
              }`}
              onPress={() => void changeLanguage(item.code)}>
              <Text className="font-body text-base font-semibold text-ink">{item.title}</Text>
              <View
                className={`h-5 w-5 rounded-full border-2 ${
                  selected ? 'border-olive-primary bg-olive-primary' : 'border-line'
                }`}
              />
            </Pressable>
          );
        })}
      </View>

      {settingsError ? <Notice message={settingsError} /> : null}
      {authError ? <Notice message={authError} /> : null}
      <AppButton loading={isBusy} onPress={() => void signOut()} variant="secondary">
        {t('common.logout')}
      </AppButton>
    </Screen>
  );
}
