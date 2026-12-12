import { Text, View } from 'react-native';
import { router, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/AppButton';
import { Screen } from '@/components/Screen';

export default function NotFoundScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <Stack.Screen options={{ title: t('errors.notFoundTitle') }} />
      <View className="flex-1 justify-center gap-6">
        <Text className="font-heading text-2xl text-ink">{t('errors.notFound')}</Text>
        <AppButton onPress={() => router.replace('/')}>{t('common.back')}</AppButton>
      </View>
    </Screen>
  );
}
