import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { FeatureCard } from '@/components/FeatureCard';
import { Screen } from '@/components/Screen';
import { FEATURE_ROUTES } from '@/features/catalog';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/tokens';

export default function DashboardScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const displayName = user?.full_name?.trim() || user?.email || t('common.appName');

  return (
    <Screen>
      <View className="mb-7 flex-row items-start justify-between">
        <View className="mr-3 flex-1 gap-2">
          <Text className="font-body text-sm font-semibold text-olive-primary">
            {t('dashboard.greeting', { name: displayName })}
          </Text>
          <Text className="font-heading text-3xl leading-10 text-ink">{t('dashboard.title')}</Text>
          <Text className="font-body text-base leading-6 text-muted">
            {t('dashboard.subtitle')}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('dashboard.profile')}
          className="h-12 w-12 items-center justify-center rounded-full bg-olive-light"
          onPress={() => router.push('/(tabs)/profile')}>
          <Text className="font-body text-lg font-bold text-olive-dark">
            {displayName.slice(0, 1).toLocaleUpperCase()}
          </Text>
        </Pressable>
      </View>
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {FEATURE_ROUTES.map((feature) => {
          const title = t(`features.${feature}`);
          return (
            <FeatureCard
              key={feature}
              accessibilityLabel={t('accessibility.openFeature', { feature: title })}
              onPress={() => {
                if (feature === 'disease') {
                  router.push('/disease');
                  return;
                }
                router.push({ pathname: '/features/[feature]', params: { feature } });
              }}
              title={title}
            />
          );
        })}
      </View>
      <View className="mt-6 rounded-2xl bg-olive-light p-4">
        <Text className="font-body text-sm leading-5 text-olive-dark">
          {t('common.comingSoon')}
        </Text>
      </View>
      <View className="mt-6 h-px" style={{ backgroundColor: colors.border }} />
    </Screen>
  );
}
