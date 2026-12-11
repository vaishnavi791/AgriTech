import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { ScreenContainer } from '@/components/ScreenContainer';
import { FEATURE_IDS, type FeatureId } from '@/constants/features';
import { useAuthStore } from '@/features/auth/authStore';

export default function DashboardScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);

  const openFeature = (feature: FeatureId) => {
    router.push({
      pathname: '/(tabs)/features/[feature]',
      params: { feature },
    });
  };

  return (
    <ScreenContainer>
      <View className="gap-6">
        <View className="gap-2">
          <Text className="text-sm font-semibold uppercase tracking-wide text-olive-500">
            {t('dashboard.upcoming')}
          </Text>
          <Text className="text-3xl font-bold text-agri-text">
            {t('dashboard.title')}
          </Text>
          <Text className="text-base text-agri-muted">
            {t('dashboard.greeting')}
            {user?.full_name ? `, ${user.full_name}` : ''}
          </Text>
          <Text className="text-sm text-agri-muted">
            {t('dashboard.subtitle')}
          </Text>
        </View>

        <View className="gap-4">
          {FEATURE_IDS.map((feature) => (
            <Pressable
              accessibilityRole="button"
              key={feature}
              onPress={() => openFeature(feature)}
            >
              <Card>
                <View className="gap-1">
                  <Text className="text-lg font-semibold text-agri-text">
                    {t(`features.${feature}.title`)}
                  </Text>
                  <Text className="text-sm leading-5 text-agri-muted">
                    {t(`features.${feature}.description`)}
                  </Text>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
}
