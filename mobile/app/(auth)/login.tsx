import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ScreenContainer } from '@/components/ScreenContainer';
import { TextField } from '@/components/TextField';
import { useAuthStore } from '@/features/auth/authStore';

export default function LoginScreen() {
  const { t } = useTranslation();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const submit = async () => {
    clearError();
    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setEmailError(t('auth.validationEmail'));
      return;
    }
    setEmailError('');

    try {
      await login(normalizedEmail, password);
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
            {t('auth.loginTitle')}
          </Text>
          <Text className="text-base text-agri-muted">
            {t('auth.loginSubtitle')}
          </Text>
        </View>

        <View className="gap-5">
          <TextField
            label={t('auth.email')}
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              setEmailError('');
            }}
            placeholder={t('auth.emailPlaceholder')}
            keyboardType="email-address"
            autoCapitalize="none"
            error={emailError}
          />
          <TextField
            label={t('auth.password')}
            value={password}
            onChangeText={setPassword}
            placeholder={t('auth.passwordPlaceholder')}
            secureTextEntry
            autoCapitalize="none"
          />

          {authError ? (
            <Text className="text-sm text-red-700">{authError}</Text>
          ) : null}

          <Button
            label={isLoading ? t('common.loading') : t('auth.loginButton')}
            onPress={() => void submit()}
            disabled={isLoading}
          />
          <Button
            label={t('auth.registerLink')}
            variant="secondary"
            onPress={() => router.replace('/(auth)/register')}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
