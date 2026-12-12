import { useState } from 'react';
import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { FormField } from '@/components/FormField';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useAuthStore } from '@/store/authStore';

export default function LoginScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ registered?: string }>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const isBusy = useAuthStore((state) => state.isBusy);
  const errorMessage = useAuthStore((state) => state.errorMessage);

  const submit = async () => {
    const success = await login(email, password);
    if (success) router.replace('/(tabs)');
  };

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <ScreenHeading title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')} />
        {params.registered === '1' ? (
          <Notice message={t('auth.registrationSuccess')} tone="success" />
        ) : null}
        {errorMessage ? <Notice message={errorMessage} /> : null}
        <FormField
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          label={t('common.email')}
          onChangeText={setEmail}
          placeholder={t('auth.emailPlaceholder')}
          textContentType="emailAddress"
          value={email}
        />
        <FormField
          autoCapitalize="none"
          autoComplete="password"
          label={t('common.password')}
          onChangeText={setPassword}
          placeholder={t('auth.passwordPlaceholder')}
          secureTextEntry
          textContentType="password"
          value={password}
        />
        <AppButton
          disabled={!email.trim() || !password}
          loading={isBusy}
          onPress={() => void submit()}>
          {t('auth.login')}
        </AppButton>
        <View className="mt-6 flex-row flex-wrap items-center justify-center gap-1">
          <Text className="font-body text-sm text-muted">{t('auth.noAccount')}</Text>
          <Text
            accessibilityRole="link"
            className="font-body text-sm font-semibold text-olive-dark"
            onPress={() => router.push('/(auth)/register')}>
            {t('auth.createAccountLink')}
          </Text>
        </View>
      </View>
    </Screen>
  );
}
