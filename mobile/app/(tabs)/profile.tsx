import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useAuthStore } from '@/features/auth/authStore';
import { useAppStore } from '@/store/appStore';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  const signOut = async () => {
    await logout();
    router.replace('/onboarding');
  };

  return (
    <ScreenContainer>
      <View className="gap-6">
        <Text className="text-3xl font-bold text-agri-text">
          {t('profile.title')}
        </Text>

        <Card>
          <View className="gap-2">
            <Text className="text-sm font-semibold uppercase tracking-wide text-olive-500">
              {t('profile.account')}
            </Text>
            <Text className="text-lg font-semibold text-agri-text">
              {user?.full_name || user?.email}
            </Text>
            {user?.full_name ? (
              <Text className="text-sm text-agri-muted">{user.email}</Text>
            ) : null}
          </View>
        </Card>

        <Card>
          <View className="gap-4">
            <View className="gap-1">
              <Text className="text-lg font-semibold text-agri-text">
                {t('profile.language')}
              </Text>
              <Text className="text-sm text-agri-muted">
                {t('profile.languageSubtitle')}
              </Text>
            </View>
            <Button
              label={t('language.english')}
              variant={language === 'en' ? 'primary' : 'secondary'}
              onPress={() => void setLanguage('en')}
            />
            <Button
              label={t('language.hindi')}
              variant={language === 'hi' ? 'primary' : 'secondary'}
              onPress={() => void setLanguage('hi')}
            />
          </View>
        </Card>

        <Button
          label={t('profile.logout')}
          variant="secondary"
          onPress={() => void signOut()}
        />
      </View>
    </ScreenContainer>
  );
}
