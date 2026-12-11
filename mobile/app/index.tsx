import { Redirect } from 'expo-router';

import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/features/auth/authStore';

export default function Index() {
  const language = useAppStore((state) => state.language);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!language) {
    return <Redirect href="/onboarding/language" />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
