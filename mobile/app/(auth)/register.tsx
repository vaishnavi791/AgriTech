import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ScreenContainer } from '@/components/ScreenContainer';
import { TextField } from '@/components/TextField';
import { useAuthStore } from '@/features/auth/authStore';

export default function RegisterScreen() {
  const { t } = useTranslation();
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const submit = async () => {
    clearError();
    setFormError('');

    if (!fullName.trim()) {
      setFormError(t('auth.validationName'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(t('auth.validationEmail'));
      return;
    }
    if (password.length < 8) {
      setFormError(t('auth.validationPassword'));
      return;
    }

    try {
      await register(email.trim(), password, fullName.trim());
      router.replace('/(tabs)');
    } catch {
      // The auth store exposes the safe backend error message.
    }
  };

  return (
    <ScreenContainer>
      <View className="flex-1 justify-center gap-8">
        <View className="gap-2">
          <Text className="text-3xl font-bold text-agri-text">
            {t('auth.registerTitle')}
          </Text>
          <Text className="text-base text-agri-muted">
            {t('auth.registerSubtitle')}
          </Text>
        </View>

        <View className="gap-5">
          <TextField
            label={t('auth.fullName')}
            value={fullName}
            onChangeText={setFullName}
            placeholder={t('auth.fullNamePlaceholder')}
          />
          <TextField
            label={t('auth.email')}
            value={email}
            onChangeText={setEmail}
            placeholder={t('auth.emailPlaceholder')}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextField
            label={t('auth.password')}
            value={password}
            onChangeText={setPassword}
            placeholder={t('auth.passwordPlaceholder')}
            secureTextEntry
            autoCapitalize="none"
          />

          {formError || authError ? (
            <Text className="text-sm text-red-700">
              {formError || authError}
            </Text>
          ) : null}

          <Button
            label={isLoading ? t('common.loading') : t('auth.registerButton')}
            onPress={() => void submit()}
            disabled={isLoading}
          />
          <Button
            label={t('auth.loginLink')}
            variant="secondary"
            onPress={() => router.replace('/(auth)/login')}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
