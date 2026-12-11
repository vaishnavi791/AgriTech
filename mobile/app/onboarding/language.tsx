import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useAppStore } from '@/store/appStore';

export default function LanguageScreen() {
  const { t } = useTranslation();
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  const chooseLanguage = async (value: 'en' | 'hi') => {
    await setLanguage(value);
    router.replace('/onboarding');
  };

  return (
    <ScreenContainer>
      <View className="flex-1 justify-center gap-8">
        <View className="gap-3">
          <Text className="text-3xl font-bold text-agri-text">
            {t('language.title')}
          </Text>
          <Text className="text-base leading-6 text-agri-muted">
            {t('language.subtitle')}
          </Text>
        </View>

        <View className="gap-4">
          <Button
            label={t('language.english')}
            onPress={() => void chooseLanguage('en')}
            variant={language === 'en' ? 'primary' : 'secondary'}
          />
          <Button
            label={t('language.hindi')}
            onPress={() => void chooseLanguage('hi')}
            variant={language === 'hi' ? 'primary' : 'secondary'}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
