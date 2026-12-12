import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppButton } from '@/components/AppButton';
import { FormField } from '@/components/FormField';
import { Notice } from '@/components/Notice';
import { Screen } from '@/components/Screen';
import { ScreenHeading } from '@/components/ScreenHeading';
import { useAuthStore } from '@/store/authStore';

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function RegisterScreen() {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const register = useAuthStore((state) => state.register);
  const isBusy = useAuthStore((state) => state.isBusy);
  const errorMessage = useAuthStore((state) => state.errorMessage);

  const submit = async () => {
    const success = await register({ full_name: fullName.trim(), email, password });
    if (success) {
      router.replace({ pathname: '/(auth)/login', params: { registered: '1' } });
    }
  };

  return (
    <Screen>
      <View className="flex-1 justify-center">
        <ScreenHeading title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')} />
        {errorMessage ? <Notice message={errorMessage} /> : null}
        <FormField
          autoCapitalize="words"
          autoComplete="name"
          label={t('common.fullName')}
          onChangeText={setFullName}
          placeholder={t('auth.namePlaceholder')}
          textContentType="name"
          value={fullName}
        />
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
          autoComplete="new-password"
          hint={t('auth.passwordHint')}
          label={t('common.password')}
          onChangeText={setPassword}
          placeholder={t('auth.passwordPlaceholder')}
          secureTextEntry
          textContentType="newPassword"
          value={password}
        />
        <AppButton
          disabled={!fullName.trim() || !isValidEmail(email) || password.length < 8}
          loading={isBusy}
          onPress={() => void submit()}>
          {t('auth.register')}
        </AppButton>
        <View className="mt-6 flex-row flex-wrap items-center justify-center gap-1">
          <Text className="font-body text-sm text-muted">{t('auth.haveAccount')}</Text>
          <Text
            accessibilityRole="link"
            className="font-body text-sm font-semibold text-olive-dark"
            onPress={() => router.replace('/(auth)/login')}>
            {t('auth.signInLink')}
          </Text>
        </View>
      </View>
    </Screen>
  );
}
