import { Pressable, Text } from 'react-native';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
};

export function Button({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
}: ButtonProps) {
  const primary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={[
        'min-h-[52px] items-center justify-center rounded-xl border px-5',
        primary
          ? 'border-olive-500 bg-olive-500'
          : 'border-agri-border bg-white',
        disabled ? 'opacity-50' : 'opacity-100',
      ].join(' ')}
    >
      <Text
        className={[
          'text-base font-semibold',
          primary ? 'text-white' : 'text-olive-700',
        ].join(' ')}
      >
        {label}
      </Text>
    </Pressable>
  );
}
