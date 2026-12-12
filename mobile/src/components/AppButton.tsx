import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

import { colors } from '@/theme/tokens';

interface AppButtonProps extends PropsWithChildren {
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'link';
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
}

export function AppButton({
  children,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  accessibilityLabel,
}: AppButtonProps) {
  const isPrimary = variant === 'primary';
  const isLink = variant === 'link';
  const containerClass = isLink
    ? 'min-h-12 items-center justify-center px-3 py-2'
    : isPrimary
      ? 'min-h-[52px] items-center justify-center rounded-xl bg-olive-primary px-5 py-3'
      : 'min-h-[52px] items-center justify-center rounded-xl border border-line bg-white px-5 py-3';
  const textClass = isLink
    ? 'font-body text-base font-semibold text-olive-dark'
    : isPrimary
      ? 'font-body text-base font-semibold text-white'
      : 'font-body text-base font-semibold text-olive-dark';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      className={`${containerClass} ${disabled || loading ? 'opacity-50' : 'active:opacity-80'}`}
      disabled={disabled || loading}
      onPress={onPress}>
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.white : colors.primary} />
      ) : (
        <Text className={textClass}>{children}</Text>
      )}
    </Pressable>
  );
}
